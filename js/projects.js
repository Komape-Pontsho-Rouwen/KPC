// Projects page: opens the photos of the chosen service in a pop-up gallery.
// Photos are only loaded when a service is opened, so the page stays fast.
// Links such as projects.html?category=tiling (used by the Services page) open that gallery straight away.
(function () {
  const dialog = document.getElementById("gallery-dialog");
  if (!dialog || typeof dialog.showModal !== "function") return;

  const title = dialog.querySelector(".gdialog__title");
  const grid = dialog.querySelector(".gdialog__grid");

  function openGallery(id, name) {
    const list = document.getElementById("photos-" + id);
    if (!list) return;
    title.textContent = name;
    grid.textContent = "";
    list.querySelectorAll("li").forEach((li) => {
      const fig = document.createElement("figure");
      const img = document.createElement("img");
      img.alt = li.dataset.alt || name;
      img.loading = "lazy";
      img.decoding = "async";
      img.addEventListener("error", () => fig.remove());   // skip files that are missing
      img.src = li.dataset.src;
      fig.appendChild(img);
      grid.appendChild(fig);
    });
    dialog.showModal();
    dialog.scrollTop = 0;
  }

  document.querySelectorAll("[data-gallery]").forEach((btn) => {
    btn.addEventListener("click", () => openGallery(btn.dataset.gallery, btn.dataset.title));
  });

  // Give the "View more" button a clear name for screen readers.
  document.querySelectorAll(".gallery-more").forEach((btn) => {
    btn.setAttribute("aria-label", "View more " + (btn.dataset.title || "").toLowerCase() + " photos");
  });

  dialog.querySelector(".gdialog__close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });   // click outside to close

  // Opened from another page, for example projects.html?category=geyser
  const asked = (new URLSearchParams(location.search).get("category") || "").toLowerCase();
  const gallery = asked === "geyser" ? "plumbing" : asked;        // geyser photos are in the plumbing gallery
  const button = document.querySelector('.cat[data-gallery="' + gallery + '"]') || document.querySelector('.gallery-more[data-gallery="' + gallery + '"]');
  if (button) openGallery(button.dataset.gallery, button.dataset.title);
})();