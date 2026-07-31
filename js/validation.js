/* =========================================================
   GovBridge — validation.js
   Reusable field validators for login / registration forms.
   ========================================================= */

const Validators = {
  required: function (value) {
    return value.trim().length > 0;
  },
  email: function (value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
  },
  mobile: function (value) {
    return /^[6-9]\d{9}$/.test(value.trim());
  },
  aadhaar: function (value) {
    return /^\d{4}\s?\d{4}\s?\d{4}$/.test(value.trim());
  },
  minLength: function (value, len) {
    return value.trim().length >= len;
  },
  passwordStrength: function (value) {
    // returns 0-3
    let score = 0;
    if (value.length >= 8) score++;
    if (/[A-Z]/.test(value) && /[0-9]/.test(value)) score++;
    if (/[^A-Za-z0-9]/.test(value)) score++;
    return score;
  }
};

/**
 * Shows/hides an error message under a field and toggles valid/invalid classes.
 */
function setFieldState(inputEl, isValid, message) {
  const errorEl = document.getElementById(inputEl.id + '-error');
  if (isValid) {
    inputEl.classList.remove('invalid');
    inputEl.classList.add('valid');
    if (errorEl) errorEl.classList.remove('show');
  } else {
    inputEl.classList.remove('valid');
    inputEl.classList.add('invalid');
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.classList.add('show');
    }
  }
  return isValid;
}

window.Validators = Validators;
window.setFieldState = setFieldState;
