
// Shared header and footer. Set data-root="" on index.html and data-root="../" on files in /pages.
(function () {
  const root = document.body.dataset.root || "";
  const current = document.body.dataset.page || "";
  const page = (file) => `${root}pages/${file}`;

  // Business phone number used throughout the website.
  const PHONE = { tel: "tel:+27731071485", display: "073 107 1485" };
  const WHATSAPP = "https://wa.me/27731071485";

  const links = [
    { id: "home", label: "Home", href: `${root}index.html` },
    { id: "about", label: "About Us", href: page("about.html") },
    { id: "services", label: "Services", href: page("services.html") },
    { id: "projects", label: "Projects", href: page("projects.html") },
    { id: "contact", label: "Contact", href: page("contact.html") },
  ];

  const navItems = links.map((l) =>
    `<li><a href="${l.href}"${l.id === current ? ' aria-current="page"' : ""}>${l.label}</a></li>`
  ).join("");

  const header = `
  <header class="header">
    <div class="container nav">
      <a class="logo" href="${root}index.html" aria-label="Katz Plumbing &amp; Construction home">
        <svg class="logo__mark" viewBox="0 0 52 42" aria-hidden="true"><path d="M3 22 26 4l23 18" fill="none" stroke="#f5892a" stroke-width="4" stroke-linejoin="round"/><path d="M11 20v19h30V20" fill="none" stroke="#fff" stroke-width="3"/><path d="M26 24v11M20.5 29.5h11" stroke="#fff" stroke-width="3"/></svg>
        <span class="logo__text"><strong>KATZ</strong><small>Plumbing &amp; Construction</small></span>
      </a>
      <button class="nav__toggle" aria-label="Open menu" aria-expanded="false" aria-controls="nav-links"><span></span><span></span><span></span></button>
      <ul class="nav__links" id="nav-links">
        ${navItems}
        <li><a class="btn btn--primary" href="${page("estimate.html")}">Request a Quote</a></li>
      </ul>
    </div>
  </header>`;

  const footer = `
  <footer class="footer">
    <div class="container">
      <p class="footer__tagline">Your trusted construction partner</p>
      <div class="footer__grid">
        <div>
          <h3>Katz Plumbing &amp; Construction</h3>
          <p>Plumbing, building and finishing services in Limpopo, with over 10 years of experience.</p>
        </div>
        <div>
          <h3>Pages</h3>
          <ul>${links.map((l) => `<li><a href="${l.href}">${l.label}</a></li>`).join("")}</ul>
        </div>
        <div>
          <h3>Services</h3>
          <ul>
            <li><a href="${page("services.html")}#plumbing">Plumbing</a></li>
            <li><a href="${page("services.html")}#geyser">Geyser installation</a></li>
            <li><a href="${page("services.html")}#building">Building</a></li>
            <li><a href="${page("services.html")}#plastering">Plastering</a></li>
            <li><a href="${page("services.html")}#painting">Painting</a></li>
            <li><a href="${page("services.html")}#tiling">Tiling</a></li>
          </ul>
        </div>
        <div>
          <h3>Contact</h3>
          <ul>
            <li>363 Ga-Mamadila, Moletjie, Polokwane, Limpopo</li>
            <li><a href="${PHONE.tel}">${PHONE.display}</a></li>
            <li><a href="mailto:katzpc01@gmail.com">katzpc01@gmail.com</a></li>
            <li><a href="${WHATSAPP}" target="_blank" rel="noopener noreferrer">WhatsApp us</a></li>
          </ul>
        </div>
      </div>
      <p class="footer__legal">
        © ${new Date().getFullYear()} Katz Plumbing &amp; Construction. All rights reserved.
        Created by <a href="https://maonotechnologies.netlify.app/" target="_blank" rel="noopener noreferrer">Maono Technologies</a>.
      </p>
    </div>
  </footer>`;

  const compact = `
  <footer class="footer-bar">
    <div class="container footer-bar__inner">
      <p class="footer-bar__tagline">Your trusted construction partner</p>
      <ul>
        <li><a href="${PHONE.tel}">${PHONE.display}</a></li>
        <li><a href="mailto:katzpc01@gmail.com">katzpc01@gmail.com</a></li>
        <li>Moletjie, Polokwane, Limpopo</li>
      </ul>
      <a class="btn btn--primary" href="${WHATSAPP}" target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
    </div>
  </footer>`;

  // Shared "Call Us Now" band. Add <div id="site-cta"></div> at the end of <main> on any page that should show it.
  const cta = `
  <section class="cta">
    <div class="container cta__inner">
      <div>
        <h2>Ready to talk about your project?</h2>
        <p>Call us on ${PHONE.display} to discuss the plumbing or construction work you need.</p>
      </div>
      <a class="btn btn--primary" href="${PHONE.tel}">Call Us Now</a>
    </div>
  </section>`;

  const h = document.getElementById("site-header");
  const f = document.getElementById("site-footer");
  const c = document.getElementById("site-cta");

  if (c) c.innerHTML = cta;

  // Any other Call Us Now button marked data-call uses the same number.
  document.querySelectorAll("[data-call]").forEach((a) => {
    a.href = PHONE.tel;
  });

  if (h) h.innerHTML = header;
  if (f) {
    f.innerHTML = document.body.dataset.footer === "compact" ? compact : footer;
  }

  // Floating WhatsApp icon button on every page.
  const waIcon = '<svg viewBox="0 0 24 24" width="30" height="30" fill="#fff" aria-hidden="true" focusable="false"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>';

  const wa = document.createElement("a");
  wa.className = "float-wa";
  wa.href = WHATSAPP;
  wa.target = "_blank";
  wa.rel = "noopener noreferrer";
  wa.setAttribute("aria-label", "Chat with us on WhatsApp");
  wa.innerHTML = waIcon;

  // Inline styles so the icon looks right whatever the old .float-wa CSS says.
  wa.style.cssText = "position:fixed;left:1.1rem;bottom:1.1rem;z-index:60;width:56px;height:56px;padding:0;border-radius:50%;background:#25d366;display:grid;place-items:center;font-size:0;line-height:0;box-shadow:0 4px 14px rgba(0,0,0,.28)";
  document.body.appendChild(wa);
})();
