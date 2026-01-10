// /script.js

(() => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // -----------------------------
  // Mobile nav toggle
  // -----------------------------
  const toggleBtn = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector("[data-nav-links]");

  if (toggleBtn && navLinks) {
    toggleBtn.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("is-open");
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
    });

    // Close menu when a link is clicked (mobile)
    navLinks.addEventListener("click", (e) => {
      const target = e.target;
      if (target instanceof HTMLAnchorElement) {
        navLinks.classList.remove("is-open");
        toggleBtn.setAttribute("aria-expanded", "false");
      }
    });

    // Close menu on escape
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        navLinks.classList.remove("is-open");
        toggleBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  // ----------------------------------------
  // Smooth scroll with sticky header offset
  // ----------------------------------------
  const header = document.querySelector(".site-header");
  const headerOffset = () => (header ? header.getBoundingClientRect().height : 0);

  document.querySelectorAll("[data-scroll]").forEach((link) => {
    link.addEventListener("click", (e) => {
      const a = e.currentTarget;
      if (!(a instanceof HTMLAnchorElement)) return;

      const href = a.getAttribute("href") || "";
      if (!href.startsWith("#")) return;

      const id = href.slice(1);
      const target = id ? document.getElementById(id) : document.body;
      if (!target) return;

      e.preventDefault();

      const y =
        window.scrollY + target.getBoundingClientRect().top - headerOffset() - 12;

      window.scrollTo({
        top: Math.max(0, y),
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });

      // Move focus for accessibility if this is not the logo (keeps keyboard users oriented)
      if (id) {
        target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      }
    });
  });

  // ------------
  // Footer year
  // ------------

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

// ----------------------------------------
// Instagram carousel (scroll-snap)
// - Swipe/trackpad scroll works naturally
// - Buttons and dots scroll to slides
// ----------------------------------------

const carousel = document.querySelector("[data-carousel]");
if (carousel) {
  const viewport = carousel.querySelector(".carousel-viewport");
  const track = carousel.querySelector("[data-track]");
  const prevBtn = carousel.querySelector("[data-prev]");
  const nextBtn = carousel.querySelector("[data-next]");
  const dotsWrap = carousel.querySelector("[data-dots]");

  if (!viewport || !track || !prevBtn || !nextBtn || !dotsWrap) return;

  const slides = Array.from(track.children);
  let index = 0;

  // Build dots
  dotsWrap.innerHTML = "";
  const dots = slides.map((_, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "dot-btn interactive";
    btn.setAttribute("aria-label", `Go to slide ${i + 1}`);
    btn.addEventListener("click", () => goTo(i));
    dotsWrap.appendChild(btn);
    return btn;
  });

  const clamp = (n) => Math.max(0, Math.min(slides.length - 1, n));

  const goTo = (i) => {
    index = clamp(i);
    const target = slides[index];
    viewport.scrollTo({
      left: target.offsetLeft - track.offsetLeft,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
    updateUI();
  };

window.addEventListener("load", () => {
  window.instgrm?.Embeds?.process?.();
  setTimeout(() => window.instgrm?.Embeds?.process?.(), 500);
});

  const updateUI = () => {
    dots.forEach((d, i) => d.setAttribute("aria-current", String(i === index)));
    prevBtn.disabled = index === 0;
    nextBtn.disabled = index === slides.length - 1;
  };

  // Update index based on scroll position (so dots stay accurate)
  const syncIndexFromScroll = () => {
    const x = viewport.scrollLeft + 4;
    let best = 0;
    let bestDist = Infinity;

    slides.forEach((slide, i) => {
      const left = slide.offsetLeft - track.offsetLeft;
      const dist = Math.abs(left - x);
      if (dist < bestDist) {
        bestDist = dist;
        best = i;
      }
    });

    index = best;
    updateUI();
  };

  prevBtn.addEventListener("click", () => goTo(index - 1));
  nextBtn.addEventListener("click", () => goTo(index + 1));

  viewport.addEventListener("scroll", () => {
    // debounce
    window.clearTimeout(viewport._t);
    viewport._t = window.setTimeout(syncIndexFromScroll, 60);
  });

  // Keyboard support when viewport is focused
  viewport.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") goTo(index - 1);
    if (e.key === "ArrowRight") goTo(index + 1);
  });

  // Init
  updateUI();
  syncIndexFromScroll();
}

  // -----------------------------
  // Contact form: mailto handler
  // -----------------------------

  const form = document.getElementById("contactForm");
  const note = document.getElementById("formNote");

if (form) {
  form.addEventListener("submit", (e) => {
    // If the form has an action (ex: Formspree), submit normally.
    // Do NOT preventDefault.
    const action = form.getAttribute("action");
    if (action && action.trim() !== "") {
      if (note) note.textContent = "Sending…";
      return;
    }

    // Otherwise fall back to mailto mode (no backend)
    e.preventDefault();

    const fd = new FormData(form);
    const name = String(fd.get("name") || "").trim();
    const email = String(fd.get("email") || "").trim();
    const date = String(fd.get("date") || "").trim();
    const message = String(fd.get("message") || "").trim();

    if (!name || !email || !message) {
      if (note) note.textContent = "Please fill in name, email, and message.";
      return;
    }

    const to = "EmilyArtsHarpist@gmail.com"; // TODO: swap to Emily's email
    const subject = encodeURIComponent("Harp performance inquiry");
    const lines = [
      `Name: ${name}`,
      `Email: ${email}`,
      date ? `Event date: ${date}` : "Event date: (not provided)",
      "",
      message,
    ];
    const body = encodeURIComponent(lines.join("\n"));

    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;

    if (note) note.textContent = "Opening your email app…";
    form.reset();
  });
}


window.addEventListener("load", () => {
  window.instgrm?.Embeds?.process?.();
  setTimeout(() => window.instgrm?.Embeds?.process?.(), 800);
});

})();
