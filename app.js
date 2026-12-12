// =========================================================
// SAFE STORAGE HELPERS
// =========================================================
function safeGet(key, fallback) {
  try {
    const val = localStorage.getItem(key);
    return val !== null ? val : fallback;
  } catch (e) {
    return fallback;
  }
}

function safeSet(key, val) {
  try {
    localStorage.setItem(key, val);
  } catch (e) {}
}

// =========================================================
// DATA ARTIS (DROPDOWN KHUSUS GANTI ARTIS / SEMUA ARTIS)
// =========================================================
const ARTISTS_DROPDOWN = [
  { id: 'treasure', name: 'TREASURE', fandom: 'Teume', emoji: '💎', soon: false },
  { id: 'babymonster', name: 'BABYMONSTER', fandom: 'MONSTIEZ', emoji: '🖤', soon: true },
  { id: 'bigbang', name: 'BIGBANG', fandom: 'V.I.P', emoji: '👑', soon: true },
  { id: 'blackpink', name: 'BLACKPINK', fandom: 'BLINK', emoji: '💗', soon: true },
];

// =========================================================
// GROUNDED DATA — TREASURE (DESEMBER 2026)
// =========================================================
const TREASURE_SONGS = [
  { id: 'jikjin', title: '직진 (JIKJIN)', era: 'The Second Step: Ch.1', year: 2022, playsM: 228.0, dailyK: 148, weeklyGain: '+1.03M', bars: [62, 65, 68, 74, 71, 82, 88], trend: 'rising', passing: 'Posisi #1 (Memimpin)', targetM: 230 },
  { id: 'darari', title: 'DARARI (다라리)', era: 'The Second Step: Ch.1', year: 2022, playsM: 205.4, dailyK: 112, weeklyGain: '+784K', bars: [70, 68, 72, 70, 74, 73, 75], trend: 'steady', passing: 'Jarak 22.6M dari JIKJIN', targetM: 210 },
  { id: 'boy', title: 'BOY', era: 'The First Step: Ch.1', year: 2020, playsM: 189.0, dailyK: 76, weeklyGain: '+532K', bars: [60, 58, 59, 57, 61, 59, 60], trend: 'steady', passing: 'Stabil di #3', targetM: 190 },
  { id: 'iloveyou', title: 'I LOVE YOU (사랑해)', era: 'The First Step: Ch.2', year: 2020, playsM: 183.0, dailyK: 72, weeklyGain: '+504K', bars: [55, 54, 52, 53, 51, 50, 49], trend: 'decreasing', passing: 'Stabil di #4', targetM: 185 },
  { id: 'ifi', title: 'IF I', era: '2026 Era (M Countdown #1)', year: 2026, playsM: 175.0, dailyK: 390, weeklyGain: '+2.73M', bars: [58, 66, 72, 79, 85, 92, 98], trend: 'rising', passing: 'Salip I LOVE YOU (~26 hr)', targetM: 180 },
  { id: 'shock', title: 'SHOCK', era: '2026 Era', year: 2026, playsM: 114.0, dailyK: 285, weeklyGain: '+1.99M', bars: [50, 54, 60, 65, 70, 76, 84], trend: 'rising', passing: 'Salip HELLO (~14 hr)', targetM: 120 },
  { id: 'hello', title: 'HELLO', era: 'The Second Step: Ch.2', year: 2022, playsM: 110.2, dailyK: 68, weeklyGain: '+476K', bars: [52, 51, 50, 48, 49, 47, 46], trend: 'decreasing', passing: 'Disalip SHOCK (~14 hr)', targetM: 115 },
  { id: 'move', title: 'MOVE (T5)', era: 'REBOOT (T5 Unit)', year: 2023, playsM: 85.0, dailyK: 54, weeklyGain: '+378K', bars: [45, 46, 44, 45, 47, 46, 46], trend: 'steady', passing: 'Stabil di #8', targetM: 90 },
  { id: 'mytreasure', title: 'MY TREASURE', era: 'The First Step: Effect', year: 2021, playsM: 78.0, dailyK: 48, weeklyGain: '+336K', bars: [40, 41, 39, 42, 41, 43, 44], trend: 'steady', passing: 'Menuju 80M (~42 hr)', targetM: 80 },
  { id: 'yellow', title: 'YELLOW', era: '2025 Era (Show Champion #1)', year: 2025, playsM: 64.5, dailyK: 62, weeklyGain: '+434K', bars: [48, 50, 52, 51, 53, 55, 57], trend: 'rising', passing: 'Stabil di #10', targetM: 70 },
];

