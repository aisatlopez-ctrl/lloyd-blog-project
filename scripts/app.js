const header = document.querySelector("[data-site-header]");
const footer = document.querySelector("[data-site-footer]");

if (header) {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  const links = [
    ["index.html", "Home"],
    ["journey.html", "Journey"],
    ["ojt.html", "OJT"],
    ["about.html", "About"]
  ];

  header.innerHTML = `
    <header class="site-header">
      <nav class="nav-wrap" aria-label="Main navigation">
        <a class="brand" href="index.html" aria-label="The Learning Log home">
          <span class="brand-mark" aria-hidden="true">L.</span>
          <span class="brand-text">The Learning Log<small>CS STUDENT JOURNEY</small></span>
        </a>
        <button class="nav-toggle" type="button" aria-label="Open navigation menu" aria-expanded="false" aria-controls="primary-navigation"><span aria-hidden="true">☰</span></button>
        <div class="nav-links" id="primary-navigation">
          ${links.map(([href, label]) => `<a href="${href}"${currentPage === href ? ' aria-current="page"' : ""}>${label}</a>`).join("")}
          <a class="nav-contact" href="contact.html"${currentPage === "contact.html" ? ' aria-current="page"' : ""}>Let’s talk <span aria-hidden="true">↗</span></a>
        </div>
      </nav>
    </header>`;

  const toggle = header.querySelector(".nav-toggle");
  const menu = header.querySelector(".nav-links");
  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
    menu.classList.toggle("is-open", !isOpen);
  });
  menu.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      menu.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open navigation menu");
    }
  });
}

if (footer) {
  footer.innerHTML = `
    <footer class="site-footer">
      <div class="footer-inner">
        <a class="footer-brand" href="index.html">The Learning Log <span>· a CS student journey</span></a>
        <div class="footer-links"><a href="journey.html">Journey</a><a href="ojt.html">OJT</a><a href="about.html">About</a><a href="contact.html">Contact</a></div>
        <p class="footer-copy">Made with curiosity, one lesson at a time. © <span data-year></span></p>
      </div>
    </footer>`;
  footer.querySelector("[data-year]").textContent = new Date().getFullYear();
}

const contactForm = document.querySelector('form[name="contact"]');
if (contactForm) {
  const status = contactForm.querySelector(".form-status");
  if (new URLSearchParams(window.location.search).has("submitted")) {
    status.textContent = "Thanks for your message! I’ll be in touch.";
  }
  contactForm.addEventListener("submit", (event) => {
    const isLocalPreview = window.location.protocol === "file:" ||
      window.location.hostname === "localhost" ||
      window.location.hostname === "127.0.0.1";
    if (isLocalPreview) {
      event.preventDefault();
      if (!contactForm.reportValidity()) return;
      status.textContent = "Your form is valid. Deploy on Netlify to receive submissions.";
      contactForm.reset();
    }
  });
}
