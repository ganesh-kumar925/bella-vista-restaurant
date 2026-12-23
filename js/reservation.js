/**
 * Bella Vista - Reservations, Contact & Newsletter Validation Module
 * Provides client-side validation (including non-past date enforcement)
 * and clear demo-mode confirmations.
 */

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[+\d\s()-]{8,18}$/;

/**
 * Display or clear a validation error message for a form field.
 * @param {HTMLElement | null} inputEl
 * @param {string} errorId
 * @param {string} message
 */
function setFieldError(inputEl, errorId, message) {
  const errEl = document.getElementById(errorId);
  if (errEl) errEl.textContent = message;
  if (inputEl) {
    inputEl.classList.toggle("invalid", Boolean(message));
  }
}

/**
 * Return today's date in YYYY-MM-DD local format.
 * @returns {string}
 */
function getTodayISO() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/**
 * Initialize Table Reservation Form validation & submission.
 */
function initReservationForm() {
  const form = document.getElementById("reservation-form");
  const dateInput = document.getElementById("res-date");
  const successBox = document.getElementById("reservation-success");
  if (!form) return;

  // Prevent past dates in native date picker
  if (dateInput) {
    dateInput.min = getTodayISO();
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (successBox) successBox.classList.add("hidden");

    const nameEl = document.getElementById("res-name");
    const emailEl = document.getElementById("res-email");
    const phoneEl = document.getElementById("res-phone");
    const guestsEl = document.getElementById("res-guests");
    const timeEl = document.getElementById("res-time");

    let isValid = true;

    const nameVal = nameEl.value.trim();
    if (nameVal.length < 2) {
      setFieldError(nameEl, "err-res-name", "Please enter your full name (at least 2 characters).");
      isValid = false;
    } else {
      setFieldError(nameEl, "err-res-name", "");
    }

    const emailVal = emailEl.value.trim();
    if (!EMAIL_PATTERN.test(emailVal)) {
      setFieldError(emailEl, "err-res-email", "Please enter a valid email address.");
      isValid = false;
    } else {
      setFieldError(emailEl, "err-res-email", "");
    }

    const phoneVal = phoneEl.value.trim();
    if (!PHONE_PATTERN.test(phoneVal)) {
      setFieldError(phoneEl, "err-res-phone", "Please enter a valid phone number.");
      isValid = false;
    } else {
      setFieldError(phoneEl, "err-res-phone", "");
    }

    if (!guestsEl.value) {
      setFieldError(guestsEl, "err-res-guests", "Please select the number of guests.");
      isValid = false;
    } else {
      setFieldError(guestsEl, "err-res-guests", "");
    }

    const dateVal = dateInput.value;
    const todayISO = getTodayISO();
    if (!dateVal) {
      setFieldError(dateInput, "err-res-date", "Please select a reservation date.");
      isValid = false;
    } else if (dateVal < todayISO) {
      setFieldError(dateInput, "err-res-date", "Past dates cannot be selected. Choose today or later.");
      isValid = false;
    } else {
      setFieldError(dateInput, "err-res-date", "");
    }

    if (!timeEl.value) {
      setFieldError(timeEl, "err-res-time", "Please select a preferred dining time.");
      isValid = false;
    } else {
      setFieldError(timeEl, "err-res-time", "");
    }

    if (!isValid) return;

    const summaryGuests = guestsEl.options[guestsEl.selectedIndex].text;
    const summaryTime = timeEl.options[timeEl.selectedIndex].text;

    if (successBox) {
      successBox.innerHTML = `
        <strong>Demo Reservation Confirmed!</strong><br />
        Thank you, ${nameVal}. Your demo table request for <strong>${summaryGuests}</strong> on
        <strong>${dateVal}</strong> at <strong>${summaryTime}</strong> has been recorded locally.
        <em>(Demo submission only — not connected to a live restaurant booking system.)</em>
      `;
      successBox.classList.remove("hidden");
    }

    form.reset();
    if (dateInput) dateInput.min = todayISO;
    window.showToast?.("Demo reservation submitted successfully");
  });
}

/**
 * Initialize Contact Form validation & demo submission.
 */
function initContactForm() {
  const form = document.getElementById("contact-form");
  const successBox = document.getElementById("contact-success");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (successBox) successBox.classList.add("hidden");

    const nameEl = document.getElementById("contact-name");
    const emailEl = document.getElementById("contact-email");
    const subjectEl = document.getElementById("contact-subject");
    const messageEl = document.getElementById("contact-message");

    let isValid = true;

    if (nameEl.value.trim().length < 2) {
      setFieldError(nameEl, "err-contact-name", "Please enter your name.");
      isValid = false;
    } else {
      setFieldError(nameEl, "err-contact-name", "");
    }

    if (!EMAIL_PATTERN.test(emailEl.value.trim())) {
      setFieldError(emailEl, "err-contact-email", "Please enter a valid email address.");
      isValid = false;
    } else {
      setFieldError(emailEl, "err-contact-email", "");
    }

    if (subjectEl.value.trim().length < 3) {
      setFieldError(subjectEl, "err-contact-subject", "Please enter a subject.");
      isValid = false;
    } else {
      setFieldError(subjectEl, "err-contact-subject", "");
    }

    if (messageEl.value.trim().length < 10) {
      setFieldError(messageEl, "err-contact-message", "Please enter a message (at least 10 characters).");
      isValid = false;
    } else {
      setFieldError(messageEl, "err-contact-message", "");
    }

    if (!isValid) return;

    if (successBox) {
      successBox.innerHTML =
        "<strong>Demo Message Sent!</strong> Thank you for contacting Bella Vista. (This is a frontend demo form.)";
      successBox.classList.remove("hidden");
    }

    form.reset();
    window.showToast?.("Demo inquiry submitted");
  });
}

/**
 * Initialize Footer Newsletter Form validation.
 */
function initNewsletterForm() {
  const form = document.getElementById("newsletter-form");
  const emailEl = document.getElementById("newsletter-email");
  const successEl = document.getElementById("newsletter-success");
  if (!form || !emailEl) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (successEl) successEl.classList.add("hidden");

    if (!EMAIL_PATTERN.test(emailEl.value.trim())) {
      setFieldError(emailEl, "err-newsletter", "Please enter a valid email address.");
      return;
    }

    setFieldError(emailEl, "err-newsletter", "");
    if (successEl) {
      successEl.textContent = "Subscribed to Bella Vista seasonal updates (Demo).";
      successEl.classList.remove("hidden");
    }
    form.reset();
  });
}

function initFormsModule() {
  initReservationForm();
  initContactForm();
  initNewsletterForm();
}

window.initFormsModule = initFormsModule;