const AWARDS_LIST = [
  { title: "2026 MAMA Awards — Fans' Choice & Visa Super Stage Artist", sub: 'Kyocera Dome Osaka • 20 Nov 2026', badge: '2 Trofi', color: 'amber' },
  { title: '2026 Korea Grand Music Awards (KGMA)', sub: '4 Penghargaan termasuk Daesang (Grand Prize) • Nov 2026', badge: '4 Trofi', color: 'purple' },
  { title: '2026 The Fact Music Awards (TMA)', sub: 'Artist of the Year & Stage Excellence • Sep 2026', badge: '2 Trofi', color: 'amber' },
  { title: 'M Countdown — IF I', sub: 'Music Show Win • 11 Jun 2026', badge: '2026 Win', color: 'sky' },
  { title: 'Show Champion — YELLOW', sub: 'Music Show Win • 19 Mar 2025', badge: '2025 Win', color: 'sky' },
  { title: 'Music Bank & Show Champion — JIKJIN', sub: '25 Feb & 23 Feb 2022', badge: '2 Trofi', color: 'sky' },
];

const TREASURE_STAGES = [
  {
    eventId: 'mama2026',
    event: '2026 MAMA Awards — Chapter 1',
    meta: '20 Nov 2026 • Kyocera Dome Osaka • 6:30',
    views: '5,622,124 views (4 video)',
    setlist: ['IF I (MAMA Ver.)', 'FREE YØUR MIND', 'SHOCK (Band Ver.)'],
  },
  {
    eventId: 'kgma2026',
    event: '2026 Korea Grand Music Awards (KGMA)',
    meta: 'Nov 2026 • Inspire Arena, Incheon • 8:15',
    views: '3,410,000 views',
    setlist: ['IF I', 'KING KONG (Rock Ver.)', 'BONA BONA'],
  },
];

const TREASURE_SCHEDULE = [
  { id: 's1', cat: 'content', title: 'TREASURE MAP EP.92', date: '3 Des 2026', detail: 'YouTube @treasure (807K+ views)' },
  { id: 's2', cat: 'birthday', title: 'Ulang Tahun Doyoung', date: '4 Des', detail: 'Kim Do-young (2003)' },
  { id: 's3', cat: 'content', title: 'SBS Gayo Daejeon 2026', date: '24–25 Des 2026', detail: 'Penampilan Spesial Akhir Tahun' },
  { id: 's4', cat: 'tour', title: 'Show Eropa — Patronaat Haarlem', date: '11 Feb 2027', detail: 'Haarlem, Belanda' },
  { id: 's5', cat: 'birthday', title: 'Ulang Tahun So Jung-hwan', date: '18 Feb', detail: 'Maknae TREASURE (2005)' },
  { id: 's6', cat: 'tour', title: 'Show Eropa — Podium Victorie', date: '7 Mar 2027', detail: 'Alkmaar, Belanda' },
  { id: 's7', cat: 'birthday', title: 'Ulang Tahun Jihoon', date: '14 Mar', detail: 'Park Ji-hoon (2000)' },
  { id: 's8', cat: 'birthday', title: 'Ulang Tahun Haruto', date: '5 Apr', detail: 'Watanabe Haruto (2004)' },
  { id: 's9', cat: 'birthday', title: 'Ulang Tahun Choi Hyun-suk', date: '21 Apr', detail: 'Choi Hyun-suk (1999)' },
  { id: 's10', cat: 'birthday', title: 'Ulang Tahun Yoshi', date: '15 Mei', detail: 'Kanemoto Yoshinori (2000)' },
  { id: 's11', cat: 'birthday', title: 'Ulang Tahun Yoon Jae-hyuk', date: '21 Jul', detail: 'Yoon Jae-hyuk (2001)' },
  { id: 's12', cat: 'anniversary', title: 'Anniversary Debut ke-7 TREASURE', date: '7 Agu 2027', detail: 'Debut 7 Agustus 2020 (BOY)' },
  { id: 's13', cat: 'birthday', title: 'Ulang Tahun Asahi (Leader)', date: '20 Agu', detail: 'Hamada Asahi (2001)' },
  { id: 's14', cat: 'birthday', title: 'Ulang Tahun Junkyu (Leader)', date: '9 Sep', detail: 'Kim Jun-kyu (2000)' },
  { id: 's15', cat: 'birthday', title: 'Ulang Tahun Park Jeong-woo', date: '28 Sep', detail: 'Park Jeong-woo (2004)' },
];

