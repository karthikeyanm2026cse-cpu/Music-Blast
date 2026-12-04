(() => {
  "use strict";

  // Mobile navigation toggle
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Countdown Timer to MusicBlast 2027 (July 16, 2027 at 18:00:00)
  const EVENT_DATE = new Date("2027-07-16T18:00:00");
  const daysEl = document.getElementById("days");
  const hoursEl = document.getElementById("hours");
  const minutesEl = document.getElementById("minutes");
  const secondsEl = document.getElementById("seconds");
  const statusEl = document.getElementById("countdownStatus");

  const padTwo = (value) => String(value).padStart(2, "0");

  function updateCountdown() {
    if (!daysEl || !hoursEl || !minutesEl || !secondsEl) {
      return;
    }

    const now = new Date();
    const diffMs = EVENT_DATE.getTime() - now.getTime();

    if (diffMs <= 0) {
      daysEl.textContent = "00";
      hoursEl.textContent = "00";
      minutesEl.textContent = "00";
      secondsEl.textContent = "00";
      if (statusEl) {
        statusEl.textContent = "MusicBlast 2027 gates are open — the festival is LIVE!";
      }
      return;
    }

    const totalSeconds = Math.floor(diffMs / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    daysEl.textContent = String(days).padStart(2, "0");
    hoursEl.textContent = padTwo(hours);
    minutesEl.textContent = padTwo(minutes);
    secondsEl.textContent = padTwo(seconds);
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  // Registration Form Validation & Redirect
  const PASS_PRICES = {
    "3-Day General Pass": 149,
    "VIP Backstage Pass": 299,
    "Single-Day Pass": 69,
  };

  const form = document.getElementById("registrationForm");
  const formAlert = document.getElementById("formAlert");
  const estimatedTotalEl = document.getElementById("estimatedTotal");

  if (!form) {
    return;
  }

  const fields = {
    fullName: document.getElementById("fullName"),
    email: document.getElementById("email"),
    phone: document.getElementById("phone"),
    age: document.getElementById("age"),
    passType: document.getElementById("passType"),
    quantity: document.getElementById("quantity"),
    stagePreference: document.getElementById("stagePreference"),
    terms: document.getElementById("terms"),
  };

  function setFieldState(input, errorMessage) {
    const errorEl = document.getElementById(`${input.id}Error`);
    if (errorEl) {
      errorEl.textContent = errorMessage;
    }

    if (input.type === "checkbox") {
      input.setAttribute("aria-invalid", String(Boolean(errorMessage)));
      return;
    }

    if (errorMessage) {
      input.classList.add("is-invalid");
      input.classList.remove("is-valid");
      input.setAttribute("aria-invalid", "true");
    } else {
      input.classList.remove("is-invalid");
      input.classList.add("is-valid");
      input.setAttribute("aria-invalid", "false");
    }
  }

  const validators = {
    fullName(value) {
      const trimmed = value.trim();
      if (!trimmed) {
        return "Please enter your full name.";
      }
      if (!/^[A-Za-z\u00C0-\u024F\s'-]{2,60}$/.test(trimmed)) {
        return "Use 2–60 letters (spaces, hyphens, and apostrophes allowed).";
      }
      return "";
    },
    email(value) {
      const trimmed = value.trim();
      if (!trimmed) {
        return "Please enter your email address.";
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) {
        return "Enter a valid email address (e.g., alex@example.com).";
      }
      return "";
    },
    phone(value) {
      const trimmed = value.trim();
      if (!trimmed) {
        return "Please enter your phone number.";
      }
      if (!/^[+\d\s().-]{7,20}$/.test(trimmed)) {
        return "Phone number contains invalid characters.";
      }
      const digitsOnly = trimmed.replace(/\D/g, "");
      if (digitsOnly.length < 7 || digitsOnly.length > 15) {
        return "Phone number must contain between 7 and 15 digits.";
      }
      return "";
    },
    age(value) {
      const trimmed = value.trim();
      if (!trimmed) {
        return "Please enter your age.";
      }
      const num = Number(trimmed);
      if (!Number.isInteger(num) || num < 18 || num > 110) {
        return "Attendees must be between 18 and 110 years old.";
      }
      return "";
    },
    passType(value) {
      if (!value || !Object.prototype.hasOwnProperty.call(PASS_PRICES, value)) {
        return "Please select a festival pass tier.";
      }
      return "";
    },
    quantity(value) {
      const num = Number(value);
      if (!Number.isInteger(num) || num < 1 || num > 6) {
        return "Choose between 1 and 6 passes.";
      }
      return "";
    },
    stagePreference(value) {
      if (!value) {
        return "Please pick your favorite stage vibe.";
      }
      return "";
    },
    terms(_value, input) {
      if (!input.checked) {
        return "You must agree to the festival terms before registering.";
      }
      return "";
    },
  };

  function validateField(name) {
    const input = fields[name];
    const validator = validators[name];
    if (!input || !validator) {
      return true;
    }
    const message = validator(input.value, input);
    setFieldState(input, message);
    return message === "";
  }

  function updateTotalPreview() {
    if (!estimatedTotalEl) {
      return;
    }
    const unitPrice = PASS_PRICES[fields.passType.value] || 0;
    const qty = Number(fields.quantity.value);
    const validQty = Number.isInteger(qty) && qty >= 1 && qty <= 6 ? qty : 0;
    const total = unitPrice * validQty;
    estimatedTotalEl.textContent = `$${total}`;
  }

  Object.keys(fields).forEach((name) => {
    const input = fields[name];
    const eventType = input.tagName === "SELECT" || input.type === "checkbox" ? "change" : "input";

    input.addEventListener("blur", () => validateField(name));
    input.addEventListener(eventType, () => {
      if (input.classList.contains("is-invalid") || input.type === "checkbox" || input.tagName === "SELECT") {
        validateField(name);
      }
      if (name === "passType" || name === "quantity") {
        updateTotalPreview();
      }
    });
  });

  updateTotalPreview();

  function generateBookingRef() {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let suffix = "";
    for (let i = 0; i < 6; i += 1) {
      suffix += chars[Math.floor(Math.random() * chars.length)];
    }
    return `MB-2027-${suffix}`;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    let firstInvalidField = null;
    let isFormValid = true;

    Object.keys(fields).forEach((name) => {
      const ok = validateField(name);
      if (!ok) {
        isFormValid = false;
        if (!firstInvalidField) {
          firstInvalidField = fields[name];
        }
      }
    });

    if (!isFormValid) {
      if (formAlert) {
        formAlert.textContent = "Please fix the highlighted fields before completing your registration.";
        formAlert.classList.add("visible");
      }
      if (firstInvalidField) {
        firstInvalidField.focus();
      }
      return;
    }

    if (formAlert) {
      formAlert.classList.remove("visible");
      formAlert.textContent = "";
    }

    const passType = fields.passType.value;
    const quantity = Number(fields.quantity.value);
    const unitPrice = PASS_PRICES[passType];
    const totalPrice = unitPrice * quantity;

    const registrationData = {
      ref: generateBookingRef(),
      fullName: fields.fullName.value.trim(),
      email: fields.email.value.trim(),
      phone: fields.phone.value.trim(),
      age: Number(fields.age.value),
      passType,
      quantity,
      unitPrice,
      totalPrice,
      stagePreference: fields.stagePreference.value,
      registeredAt: new Date().toLocaleString(undefined, {
        dateStyle: "medium",
        timeStyle: "short",
      }),
    };

    try {
      sessionStorage.setItem("musicblast_registration", JSON.stringify(registrationData));
    } catch (_err) {
      // Query parameters below provide a reliable fallback if storage is restricted.
    }

    const params = new URLSearchParams({
      ref: registrationData.ref,
      name: registrationData.fullName,
      email: registrationData.email,
      phone: registrationData.phone,
      age: String(registrationData.age),
      pass: registrationData.passType,
      qty: String(registrationData.quantity),
      total: String(registrationData.totalPrice),
      stage: registrationData.stagePreference,
      date: registrationData.registeredAt,
    });

    window.location.href = `confirmation.html?${params.toString()}`;
  });
})();
