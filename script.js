const STORAGE_KEY = 'findit_items';
const CATEGORIES = [
  'Electronics', 'Bags', 'Keys', 'IDs & Cards',
  'Books & Supplies', 'Clothing', 'Bottles & Containers', 'Other'
];
const USER_KEY = 'findit_user';
const ALLOWED_DOMAIN = '.edu.ph'; // Change to '@nbsc.edu.ph' if you want one specific school only

function getLoggedInUser() {
  return sessionStorage.getItem(USER_KEY);
}

// Protect app.html: redirect back to index.html if not logged in
if (document.getElementById('grid') && !getLoggedInUser()) {
  window.location.replace('index.html');
}

// Login Overlay Logic on index.html
const loginDialog = document.getElementById('login-dialog');
if (loginDialog) {
  const loginForm = document.getElementById('login-form');
  const loginEmail = document.getElementById('login-email');
  const loginErr = document.getElementById('err-login');

  if (!getLoggedInUser()) {
    loginDialog.showModal();
  }

  // Prevent closing the required login modal with Escape key
  loginDialog.addEventListener('cancel', (e) => e.preventDefault());

  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = loginEmail.value.trim().toLowerCase();
    const isValid = email.includes('@') && email.endsWith(ALLOWED_DOMAIN);

    loginErr.hidden = isValid;
    if (!isValid) {
      loginEmail.focus();
      return;
    }

    sessionStorage.setItem(USER_KEY, email);
    loginDialog.close();
    updateAuthNav();
    showToast(`Signed in as ${email}`);
  });
}

// Sign Out Button
function updateAuthNav() {
  const logoutBtn = document.getElementById('logout-btn');
  if (!logoutBtn) return;
  const user = getLoggedInUser();
  logoutBtn.hidden = !user;
  logoutBtn.onclick = () => {
    sessionStorage.removeItem(USER_KEY);
    window.location.href = 'index.html';
  };
}
updateAuthNav();

function getItems() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

function saveItems(items) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), 2800);
}

// Homepage Stats (index.html)
const statLost = document.getElementById('stat-lost');
if (statLost) {
  const items = getItems();
  statLost.textContent = items.filter(i => i.type === 'lost').length;
  document.getElementById('stat-found').textContent = items.filter(i => i.type === 'found').length;
  document.getElementById('stat-total').textContent = items.length;
}

