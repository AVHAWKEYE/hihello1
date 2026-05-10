const API = 'http://localhost:3000/api/students';

let allStudents = [];
let deleteTargetId = null;

// ── Bootstrap ───────────────────────────────────────────────────────────────
window.addEventListener('DOMContentLoaded', loadStudents);

// ── Load & render ───────────────────────────────────────────────────────────
async function loadStudents() {
  showLoading(true);
  try {
    const res  = await fetch(API);
    const json = await res.json();
    allStudents = json.data || [];
    populateCourseFilter(allStudents);
    updateStats(allStudents);
    applyFilters();
    toast('Data refreshed ✓', 'success');
  } catch (err) {
    showLoading(false);
    showEmpty(true);
    toast('Could not reach API — is the server running?', 'error');
  }
}

function renderTable(students) {
  const tbody = document.getElementById('table-body');
  tbody.innerHTML = '';

  if (!students.length) { showEmpty(true); showTable(false); return; }
  showEmpty(false); showTable(true);

  students.forEach((s, i) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${i + 1}</td>
      <td>
        <div class="cell-name">${esc(s.name)}</div>
        <div class="cell-email">${esc(s.email)}</div>
      </td>
      <td>${esc(s.email)}</td>
      <td>${s.age}</td>
      <td>${esc(s.course)}</td>
      <td><span class="grade-badge ${gradeClass(s.grade)}">${esc(s.grade)}</span></td>
      <td>${s.enrollmentYear || '—'}</td>
      <td>
        <div class="action-btns">
          <button class="btn-icon edit" title="Edit" onclick="openModal('${s.id}')">✏️ Edit</button>
          <button class="btn-icon del"  title="Delete" onclick="openDelete('${s.id}', '${esc(s.name)}')">🗑️</button>
        </div>
      </td>
    `;
    // stagger animation
    tr.style.animationDelay = `${i * 40}ms`;
    tbody.appendChild(tr);
  });
}

// ── Stats ───────────────────────────────────────────────────────────────────
function updateStats(students) {
  document.getElementById('sc-total').textContent   = students.length;
  document.getElementById('total-count').textContent = students.length;
  document.getElementById('sc-aplus').textContent   = students.filter(s => s.grade === 'A+').length;
  const ages = students.map(s => s.age).filter(Boolean);
  document.getElementById('sc-age').textContent     = ages.length ? (ages.reduce((a,b)=>a+b,0)/ages.length).toFixed(1) : '—';
  const courses = new Set(students.map(s => s.course));
  document.getElementById('sc-courses').textContent = courses.size;
}

// ── Filters ─────────────────────────────────────────────────────────────────
function applyFilters() {
  const name   = document.getElementById('search-name').value.trim().toLowerCase();
  const course = document.getElementById('filter-course').value.toLowerCase();
  const grade  = document.getElementById('filter-grade').value;

  const filtered = allStudents.filter(s => {
    const matchName   = !name   || s.name.toLowerCase().includes(name);
    const matchCourse = !course || s.course.toLowerCase().includes(course);
    const matchGrade  = !grade  || s.grade === grade;
    return matchName && matchCourse && matchGrade;
  });

  showLoading(false);
  renderTable(filtered);
}

function clearFilters() {
  document.getElementById('search-name').value    = '';
  document.getElementById('filter-course').value  = '';
  document.getElementById('filter-grade').value   = '';
  applyFilters();
}

function populateCourseFilter(students) {
  const sel = document.getElementById('filter-course');
  const courses = [...new Set(students.map(s => s.course))].sort();
  // keep first option
  sel.innerHTML = '<option value="">All Courses</option>' +
    courses.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join('');
}

// ── Modal: Add / Edit ───────────────────────────────────────────────────────
function openModal(id = null) {
  const overlay = document.getElementById('modal-overlay');
  const title   = document.getElementById('modal-title');
  const submit  = document.getElementById('form-submit');
  resetForm();

  if (id) {
    const s = allStudents.find(x => x.id === id);
    if (!s) return;
    title.textContent          = '✏️ Edit Student';
    submit.textContent         = 'Update Student';
    document.getElementById('form-id').value     = s.id;
    document.getElementById('form-name').value   = s.name;
    document.getElementById('form-email').value  = s.email;
    document.getElementById('form-age').value    = s.age;
    document.getElementById('form-course').value = s.course;
    document.getElementById('form-grade').value  = s.grade || '';
    document.getElementById('form-year').value   = s.enrollmentYear || '';
  } else {
    title.textContent  = '➕ Add Student';
    submit.textContent = 'Save Student';
  }

  overlay.classList.add('active');
}

function closeModal() {
  document.getElementById('modal-overlay').classList.remove('active');
  resetForm();
}

function handleOverlayClick(e) {
  if (e.target === document.getElementById('modal-overlay')) closeModal();
}

function resetForm() {
  document.getElementById('student-form').reset();
  document.getElementById('form-id').value = '';
  hideFormError();
}

async function submitForm(e) {
  e.preventDefault();
  hideFormError();

  const id     = document.getElementById('form-id').value;
  const body   = {
    name:           document.getElementById('form-name').value.trim(),
    email:          document.getElementById('form-email').value.trim(),
    age:            parseInt(document.getElementById('form-age').value),
    course:         document.getElementById('form-course').value.trim(),
    grade:          document.getElementById('form-grade').value || undefined,
    enrollmentYear: parseInt(document.getElementById('form-year').value) || undefined
  };

  const isEdit = Boolean(id);
  const url    = isEdit ? `${API}/${id}` : API;
  const method = isEdit ? 'PUT' : 'POST';

  try {
    const res  = await fetch(url, { method, headers: {'Content-Type':'application/json'}, body: JSON.stringify(body) });
    const json = await res.json();

    if (!json.success) {
      showFormError(json.errors ? json.errors.join('\n') : json.message);
      return;
    }

    closeModal();
    await loadStudents();
    toast(isEdit ? `"${body.name}" updated ✓` : `"${body.name}" added ✓`, 'success');
  } catch {
    showFormError('Network error — check server connection');
  }
}

// ── Modal: Delete ────────────────────────────────────────────────────────────
function openDelete(id, name) {
  deleteTargetId = id;
  document.getElementById('delete-name').textContent = name;
  document.getElementById('delete-overlay').classList.add('active');
}

function closeDelete() {
  deleteTargetId = null;
  document.getElementById('delete-overlay').classList.remove('active');
}

function handleDeleteOverlay(e) {
  if (e.target === document.getElementById('delete-overlay')) closeDelete();
}

async function confirmDelete() {
  if (!deleteTargetId) return;
  try {
    const res  = await fetch(`${API}/${deleteTargetId}`, { method: 'DELETE' });
    const json = await res.json();
    closeDelete();
    if (json.success) {
      const name = json.data?.deletedStudent?.name || 'Student';
      await loadStudents();
      toast(`"${name}" deleted`, 'info');
    } else {
      toast(json.message || 'Delete failed', 'error');
    }
  } catch {
    toast('Network error', 'error');
  }
}

// ── UI Helpers ───────────────────────────────────────────────────────────────
function showLoading(v)  { document.getElementById('loading').style.display   = v ? 'flex'  : 'none'; }
function showEmpty(v)    { document.getElementById('empty-state').style.display = v ? 'flex' : 'none'; }
function showTable(v)    { document.getElementById('table-wrap').style.display = v ? 'block' : 'none'; }

function showFormError(msg) {
  const el = document.getElementById('form-error');
  el.textContent = msg; el.style.display = 'block';
}
function hideFormError() { document.getElementById('form-error').style.display = 'none'; }

// ── Grade badge class ────────────────────────────────────────────────────────
function gradeClass(grade = '') {
  const g = grade.toUpperCase();
  if (g.startsWith('A')) return 'grade-a';
  if (g.startsWith('B')) return 'grade-b';
  if (g.startsWith('C')) return 'grade-c';
  return 'grade-df';
}

// ── Toast ─────────────────────────────────────────────────────────────────────
let toastTimer;
function toast(msg, type = 'info') {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.className = `toast ${type} show`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.classList.remove('show'); }, 3200);
}

// ── Esc helper ────────────────────────────────────────────────────────────────
function esc(str) {
  const div = document.createElement('div');
  div.appendChild(document.createTextNode(str || ''));
  return div.innerHTML;
}
