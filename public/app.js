/* ── State ─────────────────────────────────────────────────────────────── */
const state = {
  level:    'mid',
  search:   '',
  loading:  false,
  debounce: null
};

/* ── DOM refs ──────────────────────────────────────────────────────────── */
const $searchInput   = document.getElementById('search-input');
const $clearSearch   = document.getElementById('clear-search');
const $loading       = document.getElementById('loading');
const $errorState    = document.getElementById('error-state');
const $errorMsg      = document.getElementById('error-msg');
const $retryBtn      = document.getElementById('retry-btn');
const $emptyState    = document.getElementById('empty-state');
const $jobsGrid      = document.getElementById('jobs-grid');
const $resultsCount  = document.getElementById('results-count');
const $sourceBadges  = document.getElementById('source-badges');
const $levelBtns     = document.querySelectorAll('.level-btn');
const $demoBanner    = document.getElementById('demo-banner');

/* ── Helpers ───────────────────────────────────────────────────────────── */

function show(el) { el.hidden = false; }
function hide(el) { el.hidden = true; }

function formatDate(isoString) {
  if (!isoString) return '';
  const d = new Date(isoString);
  if (isNaN(d)) return '';
  const now  = new Date();
  const diff = Math.floor((now - d) / 86400000);
  if (diff === 0) return 'Today';
  if (diff === 1) return 'Yesterday';
  if (diff < 7)  return `${diff} days ago`;
  if (diff < 30) return `${Math.floor(diff / 7)}w ago`;
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function levelLabel(level) {
  return { entry: 'Entry', mid: 'Mid', senior: 'Senior' }[level] || level;
}

function companyInitials(name) {
  if (!name) return '?';
  const words = name.replace(/[^A-Za-z0-9\s]/g, '').trim().split(/\s+/);
  if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase();
  return name.slice(0, 2).toUpperCase();
}

/* ── Build a job card ──────────────────────────────────────────────────── */
function buildCard(job) {
  const initials = companyInitials(job.company);
  const posted   = formatDate(job.posted);

  const tagsHtml = job.tags.length
    ? `<div class="card-tags">${job.tags.slice(0, 5).map(t =>
        `<span class="tag">${escHtml(t)}</span>`).join('')}</div>`
    : '';

  const descHtml = job.description
    ? `<p class="card-description">${escHtml(job.description)}</p>`
    : '';

  const card = document.createElement('a');
  card.className  = 'job-card';
  card.href       = job.url;
  card.target     = '_blank';
  card.rel        = 'noopener noreferrer';
  card.setAttribute('aria-label', `${job.title} at ${job.company}`);

  card.innerHTML = `
    <div class="card-top">
      <div class="card-company-logo">${escHtml(initials)}</div>
      <div class="card-header">
        <div class="card-title">${escHtml(job.title)}</div>
        <div class="card-company">${escHtml(job.company)}</div>
      </div>
      <span class="source-pill">${escHtml(job.source)}</span>
    </div>

    <div class="card-meta">
      <span class="meta-item">
        <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24"
          fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
          <circle cx="12" cy="10" r="3"></circle>
        </svg>
        ${escHtml(job.location)}
      </span>
      <span class="level-badge ${job.level}">${levelLabel(job.level)}</span>
    </div>

    ${descHtml}
    ${tagsHtml}

    <div class="card-footer">
      <span class="apply-link">
        Apply
        <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24"
          fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <line x1="5" y1="12" x2="19" y2="12"></line>
          <polyline points="12 5 19 12 12 19"></polyline>
        </svg>
      </span>
      ${posted ? `<span class="posted-date">${posted}</span>` : ''}
    </div>
  `;

  return card;
}

/* ── XSS-safe HTML escape ──────────────────────────────────────────────── */
function escHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/* ── Render source badges ──────────────────────────────────────────────── */
function renderSourceBadges(sources, isDemo = false) {
  $sourceBadges.innerHTML = '';
  if (isDemo) return; // banner already explains demo mode

  const names = {
    muse:      'The Muse',
    remotive:  'Remotive',
    arbeitnow: 'Arbeitnow',
    wwr:       'WWR'
  };
  for (const [key, count] of Object.entries(sources)) {
    const badge = document.createElement('span');
    const ok    = typeof count === 'number';
    badge.className = `source-badge ${ok ? 'ok' : 'error'}`;
    badge.textContent = ok ? `${names[key] || key} (${count})` : `${names[key] || key} ✕`;
    $sourceBadges.appendChild(badge);
  }
}

/* ── Fetch & render jobs ───────────────────────────────────────────────── */
async function loadJobs() {
  if (state.loading) return;
  state.loading = true;

  hide($errorState);
  hide($emptyState);
  hide($jobsGrid);
  show($loading);
  $resultsCount.textContent  = '';
  $sourceBadges.innerHTML    = '';

  const params = new URLSearchParams({ level: state.level });
  if (state.search) params.set('search', state.search);

  try {
    const res  = await fetch(`/api/jobs?${params}`);
    if (!res.ok) throw new Error(`Server error ${res.status}`);
    const data = await res.json();

    hide($loading);

    // Show / hide demo mode banner
    if ($demoBanner) {
      $demoBanner.hidden = !data.demo;
    }

    if (!data.jobs || data.jobs.length === 0) {
      show($emptyState);
      $resultsCount.innerHTML = '<strong>0</strong> jobs found';
      if (data.sources) renderSourceBadges(data.sources);
      return;
    }

    $resultsCount.innerHTML =
      `<strong>${data.jobs.length}</strong> job${data.jobs.length !== 1 ? 's' : ''} found`;
    if (data.sources) renderSourceBadges(data.sources, data.demo);

    $jobsGrid.innerHTML = '';
    data.jobs.forEach(job => $jobsGrid.appendChild(buildCard(job)));
    show($jobsGrid);

  } catch (err) {
    hide($loading);
    $errorMsg.textContent = `Failed to load jobs: ${err.message}`;
    show($errorState);
    console.error(err);
  } finally {
    state.loading = false;
  }
}

/* ── Event listeners ───────────────────────────────────────────────────── */

$levelBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    $levelBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    state.level  = btn.dataset.level;
    state.search = '';
    $searchInput.value = '';
    hide($clearSearch);
    loadJobs();
  });
});

$searchInput.addEventListener('input', () => {
  const val = $searchInput.value.trim();
  $clearSearch.hidden = !val;
  state.search = val;
  clearTimeout(state.debounce);
  state.debounce = setTimeout(loadJobs, 400);
});

$clearSearch.addEventListener('click', () => {
  $searchInput.value = '';
  $clearSearch.hidden = true;
  state.search = '';
  loadJobs();
});

$retryBtn.addEventListener('click', loadJobs);

/* ── Initial load ──────────────────────────────────────────────────────── */
loadJobs();
