// js/services.js: switches the Services page between its six services.
// Works with links such as services.html#geyser (used by the homepage "View Service" links).
(function () {
  const tabs = Array.from(document.querySelectorAll(".picker__tab"));
  const panels = Array.from(document.querySelectorAll(".picker__panel"));
  if (!tabs.length) return;
  const keys = tabs.map((t) => t.dataset.service);

  function select(key) {
    if (!keys.includes(key)) key = keys[0];
    tabs.forEach((t) => {
      const on = t.dataset.service === key;
      t.classList.toggle("is-active", on);
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
    });
    panels.forEach((p) => { p.hidden = p.id !== key; });
    return key;
  }

  tabs.forEach((t) => {
    t.addEventListener("click", (e) => {
      e.preventDefault();
      const key = select(t.dataset.service);
      history.replaceState(null, "", "#" + key);
      // On tablet and mobile the panel sits below the list, so bring it into view.
      if (window.matchMedia("(max-width: 900px)").matches) {
        const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        document.getElementById(key).scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });
      }
    });
  });

  // Arrow keys move between services.
  document.querySelector(".picker__tabs").addEventListener("keydown", (e) => {
    const i = keys.indexOf(document.activeElement && document.activeElement.dataset.service);
    if (i < 0) return;
    let next = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (i + 1) % keys.length;
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (i - 1 + keys.length) % keys.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = keys.length - 1;
    if (next === null) return;
    e.preventDefault();
    select(keys[next]);
    tabs[next].focus();
    history.replaceState(null, "", "#" + keys[next]);
  });

  window.addEventListener("hashchange", () => select(location.hash.slice(1)));
  select(location.hash.slice(1));   // first service, or the one named in the link
})();