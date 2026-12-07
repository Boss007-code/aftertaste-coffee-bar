/**
 * ============================================================================
 * THIRTEEN-SLOT INTERACTIVE STACKED PHOTO DECK
 * ============================================================================
 * Driven completely by window.AFTERTASTE_DATA.gallery.photos.
 * Supports pointer drag-follow with natural tilt, swipe gestures, throw-away
 * release physics, prev/next/shuffle controls, day/night filtering, and
 * a 01 / 13 progress indicator.
 */

window.AftertastePhotoDeck = (function () {
  function init() {
    const galleryData = window.AFTERTASTE_DATA && window.AFTERTASTE_DATA.gallery;
    if (!galleryData || !galleryData.photos || !galleryData.photos.length) return;

    const allPhotos = [...galleryData.photos].sort((a, b) => a.order - b.order);
    let activePhotos = [...allPhotos];
    let activeIndex = 0;

    const deckEl = document.getElementById("photo-deck");
    const counterEl = document.getElementById("gallery-counter");
    const badgeEl = document.getElementById("gallery-category-badge");
    const captionEl = document.getElementById("gallery-caption-text");
    const progressEl = document.getElementById("gallery-progress-fill");
    const prevBtn = document.getElementById("gallery-prev");
    const nextBtn = document.getElementById("gallery-next");
    const shuffleBtn = document.getElementById("gallery-shuffle");
    const enlargeBtn = document.getElementById("gallery-enlarge");
    const filterBtns = document.querySelectorAll(".gallery-filter-btn");

    // Shared media lightbox
    const modal = document.getElementById("media-modal");
    const modalImg = document.getElementById("media-modal-img");
    const modalCaption = document.getElementById("media-modal-caption");
    const modalPrev = document.getElementById("media-modal-prev");
    const modalNext = document.getElementById("media-modal-next");

    if (!deckEl) return;

    const STACK_ANGLES = [0, -3.2, 2.8, -1.6];

    function pad(n) {
      return String(n).padStart(2, "0");
    }

    function updateReadout() {
      const current = activePhotos[activeIndex];
      const total = activePhotos.length;
      if (!current) return;

      if (counterEl) counterEl.textContent = `${pad(activeIndex + 1)} / ${pad(total)}`;
      if (captionEl) captionEl.textContent = current.caption || current.alt;
      if (badgeEl) {
        badgeEl.textContent = current.category === "night" ? "After Dusk" : "Daylight";
        badgeEl.dataset.cat = current.category || "day";
      }
      if (progressEl) {
        const pct = ((activeIndex + 1) / total) * 100;
        progressEl.style.width = `${pct}%`;
      }
    }

    function renderDeck() {
      deckEl.innerHTML = "";
      const visibleCount = Math.min(4, activePhotos.length);

      // Render back-to-front so top card sits on top in DOM stacking
      for (let offset = visibleCount - 1; offset >= 0; offset--) {
        const photoIdx = (activeIndex + offset) % activePhotos.length;
        const item = activePhotos[photoIdx];

        const card = document.createElement("article");
        card.className = "deck-card";
        card.dataset.offset = String(offset);

        const angle = offset === 0 ? 0 : STACK_ANGLES[offset % STACK_ANGLES.length];
        const translateY = offset * 10;
        const translateX = offset === 1 ? -6 : offset === 2 ? 7 : 0;
        const scale = 1 - offset * 0.042;
        const opacity = offset === 3 ? 0.68 : 1;

        card.style.transform = `translate3d(${translateX}px, ${translateY}px, 0) scale(${scale}) rotate(${angle}deg)`;
        card.style.opacity = String(opacity);
        card.style.zIndex = String(10 - offset);

        const mediaWrap = document.createElement("div");
        mediaWrap.className = "deck-card__media";
        const img = document.createElement("img");
        img.src = item.image;
        img.alt = item.alt;
        img.loading = offset <= 1 ? "eager" : "lazy";
        mediaWrap.appendChild(img);

        const footer = document.createElement("div");
        footer.className = "deck-card__footer";
        const idLabel = document.createElement("span");
        idLabel.textContent = item.id;
        const catLabel = document.createElement("span");
        catLabel.textContent = item.category === "night" ? "Lantern Hour" : "Daylight";
        footer.appendChild(idLabel);
        footer.appendChild(catLabel);

        card.appendChild(mediaWrap);
        card.appendChild(footer);

        if (offset === 0) {
          attachDragHandlers(card);
        } else {
          card.style.pointerEvents = "none";
        }

        deckEl.appendChild(card);
      }

      updateReadout();
    }

    function stepDeck(direction) {
      const topCard = deckEl.querySelector('.deck-card[data-offset="0"]');
      if (!topCard) return;

      const throwX = direction > 0 ? -420 : 420;
      const throwRot = direction > 0 ? -16 : 16;

      topCard.style.transition = "transform 340ms cubic-bezier(0.16, 1, 0.3, 1), opacity 280ms ease";
      topCard.style.transform = `translate3d(${throwX}px, 24px, 0) rotate(${throwRot}deg)`;
      topCard.style.opacity = "0";

      setTimeout(() => {
        if (direction > 0) {
          activeIndex = (activeIndex + 1) % activePhotos.length;
        } else {
          activeIndex = (activeIndex - 1 + activePhotos.length) % activePhotos.length;
        }
        renderDeck();
      }, 240);
    }

    function attachDragHandlers(card) {
      let startX = 0;
      let startY = 0;
      let dx = 0;
      let dy = 0;
      let dragging = false;

      card.addEventListener("pointerdown", (e) => {
        if (e.button !== 0 && e.pointerType === "mouse") return;
        dragging = true;
        startX = e.clientX;
        startY = e.clientY;
        dx = 0;
        dy = 0;
        card.classList.add("is-dragging");
        card.setPointerCapture(e.pointerId);
      });

      card.addEventListener("pointermove", (e) => {
        if (!dragging) return;
        dx = e.clientX - startX;
        dy = (e.clientY - startY) * 0.25;
        const rot = dx * 0.045;
        card.style.transform = `translate3d(${dx}px, ${dy}px, 0) rotate(${rot}deg) scale(1.02)`;
      });

      function finishDrag(e) {
        if (!dragging) return;
        dragging = false;
        card.classList.remove("is-dragging");
        if (card.hasPointerCapture(e.pointerId)) {
          card.releasePointerCapture(e.pointerId);
        }

        const threshold = 95;
        if (Math.abs(dx) >= threshold) {
          const dir = dx < 0 ? 1 : -1;
          const flyOutX = dx < 0 ? -480 : 480;
          card.style.transition = "transform 320ms cubic-bezier(0.16, 1, 0.3, 1), opacity 260ms ease";
          card.style.transform = `translate3d(${flyOutX}px, ${dy + 20}px, 0) rotate(${dx * 0.06}deg)`;
          card.style.opacity = "0";
          setTimeout(() => {
            activeIndex = (activeIndex + (dir > 0 ? 1 : activePhotos.length - 1)) % activePhotos.length;
            renderDeck();
          }, 220);
        } else {
          // Spring back into place
          card.style.transform = "translate3d(0, 0, 0) rotate(0deg) scale(1)";
        }
      }

      card.addEventListener("pointerup", finishDrag);
      card.addEventListener("pointercancel", finishDrag);
    }

    // Controls
    if (prevBtn) prevBtn.addEventListener("click", () => stepDeck(-1));
    if (nextBtn) nextBtn.addEventListener("click", () => stepDeck(1));

    if (shuffleBtn) {
      shuffleBtn.addEventListener("click", () => {
        const nextIdx = (activeIndex + Math.floor(Math.random() * (activePhotos.length - 1)) + 1) % activePhotos.length;
        activeIndex = nextIdx;
        renderDeck();
      });
    }

    // Filter buttons (All 13 / Daylight / After Dusk)
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.dataset.filter;
        filterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));

        if (filter === "all") {
          activePhotos = [...allPhotos];
        } else {
          activePhotos = allPhotos.filter((p) => p.category === filter);
        }
        activeIndex = 0;
        renderDeck();
      });
    });

    // Keyboard arrows on deck stage
    deckEl.setAttribute("tabindex", "0");
    deckEl.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        stepDeck(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        stepDeck(-1);
      }
    });

    // Lightbox view for current photo
    function syncGalleryModal() {
      const current = activePhotos[activeIndex];
      if (!current || !modalImg || !modalCaption) return;
      modalImg.src = current.image;
      modalImg.alt = current.alt;
      modalCaption.textContent = `${pad(activeIndex + 1)} / ${pad(activePhotos.length)} — ${current.caption}`;
    }

    if (enlargeBtn && modal) {
      enlargeBtn.addEventListener("click", () => {
        modal.dataset.mode = "gallery";
        syncGalleryModal();
        modal.classList.add("is-open");
        modal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
      });
    }

    if (modalPrev) {
      modalPrev.addEventListener("click", () => {
        if (modal.dataset.mode !== "gallery") return;
        activeIndex = (activeIndex - 1 + activePhotos.length) % activePhotos.length;
        renderDeck();
        syncGalleryModal();
      });
    }

    if (modalNext) {
      modalNext.addEventListener("click", () => {
        if (modal.dataset.mode !== "gallery") return;
        activeIndex = (activeIndex + 1) % activePhotos.length;
        renderDeck();
        syncGalleryModal();
      });
    }

    renderDeck();
  }

  return { init };
})();
