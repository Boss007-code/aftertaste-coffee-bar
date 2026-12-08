/**
 * ============================================================================
 * AFTERTASTE COFFEE BAR — MAIN APPLICATION ENTRY
 * ============================================================================
 * Hydrates Section 01 (The Space), Section 02 (Our Story), Shared Media Modal,
 * Hero Video fallback, and boots all interactive modules.
 */

(function () {
  function hydrateSpace() {
    const space = window.AFTERTASTE_DATA && window.AFTERTASTE_DATA.space;
    if (!space) return;

    const eyebrow = document.getElementById("space-eyebrow");
    const headline = document.getElementById("space-headline");
    const paragraphsEl = document.getElementById("space-paragraphs");
    const pillarsEl = document.getElementById("space-pillars");
    const tabsEl = document.getElementById("space-tabs");
    const mediaEl = document.getElementById("space-frame-media");
    const capTitleEl = document.getElementById("space-caption-title");
    const capDescEl = document.getElementById("space-caption-desc");

    if (eyebrow) eyebrow.textContent = space.eyebrow;
    if (headline) headline.textContent = space.headline;

    if (paragraphsEl) {
      paragraphsEl.innerHTML = "";
      space.paragraphs.forEach((text) => {
        const p = document.createElement("p");
        p.textContent = text;
        paragraphsEl.appendChild(p);
      });
    }

    if (pillarsEl) {
      pillarsEl.innerHTML = "";
      space.pillars.forEach((item) => {
        const card = document.createElement("div");
        card.className = "space-pillar";
        const h3 = document.createElement("h3");
        h3.textContent = item.title;
        const p = document.createElement("p");
        p.textContent = item.detail;
        card.appendChild(h3);
        card.appendChild(p);
        pillarsEl.appendChild(card);
      });
    }

    if (tabsEl && mediaEl && space.atmospheres.length) {
      tabsEl.innerHTML = "";
      mediaEl.innerHTML = "";

      space.atmospheres.forEach((atm, idx) => {
        const tab = document.createElement("button");
        tab.type = "button";
        tab.className = "space-tab" + (idx === 0 ? " is-active" : "");
        tab.textContent = atm.tag;
        tab.setAttribute("aria-pressed", idx === 0 ? "true" : "false");

        const img = document.createElement("img");
        img.src = atm.image;
        img.alt = atm.alt;
        img.className = "space-frame__img" + (idx === 0 ? " is-active" : "");
        img.loading = idx === 0 ? "eager" : "lazy";
        mediaEl.appendChild(img);

        tab.addEventListener("click", () => {
          tabsEl.querySelectorAll(".space-tab").forEach((b, bIdx) => {
            b.classList.toggle("is-active", bIdx === idx);
            b.setAttribute("aria-pressed", bIdx === idx ? "true" : "false");
          });
          mediaEl.querySelectorAll(".space-frame__img").forEach((im, imIdx) => {
            im.classList.toggle("is-active", imIdx === idx);
          });
          if (capTitleEl) capTitleEl.textContent = atm.title;
          if (capDescEl) capDescEl.textContent = atm.description;
        });

        tabsEl.appendChild(tab);
      });

      if (capTitleEl) capTitleEl.textContent = space.atmospheres[0].title;
      if (capDescEl) capDescEl.textContent = space.atmospheres[0].description;
    }
  }

  function hydrateStory() {
    const story = window.AFTERTASTE_DATA && window.AFTERTASTE_DATA.story;
    if (!story) return;

    const eyebrow = document.getElementById("story-eyebrow");
    const headline = document.getElementById("story-headline");
    const portraitImg = document.getElementById("story-portrait-img");
    const portraitCap = document.getElementById("story-portrait-caption");
    const mantraEl = document.getElementById("story-mantra-quote");
    const chaptersEl = document.getElementById("story-chapters");

    if (eyebrow) eyebrow.textContent = story.eyebrow;
    if (headline) headline.textContent = story.headline;
    if (portraitImg && story.portrait) {
      portraitImg.src = story.portrait.image;
      portraitImg.alt = story.portrait.alt;
    }
    if (portraitCap && story.portrait) portraitCap.textContent = story.portrait.caption;
    if (mantraEl) mantraEl.textContent = `“${story.closingMantra}”`;

    if (chaptersEl) {
      chaptersEl.innerHTML = "";
      story.chapters.forEach((chap) => {
        const article = document.createElement("article");
        article.className = "story-chapter";
        article.setAttribute("data-reveal", "");

        const label = document.createElement("span");
        label.className = "story-chapter__label";
        label.textContent = chap.label;

        const p = document.createElement("p");
        p.className = "story-chapter__text";
        p.textContent = chap.text;

        article.appendChild(label);
        article.appendChild(p);
        chaptersEl.appendChild(article);
      });
    }
  }

  function initSharedMediaModal() {
    const modal = document.getElementById("media-modal");
    const closeBtn = document.getElementById("media-modal-close");
    if (!modal || !closeBtn) return;

    function close() {
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    closeBtn.addEventListener("click", close);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) close();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("is-open")) close();
    });
  }

  function initHeroVideo() {
    const video = document.getElementById("hero-video");
    if (!video) return;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        // Browser blocked autoplay or reduced-power mode; poster image remains gracefully visible
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    hydrateSpace();
    hydrateStory();
    initSharedMediaModal();
    initHeroVideo();

    if (window.AftertasteBusiness) window.AftertasteBusiness.init();
    if (window.AftertasteFlipbook) window.AftertasteFlipbook.init();
    if (window.AftertastePhotoDeck) window.AftertastePhotoDeck.init();
    if (window.AftertasteReviewsWall) window.AftertasteReviewsWall.init();
    if (window.AftertasteLoyalty) window.AftertasteLoyalty.init();
    if (window.AftertasteNav) window.AftertasteNav.init();
  });
})();
