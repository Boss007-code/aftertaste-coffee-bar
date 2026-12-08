/**
 * ============================================================================
 * ONGOING LOYALTY OFFER INTERACTIVE STAMP CARD ("The Eleventh Pour")
 * ============================================================================
 */

window.AftertasteLoyalty = (function () {
  function init() {
    const data = window.AFTERTASTE_DATA && window.AFTERTASTE_DATA.loyalty;
    if (!data) return;

    const pillEl = document.getElementById("loyalty-pill");
    const line1El = document.getElementById("loyalty-title-1");
    const line2El = document.getElementById("loyalty-title-2");
    const descEl = document.getElementById("loyalty-description");
    const helperEl = document.getElementById("loyalty-helper");
    const eyebrowEl = document.getElementById("loyalty-card-eyebrow");
    const cardTitleEl = document.getElementById("loyalty-card-title");
    const statusEl = document.getElementById("loyalty-status-pill");
    const gridEl = document.getElementById("loyalty-stamp-grid");
    const footerMsgEl = document.getElementById("loyalty-footer-msg");
    const resetBtn = document.getElementById("loyalty-reset-btn");

    if (!gridEl) return;

    if (pillEl) pillEl.textContent = data.pill;
    if (line1El) line1El.textContent = data.titleLine1;
    if (line2El) line2El.textContent = data.titleLine2;
    if (descEl) descEl.textContent = data.description;
    if (helperEl) helperEl.textContent = data.helperText;
    if (eyebrowEl) eyebrowEl.textContent = data.cardEyebrow;
    if (cardTitleEl) cardTitleEl.textContent = data.cardTitle;

    const total = data.totalStamps || 10;
    let collected = typeof data.initialStamps === "number" ? data.initialStamps : 1;

    const deerSvg = `
      <svg class="stamp-tile__deer" viewBox="0 0 36 32" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M18 28l-3-7 3-3 3 3-3 7z" fill="currentColor" stroke="none"/>
        <path d="M15.5 18.5C11 16 7.5 12 7 6.5M10.5 14C8.5 13 7 11.5 6.5 9.5M13 15.5c-.5-2.5-.2-4.8 1.2-6.8"/>
        <path d="M20.5 18.5C25 16 28.5 12 29 6.5M25.5 14c2-1 3.5-2.5 4-4.5M23 15.5c.5-2.5.2-4.8-1.2-6.8"/>
        <circle cx="9.2" cy="8.5" r="1.2" fill="#c86b4a" stroke="none"/>
        <circle cx="26.8" cy="8.5" r="1.2" fill="#c86b4a" stroke="none"/>
      </svg>
    `;

    function pad(n) {
      return String(n).padStart(2, "0");
    }

    function render() {
      gridEl.innerHTML = "";

      for (let i = 1; i <= total; i++) {
        const isStamped = i <= collected;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "stamp-tile" + (isStamped ? " is-stamped" : "");
        btn.setAttribute("aria-pressed", isStamped ? "true" : "false");
        btn.setAttribute("aria-label", `Cup ${pad(i)} of ${total}${isStamped ? ", stamped" : ", unstamped"}`);

        if (isStamped) {
          btn.innerHTML = `
            ${deerSvg}
            <span class="stamp-tile__stamped-num">#${pad(i)}</span>
          `;
        } else {
          btn.innerHTML = `
            <span class="stamp-tile__num">${pad(i)}</span>
            <span class="stamp-tile__cup">CUP</span>
          `;
        }

        btn.addEventListener("click", () => {
          // Tapping the current last stamp decrements by 1; otherwise stamps up to i
          if (i === collected) {
            collected = i - 1;
          } else {
            collected = i;
          }
          render();
        });

        gridEl.appendChild(btn);
      }

      // 11th Pour Free Coffee Reward Tile (spans 2 columns)
      const isUnlocked = collected >= total;
      const reward = document.createElement("div");
      reward.className = "stamp-reward" + (isUnlocked ? " is-unlocked" : "");
      reward.innerHTML = `
        <span class="stamp-reward__eyebrow">${data.rewardEyebrow}</span>
        <span class="stamp-reward__title">${data.rewardTitle}</span>
      `;
      gridEl.appendChild(reward);

      if (statusEl) {
        statusEl.textContent = `${collected} / ${total} Stamps Collected`;
      }

      if (footerMsgEl) {
        const remaining = total - collected;
        if (remaining <= 0) {
          footerMsgEl.textContent = "10 stamps collected — your complimentary 11th cup is ready!";
        } else if (remaining === 1) {
          footerMsgEl.textContent = "1 more coffee until your complimentary 11th cup.";
        } else {
          footerMsgEl.textContent = `${remaining} more coffees until your complimentary 11th cup.`;
        }
      }
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        collected = 0;
        render();
      });
    }

    render();
  }

  return { init };
})();
