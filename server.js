const express = require('express');
const axios = require('axios');
const cheerio = require('cheerio');
const cors = require('cors');
const path = require('path');
const MOCK_JOBS = require('./mock-jobs');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ─── Experience-level keyword detection ──────────────────────────────────────

const LEVEL_KEYWORDS = {
  entry:  ['junior', 'entry', 'entry-level', 'associate', 'graduate', 'jr.', ' jr ', 'new grad', 'internship', 'intern', 'apprentice', 'trainee'],
  mid:    ['mid', 'intermediate', 'mid-level', ' ii ', 'engineer ii', 'developer ii'],
  senior: ['senior', 'lead', 'principal', 'staff', ' sr.', ' sr ', 'head of', 'vp ', 'director', 'architect', 'distinguished', 'manager']
};

const TECH_KEYWORDS = [
  'software', 'engineer', 'developer', 'programmer', 'coding', 'computer science',
  'frontend', 'front-end', 'backend', 'back-end', 'full stack', 'fullstack',
  'devops', 'platform', 'data engineer', 'machine learning', 'ml ', 'ai ', 'sre',
  'site reliability', 'mobile', 'ios', 'android', 'web developer', 'qa engineer',
  'security engineer', 'infrastructure', 'cloud engineer', 'embedded', 'firmware'
];

function detectLevel(title, description = '') {
  const text = (title + ' ' + description).toLowerCase();
  for (const [lvl, words] of Object.entries(LEVEL_KEYWORDS)) {
    if (words.some(w => text.includes(w))) return lvl;
  }
  return 'mid';
}

function isTechJob(title) {
  const t = title.toLowerCase();
  return TECH_KEYWORDS.some(k => t.includes(k));
}

function normalizeJob(job) {
  return {
    id:          job.id,
    title:       job.title,
    company:     job.company,
    location:    job.location,
    level:       job.level,
    tags:        job.tags || [],
    url:         job.url,
    posted:      job.posted || null,
    source:      job.source,
    description: job.description || ''
  };
}

// ─── Source: The Muse API ─────────────────────────────────────────────────────

const MUSE_LEVELS = {
  entry:  ['Entry Level', 'Internship'],
  mid:    ['Mid Level'],
  senior: ['Senior Level', 'Management', 'Director']
};

const MUSE_CATEGORIES = [
  'Software Engineer', 'Data Science', 'IT', 'Developer', 'Back-End Developer',
  'Front-End Developer', 'Mobile Developer', 'Dev-Ops / SysAdmin', 'QA'
];

async function fetchMuse(level, page = 1) {
  const levelParams = MUSE_LEVELS[level] || MUSE_LEVELS.mid;
  const params = new URLSearchParams();
  MUSE_CATEGORIES.forEach(c => params.append('category', c));
  levelParams.forEach(l => params.append('level', l));
  params.set('page', page);
  params.set('descending', 'true');

  const url = `https://www.themuse.com/api/public/jobs?${params.toString()}`;
  const { data } = await axios.get(url, { timeout: 10000 });

  return (data.results || []).map(j => normalizeJob({
    id:          'muse-' + j.id,
    title:       j.name,
    company:     j.company?.name || 'Unknown',
    location:    j.locations?.map(l => l.name).join(', ') || 'Remote',
    level,
    tags:        (j.categories || []).map(c => c.name),
    url:         j.refs?.landing_page || '#',
    posted:      j.publication_date,
    source:      'The Muse',
    description: j.contents ? cheerio.load(j.contents).text().slice(0, 300) : ''
  }));
}

// ─── Source: Remotive API ─────────────────────────────────────────────────────

const REMOTIVE_CATEGORIES = [
  'software-dev', 'devops-sysadmin', 'data', 'backend', 'frontend', 'mobile', 'qa'
];

async function fetchRemotive(level) {
  const results = [];
  for (const cat of REMOTIVE_CATEGORIES) {
    try {
      const { data } = await axios.get(
        `https://remotive.com/api/remote-jobs?category=${cat}&limit=50`,
        { timeout: 10000 }
      );
      results.push(...(data.jobs || []));
    } catch { /* skip failed category */ }
  }

  const seen = new Set();
  return results
    .filter(j => {
      if (seen.has(j.id)) return false;
      seen.add(j.id);
      return isTechJob(j.title) && detectLevel(j.title, j.description) === level;
    })
    .map(j => normalizeJob({
      id:          'remotive-' + j.id,
      title:       j.title,
      company:     j.company_name,
      location:    j.candidate_required_location || 'Remote',
      level,
      tags:        (j.tags || []).slice(0, 5),
      url:         j.url,
      posted:      j.publication_date,
      source:      'Remotive',
      description: cheerio.load(j.description || '').text().slice(0, 300)
    }));
}

// ─── Source: Arbeitnow API ────────────────────────────────────────────────────

