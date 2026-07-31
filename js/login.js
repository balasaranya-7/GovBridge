/* =========================================================
   GovBridge — login.js
   Handles Login form and Registration form behaviour.
   ========================================================= */

document.addEventListener('DOMContentLoaded', function () {
  initPasswordToggles();
  initLoginForm();
  initRegisterForm();
});

/* ---------- Show/Hide password ---------- */
function initPasswordToggles() {
  document.querySelectorAll('.password-toggle').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const input = document.getElementById(btn.dataset.target);
      if (!input) return;
      const isPassword = input.type === 'password';
      input.type = isPassword ? 'text' : 'password';
      btn.textContent = isPassword ? 'HIDE' : 'SHOW';
    });
  });
}

/* ---------- Login form ---------- */
function initLoginForm() {
  const form = document.getElementById('login-form');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const email = document.getElementById('login-email');
    const password = document.getElementById('login-password');

    let valid = true;
    valid = setFieldState(email, Validators.required(email.value) && Validators.email(email.value),
      'Enter a valid email address.') && valid;
    valid = setFieldState(password, Validators.minLength(password.value, 6),
      'Password must be at least 6 characters.') && valid;

    if (!valid) return;

    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.textContent = 'Signing in...';
    submitBtn.disabled = true;

    setTimeout(function () {
      window.GovBridge.showToast('Login successful. Redirecting to dashboard...');
      setTimeout(function () {
        window.location.href = 'dashboard.html';
      }, 800);
    }, 700);
  });
}

/* ---------- Registration form ---------- */
function initRegisterForm() {
  const form = document.getElementById('register-form');
  if (!form) return;

  const passwordInput = document.getElementById('reg-password');
  const strengthFill = document.getElementById('strength-fill');

  if (passwordInput && strengthFill) {
    passwordInput.addEventListener('input', function () {
      const score = Validators.passwordStrength(passwordInput.value);
      const widths = ['10%', '35%', '70%', '100%'];
      const colors = ['#C79A4A', '#C79A4A', '#8E9BB0', '#6E9C73'];
      strengthFill.style.width = widths[score];
      strengthFill.style.background = colors[score];
    });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const fullName = document.getElementById('reg-fullname');
    const email = document.getElementById('reg-email');
    const mobile = document.getElementById('reg-mobile');
    const aadhaar = document.getElementById('reg-aadhaar');
    const address = document.getElementById('reg-address');
    const password = document.getElementById('reg-password');
    const confirmPassword = document.getElementById('reg-confirm-password');

    let valid = true;
    valid = setFieldState(fullName, Validators.required(fullName.value), 'Full name is required.') && valid;
    valid = setFieldState(email, Validators.email(email.value), 'Enter a valid email address.') && valid;
    valid = setFieldState(mobile, Validators.mobile(mobile.value), 'Enter a valid 10-digit mobile number.') && valid;
    valid = setFieldState(aadhaar, Validators.aadhaar(aadhaar.value), 'Enter a valid 12-digit Aadhaar number.') && valid;
    valid = setFieldState(address, Validators.required(address.value), 'Address is required.') && valid;
    valid = setFieldState(password, Validators.minLength(password.value, 8), 'Password must be at least 8 characters.') && valid;
    valid = setFieldState(confirmPassword, confirmPassword.value === password.value && password.value.length > 0,
      'Passwords do not match.') && valid;

    if (!valid) return;

    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.textContent = 'Creating account...';
    submitBtn.disabled = true;

    const newUser = {
      fullName: fullName.value.trim(),
      email: email.value.trim(),
      mobile: mobile.value.trim(),
      aadhaar: maskAadhaar(aadhaar.value.trim()),
      address: address.value.trim(),
      citizenId: generateCitizenId()
    };

    window.GovBridge.setCurrentUser(newUser);

    setTimeout(function () {
      window.GovBridge.showToast('Registration successful. You can now log in.');
      setTimeout(function () {
        window.location.href = 'login.html';
      }, 900);
    }, 700);
  });
}

/* ---------- Helpers for account creation ---------- */
function maskAadhaar(value) {
  const digits = value.replace(/\D/g, '');
  if (digits.length < 12) return value;
  return 'XXXX XXXX ' + digits.slice(8, 12);
}

function generateCitizenId() {
  const rand = Math.floor(10000 + Math.random() * 89999);
  return 'GB-CIT-' + rand;
}