const FANDOM_STAGE_POLL = [
  { id: 'mama', label: 'MAMA 2026 — BACK TO THE REAL', votes: 3420 },
  { id: 'kgma', label: 'KGMA 2026 — Grand Medley', votes: 2150 },
  { id: 'pulseon', label: 'PULSE ON Tour — Encore Stage', votes: 1480 },
];

// =========================================================
// STATE
// =========================================================
let state = {
  page: 'beranda',
  theme: safeGet('pw_theme', 'dark'),
  liveRange: 'all',
  surgePlat: 'youtube',
  searchQuery: '',
  trSort: 'total',
  stageEvent: 'all',
  schedCat: 'all',
  votedPoll: safeGet('pw_tr_poll', ''),
  votedStagePoll: safeGet('pw_tr_stage_poll', ''),
  reminders: JSON.parse(safeGet('pw_tr_reminders', '[]') || '[]'),
};

let liveChartInstance = null;

// =========================================================
// TOAST, PAGE SWITCH & THEME
// =========================================================
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => el.classList.add('hidden'), 2600);
}

function setPage(page) {
  state.page = page;
  document.querySelectorAll('.page-section').forEach(sec => sec.classList.add('hidden'));
  const target = document.getElementById('page-' + page);
  if (target) target.classList.remove('hidden');

  document.querySelectorAll('.nav-page-btn').forEach(btn => {
    const active = btn.dataset.page === page;
    btn.className = active
      ? 'nav-page-btn px-3 py-1.5 rounded-full bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-300 whitespace-nowrap transition'
      : 'nav-page-btn px-3 py-1.5 rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap transition';
  });

  if (page === 'beranda') renderLiveChart();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function applyTheme(theme) {
  state.theme = theme;
  safeSet('pw_theme', theme);
  const html = document.documentElement;
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const isDark = theme === 'dark' || (theme === 'system' && prefersDark);
  html.classList.toggle('dark', isDark);

  document.querySelectorAll('.theme-btn').forEach(btn => {
    const active = btn.dataset.theme === theme;
    btn.classList.toggle('bg-white', active && !isDark);
    btn.classList.toggle('dark:bg-slate-700', active && isDark);
    btn.classList.toggle('text-purple-600', active);
    btn.classList.toggle('ring-1', active);
    btn.classList.toggle('ring-purple-500/40', active);
    btn.classList.toggle('shadow-sm', active);
  });

  renderLiveChart();
}

// =========================================================
// RENDERERS
// =========================================================
function renderArtistDropdown() {
  const list = document.getElementById('artistDropList');
  list.innerHTML = ARTISTS_DROPDOWN.map(a => `
    <button type="button" data-artist="${a.id}" class="artist-choice w-full px-3 py-2 rounded-xl flex items-center justify-between text-left text-xs hover:bg-slate-100 dark:hover:bg-slate-800 transition ${a.soon ? 'opacity-65' : 'bg-purple-500/10'}">
      <div class="flex items-center gap-2">
        <span>${a.emoji}</span>
        <div>
          <div class="font-bold">${a.name}</div>
          <div class="text-[10px] text-slate-400">${a.fandom}</div>
        </div>
      </div>
      ${a.soon
        ? '<span class="text-[10px] px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 font-bold">Soon</span>'
        : '<span class="font-bold text-purple-500">✓</span>'}
    </button>
  `).join('');

  document.querySelectorAll('#artistDropMenu .artist-choice').forEach(btn => {
    btn.addEventListener('click', () => {
      document.getElementById('artistDropMenu').classList.add('hidden');
      const id = btn.dataset.artist;
      if (id === 'treasure') {
        showToast('Sedang menampilkan data TREASURE.');
      } else {
        showToast('Artis lain & mode Semua Artis segera dibuka minggu depan!');
      }
    });
  });
}

function renderLiveChart() {
  const canvas = document.getElementById('liveChartCanvas');
  if (!canvas) return;
  if (liveChartInstance) liveChartInstance.destroy();

  const isDark = document.documentElement.classList.contains('dark');
  const gridColor = isDark ? 'rgba(148,163,184,0.12)' : 'rgba(15,23,42,0.06)';
  const tickColor = isDark ? '#94a3b8' : '#64748b';

  const allLabels = ['Jan 2022', 'Jan 2023', 'Jan 2024', 'Jan 2025', 'Jan 2026', 'Des 2026'];
  const allValues = [1.45, 2.24, 3.13, 3.82, 4.18, 4.35];

  const labels = state.liveRange === 'recent' ? allLabels.slice(2) : allLabels;
  const values = state.liveRange === 'recent' ? allValues.slice(2) : allValues;

  const ctx = canvas.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 0, 220);
  grad.addColorStop(0, 'rgba(139, 92, 246, 0.28)');
  grad.addColorStop(1, 'rgba(139, 92, 246, 0.0)');

  liveChartInstance = new Chart(canvas, {
    type: 'line',
    data: {
      labels,
      datasets: [{
        label: 'Kumulatif Views YouTube (Miliar)',
        data: values,
        borderColor: '#8b5cf6',
        backgroundColor: grad,
        tension: 0.35,
        fill: true,
        borderWidth: 2.5,
        pointRadius: 3.5,
        pointBackgroundColor: '#ec4899',
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { color: gridColor }, ticks: { color: tickColor, font: { size: 11 } } },
        y: {
          grid: { color: gridColor },
          ticks: {
            color: tickColor,
            font: { size: 11 },
            callback: (v) => v + 'B',
          },
        },
      },
    },
  });
}

