/* =========================================================
   GovBridge — services.js
   Handles Public Service Portal interactions.
   ========================================================= */

document.addEventListener('DOMContentLoaded', function () {
  initTabs();
  initApplyButtons();
  initApplicationForm();
  initDocumentUploads();
  initReadMore();
});

/* ---------- Tab switching ---------- */
function initTabs() {
  const tabButtons = document.querySelectorAll('.tab-btn');
  const panels = document.querySelectorAll('.tab-panel');
  if (tabButtons.length === 0) return;

  tabButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      tabButtons.forEach(function (b) { b.classList.remove('active'); });
      panels.forEach(function (p) { p.classList.remove('active'); });
      btn.classList.add('active');
      document.getElementById(btn.dataset.tab).classList.add('active');
    });
  });
}

/* ---------- Scheme "Apply" buttons ---------- */
function initApplyButtons() {
  document.querySelectorAll('.scheme-apply').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const schemeName = btn.dataset.scheme || 'this scheme';
      window.GovBridge.showToast('Redirecting you to the application form for ' + schemeName + '.');
      const appTab = document.querySelector('.tab-btn[data-tab="tab-applications"]');
      if (appTab) {
        appTab.click();
        const serviceSelect = document.getElementById('app-service');
        if (serviceSelect) serviceSelect.value = schemeName;
        document.getElementById('tab-applications').scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

/* ---------- Online application form ---------- */
function initApplicationForm() {
  const form = document.getElementById('application-form');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.getElementById('app-name');
    const aadhaar = document.getElementById('app-aadhaar');
    const mobile = document.getElementById('app-mobile');
    const district = document.getElementById('app-district');
    const service = document.getElementById('app-service');

    let valid = true;
    valid = setFieldState(name, Validators.required(name.value), 'Full name is required.') && valid;
    valid = setFieldState(aadhaar, Validators.aadhaar(aadhaar.value), 'Enter a valid 12-digit Aadhaar number.') && valid;
    valid = setFieldState(mobile, Validators.mobile(mobile.value), 'Enter a valid 10-digit mobile number.') && valid;
    valid = setFieldState(district, district.value !== '', 'Please select your district.') && valid;
    valid = setFieldState(service, service.value !== '', 'Please select the service required.') && valid;

    if (!valid) return;

    const refId = 'APP-' + new Date().getFullYear() + '-' + Math.floor(1000 + Math.random() * 8999);
    window.GovBridge.showToast('Application submitted. Reference ID: ' + refId);
    form.reset();
  });
}

/* ---------- Document upload table ---------- */
function initDocumentUploads() {
  const inputs = document.querySelectorAll('.doc-upload-input');
  const tableBody = document.querySelector('#uploaded-docs-table tbody');
  if (inputs.length === 0 || !tableBody) return;

  inputs.forEach(function (input) {
    input.addEventListener('change', function () {
      if (!input.files.length) return;
      const file = input.files[0];
      const row = document.createElement('tr');
      row.innerHTML =
        '<td>' + input.dataset.docType + '</td>' +
        '<td>' + file.name + '</td>' +
        '<td>' + Math.round(file.size / 1024) + ' KB</td>' +
        '<td><span class="badge badge-resolved">Uploaded</span></td>';
      tableBody.appendChild(row);
      window.GovBridge.showToast(input.dataset.docType + ' uploaded successfully.');
    });
  });
}

/* ---------- Notification "Read more" toggle ---------- */
function initReadMore() {
  document.querySelectorAll('.notif-readmore').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const full = btn.closest('.notif-card').querySelector('.notif-full');
      if (!full) return;
      const isHidden = full.classList.contains('hidden');
      full.classList.toggle('hidden');
      btn.textContent = isHidden ? 'Show Less' : 'Read More';
    });
  });
}
