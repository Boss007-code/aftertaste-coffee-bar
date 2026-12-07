/**
 * ============================================================================
 * REVIEWS MEMORY WALL ("A little love left behind.")
 * ============================================================================
 * Renders sticky-note cards from window.AFTERTASTE_DATA.reviews.
 * Supports pagination, hover curl/lift, and click-to-expand reading modal.
 */

window.AftertasteReviewsWall = (function () {
  function init() {
    const data = window.AFTERTASTE_DATA && window.AFTERTASTE_DATA.reviews;
    if (!data || !data.notes) return;

    const notes = data.notes;
    const perPage = 6;
    let currentPage = 0;
    let selectedNoteIdx = 0;

    const wallEl = document.getElementById("memory-wall");
    const noticeEl = document.getElementById("reviews-notice");
    const paginationEl = document.getElementById("reviews-pagination");
    const prevPageBtn = document.getElementById("reviews-prev");
    const nextPageBtn = document.getElementById("reviews-next");
    const pageIndicator = document.getElementById("reviews-page-indicator");

    // Note Modal
    const noteModal = document.getElementById("note-modal");
    const noteModalCard = document.getElementById("note-modal-card");
    const noteModalBadge = document.getElementById("note-modal-badge");
    const noteModalText = document.getElementById("note-modal-text");
    const noteModalAuthor = document.getElementById("note-modal-author");
    const noteModalPrev = document.getElementById("note-modal-prev");
    const noteModalNext = document.getElementById("note-modal-next");
    const noteModalClose = document.getElementById("note-modal-close");

    if (!wallEl) return;

    const hasOnlyPlaceholders = notes.every((n) => n.isPlaceholder);
    if (noticeEl) {
      noticeEl.hidden = !hasOnlyPlaceholders;
      noticeEl.textContent = data.placeholderNotice;
    }

    const totalPages = Math.max(1, Math.ceil(notes.length / perPage));

    function renderWall() {
      wallEl.innerHTML = "";
      const start = currentPage * perPage;
      const slice = notes.slice(start, start + perPage);

      slice.forEach((note, localIdx) => {
        const globalIdx = start + localIdx;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "sticky-note";
        btn.dataset.palette = note.palette || "yellow";
        btn.style.setProperty("--note-tilt", `${note.tilt || 0}deg`);
        btn.style.setProperty("--pin-color", note.pinColor || "#C87558");
        btn.setAttribute("aria-label", `Open memory note: ${note.authorLabel}`);

        const pin = document.createElement("span");
        pin.className = "sticky-note__pin";
        pin.setAttribute("aria-hidden", "true");

        const badge = document.createElement("span");
        badge.className = "sticky-note__badge";
        badge.textContent = note.isPlaceholder ? "Editable Placeholder" : "Guest Memory";

        const quote = document.createElement("p");
        quote.className = "sticky-note__quote";
        quote.textContent = note.shortNote;

        const meta = document.createElement("div");
        meta.className = "sticky-note__meta";
        const author = document.createElement("span");
        author.textContent = note.authorLabel;
        const actionHint = document.createElement("span");
        actionHint.textContent = "Read note →";

        meta.appendChild(author);
        meta.appendChild(actionHint);

        btn.appendChild(pin);
        btn.appendChild(badge);
        btn.appendChild(quote);
        btn.appendChild(meta);

        btn.addEventListener("click", () => openNoteModal(globalIdx));
        wallEl.appendChild(btn);
      });

      if (paginationEl) {
        paginationEl.hidden = totalPages <= 1;
        if (pageIndicator) pageIndicator.textContent = `Page ${currentPage + 1} of ${totalPages}`;
        if (prevPageBtn) prevPageBtn.disabled = currentPage === 0;
        if (nextPageBtn) nextPageBtn.disabled = currentPage === totalPages - 1;
      }
    }

    function syncModal() {
      const note = notes[selectedNoteIdx];
      if (!note || !noteModalCard) return;

      noteModalCard.dataset.palette = note.palette || "cream";
      if (noteModalBadge) {
        noteModalBadge.textContent = note.isPlaceholder
          ? "Editable Placeholder · Ready for Verified Guest Review"
          : "Verified Guest Memory";
      }
      if (noteModalText) noteModalText.textContent = note.fullNote || note.shortNote;
      if (noteModalAuthor) {
        noteModalAuthor.textContent = `${note.authorLabel}${note.dateLabel ? ` · ${note.dateLabel}` : ""}`;
      }
    }

    function openNoteModal(idx) {
      if (!noteModal) return;
      selectedNoteIdx = idx;
      syncModal();
      noteModal.classList.add("is-open");
      noteModal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      if (noteModalClose) noteModalClose.focus();
    }

    function closeNoteModal() {
      if (!noteModal) return;
      noteModal.classList.remove("is-open");
      noteModal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    if (prevPageBtn) {
      prevPageBtn.addEventListener("click", () => {
        if (currentPage > 0) {
          currentPage--;
          renderWall();
        }
      });
    }

    if (nextPageBtn) {
      nextPageBtn.addEventListener("click", () => {
        if (currentPage < totalPages - 1) {
          currentPage++;
          renderWall();
        }
      });
    }

    if (noteModalPrev) {
      noteModalPrev.addEventListener("click", () => {
        selectedNoteIdx = (selectedNoteIdx - 1 + notes.length) % notes.length;
        syncModal();
      });
    }

    if (noteModalNext) {
      noteModalNext.addEventListener("click", () => {
        selectedNoteIdx = (selectedNoteIdx + 1) % notes.length;
        syncModal();
      });
    }

    if (noteModalClose) noteModalClose.addEventListener("click", closeNoteModal);
    if (noteModal) {
      noteModal.addEventListener("click", (e) => {
        if (e.target === noteModal) closeNoteModal();
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && noteModal && noteModal.classList.contains("is-open")) {
        closeNoteModal();
      }
    });

    renderWall();
  }

  return { init };
})();