function buildMiniBars(bars, trend) {
  const color = trend === 'rising' ? 'bg-emerald-500' : (trend === 'decreasing' ? 'bg-rose-500' : 'bg-amber-400');
  return `<div class="inline-flex items-end gap-0.5 h-5 px-1">${bars.map(v => {
    const h = Math.max(20, Math.min(100, v));
    return `<span class="w-1 rounded-t ${color}" style="height:${h}%"></span>`;
  }).join('')}</div>`;
}

function renderSurgesAndPoll() {
  const q = state.searchQuery.trim().toLowerCase();
  const sorted = [...TREASURE_SONGS]
    .filter(s => !q || s.title.toLowerCase().includes(q) || s.era.toLowerCase().includes(q))
    .sort((a, b) => b.dailyK - a.dailyK);

  const listEl = document.getElementById('surgeCardList');
  if (!sorted.length) {
    listEl.innerHTML = `<div class="py-6 text-center text-xs text-slate-400">Tidak ada lagu yang cocok.</div>`;
  } else {
    listEl.innerHTML = sorted.map((s, idx) => {
      const rank = idx + 1;
      const rankClass = rank === 1
        ? 'pw-gradient text-white'
        : (rank <= 3 ? 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300' : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400');

      const mult = state.surgePlat === 'spotify' ? 0.78 : (state.surgePlat === 'melon' ? 0.22 : 1);
      const dispTotal = (s.playsM * mult).toFixed(1) + 'M';

      return `
        <div class="p-2.5 sm:p-3 rounded-2xl bg-[#F5F6FA] dark:bg-slate-950/60 border border-slate-200/70 dark:border-slate-800 flex items-center justify-between gap-2.5 hover:border-purple-400/60 transition">
          <div class="flex items-center gap-2.5 min-w-0">
            <div class="w-7 h-7 rounded-xl flex items-center justify-center text-xs font-extrabold shrink-0 ${rankClass}">${rank}</div>
            <div class="min-w-0">
              <div class="font-bold text-xs sm:text-sm truncate">${s.title} <span class="font-normal text-slate-400">• TREASURE</span></div>
              <div class="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold">${s.weeklyGain} / minggu</div>
            </div>
          </div>
          <div class="flex items-center gap-2.5 shrink-0">
            <div class="hidden sm:block">${buildMiniBars(s.bars, s.trend)}</div>
            <div class="text-right font-mono font-bold text-xs sm:text-sm">${dispTotal}</div>
          </div>
        </div>
      `;
    }).join('');
  }

  const baseVotes = [2840, 2210, 1890, 1420, 1180, 960, 740, 480, 340, 221];
  const totalVotes = TREASURE_SONGS.reduce((acc, s, i) => acc + (baseVotes[i] || 200) + (state.votedPoll === s.id ? 1 : 0), 0);
  document.getElementById('pollTotalVotes').textContent = totalVotes.toLocaleString('id-ID') + ' suara';

  const pollEl = document.getElementById('pollOptions');
  pollEl.innerHTML = sorted.map((s, i) => {
    const v = (baseVotes[i] || 200) + (state.votedPoll === s.id ? 1 : 0);
    const pct = totalVotes > 0 ? Math.round((v / totalVotes) * 100) : 0;
    const picked = state.votedPoll === s.id;
    return `
      <button type="button" data-poll="${s.id}" class="poll-choice w-full text-left p-2.5 rounded-2xl border ${picked ? 'border-purple-500 bg-purple-500/10' : 'border-slate-200/80 dark:border-slate-800 hover:border-purple-400'} transition">
        <div class="flex justify-between text-xs font-semibold mb-1">
          <span class="truncate pr-2">${s.title} ${picked ? '✓' : ''}</span>
          <span class="shrink-0">${pct}%</span>
        </div>
        <div class="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
          <div class="h-full rounded-full pw-gradient transition-all duration-300" style="width:${pct}%"></div>
        </div>
      </button>
    `;
  }).join('');

  pollEl.querySelectorAll('.poll-choice').forEach(btn => {
    btn.addEventListener('click', () => {
      state.votedPoll = btn.dataset.poll;
      safeSet('pw_tr_poll', state.votedPoll);
      renderSurgesAndPoll();
      showToast('Suaramu tercatat di Polling Teume!');
    });
  });
}

