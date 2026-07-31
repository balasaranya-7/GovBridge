/* =========================================================
   GovBridge — tracking.js
   Handles complaint search & progress timeline on tracking.html
   ========================================================= */

const DUMMY_COMPLAINTS = [
  {
    id: 'GB-2026-10234',
    category: 'Water Supply',
    description: 'No water supply in Ward 12 for the last 4 days.',
    priority: 'High',
    date: '12 Jul 2026',
    status: 'Resolved',
    officer: {
      name: 'R. Srinivas Rao',
      designation: 'Assistant Engineer, PHED',
      response: 'Pipeline leakage identified and repaired near Ward 12 main junction. Supply restored.',
      resolutionDate: '18 Jul 2026'
    }
  },
  {
    id: 'GB-2026-10567',
    category: 'Road Maintenance',
    description: 'Large pothole near the Ameerpet bus stop causing accidents.',
    priority: 'Medium',
    date: '20 Jul 2026',
    status: 'In Progress',
    officer: {
      name: 'K. Lakshmi Devi',
      designation: 'Junior Engineer, Roads & Buildings',
      response: 'Site inspected. Pothole filling scheduled with the road maintenance crew this week.',
      resolutionDate: '—'
    }
  },
  {
    id: 'GB-2026-10812',
    category: 'Electricity',
    description: 'Frequent power cuts in the evening in Gachibowli sector 3.',
    priority: 'Medium',
    date: '24 Jul 2026',
    status: 'Under Review',
    officer: {
      name: 'Not yet assigned',
      designation: '—',
      response: 'Complaint forwarded to the electricity distribution division for review.',
      resolutionDate: '—'
    }
  },
  {
    id: 'GB-2026-11029',
    category: 'Sanitation',
    description: 'Garbage not collected in Kothapet colony for over a week.',
    priority: 'High',
    date: '27 Jul 2026',
    status: 'Pending',
    officer: {
      name: 'Not yet assigned',
      designation: '—',
      response: 'Your complaint has been received and is awaiting review by the concerned department.',
      resolutionDate: '—'
    }
  }
];

document.addEventListener('DOMContentLoaded', function () {
  initTrackingSearch();
  initStatusFilter();
});

function getAllComplaints() {
  const stored = JSON.parse(localStorage.getItem('govbridge_complaints') || '[]');
  return DUMMY_COMPLAINTS.concat(stored);
}

function initTrackingSearch() {
  const form = document.getElementById('tracking-search-form');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const input = document.getElementById('tracking-id-input');
    const query = input.value.trim().toUpperCase();

    if (!query) {
      window.GovBridge.showToast('Please enter a Complaint ID to search.');
      return;
    }

    const complaint = getAllComplaints().find(function (c) {
      return c.id.toUpperCase() === query;
    });

    if (!complaint) {
      window.GovBridge.showToast('No complaint found with that ID.');
      document.getElementById('tracking-result').classList.add('hidden');
      return;
    }

    renderComplaintResult(complaint);
  });
}

function renderComplaintResult(complaint) {
  const result = document.getElementById('tracking-result');
  if (!result) return;
  result.classList.remove('hidden');

  document.getElementById('res-id').textContent = complaint.id;
  document.getElementById('res-category').textContent = complaint.category;
  document.getElementById('res-description').textContent = complaint.description;
  document.getElementById('res-priority').textContent = complaint.priority;
  document.getElementById('res-date').textContent = complaint.date;

  const badgeMap = {
    'Pending': 'badge-pending',
    'Under Review': 'badge-review',
    'In Progress': 'badge-progress',
    'Resolved': 'badge-resolved'
  };
  document.getElementById('res-status').innerHTML =
    '<span class="badge ' + badgeMap[complaint.status] + '">' + complaint.status + '</span>';

  renderTimeline(complaint.status);

  document.getElementById('officer-name').textContent = complaint.officer.name;
  document.getElementById('officer-designation').textContent = complaint.officer.designation;
  document.getElementById('officer-response').textContent = complaint.officer.response;
  document.getElementById('officer-resolution-date').textContent = complaint.officer.resolutionDate;

  result.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function renderTimeline(currentStatus) {
  const stages = ['Pending', 'Under Review', 'In Progress', 'Resolved'];
  const stageIndex = stages.indexOf(currentStatus);
  const timeline = document.getElementById('progress-timeline');
  if (!timeline) return;

  const descriptions = {
    'Pending': 'Complaint received and logged into the system.',
    'Under Review': 'Complaint assigned to the concerned department for review.',
    'In Progress': 'Field officer is actively working on the resolution.',
    'Resolved': 'Issue resolved and closed by the department.'
  };

  timeline.innerHTML = stages.map(function (stage, idx) {
    const done = idx <= stageIndex;
    return '<div class="timeline-item ' + (done ? 'done' : '') + '">' +
      '<div class="timeline-dot">' + (done ? '✓' : '') + '</div>' +
      '<div class="timeline-title">' + stage + '</div>' +
      '<div class="timeline-desc">' + descriptions[stage] + '</div>' +
      '</div>';
  }).join('');
}

/* ---------- Status filter on a listing table (if present) ---------- */
function initStatusFilter() {
  const filter = document.getElementById('status-filter');
  const rows = document.querySelectorAll('#complaints-table tbody tr');
  if (!filter || rows.length === 0) return;

  filter.addEventListener('change', function () {
    const value = filter.value;
    rows.forEach(function (row) {
      if (value === 'all' || row.dataset.status === value) {
        row.style.display = '';
      } else {
        row.style.display = 'none';
      }
    });
  });
}
