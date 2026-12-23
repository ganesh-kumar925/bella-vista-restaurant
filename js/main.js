/**
 * Bella Vista - Main Application Entry Point
 * Coordinates preloader, sticky header, active nav highlighting, mobile menu,
 * scroll reveal animations, toast notifications, About modal, and back-to-top.
 */

/**
 * Display a temporary toast notification at the bottom-left of the screen.
 * @param {string} message
 */
function showToast(message) {
  const container = document.getElementById("toast-container");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<i class="fa-solid fa-circle-check" aria-hidden="true"></i><span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(8px)";
    toast.style.transition = "opacity 0.25s ease, transform 0.25s ease";
    setTimeout(() => toast.remove(), 260);
  }, 2800);
}

/**
 * Hide preloader smoothly once DOM and initial assets are ready.
 */
function initPreloader() {
  const preloader = document.getElementById("preloader");
  if (!preloader) return;

  const hide = () => preloader.classList.add("loaded");
  if (document.readyState === "complete") {
    setTimeout(hide, 250);
  } else {
    window.addEventListener("load", () => setTimeout(hide, 250));
    // Fallback safeguard so preloader never blocks interaction
    setTimeout(hide, 1800);
  }
}

/**
 * Sticky header scroll state, back-to-top visibility, and active section nav link.
 */
function initNavigationAndScroll() {
  const header = document.getElementById("header");
  const backToTop = document.getElementById("back-to-top");
  const mobileBtn = document.getElementById("mobile-menu-btn");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = Array.from(document.querySelectorAll("main section[id]"));

  function closeMobileMenu() {
    navMenu?.classList.remove("open");
    mobileBtn?.classList.remove("open");
    mobileBtn?.setAttribute("aria-expanded", "false");
  }

  mobileBtn?.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    mobileBtn.classList.toggle("open", isOpen);
    mobileBtn.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
  });

  // Footer menu category links filter the Complete Menu automatically
  document.querySelectorAll("[data-footer-category]").forEach((link) => {
    link.addEventListener("click", () => {
      const category = link.dataset.footerCategory;
      if (category && typeof window.selectMenuCategory === "function") {
        window.selectMenuCategory(category);
      }
    });
  });

  function onScroll() {
    const scrollY = window.scrollY;
    header?.classList.toggle("scrolled", scrollY > 40);
    backToTop?.classList.toggle("visible", scrollY > 520);

    // Determine active section based on scroll position
    let currentId = "home";
    for (const section of sections) {
      const top = section.offsetTop - 140;
      if (scrollY >= top) {
        currentId = section.id;
      }
    }

    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      const matches =
        href === `#${currentId}` ||
        (currentId === "specials" && href === "#menu") ||
        (currentId === "chefs-special" && href === "#menu");
      link.classList.toggle("active", matches);
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  backToTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/**
 * Reveal elements smoothly as they enter the viewport.
 */
function initScrollReveal() {
  const revealEls = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("revealed"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
  );

  revealEls.forEach((el) => observer.observe(el));
}

/**
 * Initialize About "Learn More" Heritage Modal.
 */
function initAboutModal() {
  const openBtn = document.getElementById("learn-more-btn");
  const modal = document.getElementById("about-modal");
  const closeBtn = document.getElementById("about-modal-close");
  const menuLink = document.getElementById("about-modal-menu-link");

  if (!openBtn || !modal) return;

  function closeModal() {
    modal.classList.add("hidden");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  openBtn.addEventListener("click", () => {
    modal.classList.remove("hidden");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeBtn?.focus();
  });

  closeBtn?.addEventListener("click", closeModal);
  menuLink?.addEventListener("click", closeModal);
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.classList.contains("hidden")) {
      closeModal();
    }
  });
}

window.showToast = showToast;

document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  initPreloader();
  initNavigationAndScroll();
  initScrollReveal();
  initAboutModal();

  window.initMenuModule?.();
  window.initCartModule?.();
  window.initFormsModule?.();
  window.initGalleryLightbox?.();
});