// App Page Logic (app.html)
const grid = document.getElementById('grid');
if (grid) {
  const filterCategory = document.getElementById('filter-category');
  const formCategory = document.getElementById('f-category');
  const reportForm = document.getElementById('report-form');
  const dateInput = document.getElementById('f-date');

  // Default date to today
  if (dateInput && !dateInput.value) {
    dateInput.value = new Date().toISOString().split('T')[0];
  }

  // Pre-select Lost or Found if opened via homepage action links (?type=lost or ?type=found)
  const urlType = new URLSearchParams(window.location.search).get('type');
  if (urlType === 'lost' || urlType === 'found') {
    const radio = reportForm.querySelector(`input[name="type"][value="${urlType}"]`);
    if (radio) radio.checked = true;
  }

  // Populate category dropdowns
  CATEGORIES.forEach(cat => {
    filterCategory.innerHTML += `<option value="${cat}">${cat}</option>`;
    formCategory.innerHTML += `<option value="${cat}">${cat}</option>`;
  });

  // Update sidebar checklist progress
  function updateChecklist() {
    const hasWhereWhen = document.getElementById('f-location').value.trim() !== '' || dateInput.value !== '';
    const hasDetails = document.getElementById('f-name').value.trim() !== '' || document.getElementById('f-description').value.trim() !== '';
    document.getElementById('step-2').classList.toggle('done', hasWhereWhen);
    document.getElementById('step-3').classList.toggle('done', hasDetails);
  }

  reportForm.addEventListener('input', updateChecklist);
  reportForm.addEventListener('reset', () => {
    setTimeout(() => {
      dateInput.value = new Date().toISOString().split('T')[0];
      document.getElementById('err-name').hidden = true;
      document.getElementById('err-location').hidden = true;
      document.getElementById('f-name').removeAttribute('aria-invalid');
      document.getElementById('f-location').removeAttribute('aria-invalid');
      updateChecklist();
    }, 0);
  });
  updateChecklist();

  // Render filtered cards (US1)
  function renderItems() {
    const query = document.getElementById('q').value.toLowerCase().trim();
    const cat = filterCategory.value;
    const status = document.getElementById('filter-status').value;

    const filtered = getItems().filter(item => {
      const matchText = `${item.name} ${item.location} ${item.description}`.toLowerCase().includes(query);
      const matchCat = cat === 'all' || item.category === cat;
      const matchStatus = status === 'all' || item.type === status;
      return matchText && matchCat && matchStatus;
    });

    document.getElementById('result-count').textContent = `${filtered.length} ${filtered.length === 1 ? 'item' : 'items'} shown`;
    document.getElementById('empty').hidden = filtered.length > 0;
    grid.hidden = filtered.length === 0;

    grid.innerHTML = filtered.map(item => `
      <article class="card">
        <span class="badge ${item.type}">${item.type}</span>
        <h2>${item.name}</h2>
        <p class="meta">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10Z"/>
            <circle cx="12" cy="11" r="2"/>
          </svg>
          <span>${item.location}</span>
        </p>
        <div class="card-foot">
          <span class="date">${item.category} • ${item.date || 'No date'}</span>
          <div class="card-actions">
            <button class="link-btn" type="button" onclick="openDetails('${item.id}')">View details</button>
          </div>
        </div>
      </article>
    `).join('');
  }

  // Form Submission & Validation (US2)
  reportForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameInput = document.getElementById('f-name');
    const locInput = document.getElementById('f-location');
    const nameErr = document.getElementById('err-name');
    const locErr = document.getElementById('err-location');

    const nameValid = nameInput.value.trim() !== '';
    const locValid = locInput.value.trim() !== '';

    nameErr.hidden = nameValid;
    locErr.hidden = locValid;
    nameInput.setAttribute('aria-invalid', String(!nameValid));
    locInput.setAttribute('aria-invalid', String(!locValid));

    if (!nameValid || !locValid) {
      (!nameValid ? nameInput : locInput).focus();
      return;
    }

    const selectedType = reportForm.querySelector('input[name="type"]:checked').value;
    const newItem = {
      id: Date.now().toString(),
      type: selectedType,
      name: nameInput.value.trim(),
      category: formCategory.value,
      location: locInput.value.trim(),
      date: dateInput.value,
      contact: document.getElementById('f-contact').value.trim(),
      description: document.getElementById('f-description').value.trim()
    };

    const items = getItems();
    items.unshift(newItem);
    saveItems(items);
    reportForm.reset();
    renderItems();
    showToast('Report saved to board.');
    document.querySelector('.items-wrap').scrollIntoView({ behavior: 'smooth' });
  });

  // Details Modal (US3)
  const dialog = document.getElementById('detail-dialog');
  window.openDetails = (id) => {
    const item = getItems().find(i => i.id === id);
    if (!item) return;

    const badge = document.getElementById('dlg-badge');
    badge.className = `badge ${item.type}`;
    badge.textContent = item.type;
    document.getElementById('dlg-title').textContent = item.name;
    document.getElementById('dlg-body').innerHTML = `
      <div><dt>Category</dt><dd>${item.category}</dd></div>
      <div><dt>Location</dt><dd>${item.location}</dd></div>
      <div><dt>Date</dt><dd>${item.date || 'Not specified'}</dd></div>
      <div><dt>Contact</dt><dd>${item.contact || 'Not specified'}</dd></div>
      <div><dt>Description</dt><dd>${item.description || 'No description provided.'}</dd></div>
    `;
    dialog.showModal();
  };

  document.getElementById('dlg-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });

  // Live Filter Listeners & Initial Render
  document.getElementById('q').addEventListener('input', renderItems);
  filterCategory.addEventListener('change', renderItems);
  document.getElementById('filter-status').addEventListener('change', renderItems);
  renderItems();
}