function renderSongTableAndMilestones() {
  const q = state.searchQuery.trim().toLowerCase();
  let list = TREASURE_SONGS.filter(s => !q || s.title.toLowerCase().includes(q) || s.era.toLowerCase().includes(q));
  if (state.trSort === 'total') list.sort((a, b) => b.playsM - a.playsM);
  else if (state.trSort === 'daily') list.sort((a, b) => b.dailyK - a.dailyK);
  else if (state.trSort === 'year') list.sort((a, b) => b.year - a.year);

  document.getElementById('trSongTableBody').innerHTML = list.map((s, idx) => `
    <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
      <td class="py-2.5 px-2 font-bold text-slate-400">${idx + 1}</td>
      <td class="py-2.5 px-2">
        <div class="font-bold">${s.title}</div>
        <div class="text-[11px] text-slate-400">${s.era} • ${s.year}</div>
      </td>
      <td class="py-2.5 px-2 text-right font-mono font-bold">${s.playsM.toFixed(1)}M</td>
      <td class="py-2.5 px-2 text-right font-mono text-emerald-500 font-semibold">+${s.dailyK}K</td>
      <td class="py-2.5 px-2 text-center">${buildMiniBars(s.bars, s.trend)}</td>
      <td class="py-2.5 px-2 text-xs">
        <span class="px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 font-medium">${s.passing}</span>
      </td>
    </tr>
  `).join('');

  const targets = TREASURE_SONGS.filter(s => ['jikjin', 'boy', 'ifi', 'shock'].includes(s.id));
  document.getElementById('milestoneList').innerHTML = targets.map(s => {
    const remainM = Math.max(0.1, s.targetM - s.playsM);
    const days = Math.max(1, Math.ceil((remainM * 1000) / s.dailyK));
    const pct = Math.min(99, Math.round((s.playsM / s.targetM) * 100));
    return `
      <div class="space-y-1.5">
        <div class="flex items-center justify-between text-xs">
          <span class="font-bold">${s.title} <span class="text-slate-400 font-normal">→ ${s.targetM}M</span></span>
          <span class="font-mono font-bold text-purple-600 dark:text-purple-400">~${days} hari</span>
        </div>
        <div class="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
          <div class="h-full rounded-full pw-gradient" style="width:${pct}%"></div>
        </div>
      </div>
    `;
  }).join('');
}

