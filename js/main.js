/* =========================================================
   GovBridge — main.js
   Shared behaviour: responsive nav, toasts, footer year,
   simple logout handling.
   ========================================================= */

document.addEventListener('DOMContentLoaded', function () {
  initNavToggle();
  initFooterYear();
  initLogout();
  markActiveNavLink();
  initFileDropTriggers();
  renderUserInfo();
});

/* =========================================================
   Dynamic user account (no hardcoded names/profile data)
   Single source of truth stored in localStorage under
   'govbridge_user'. Populated when a Create Account form
   (register.html) is submitted successfully.
   ========================================================= */

const GOVBRIDGE_USER_KEY = 'govbridge_user';

function getCurrentUser() {
  try {
    const raw = localStorage.getItem(GOVBRIDGE_USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (err) {
    return null;
  }
}

function setCurrentUser(user) {
  localStorage.setItem(GOVBRIDGE_USER_KEY, JSON.stringify(user));
}

function getInitials(fullName) {
  if (!fullName) return 'C';
  const parts = fullName.trim().split(/\s+/);
  const initials = parts.slice(0, 2).map(function (p) { return p.charAt(0).toUpperCase(); });
  return initials.join('') || 'C';
}

/**
 * Fills in every element carrying a data-user-field attribute with the
 * current account's data (or a sensible default before any account exists).
 * Works the same way on every page — dashboard.html, profile.html, etc.
 */
function renderUserInfo() {
  const user = getCurrentUser();

  const defaults = {
    fullName: 'Citizen',
    email: 'Not provided',
    mobile: 'Not provided',
    aadhaar: 'Not provided',
    address: 'Not provided',
    citizenId: 'Not assigned'
  };

  const data = user ? Object.assign({}, defaults, user) : defaults;
  data.initials = getInitials(data.fullName);

  document.querySelectorAll('[data-user-field]').forEach(function (el) {
    const field = el.dataset.userField;
    if (Object.prototype.hasOwnProperty.call(data, field)) {
      el.textContent = data[field];
    }
  });
}

window.GovBridge = window.GovBridge || {};
window.GovBridge.getCurrentUser = getCurrentUser;
window.GovBridge.setCurrentUser = setCurrentUser;
window.GovBridge.renderUserInfo = renderUserInfo;
window.GovBridge.getInitials = getInitials;

/* ---------- Click-to-upload drop zones (no inline JS) ---------- */
function initFileDropTriggers() {
  document.querySelectorAll('.file-drop-trigger').forEach(function (dropZone) {
    dropZone.addEventListener('click', function () {
      const targetInput = document.getElementById(dropZone.dataset.target);
      if (targetInput) targetInput.click();
    });
  });
}

/* ---------- Responsive navigation ---------- */
function initNavToggle() {
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (!toggle || !links) return;

  toggle.addEventListener('click', function () {
    links.classList.toggle('open');
  });

  links.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      links.classList.remove('open');
    });
  });
}

/* ---------- Highlight current page in nav ---------- */
function markActiveNavLink() {
  const current = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(function (link) {
    const href = link.getAttribute('href');
    if (href === current) {
      link.classList.add('active');
    }
  });
}

/* ---------- Footer year ---------- */
function initFooterYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

/* ---------- Logout ---------- */
function initLogout() {
  const logoutLink = document.getElementById('logout-link');
  if (!logoutLink) return;
  logoutLink.addEventListener('click', function (e) {
    e.preventDefault();
    showToast('You have been logged out successfully.');
    setTimeout(function () {
      window.location.href = 'login.html';
    }, 900);
  });
}

/* ---------- Toast / notification popup ---------- */
function showToast(message) {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  container.appendChild(toast);

  setTimeout(function () {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.3s ease';
    setTimeout(function () { toast.remove(); }, 300);
  }, 3200);
}

/* Expose globally so page-specific scripts can use it */
window.GovBridge = window.GovBridge || {};
window.GovBridge.showToast = showToast;