async function fetchArbeitnow(level, page = 1) {
  const { data } = await axios.get(
    `https://arbeitnow.com/api/job-board-api?page=${page}`,
    { timeout: 10000 }
  );

  return (data.data || [])
    .filter(j => isTechJob(j.title) && detectLevel(j.title, j.description) === level)
    .map(j => normalizeJob({
      id:          'arbeitnow-' + j.slug,
      title:       j.title,
      company:     j.company_name,
      location:    j.location || 'Remote',
      level,
      tags:        (j.tags || []).slice(0, 5),
      url:         j.url,
      posted:      j.created_at ? new Date(j.created_at * 1000).toISOString() : null,
      source:      'Arbeitnow',
      description: cheerio.load(j.description || '').text().slice(0, 300)
    }));
}

// ─── Source: We Work Remotely (scraper) ──────────────────────────────────────

async function fetchWeWorkRemotely(level) {
  const categories = [
    'https://weworkremotely.com/categories/remote-programming-jobs',
    'https://weworkremotely.com/categories/remote-full-stack-programming-jobs',
    'https://weworkremotely.com/categories/remote-front-end-programming-jobs',
    'https://weworkremotely.com/categories/remote-back-end-programming-jobs',
    'https://weworkremotely.com/categories/remote-devops-sysadmin-jobs'
  ];

  const results = [];

  for (const catUrl of categories) {
    try {
      const { data } = await axios.get(catUrl, {
        timeout: 10000,
        headers: { 'User-Agent': 'Mozilla/5.0 (compatible; JobScraper/1.0)' }
      });
      const $ = cheerio.load(data);

      $('section.jobs article').each((_, el) => {
        const title   = $(el).find('.title').text().trim();
        const company = $(el).find('.company').text().trim();
        const loc     = $(el).find('.region').text().trim() || 'Remote';
        const href    = $(el).find('a[href*="/remote-jobs/"]').first().attr('href') || '';
        const url     = href.startsWith('http') ? href : 'https://weworkremotely.com' + href;

        if (!title || !isTechJob(title)) return;
        if (detectLevel(title) !== level) return;

        results.push(normalizeJob({
          id:      'wwr-' + Buffer.from(url).toString('base64').slice(0, 16),
          title, company, location: loc, level, tags: [], url,
          posted:  null, source: 'We Work Remotely', description: ''
        }));
      });
    } catch { /* skip failed category */ }
  }

  return results;
}

// ─── Fetch from all live sources concurrently ─────────────────────────────────

async function fetchLiveSources(level, page) {
  const [muse, remotive, arbeitnow, wwr] = await Promise.allSettled([
    fetchMuse(level, page),
    fetchRemotive(level),
    fetchArbeitnow(level, page),
    fetchWeWorkRemotely(level)
  ]);

  const jobs = [
    ...(muse.status      === 'fulfilled' ? muse.value      : []),
    ...(remotive.status  === 'fulfilled' ? remotive.value  : []),
    ...(arbeitnow.status === 'fulfilled' ? arbeitnow.value : []),
    ...(wwr.status       === 'fulfilled' ? wwr.value       : [])
  ];

  const sources = {
    muse:      muse.status      === 'fulfilled' ? muse.value.length      : 'error',
    remotive:  remotive.status  === 'fulfilled' ? remotive.value.length  : 'error',
    arbeitnow: arbeitnow.status === 'fulfilled' ? arbeitnow.value.length : 'error',
    wwr:       wwr.status       === 'fulfilled' ? wwr.value.length       : 'error'
  };

  return { jobs, sources };
}

// ─── API Route ────────────────────────────────────────────────────────────────

app.get('/api/jobs', async (req, res) => {
  const level  = ['entry', 'mid', 'senior'].includes(req.query.level) ? req.query.level : 'mid';
  const page   = parseInt(req.query.page) || 1;
  const search = (req.query.search || '').toLowerCase().trim();

  try {
    let jobs, sources, usingDemo = false;

    const { jobs: liveJobs, sources: liveSources } = await fetchLiveSources(level, page);
    const liveCount = liveJobs.length;

    if (liveCount > 0) {
      jobs    = liveJobs;
      sources = liveSources;
    } else {
      // All live sources failed (no network) — serve mock data
      usingDemo = true;
      jobs    = MOCK_JOBS.filter(j => j.level === level);
      sources = { muse: 'offline', remotive: 'offline', arbeitnow: 'offline', wwr: 'offline' };
    }

    // Deduplicate by title + company
    const seen = new Set();
    jobs = jobs.filter(j => {
      const key = (j.title + j.company).toLowerCase().replace(/\s+/g, '');
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });

    // Search filter
    if (search) {
      jobs = jobs.filter(j =>
        j.title.toLowerCase().includes(search) ||
        j.company.toLowerCase().includes(search) ||
        j.tags.some(t => t.toLowerCase().includes(search)) ||
        j.description.toLowerCase().includes(search)
      );
    }

    // Sort newest first
    jobs.sort((a, b) => {
      if (a.posted && b.posted) return new Date(b.posted) - new Date(a.posted);
      if (a.posted) return -1;
      if (b.posted) return 1;
      return 0;
    });

    res.json({ jobs, total: jobs.length, page, level, sources, demo: usingDemo });
  } catch (err) {
    console.error('Job fetch error:', err.message);
    res.status(500).json({ error: 'Failed to fetch jobs', detail: err.message });
  }
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Job scraper running → http://localhost:${PORT}`);
});