function renderAwardsAndStages() {
  const badgeMap = {
    amber: 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300',
    purple: 'bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-300',
    sky: 'bg-sky-100 text-sky-700 dark:bg-sky-500/20 dark:text-sky-300',
  };
  document.getElementById('awardsCombinedList').innerHTML = AWARDS_LIST.map(a => `
    <div class="p-3 rounded-2xl bg-[#F5F6FA] dark:bg-slate-950/60 border border-slate-200/70 dark:border-slate-800 flex items-center justify-between gap-2">
      <div>
        <div class="font-bold text-xs sm:text-sm">${a.title}</div>
        <div class="text-[11px] text-slate-500 dark:text-slate-400">${a.sub}</div>
      </div>
      <span class="text-[11px] font-bold px-2.5 py-1 rounded-full shrink-0 ${badgeMap[a.color]}">${a.badge}</span>
    </div>
  `).join('');

  const stages = TREASURE_STAGES.filter(s => state.stageEvent === 'all' || s.eventId === state.stageEvent);
  document.getElementById('stageArchiveGrid').innerHTML = stages.map(s => `
    <div class="p-4 rounded-2xl bg-[#F5F6FA] dark:bg-slate-950/60 border border-slate-200/70 dark:border-slate-800 space-y-2.5">
      <div class="flex items-start justify-between gap-2">
        <div>
          <div class="font-bold text-sm">${s.event}</div>
          <div class="text-[11px] text-slate-500 dark:text-slate-400">${s.meta}</div>
        </div>
        <span class="text-[11px] font-mono font-bold px-2.5 py-1 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shrink-0">${s.views}</span>
      </div>
      <div class="flex flex-wrap gap-1.5">
        ${s.setlist.map(t => `<span class="text-[11px] font-semibold px-2.5 py-0.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">${t}</span>`).join('')}
      </div>
    </div>
  `).join('');
}

