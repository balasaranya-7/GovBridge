/* =========================================================
   GovBridge — grievance.js
   Handles complaint submission form on grievance.html
   ========================================================= */

document.addEventListener('DOMContentLoaded', function () {
  initPriorityChips();
  initFileUpload('complaint-file', 'complaint-file-list');
  initComplaintForm();
});

/* ---------- Priority chip selection ---------- */
function initPriorityChips() {
  const chips = document.querySelectorAll('.priority-chip');
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      chips.forEach(function (c) { c.classList.remove('selected'); });
      chip.classList.add('selected');
      const input = chip.querySelector('input');
      if (input) input.checked = true;
    });
  });
}

/* ---------- Generic file upload preview (reused across pages) ---------- */
function initFileUpload(inputId, listId) {
  const input = document.getElementById(inputId);
  const list = document.getElementById(listId);
  if (!input || !list) return;

  input.addEventListener('change', function () {
    list.innerHTML = '';
    Array.from(input.files).forEach(function (file) {
      const chip = document.createElement('div');
      chip.className = 'file-chip';
      chip.innerHTML = '<span>' + file.name + '</span><span>' + (Math.round(file.size / 1024)) + ' KB</span>';
      list.appendChild(chip);
    });
  });
}

/* ---------- Complaint form submission ---------- */
function initComplaintForm() {
  const form = document.getElementById('complaint-form');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const category = document.getElementById('complaint-category');
    const description = document.getElementById('complaint-description');
    const priority = form.querySelector('input[name="priority"]:checked');

    let valid = true;
    valid = setFieldState(category, category.value !== '', 'Please select a complaint category.') && valid;
    valid = setFieldState(description, Validators.minLength(description.value, 15),
      'Please describe the issue in at least 15 characters.') && valid;

    if (!priority) {
      window.GovBridge.showToast('Please select a priority level.');
      valid = false;
    }

    if (!valid) return;

    const complaintId = generateComplaintId();
    const complaintDate = new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });

    const newComplaint = {
      id: complaintId,
      category: category.options[category.selectedIndex].text,
      description: description.value.trim(),
      priority: priority.value,
      date: complaintDate,
      status: 'Pending',
      officer: {
        name: 'Not yet assigned',
        designation: '—',
        response: 'Your complaint has been received and is awaiting review by the concerned department.',
        resolutionDate: '—'
      }
    };

    saveComplaint(newComplaint);
    showConfirmation(newComplaint);
    form.reset();
    document.querySelectorAll('.priority-chip').forEach(function (c) { c.classList.remove('selected'); });
    const fileList = document.getElementById('complaint-file-list');
    if (fileList) fileList.innerHTML = '';

    window.GovBridge.showToast('Complaint submitted successfully.');
  });
}

/* ---------- Save complaint to localStorage (frontend-only persistence) ---------- */
function saveComplaint(complaint) {
  const stored = JSON.parse(localStorage.getItem('govbridge_complaints') || '[]');
  stored.push(complaint);
  localStorage.setItem('govbridge_complaints', JSON.stringify(stored));
}

function generateComplaintId() {
  const rand = Math.floor(10000 + Math.random() * 89999);
  return 'GB-' + new Date().getFullYear() + '-' + rand;
}

/* ---------- Show confirmation panel ---------- */
function showConfirmation(complaint) {
  const box = document.getElementById('confirmation-box');
  if (!box) return;

  box.classList.remove('hidden');
  document.getElementById('conf-id').textContent = complaint.id;
  document.getElementById('conf-date').textContent = complaint.date;
  document.getElementById('conf-status').innerHTML = '<span class="badge badge-pending">Pending</span>';
  box.scrollIntoView({ behavior: 'smooth', block: 'center' });
}
