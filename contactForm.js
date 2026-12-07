/**
 * ============================================================================
 * BUSINESS HYDRATION & INTEGRATION-READY CONTACT FORM
 * ============================================================================
 */

window.AftertasteBusiness = (function () {
  function init() {
    hydrateBusinessDetails();
    initContactForm();
  }

  function hydrateBusinessDetails() {
    const biz = window.AFTERTASTE_DATA && window.AFTERTASTE_DATA.business;
    if (!biz) return;

    // Address
    document.querySelectorAll("[data-biz-address]").forEach((el) => {
      el.textContent = biz.address.fullText;
    });

    // Google Maps
    document.querySelectorAll("[data-biz-maps]").forEach((el) => {
      el.href = biz.address.googleMapsUrl;
    });

    // Phone
    document.querySelectorAll("[data-biz-phone]").forEach((el) => {
      el.textContent = biz.phone.display;
      el.href = biz.phone.href;
    });

    // Social & District links
    document.querySelectorAll("[data-biz-instagram]").forEach((el) => {
      el.href = biz.links.instagram.url;
    });

    document.querySelectorAll("[data-biz-linkedin]").forEach((el) => {
      el.href = biz.links.linkedin.url;
    });

    document.querySelectorAll("[data-biz-district]").forEach((el) => {
      el.href = biz.links.district.url;
    });

    // Opening Hours (grouped Mon-Fri, Sat, Sun)
    const hoursList = document.getElementById("visit-hours-list");
    if (hoursList && biz.hours && biz.hours.grouped) {
      hoursList.innerHTML = "";
      biz.hours.grouped.forEach((row) => {
        const li = document.createElement("li");
        const daySpan = document.createElement("span");
        daySpan.textContent = row.label;
        const timeStrong = document.createElement("strong");
        timeStrong.textContent = row.time;
        li.appendChild(daySpan);
        li.appendChild(timeStrong);
        hoursList.appendChild(li);
      });
    }

    // Subject dropdown options
    const subjectSelect = document.getElementById("contact-subject");
    if (subjectSelect && biz.contactForm && biz.contactForm.subjects) {
      subjectSelect.innerHTML = "";
      const placeholderOpt = document.createElement("option");
      placeholderOpt.value = "";
      placeholderOpt.textContent = "Choose an enquiry topic";
      subjectSelect.appendChild(placeholderOpt);

      biz.contactForm.subjects.forEach((subj) => {
        const opt = document.createElement("option");
        opt.value = subj;
        opt.textContent = subj;
        subjectSelect.appendChild(opt);
      });
    }
  }

  function initContactForm() {
    const biz = window.AFTERTASTE_DATA && window.AFTERTASTE_DATA.business;
    const form = document.getElementById("contact-form");
    if (!form || !biz) return;

    const nameInput = document.getElementById("contact-name");
    const emailInput = document.getElementById("contact-email");
    const phoneInput = document.getElementById("contact-phone");
    const subjectInput = document.getElementById("contact-subject");
    const messageInput = document.getElementById("contact-message");
    const submitBtn = document.getElementById("contact-submit");
    const feedbackEl = document.getElementById("contact-feedback");

    function setError(input, message) {
      const errEl = document.getElementById(`${input.id}-error`);
      if (message) {
        input.setAttribute("aria-invalid", "true");
        if (errEl) errEl.textContent = message;
      } else {
        input.setAttribute("aria-invalid", "false");
        if (errEl) errEl.textContent = "";
      }
    }

    function validate() {
      let valid = true;

      const nameVal = nameInput.value.trim();
      if (nameVal.length < 2) {
        setError(nameInput, "Please enter your name (at least 2 characters).");
        valid = false;
      } else {
        setError(nameInput, "");
      }

      const emailVal = emailInput.value.trim();
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);
      if (!emailOk) {
        setError(emailInput, "Please enter a valid email address.");
        valid = false;
      } else {
        setError(emailInput, "");
      }

      const phoneVal = phoneInput.value.trim();
      if (phoneVal) {
        const digits = phoneVal.replace(/[^\d]/g, "");
        if (digits.length < 7 || digits.length > 15) {
          setError(phoneInput, "Please enter a valid phone number or leave blank.");
          valid = false;
        } else {
          setError(phoneInput, "");
        }
      } else {
        setError(phoneInput, "");
      }

      if (!subjectInput.value) {
        setError(subjectInput, "Please choose an enquiry subject.");
        valid = false;
      } else {
        setError(subjectInput, "");
      }

      const msgVal = messageInput.value.trim();
      if (msgVal.length < 10) {
        setError(messageInput, "Please write at least 10 characters so we can assist you.");
        valid = false;
      } else {
        setError(messageInput, "");
      }

      return valid;
    }

    [nameInput, emailInput, phoneInput, subjectInput, messageInput].forEach((field) => {
      field.addEventListener("input", () => {
        if (field.getAttribute("aria-invalid") === "true") validate();
      });
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      feedbackEl.className = "form-feedback";
      feedbackEl.textContent = "";

      if (!validate()) {
        const firstInvalid = form.querySelector('[aria-invalid="true"]');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const payload = {
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        phone: phoneInput.value.trim(),
        subject: subjectInput.value,
        message: messageInput.value.trim()
      };

      const endpoint = biz.contactForm && biz.contactForm.endpoint ? biz.contactForm.endpoint.trim() : "";

      if (!endpoint) {
        // Honest integration-ready feedback (never fakes email delivery)
        feedbackEl.className = "form-feedback is-visible is-success";
        feedbackEl.innerHTML =
          `<strong>Form validated &amp; ready for backend connection.</strong> ` +
          `No email service endpoint is connected yet in <code>data/business.js</code> (` +
          `<code>contactForm.endpoint</code> is blank), so this enquiry was not transmitted. ` +
          `For immediate assistance, please call <a href="${biz.phone.href}" style="text-decoration:underline;font-weight:700">${biz.phone.display}</a>.`;
        return;
      }

      try {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending enquiry…";

        const res = await fetch(endpoint, {
          method: biz.contactForm.method || "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify(payload)
        });

        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        feedbackEl.className = "form-feedback is-visible is-success";
        feedbackEl.textContent =
          "Thank you! Your message has been sent to Aftertaste Coffee Bar. We will reply soon.";
        form.reset();
      } catch (err) {
        feedbackEl.className = "form-feedback is-visible is-error";
        feedbackEl.innerHTML =
          `We could not reach the enquiry service right now. Please reach us directly at ` +
          `<a href="${biz.phone.href}" style="text-decoration:underline;font-weight:700">${biz.phone.display}</a>.`;
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Send Enquiry";
      }
    });
  }

  return { init };
})();
