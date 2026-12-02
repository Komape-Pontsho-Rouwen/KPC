
//  1. Shows the questions for the chosen service (estimate.html?service=geyser opens with it chosen).
//  2. On submit, works out an  estimate, shows it to the customer, and sends the request to the owner.
// The rates live in js/pricing.js.
(function () {
  const form = document.getElementById("quote-form");
  if (!form) return;

  const PHONE_TEL = "tel:+27824397658";
  const WHATSAPP = "https://wa.me/27824397658";
  const P = window.KATZ_PRICING || { mode: "off" };

  const select = document.getElementById("service");
  const sets = Array.from(form.querySelectorAll(".job"));
  const hint = document.getElementById("job-hint");
  const subject = form.querySelector('[name="_subject"]');
  const result = document.getElementById("estimate-result");
  const submit = form.querySelector('button[type="submit"]');
  const notice = document.querySelector(".estimate__notice");

  /* Questions for the chosen service */
  function currentKey() {
    const o = select.options[select.selectedIndex];
    return o ? o.dataset.key || "" : "";
  }
  function showQuestions() {
    const key = currentKey();
    sets.forEach((s) => { const on = s.dataset.service === key; s.hidden = !on; s.disabled = !on; });
    hint.hidden = key !== "";
    subject.value = key ? "New quote request: " + select.value : "New quote request";
  }
  select.addEventListener("change", showQuestions);
  const wanted = new URLSearchParams(location.search).get("service");
  const match = Array.from(select.options).find((o) => o.dataset.key === wanted);
  if (match) select.value = match.value;
  showQuestions();

  /*The estimate */

  const money = (n) => "R\u00a0" + n.toLocaleString("en-ZA");
  const round = (n) => Math.round(n / (P.round || 50)) * (P.round || 50);
  const rangeOf = (r, factor) => (Array.isArray(r) ? r.map((x) => round(x * (factor || 1))) : null);

  function calculate(key, g) {
    const out = { range: null, basis: "", notes: [] };
    if (key === "plumbing") {
      out.range = rangeOf((P.plumbing || {})[g("issue")]);
      out.basis = g("issue");
      if (/^Emergency/.test(g("urgency") || "")) out.notes.push("You marked this as an emergency. Please call us now so we can respond as quickly as possible.");
    }
    if (key === "geyser") {
      const gp = P.geyser || {};
      const mult = (gp.typeMultiplier || {})[g("type")] || 1;
      out.range = rangeOf((gp.jobs || {})[g("job")], mult);
      out.basis = g("job") + ", " + String(g("type") || "").toLowerCase() + " geyser";
    }
    if (key === "painting") {
      const rooms = parseFloat(g("size"));
      const per = ((P.painting || {}).perRoom || {})[g("area")];
      if (per && rooms > 0) out.range = rangeOf(per, rooms);
      out.basis = rooms + (rooms === 1 ? " room, " : " rooms, ") + String(g("area") || "").toLowerCase() + " painting";
    }
    if (key === "tiling") {
      const area = parseFloat(g("area_m2"));
      const per = ((P.tiling || {}).perM2 || {})[g("where")];
      if (per && area > 0) out.range = rangeOf(per, area);
      out.basis = area + " m² of " + String(g("where") || "").toLowerCase() + " tiling";
      if (area > 0) {
        const extra = P.tileExtraPercent === undefined ? 10 : P.tileExtraPercent;
        out.notes.push("To tile " + area + " m² you will need about " + (Math.ceil(area * (1 + extra / 100) * 10) / 10) + " m² of tiles" + (extra ? " (" + extra + "% extra for cuts and breakage)" : "") + ".");
      }
      if (g("supply") === "I need them supplied") out.notes.push("Tiles are not part of this estimate. The final quotation will confirm what is included.");
    }
    if (key === "plastering") {
      const area = parseFloat(g("wall_area_m2"));
      const pp = P.plastering || {};
      const per = (pp.perM2 || {})[g("job")];
      const mult = (pp.areaMultiplier || {})[g("area")] || 1;
      if (per && area > 0) out.range = rangeOf(per, area * mult);
      out.basis = area + " m², " + String(g("area") || "").toLowerCase() + ", " + String(g("job") || "").split(" (")[0].toLowerCase();
    }
    if (key === "building") {
      const size = parseFloat(g("size"));
      const per = ((P.building || {}).perM2 || {})[g("type")];
      if (per && size > 0) out.range = rangeOf(per, size);
      out.basis = size + " m², " + String(g("type") || "").toLowerCase();
      out.notes.push("Building costs depend on the site, the plans and the materials. This range is only a rough guide until we assess the work.");
    }
    if (P.mode === "off") out.range = null;
    return out;
  }

  /*  What the customer sees */
  function el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  }
  function link(cls, text, href) {
    const a = el("a", cls, text); a.href = href; return a;
  }

  function summaryRows(key) {
    const rows = [["Service", select.value]];
    const fields = [["Location", "#location"]];
    const set = form.querySelector('.job[data-service="' + key + '"]');
    const lines = fields.map(([l, s]) => [l, form.querySelector(s).value]);
    if (set) set.querySelectorAll(".field").forEach((f) => {
      const c = f.querySelector("select, input");
      if (c && c.value) lines.push([f.querySelector("label").textContent, c.tagName === "SELECT" ? c.options[c.selectedIndex].text : c.value]);
    });
    const notes = form.querySelector("#notes").value.trim();
    if (notes) lines.push(["Notes", notes]);
    return rows.concat(lines);
  }

  function render(est, info, sent) {
    result.textContent = "";
    if (P.mode === "demo") result.appendChild(el("p", "result__demo", "Sample figures for testing only. These are not Katz Plumbing & Construction prices."));

    result.appendChild(el("p", "result__greet", "Dear " + info.who + ","));
    result.appendChild(el("h2", "", "Your preliminary estimate"));
    result.appendChild(el("p", "result__ref", "Reference: " + info.ref));

    const price = el("div", "result__price");
    if (est.range) {
      price.appendChild(el("span", "result__label", "Estimated range"));
      price.appendChild(el("strong", "", money(est.range[0]) + " to " + money(est.range[1])));
      if (est.basis) price.appendChild(el("small", "", "Based on: " + est.basis));
    } else {
      price.appendChild(el("span", "result__label", "Estimated range"));
      price.appendChild(el("strong", "result__assess", "We will confirm after assessing the work"));
      price.appendChild(el("small", "", "We need a few more details before we can give a figure. Our team will contact you."));
    }
    result.appendChild(price);

    if (est.notes.length) {
      const ul = el("ul", "result__notes");
      est.notes.forEach((n) => ul.appendChild(el("li", "", n)));
      result.appendChild(ul);
    }

    result.appendChild(el("h3", "", "Your request"));
    const dl = el("dl", "result__summary");
    summaryRows(info.key).forEach(([k, v]) => { dl.appendChild(el("dt", "", k)); dl.appendChild(el("dd", "", v)); });
    result.appendChild(dl);

    result.appendChild(el("p", "result__disclaimer", "This is not an official quotation. It is a preliminary guide based on the information you gave. Our team prepares the final quotation after assessing the work."));
    result.appendChild(el("p", sent ? "result__status result__status--ok" : "result__status result__status--warn",
      sent ? "Your request has been sent to our team. We will contact you on " + info.phone + "."
           : "We could not send your request automatically. Please call or WhatsApp us and quote your reference " + info.ref + "."));

    const actions = el("div", "result__actions");
    actions.appendChild(link("btn btn--primary", "Call Us Now", PHONE_TEL));
    actions.appendChild(link("btn btn--dark", "WhatsApp us", WHATSAPP + "?text=" + encodeURIComponent("Hello, my estimate reference is " + info.ref + " (" + select.value + ").")));
    const print = el("button", "btn-outline", "Print or save as PDF"); print.type = "button"; print.addEventListener("click", () => window.print());
    const again = el("button", "btn-outline", "Request another estimate"); again.type = "button";
    again.addEventListener("click", () => { form.reset(); showQuestions(); result.hidden = true; form.hidden = false; if (notice) notice.hidden = false; form.scrollIntoView({ behavior: "smooth", block: "start" }); });
    actions.appendChild(print); actions.appendChild(again);
    result.appendChild(actions);

    form.hidden = true;
    if (notice) notice.hidden = true;           // the same wording is already inside the estimate
    result.hidden = false;
    result.scrollIntoView({ behavior: "smooth", block: "start" });
    result.focus({ preventScroll: true });
  }

  /* Submit: estimate for the customer, request for the owner  */
  form.addEventListener("submit", async (e) => {
    e.preventDefault();                       // only runs once the browser has checked the required fields
    const key = currentKey();
    const data = new FormData(form);
    const g = (name) => data.get(key + "_" + name);
    const est = calculate(key, g);

    const d = new Date();
    const ref = "KPC-" + d.getFullYear() + String(d.getMonth() + 1).padStart(2, "0") + String(d.getDate()).padStart(2, "0") + "-" + String(Math.floor(1000 + Math.random() * 9000));
    const title = data.get("title");
    const last = data.get("last_name"), first = data.get("first_name");
    const who = title && title !== "Prefer not to say" ? title + " " + last : first + " " + last;
    const rangeText = est.range ? money(est.range[0]) + " to " + money(est.range[1]) : "To be confirmed after assessment";

    data.set("reference", ref);
    data.set("estimate_range", rangeText);
    data.set("estimate_basis", est.basis);
    data.set("estimate_mode", P.mode || "off");
    data.set("_subject", "New quote request: " + select.value + " (" + ref + ")");

    submit.disabled = true;
    const label = submit.textContent; submit.textContent = "Sending…";
    let sent = false;
    try {
      const r = await fetch(form.action, { method: "POST", body: data, headers: { Accept: "application/json" } });
      sent = r.ok;
    } catch (err) { sent = false; }
    submit.disabled = false; submit.textContent = label;

    render(est, { key, ref, who, phone: data.get("phone") }, sent);
  });
})();