function renderSchedule() {
  const list = TREASURE_SCHEDULE.filter(item => state.schedCat === 'all' || item.cat === state.schedCat);
  const catLabel = { tour: 'Tur', content: 'Konten/TV', birthday: 'Ulang Tahun', anniversary: 'Anniversary' };
  const catColor = {
    tour: 'bg-sky-100 text-sky-700 dark:bg-sky-500/20 dark:text-sky-300',
    content: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300',
    birthday: 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300',
    anniversary: 'bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-300',
  };

  document.getElementById('scheduleGrid').innerHTML = list.map(item => {
    const reminded = state.reminders.includes(item.id);
    return `
      <div class="p-3.5 rounded-2xl bg-[#F5F6FA] dark:bg-slate-950/60 border border-slate-200/70 dark:border-slate-800 flex flex-col justify-between gap-2.5">
        <div>
          <div class="flex items-center justify-between gap-2 mb-1.5">
            <span class="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${catColor[item.cat]}">${catLabel[item.cat]}</span>
            <span class="text-xs font-mono font-semibold text-slate-500">${item.date}</span>
          </div>
          <div class="font-bold text-sm">${item.title}</div>
          <div class="text-xs text-slate-500 dark:text-slate-400 mt-0.5">${item.detail}</div>
        </div>
        <button type="button" data-remind="${item.id}" class="remind-btn w-full py-1.5 rounded-xl text-xs font-semibold border transition ${reminded ? 'border-purple-500 bg-purple-500/15 text-purple-600 dark:text-purple-300' : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-purple-400'}">
          ${reminded ? '✓ Pengingat Aktif' : '+ Ingatkan Saya'}
        </button>
      </div>
    `;
  }).join('');

  document.querySelectorAll('.remind-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.remind;
      if (state.reminders.includes(id)) {
        state.reminders = state.reminders.filter(x => x !== id);
        showToast('Pengingat dihapus.');
      } else {
        state.reminders.push(id);
        showToast('Pengingat disimpan!');
      }
      safeSet('pw_tr_reminders', JSON.stringify(state.reminders));
      renderSchedule();
    });
  });
}

function renderFandomStagePoll() {
  const total = FANDOM_STAGE_POLL.reduce((acc, p) => acc + p.votes + (state.votedStagePoll === p.id ? 1 : 0), 0);
  const el = document.getElementById('fandomStagePoll');
  el.innerHTML = FANDOM_STAGE_POLL.map(p => {
    const v = p.votes + (state.votedStagePoll === p.id ? 1 : 0);
    const pct = total > 0 ? Math.round((v / total) * 100) : 0;
    const picked = state.votedStagePoll === p.id;
    return `
      <button type="button" data-stage-poll="${p.id}" class="stage-poll-btn w-full text-left p-3 rounded-2xl border ${picked ? 'border-purple-500 bg-purple-500/10' : 'border-slate-200/80 dark:border-slate-800 hover:border-purple-400'} transition">
        <div class="flex justify-between text-xs font-semibold mb-1.5">
          <span>${p.label} ${picked ? '✓' : ''}</span>
          <span>${pct}%</span>
        </div>
        <div class="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
          <div class="h-full rounded-full pw-gradient" style="width:${pct}%"></div>
        </div>
      </button>
    `;
  }).join('');

  el.querySelectorAll('.stage-poll-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.votedStagePoll = btn.dataset.stagePoll;
      safeSet('pw_tr_stage_poll', state.votedStagePoll);
      renderFandomStagePoll();
      showToast('Pilihan stage favoritmu tersimpan!');
    });
  });
}

