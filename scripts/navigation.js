/**
 * ============================================================================
 * NAVIGATION, SCROLL CHOREOGRAPHY & BOTANICAL EDITORIAL DRAWER
 * ============================================================================
 */

window.AftertasteNav = (function () {
  function init() {
    initScrollReveals();
    initSectionObserver();
    initEditorialDrawer();
  }

  function initScrollReveals() {
    const revealEls = document.querySelectorAll("[data-reveal]");
    if (!revealEls.length) return;

    if (!("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  function initSectionObserver() {
    const sections = [
      { id: "space", label: "01 — THE SPACE" },
      { id: "story", label: "02 — OUR STORY" },
      { id: "menu", label: "03 — THE MENU" },
      { id: "gallery", label: "04 — THE GALLERY" },
      { id: "reviews", label: "05 — REVIEWS" },
      { id: "visit", label: "VISIT & CONTACT" }
    ];

    const activeBadge = document.getElementById("nav-active-label");
    const navLinks = document.querySelectorAll("[data-nav-target]");

    function setActive(sectionId) {
      const match = sections.find((s) => s.id === sectionId);
      if (activeBadge && match) {
        activeBadge.textContent = match.label;
      }
      navLinks.forEach((link) => {
        link.classList.toggle("is-active", link.dataset.navTarget === sectionId);
      });
    }

    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { threshold: 0.28, rootMargin: "-15% 0px -45% 0px" }
    );

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
  }

  function initEditorialDrawer() {
    const drawer = document.getElementById("editorial-drawer");
    const openBtn = document.getElementById("open-drawer-btn");
    const closeBtn = document.getElementById("close-drawer-btn");
    if (!drawer || !openBtn || !closeBtn) return;

    let lastFocused = null;

    function openDrawer() {
      lastFocused = document.activeElement;
      drawer.classList.add("is-open");
      drawer.setAttribute("aria-hidden", "false");
      openBtn.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
      closeBtn.focus();
    }

    function closeDrawer() {
      drawer.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
      openBtn.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
    }

    openBtn.addEventListener("click", openDrawer);
    closeBtn.addEventListener("click", closeDrawer);

    drawer.addEventListener("click", (e) => {
      if (e.target === drawer) closeDrawer();
    });

    drawer.querySelectorAll("a[href^='#']").forEach((link) => {
      link.addEventListener("click", () => {
        closeDrawer();
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) {
        closeDrawer();
      }
    });
  }

  return { init };
})();
