/**
 * ============================================================================
 * SEVEN-PAGE INTERACTIVE MENU FLIPBOOK
 * ============================================================================
 * Renders the 7 original menu pages from window.AFTERTASTE_DATA.menu.
 * Supports 3D page-turn animations, clickable page corners, pointer/touch
 * swipe, keyboard navigation, thumbnail strip, and high-res zoom lightbox.
 */

window.AftertasteFlipbook = (function () {
  function init() {
    const data = window.AFTERTASTE_DATA && window.AFTERTASTE_DATA.menu;
    if (!data || !data.pages || !data.pages.length) return;

    const pages = data.pages;
    let currentIndex = 0;
    let isAnimating = false;

    const bookEl = document.getElementById("flipbook-book");
    const countEl = document.getElementById("flipbook-count");
    const titleEl = document.getElementById("flipbook-page-title");
    const prevBtn = document.getElementById("flipbook-prev");
    const nextBtn = document.getElementById("flipbook-next");
    const cornerNextBtn = document.getElementById("flipbook-corner-next");
    const cornerPrevBtn = document.getElementById("flipbook-corner-prev");
    const zoomBtn = document.getElementById("flipbook-zoom");
    const thumbsEl = document.getElementById("flipbook-thumbs");

    // Lightbox elements
    const modal = document.getElementById("media-modal");
    const modalImg = document.getElementById("media-modal-img");
    const modalCaption = document.getElementById("media-modal-caption");
    const modalPrev = document.getElementById("media-modal-prev");
    const modalNext = document.getElementById("media-modal-next");

    if (!bookEl || !thumbsEl) return;

    let modalMode = "menu"; // "menu" | "gallery"

    function pad(num) {
      return String(num).padStart(2, "0");
    }

    function createSheet(page) {
      const sheet = document.createElement("div");
      sheet.className = "flipbook-sheet";
      const img = document.createElement("img");
      img.src = page.image;
      img.alt = page.alt;
      img.loading = page.pageNumber <= 2 ? "eager" : "lazy";
      sheet.appendChild(img);
      return sheet;
    }

    function updateMeta() {
      const active = pages[currentIndex];
      if (countEl) countEl.textContent = `${pad(currentIndex + 1)} / ${pad(pages.length)}`;
      if (titleEl) titleEl.textContent = active.title;

      if (prevBtn) prevBtn.disabled = currentIndex === 0;
      if (nextBtn) nextBtn.disabled = currentIndex === pages.length - 1;
      if (cornerPrevBtn) cornerPrevBtn.hidden = currentIndex === 0;
      if (cornerNextBtn) cornerNextBtn.hidden = currentIndex === pages.length - 1;

      thumbsEl.querySelectorAll(".flipbook-thumb").forEach((btn, idx) => {
        btn.classList.toggle("is-active", idx === currentIndex);
        btn.setAttribute("aria-current", idx === currentIndex ? "page" : "false");
      });
    }

    function renderInitial() {
      bookEl.querySelectorAll(".flipbook-sheet").forEach((el) => el.remove());
      const sheet = createSheet(pages[currentIndex]);
      bookEl.prepend(sheet);
      updateMeta();
    }

    function turnTo(targetIndex) {
      if (
        isAnimating ||
        targetIndex === currentIndex ||
        targetIndex < 0 ||
        targetIndex >= pages.length
      ) {
        return;
      }

      isAnimating = true;
      const direction = targetIndex > currentIndex ? "next" : "prev";
      const existingSheet = bookEl.querySelector(".flipbook-sheet");
      const nextSheet = createSheet(pages[targetIndex]);

      if (direction === "next") {
        // Put target underneath, animate current sheet flipping left
        bookEl.insertBefore(nextSheet, existingSheet);
        if (existingSheet) {
          existingSheet.classList.add("is-turning-next");
          existingSheet.addEventListener(
            "animationend",
            () => {
              existingSheet.remove();
              isAnimating = false;
            },
            { once: true }
          );
        } else {
          isAnimating = false;
        }
      } else {
        // Bring previous sheet from left back onto stack
        nextSheet.classList.add("is-turning-prev");
        bookEl.appendChild(nextSheet);
        nextSheet.addEventListener(
          "animationend",
          () => {
            nextSheet.classList.remove("is-turning-prev");
            if (existingSheet) existingSheet.remove();
            isAnimating = false;
          },
          { once: true }
        );
      }

      // Safety fallback in case reduced-motion disables animationend
      setTimeout(() => {
        if (isAnimating) {
          renderInitial();
          isAnimating = false;
        }
      }, 680);

      currentIndex = targetIndex;
      updateMeta();
    }

    // Build 7-page thumbnail strip
    thumbsEl.innerHTML = "";
    pages.forEach((page, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "flipbook-thumb";
      btn.setAttribute("aria-label", `Jump to page ${page.code}: ${page.title}`);

      const img = document.createElement("img");
      img.src = page.image;
      img.alt = "";
      img.loading = "lazy";

      const label = document.createElement("span");
      label.textContent = `${page.code}`;

      btn.appendChild(img);
      btn.appendChild(label);
      btn.addEventListener("click", () => turnTo(idx));
      thumbsEl.appendChild(btn);
    });

    // Button & corner handlers
    if (prevBtn) prevBtn.addEventListener("click", () => turnTo(currentIndex - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => turnTo(currentIndex + 1));
    if (cornerPrevBtn) cornerPrevBtn.addEventListener("click", () => turnTo(currentIndex - 1));
    if (cornerNextBtn) cornerNextBtn.addEventListener("click", () => turnTo(currentIndex + 1));

    // Swipe / Drag on the book itself
    let pointerStartX = null;
    let pointerStartY = null;

    bookEl.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button")) return;
      pointerStartX = e.clientX;
      pointerStartY = e.clientY;
    });

    bookEl.addEventListener("pointerup", (e) => {
      if (pointerStartX === null) return;
      const dx = e.clientX - pointerStartX;
      const dy = e.clientY - pointerStartY;
      pointerStartX = null;
      pointerStartY = null;

      if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) turnTo(currentIndex + 1);
        else turnTo(currentIndex - 1);
      }
    });

    // Keyboard Left/Right inside flipbook container
    bookEl.setAttribute("tabindex", "0");
    bookEl.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        turnTo(currentIndex + 1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        turnTo(currentIndex - 1);
      }
    });

    // Enlarge / Zoom Lightbox
    function openMenuModal() {
      if (!modal || !modalImg || !modalCaption) return;
      modalMode = "menu";
      modal.dataset.mode = "menu";
      syncMenuModal();
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }

    function syncMenuModal() {
      const p = pages[currentIndex];
      modalImg.src = p.image;
      modalImg.alt = p.alt;
      modalCaption.textContent = `${p.code} / ${pad(pages.length)} — ${p.title}`;
    }

    if (zoomBtn) zoomBtn.addEventListener("click", openMenuModal);

    if (modalPrev) {
      modalPrev.addEventListener("click", () => {
        if (modal.dataset.mode !== "menu") return;
        const target = currentIndex > 0 ? currentIndex - 1 : pages.length - 1;
        currentIndex = target;
        renderInitial();
        syncMenuModal();
      });
    }

    if (modalNext) {
      modalNext.addEventListener("click", () => {
        if (modal.dataset.mode !== "menu") return;
        const target = currentIndex < pages.length - 1 ? currentIndex + 1 : 0;
        currentIndex = target;
        renderInitial();
        syncMenuModal();
      });
    }

    renderInitial();
  }

  return { init };
})();