// =========================================================
// INIT
// =========================================================
function init() {
  // Artist Switcher Dropdown
  const dropBtn = document.getElementById('artistDropBtn');
  const dropMenu = document.getElementById('artistDropMenu');
  dropBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    dropMenu.classList.toggle('hidden');
  });
  dropMenu.addEventListener('click', (e) => e.stopPropagation());
  document.addEventListener('click', () => dropMenu.classList.add('hidden'));

  // Page Navigation (Beranda, Charts, Events, Fandom)
  document.querySelectorAll('.nav-page-btn').forEach(btn => {
    btn.addEventListener('click', () => setPage(btn.dataset.page));
  });
  document.querySelectorAll('.go-page-btn').forEach(btn => {
    btn.addEventListener('click', () => setPage(btn.dataset.go));
  });
  document.getElementById('logoBtn').addEventListener('click', () => setPage('beranda'));

  // Theme Switcher
  document.querySelectorAll('.theme-btn').forEach(btn => {
    btn.addEventListener('click', () => applyTheme(btn.dataset.theme));
  });

  document.getElementById('liveRangeSelect').addEventListener('change', (e) => {
    state.liveRange = e.target.value;
    renderLiveChart();
  });

  document.getElementById('globalNavSearch').addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    renderSurgesAndPoll();
    renderSongTableAndMilestones();
  });

  document.querySelectorAll('.surge-plat-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.surgePlat = btn.dataset.plat;
      document.querySelectorAll('.surge-plat-btn').forEach(b => {
        const active = b.dataset.plat === state.surgePlat;
        b.className = active
          ? 'surge-plat-btn px-3 py-1.5 rounded-full bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/30 flex items-center gap-1.5'
          : 'surge-plat-btn px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 flex items-center gap-1.5';
      });
      renderSurgesAndPoll();
    });
  });

  document.getElementById('trSongSort').addEventListener('change', (e) => {
    state.trSort = e.target.value;
    renderSongTableAndMilestones();
  });

  document.querySelectorAll('.stage-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.stageEvent = btn.dataset.event;
      document.querySelectorAll('.stage-filter-btn').forEach(b => {
        const active = b.dataset.event === state.stageEvent;
        b.className = active
          ? 'stage-filter-btn px-2.5 py-1 rounded-lg bg-white dark:bg-slate-700 shadow-sm'
          : 'stage-filter-btn px-2.5 py-1 rounded-lg text-slate-500';
      });
      renderAwardsAndStages();
    });
  });

  document.querySelectorAll('.sched-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.schedCat = btn.dataset.cat;
      document.querySelectorAll('.sched-filter-btn').forEach(b => {
        const active = b.dataset.cat === state.schedCat;
        b.className = active
          ? 'sched-filter-btn px-2.5 py-1 rounded-lg bg-white dark:bg-slate-700 shadow-sm'
          : 'sched-filter-btn px-2.5 py-1 rounded-lg text-slate-500';
      });
      renderSchedule();
    });
  });

  document.getElementById('resetVoteBtn').addEventListener('click', () => {
    state.votedPoll = '';
    safeSet('pw_tr_poll', '');
    renderSurgesAndPoll();
    showToast('Silakan pilih ulang lagu favoritmu!');
  });

  document.getElementById('supportBtn').addEventListener('click', () => {
    showToast('Terima kasih atas dukunganmu untuk PulseWave!');
  });

  const gdaModal = document.getElementById('gdaModal');
  document.getElementById('openGdaBtn').addEventListener('click', () => gdaModal.classList.remove('hidden'));
  document.getElementById('closeGdaBtn').addEventListener('click', () => gdaModal.classList.add('hidden'));
  document.querySelectorAll('.gda-pick').forEach(btn => {
    btn.addEventListener('click', () => {
      gdaModal.classList.add('hidden');
      showToast('Prediksi GDA 2027 tersimpan: TREASURE — ' + btn.dataset.gda);
    });
  });

  renderArtistDropdown();
  renderSurgesAndPoll();
  renderSongTableAndMilestones();
  renderAwardsAndStages();
  renderSchedule();
  renderFandomStagePoll();
  applyTheme(state.theme);
  setPage('beranda');

  if (window.lucide && window.lucide.createIcons) {
    window.lucide.createIcons();
  }
}

window.addEventListener('DOMContentLoaded', init);
