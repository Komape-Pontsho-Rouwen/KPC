// Pre-selects the service when arriving from ?service=plumbing and similar links.
(function () {
  const select = document.getElementById("e-service");
  const wanted = new URLSearchParams(location.search).get("service");
  if (select && wanted && [...select.options].some((o) => o.value === wanted)) select.value = wanted;
})();


// js/estimate.js: shows the questions for the chosen service on the Request an Estimate page.
// Opens with the service already chosen when the link says estimate.html?service=geyser.
(function () {
  const form = document.getElementById("quote-form");
  if (!form) return;
  const select = document.getElementById("service");
  const sets = Array.from(form.querySelectorAll(".job"));
  const hint = document.getElementById("job-hint");
  const subject = form.querySelector('[name="_subject"]');

  function show() {
    const option = select.options[select.selectedIndex];
    const key = option ? option.dataset.key || "" : "";
    sets.forEach((set) => {
      const on = set.dataset.service === key;
      set.hidden = !on;
      set.disabled = !on;            // questions for other services are not required or sent
    });
    hint.hidden = key !== "";
    subject.value = key ? "New quote request: " + option.value : "New quote request";
  }

  select.addEventListener("change", show);

  const wanted = new URLSearchParams(location.search).get("service");
  const match = Array.from(select.options).find((o) => o.dataset.key === wanted);
  if (match) select.value = match.value;
  show();
})();