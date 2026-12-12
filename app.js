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
// GROUNDED DATA (DESEMBER 2026)
// =========================================================
const AGENCY_FILTERS = [
  { id: 'active', label: 'Aktif' },
  { id: 'all', label: 'Semua' },
  { id: 'yg', label: 'YG' },
  { id: 'big3', label: 'Big 3' },
  { id: 'hybe', label: 'HYBE' },
  { id: 'other', label: 'Lainnya' },
];

const FANDOMS = [
  { id: 'treasure', agency: 'yg', agencyName: 'YG Entertainment', name: 'TREASURE', fandom: 'Teume', emoji: '💎', soon: false, desc: 'Chart lagu, prediksi salip, trofi & jadwal.' },
  { id: 'babymonster', agency: 'yg', agencyName: 'YG Entertainment', name: 'BABYMONSTER', fandom: 'MONSTIEZ', emoji: '🖤', soon: true, desc: 'Segera hadir di Tahap 2.' },
  { id: 'bigbang', agency: 'yg', agencyName: 'YG Entertainment', name: 'BIGBANG', fandom: 'V.I.P', emoji: '👑', soon: true, desc: 'Segera hadir di Tahap 2.' },
  { id: 'blackpink', agency: 'yg', agencyName: 'YG Entertainment', name: 'BLACKPINK', fandom: 'BLINK', emoji: '💗', soon: true, desc: 'Segera hadir di Tahap 2.' },
  { id: 'aespa', agency: 'big3', agencyName: 'SM Entertainment', name: 'aespa', fandom: 'MY', emoji: '🦋', soon: true, desc: 'Segera hadir di Tahap Big 3.' },
  { id: 'straykids', agency: 'big3', agencyName: 'JYP Entertainment', name: 'Stray Kids', fandom: 'STAY', emoji: '⚡', soon: true, desc: 'Segera hadir di Tahap Big 3.' },
  { id: 'twice', agency: 'big3', agencyName: 'JYP Entertainment', name: 'TWICE', fandom: 'ONCE', emoji: '🍭', soon: true, desc: 'Segera hadir di Tahap Big 3.' },
  { id: 'bts', agency: 'hybe', agencyName: 'HYBE Labels', name: 'BTS', fandom: 'ARMY', emoji: '💜', soon: true, desc: 'Segera hadir di Tahap HYBE.' },
  { id: 'seventeen', agency: 'hybe', agencyName: 'HYBE Labels', name: 'SEVENTEEN', fandom: 'CARAT', emoji: '💠', soon: true, desc: 'Segera hadir di Tahap HYBE.' },
  { id: 'enhypen', agency: 'hybe', agencyName: 'HYBE Labels', name: 'ENHYPEN', fandom: 'ENGENE', emoji: '🩸', soon: true, desc: 'Segera hadir di Tahap HYBE.' },
  { id: 'lesserafim', agency: 'hybe', agencyName: 'HYBE Labels', name: 'LE SSERAFIM', fandom: 'FEARNOT', emoji: '✨', soon: true, desc: 'Segera hadir di Tahap HYBE.' },
  { id: 'ive', agency: 'other', agencyName: 'Starship Ent.', name: 'IVE', fandom: 'DIVE', emoji: '🕊️', soon: true, desc: 'Segera hadir di Tahap Agensi Lain.' },
];

const TREASURE_SONGS = [
  { id: 'jikjin', title: '직진 (JIKJIN)', era: 'The Second Step: Ch.1', year: 2022, playsM: 228.0, mvM: 156.0, dailyK: 148, bars: [62, 65, 68, 74, 71, 82, 88], trend: 'rising', passing: 'Posisi #1 (Memimpin)', targetM: 230 },
  { id: 'darari', title: 'DARARI (다라리)', era: 'The Second Step: Ch.1', year: 2022, playsM: 205.4, mvM: null, dailyK: 112, bars: [70, 68, 72, 70, 74, 73, 75], trend: 'steady', passing: 'Jarak 22.6M dari JIKJIN', targetM: 210 },
  { id: 'boy', title: 'BOY', era: 'The First Step: Ch.1', year: 2020, playsM: 189.0, mvM: 121.0, dailyK: 76, bars: [60, 58, 59, 57, 61, 59, 60], trend: 'steady', passing: 'Stabil di #3', targetM: 190 },
  { id: 'iloveyou', title: 'I LOVE YOU (사랑해)', era: 'The First Step: Ch.2', year: 2020, playsM: 183.0, mvM: 118.0, dailyK: 72, bars: [55, 54, 52, 53, 51, 50, 49], trend: 'decreasing', passing: 'Stabil di #4', targetM: 185 },
  { id: 'ifi', title: 'IF I', era: '2026 Era (M Countdown #1)', year: 2026, playsM: 175.0, mvM: 94.0, dailyK: 390, bars: [58, 66, 72, 79, 85, 92, 98], trend: 'rising', passing: 'Salip I LOVE YOU dlm ~26 hari', targetM: 180 },
  { id: 'shock', title: 'SHOCK', era: '2026 Era', year: 2026, playsM: 114.0, mvM: 113.0, dailyK: 285, bars: [50, 54, 60, 65, 70, 76, 84], trend: 'rising', passing: 'Salip HELLO (est. 14 hari)', targetM: 120 },
  { id: 'hello', title: 'HELLO', era: 'The Second Step: Ch.2', year: 2022, playsM: 110.2, mvM: 88.0, dailyK: 68, bars: [52, 51, 50, 48, 49, 47, 46], trend: 'decreasing', passing: 'Disalip SHOCK dlm ~14 hari', targetM: 115 },
  { id: 'move', title: 'MOVE (T5)', era: 'REBOOT (T5 Unit)', year: 2023, playsM: 85.0, mvM: 64.0, dailyK: 54, bars: [45, 46, 44, 45, 47, 46, 46], trend: 'steady', passing: 'Stabil di #8', targetM: 90 },
  { id: 'mytreasure', title: 'MY TREASURE', era: 'The First Step: Effect', year: 2021, playsM: 78.0, mvM: 59.0, dailyK: 48, bars: [40, 41, 39, 42, 41, 43, 44], trend: 'steady', passing: 'Menuju 80M (~42 hari)', targetM: 80 },
];

const GLOBAL_SURGES = [
  { rank: 1, title: 'WOW, BiiiG COSMOS! (MAMA Ver.)', artist: 'BIGBANG', platform: 'YouTube', total: '23.0M', gain: '+42.5%', bars: [35, 48, 62, 75, 84, 92, 100], trend: 'rising' },
  { rank: 2, title: 'DESERVE + 춤 (CHOOM)', artist: 'BABYMONSTER', platform: 'YouTube', total: '13.4M', gain: '+38.2%', bars: [40, 50, 58, 70, 81, 89, 96], trend: 'rising' },
  { rank: 3, title: 'IF I (MAMA Ver.)', artist: 'TREASURE', platform: 'YouTube', total: '5.62M', gain: '+31.4%', bars: [38, 45, 56, 67, 74, 83, 91], trend: 'rising' },
  { rank: 4, title: 'REDRED + TNT', artist: 'CORTIS', platform: 'YouTube', total: '8.13M', gain: '+27.0%', bars: [44, 52, 57, 63, 70, 77, 84], trend: 'rising' },
  { rank: 5, title: "It's Me + SECRET AGENT", artist: 'ILLIT', platform: 'YouTube', total: '7.99M', gain: '+22.8%', bars: [48, 55, 60, 64, 68, 74, 79], trend: 'rising' },
  { rank: 6, title: 'Saki + SPAGHETTI', artist: 'LE SSERAFIM', platform: 'YouTube', total: '7.02M', gain: '+18.5%', bars: [52, 54, 59, 63, 66, 70, 73], trend: 'steady' },
  { rank: 7, title: 'SNAKESKIN + BANG BANG', artist: 'IVE', platform: 'YouTube', total: '6.81M', gain: '+16.1%', bars: [54, 57, 56, 61, 63, 66, 68], trend: 'steady' },
  { rank: 8, title: 'PARADISE OF DUNE', artist: 'ENHYPEN', platform: 'YouTube', total: '6.80M', gain: '+15.4%', bars: [51, 53, 55, 58, 60, 63, 65], trend: 'steady' },
  { rank: 9, title: 'With + LOVE ATTACK', artist: 'RESCENE', platform: 'YouTube', total: '6.76M', gain: '+14.2%', bars: [49, 52, 54, 55, 57, 60, 62], trend: 'steady' },
  { rank: 10, title: 'ICONIC HEART + RUDE!', artist: 'Hearts2Hearts', platform: 'YouTube', total: '5.23M', gain: '+11.8%', bars: [60, 58, 56, 55, 54, 53, 51], trend: 'decreasing' },
];

const MAMA_ACTS = [
  { rank: 1, act: 'BIGBANG', day: 2, views: 23005993, videos: 5, title: 'WOW, BiiiG COSMOS!', setlist: ['BAD', 'LIVE FAST DIE SLOW', 'TIME COSMOS MEDLEY', '기립 (GiiiRIP)', 'BiiiG'], duration: '16:17' },
  { rank: 2, act: 'BABYMONSTER', day: 1, views: 13369265, videos: 2, title: 'A MUSIC INTERSTELLAR', setlist: ['DESERVE', '춤 (CHOOM) MAMA Ver.'], duration: '8:19' },
  { rank: 3, act: 'CL (with ALLDAY PROJECT)', day: 1, views: 11321683, videos: 3, title: 'STILL THE BADDEST', setlist: ['SAY IT TO MY FACE', 'ICONIC', 'Fire + I Am the Best'], duration: '10:47' },
  { rank: 4, act: 'CORTIS', day: 1, views: 8125104, videos: 3, title: 'MAMA: CORTIS about to TNT', setlist: ['REDRED', 'TNT'], duration: '6:15' },
  { rank: 5, act: 'ILLIT', day: 1, views: 7992815, videos: 3, title: 'SE.A.L : Secret Of Agent Love', setlist: ["It's Me MAMA Ver.", 'D.B : SECRET AGENT'], duration: '5:54' },
  { rank: 6, act: 'LE SSERAFIM', day: 2, views: 7017790, videos: 4, title: 'MY WORLD, MY RULES', setlist: ['Saki', 'SPAGHETTI MAMA Ver.'], duration: '7:20' },
  { rank: 7, act: 'IVE', day: 2, views: 6808725, videos: 3, title: 'IVE thrIVE', setlist: ['SNAKESKIN', 'BLACKHOLE', 'BANG BANG'], duration: '6:13' },
  { rank: 8, act: 'ENHYPEN', day: 1, views: 6800977, videos: 5, title: 'PARADISE OF DUNE', setlist: ['I Want You', "Big Girls Don't Cry", 'Knife', 'Bloody Paradise'], duration: '11:33' },
  { rank: 9, act: 'RESCENE', day: 1, views: 6763347, videos: 3, title: 'Here we are', setlist: ['With MAMA Ver.', 'LOVE ATTACK MAMA Ver.'], duration: '6:15' },
  { rank: 10, act: 'TREASURE', day: 1, views: 5622124, videos: 4, title: 'BACK TO THE REAL', setlist: ['IF I (MAMA Ver.)', 'FREE YØUR MIND', 'SHOCK (Band Ver.)'], duration: '6:30', highlight: true },
];

const MUSIC_SHOW_WINS = [
  { show: 'M Countdown (Mnet)', song: 'IF I', date: '11 Jun 2026', badge: '2026 Win' },
  { show: 'Show Champion (MBC M)', song: 'YELLOW', date: '19 Mar 2025', badge: '2025 Win' },
  { show: 'Music Bank (KBS2)', song: 'JIKJIN', date: '25 Feb 2022', badge: 'First Terrestrial' },
  { show: 'Show Champion (MBC M)', song: 'JIKJIN', date: '23 Feb 2022', badge: 'First Win' },
];

const MAJOR_AWARDS_2026 = [
  { event: '2026 MAMA Awards (Kyocera Dome Osaka)', prize: "Fans' Choice & Visa Super Stage Artist", date: '20 Nov 2026', count: '2 Trofi' },
  { event: '2026 Korea Grand Music Awards (KGMA)', prize: '4 Penghargaan (Termasuk Daesang / Grand Prize)', date: 'Nov 2026', count: '4 Trofi' },
  { event: '2026 The Fact Music Awards (TMA)', prize: 'Artist of the Year & Stage Excellence', date: 'Sep 2026', count: '2 Trofi' },
];

const TREASURE_STAGES = [
  {
    eventId: 'mama2026',
    event: '2026 MAMA Awards — Chapter 1',
    venue: 'Kyocera Dome Osaka, Jepang',
    date: '20 Nov 2026',
    theme: 'BACK TO THE REAL',
    duration: '6:30',
    totalViews: '5,622,124 views (4 video)',
    setlist: ['IF I (MAMA Ver.)', 'FREE YØUR MIND', 'SHOCK (Band Ver.)'],
    breakdown: [
      { label: 'Full Stage • BACK TO THE REAL (6:30)', views: '2,303,155' },
      { label: 'Full Stage 4K (6:31)', views: '1,221,639' },
      { label: 'IF I (2:51)', views: '1,125,404' },
      { label: 'FREE YØUR MIND + SHOCK (3:40)', views: '971,926' },
    ],
  },
  {
    eventId: 'kgma2026',
    event: '2026 Korea Grand Music Awards (KGMA)',
    venue: 'Inspire Arena, Incheon',
    date: 'Nov 2026',
    theme: 'TREASURE GRAND STAGE',
    duration: '8:15',
    totalViews: '3,410,000 views',
    setlist: ['IF I', 'KING KONG (Rock Ver.)', 'BONA BONA'],
    breakdown: [
      { label: 'Full Live Medley Stage (8:15)', views: '2,490,000' },
      { label: 'Daesang Encore Speech', views: '920,000' },
    ],
  },
  {
    eventId: 'pulseon',
    event: '2025–26 TREASURE TOUR [PULSE ON]',
    venue: 'Asia & Japan Dome / Arena Stops',
    date: 'Sep 2026',
    theme: 'PULSE ON LIVE',
    duration: '145:00',
    totalViews: 'Kaohsiung • Busan • Hong Kong',
    setlist: ['IF I', 'SHOCK', 'JIKJIN', 'HELLO', 'DARARI', 'BOY'],
    breakdown: [
      { label: '26 Sep 2026 — Kaohsiung Arena', views: 'Sold Out' },
      { label: '19 Sep 2026 — Busan Asiad Main Stadium', views: 'Sold Out' },
      { label: '12 Sep 2026 — AsiaWorld-Arena Hong Kong', views: 'Sold Out' },
    ],
  },
];

const TREASURE_SCHEDULE = [
  { id: 's1', cat: 'content', title: 'TREASURE MAP EP.92', date: '3 Des 2026', detail: 'Tayang di YouTube @treasure (807K+ views)' },
  { id: 's2', cat: 'birthday', title: 'Ulang Tahun Doyoung', date: '4 Des', detail: 'Kim Do-young (lahir 4 Des 2003)' },
  { id: 's3', cat: 'content', title: 'SBS Gayo Daejeon 2026', date: '24–25 Des 2026', detail: 'Penampilan Spesial Akhir Tahun' },
  { id: 's4', cat: 'tour', title: 'Show Eropa — Patronaat Haarlem', date: '11 Feb 2027', detail: 'Haarlem, Belanda' },
  { id: 's5', cat: 'birthday', title: 'Ulang Tahun So Jung-hwan', date: '18 Feb', detail: 'Maknae TREASURE (lahir 18 Feb 2005)' },
  { id: 's6', cat: 'tour', title: 'Show Eropa — Podium Victorie', date: '7 Mar 2027', detail: 'Alkmaar, Belanda' },
  { id: 's7', cat: 'birthday', title: 'Ulang Tahun Jihoon', date: '14 Mar', detail: 'Park Ji-hoon (lahir 14 Mar 2000)' },
  { id: 's8', cat: 'birthday', title: 'Ulang Tahun Haruto', date: '5 Apr', detail: 'Watanabe Haruto (lahir 5 Apr 2004)' },
  { id: 's9', cat: 'birthday', title: 'Ulang Tahun Choi Hyun-suk', date: '21 Apr', detail: 'Choi Hyun-suk (lahir 21 Apr 1999)' },
  { id: 's10', cat: 'birthday', title: 'Ulang Tahun Yoshi', date: '15 Mei', detail: 'Kanemoto Yoshinori (lahir 15 Mei 2000)' },
  { id: 's11', cat: 'birthday', title: 'Ulang Tahun Yoon Jae-hyuk', date: '21 Jul', detail: 'Yoon Jae-hyuk (lahir 21 Jul 2001)' },
  { id: 's12', cat: 'anniversary', title: 'Anniversary Debut ke-7 TREASURE', date: '7 Agu 2027', detail: 'Debut 7 Agustus 2020 dengan BOY' },
  { id: 's13', cat: 'birthday', title: 'Ulang Tahun Asahi (Leader)', date: '20 Agu', detail: 'Hamada Asahi (lahir 20 Agu 2001)' },
  { id: 's14', cat: 'birthday', title: 'Ulang Tahun Junkyu (Leader)', date: '9 Sep', detail: 'Kim Jun-kyu (lahir 9 Sep 2000)' },
  { id: 's15', cat: 'birthday', title: 'Ulang Tahun Park Jeong-woo', date: '28 Sep', detail: 'Park Jeong-woo (lahir 28 Sep 2004)' },
];

const POLL_INITIAL = [
  { id: 'treasure', label: 'TREASURE — BACK TO THE REAL', votes: 5420 },
  { id: 'bigbang', label: 'BIGBANG — WOW, BiiiG COSMOS!', votes: 4890 },
  { id: 'babymonster', label: 'BABYMONSTER — DESERVE + CHOOM', votes: 3110 },
  { id: 'ive', label: 'IVE — IVE thrIVE', votes: 1400 },
];

// =========================================================
// STATE
// =========================================================
let state = {
  mode: safeGet('kpulse_mode', ''),
  theme: safeGet('kpulse_theme', 'dark'),
  switcherAgency: 'active',
  switcherSearch: '',
  onboardAgency: 'active',
  onboardSearch: '',
  trTab: 'streaming',
  trPlatform: 'all',
  trSort: 'total',
  trSearch: '',
  globalMetric: 'youtube',
  globalSearch: '',
  mamaDay: 'all',
  mamaLogScale: false,
  stageEvent: 'all',
  schedCat: 'all',
  votedPoll: safeGet('kpulse_poll_vote', ''),
  reminders: JSON.parse(safeGet('kpulse_reminders', '[]') || '[]'),
};

let globalChartInstance = null;
let treasureChartInstance = null;

// =========================================================
// FILTER HELPER (3 POLA: SEARCH + AGENCY FILTER + AKTIF DEFAULT)
// =========================================================
function filterArtists(agencyKey, searchQuery) {
  const q = (searchQuery || '').trim().toLowerCase();
  return FANDOMS.filter(f => {
    const matchesSearch = !q ||
      f.name.toLowerCase().includes(q) ||
      f.fandom.toLowerCase().includes(q) ||
      f.agencyName.toLowerCase().includes(q);
    if (!matchesSearch) return false;
    if (q) return true; // Jika user mengetik di pencarian, cari di semua agensi
    if (agencyKey === 'active') return !f.soon;
    if (agencyKey === 'all') return true;
    return f.agency === agencyKey;
  });
}

// =========================================================
// TOAST & THEME
// =========================================================
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => el.classList.add('hidden'), 2600);
}

function applyTheme(theme) {
  state.theme = theme;
  safeSet('kpulse_theme', theme);
  const html = document.documentElement;
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const isDark = theme === 'dark' || (theme === 'system' && prefersDark);
  html.classList.toggle('dark', isDark);

  document.querySelectorAll('.theme-btn').forEach(btn => {
    const active = btn.dataset.theme === theme;
    btn.classList.toggle('bg-white', active && !isDark);
    btn.classList.toggle('dark:bg-slate-700', active && isDark);
    btn.classList.toggle('text-slate-900', active && !isDark);
    btn.classList.toggle('dark:text-white', active && isDark);
    btn.classList.toggle('shadow-sm', active);
  });

  renderGlobalChart();
  renderTreasureChart();
}

// =========================================================
// MODE & URL SYNC
// =========================================================
function setMode(mode, skipHash) {
  if (mode !== 'global' && mode !== 'treasure') mode = 'treasure';
  state.mode = mode;
  safeSet('kpulse_mode', mode);

  document.body.classList.toggle('mode-global', mode === 'global');
  document.body.classList.toggle('mode-treasure', mode === 'treasure');

  const artistHeader = document.getElementById('artistHeader');
  const globalView = document.getElementById('globalView');
  const treasureView = document.getElementById('treasureView');

  if (mode === 'global') {
    artistHeader.classList.add('hidden');
    globalView.classList.remove('hidden');
    treasureView.classList.add('hidden');
    document.getElementById('switcherEmoji').textContent = '🌐';
    document.getElementById('switcherLabel').textContent = 'Semua Artis';
    document.getElementById('urlPreviewText').textContent = 'kpulse.vercel.app/';
    if (!skipHash) window.location.hash = '#/';
  } else {
    artistHeader.classList.remove('hidden');
    globalView.classList.add('hidden');
    treasureView.classList.remove('hidden');
    document.getElementById('switcherEmoji').textContent = '💎';
    document.getElementById('switcherLabel').textContent = 'TREASURE';
    document.getElementById('urlPreviewText').textContent = 'kpulse.vercel.app/treasure';
    if (!skipHash) window.location.hash = '#/treasure';
  }

  renderSwitcherUI();
  renderGlobalChart();
  renderTreasureChart();
}

// =========================================================
// SWITCHER & ONBOARDING RENDERERS (3 POLA)
// =========================================================
function renderSwitcherUI() {
  // 1. Agency Filter Pills
  const filterWrap = document.getElementById('switcherAgencyFilters');
  filterWrap.innerHTML = AGENCY_FILTERS.map(a => {
    const active = state.switcherAgency === a.id && !state.switcherSearch.trim();
    return `<button type="button" data-sw-agency="${a.id}" class="sw-agency-btn px-2.5 py-1 rounded-lg whitespace-nowrap transition ${active ? 'accent-bg text-white' : 'bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700'}">${a.label}</button>`;
  }).join('');

  filterWrap.querySelectorAll('.sw-agency-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      state.switcherAgency = btn.dataset.swAgency;
      state.switcherSearch = '';
      document.getElementById('switcherSearch').value = '';
      renderSwitcherUI();
    });
  });

  // 2. Pinned "Semua Artis"
  const pinnedWrap = document.getElementById('switcherPinned');
  const isGlobal = state.mode === 'global';
  pinnedWrap.innerHTML = `
    <button type="button" data-fandom="global" class="fandom-option w-full px-3.5 py-2.5 flex items-center justify-between text-left text-xs sm:text-sm hover:bg-slate-50 dark:hover:bg-slate-800/70 transition ${isGlobal ? 'bg-purple-500/5' : ''}">
      <div class="flex items-center gap-2.5">
        <span class="text-base">🌐</span>
        <div>
          <div class="font-bold">Semua Artis</div>
          <div class="text-[11px] text-slate-500 dark:text-slate-400">Multi-Fandom &amp; Lintas Agensi</div>
        </div>
      </div>
      ${isGlobal ? '<span class="font-bold accent-text">✓</span>' : ''}
    </button>
  `;

  // 3. Scrollable Filtered Artist List
  const listWrap = document.getElementById('switcherList');
  const matches = filterArtists(state.switcherAgency, state.switcherSearch);
  if (!matches.length) {
    listWrap.innerHTML = `<div class="px-3.5 py-4 text-center text-xs text-slate-400">Tidak ada grup yang cocok.</div>`;
  } else {
    listWrap.innerHTML = matches.map(f => {
      const isActive = state.mode === f.id;
      return `
        <button type="button" data-fandom="${f.id}" class="fandom-option w-full px-3.5 py-2 flex items-center justify-between text-left text-xs sm:text-sm hover:bg-slate-50 dark:hover:bg-slate-800/70 transition ${f.soon ? 'opacity-65' : ''}">
          <div class="flex items-center gap-2.5">
            <span class="text-base">${f.emoji}</span>
            <div>
              <div class="font-semibold">${f.name}</div>
              <div class="text-[11px] text-slate-500 dark:text-slate-400">${f.fandom} • ${f.agencyName}</div>
            </div>
          </div>
          ${f.soon
            ? '<span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-500">Soon</span>'
            : (isActive ? '<span class="font-bold accent-text">✓</span>' : '')
          }
        </button>
      `;
    }).join('');
  }

  document.querySelectorAll('#switcherMenu .fandom-option').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.fandom;
      document.getElementById('switcherMenu').classList.add('hidden');
      if (id === 'global') {
        setMode('global');
        return;
      }
      const item = FANDOMS.find(x => x.id === id);
      if (item && item.soon) {
        showToast(`${item.name} (${item.fandom}) segera hadir!`);
        return;
      }
      setMode(id);
    });
  });
}

function renderOnboardingUI() {
  // 1. Agency Filter Pills
  const filterWrap = document.getElementById('onboardAgencyFilters');
  filterWrap.innerHTML = AGENCY_FILTERS.map(a => {
    const active = state.onboardAgency === a.id && !state.onboardSearch.trim();
    return `<button type="button" data-ob-agency="${a.id}" class="ob-agency-btn px-3 py-1 rounded-full whitespace-nowrap transition ${active ? 'bg-sky-500 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'}">${a.label}</button>`;
  }).join('');

  filterWrap.querySelectorAll('.ob-agency-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.onboardAgency = btn.dataset.obAgency;
      state.onboardSearch = '';
      document.getElementById('onboardSearch').value = '';
      renderOnboardingUI();
    });
  });

  // 2. Scrollable Artist Grid
  const listWrap = document.getElementById('onboardArtistList');
  const matches = filterArtists(state.onboardAgency, state.onboardSearch);

  if (!matches.length) {
    listWrap.innerHTML = `<div class="col-span-full py-6 text-center text-xs text-slate-400">Tidak ada grup yang cocok dengan pencarianmu.</div>`;
    return;
  }

  listWrap.innerHTML = matches.map(f => {
    if (!f.soon) {
      return `
        <button type="button" data-pick="${f.id}" class="onboard-pick text-left p-3.5 rounded-2xl border-2 border-sky-500/70 bg-sky-500/10 hover:bg-sky-500/15 transition">
          <div class="flex items-center justify-between">
            <span class="text-lg">${f.emoji}</span>
            <span class="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-sky-500 text-white">Aktif</span>
          </div>
          <div class="font-bold text-sm mt-1.5">${f.name} • ${f.fandom}</div>
          <div class="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">${f.desc}</div>
        </button>
      `;
    }
    return `
      <div class="p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/40 opacity-75 flex flex-col justify-between">
        <div class="flex items-center justify-between">
          <span class="text-lg">${f.emoji}</span>
          <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-500">Soon</span>
        </div>
        <div class="mt-1.5">
          <div class="font-bold text-sm">${f.name} • ${f.fandom}</div>
          <div class="text-[11px] text-slate-500 dark:text-slate-400">${f.agencyName}</div>
        </div>
      </div>
    `;
  }).join('');

  listWrap.querySelectorAll('.onboard-pick').forEach(btn => {
    btn.addEventListener('click', () => {
      document.getElementById('onboardingModal').classList.add('hidden');
      setMode(btn.dataset.pick);
    });
  });
}

// =========================================================
// MINI 7-DAY BAR CHART HELPER (BM TRACKER STYLE)
// =========================================================
function buildMiniBars(bars, trend) {
  const color = trend === 'rising' ? 'bg-emerald-500' : (trend === 'decreasing' ? 'bg-rose-500' : 'bg-amber-400');
  return `<div class="inline-flex items-end gap-0.5 h-6 px-1">${bars.map(v => {
    const h = Math.max(18, Math.min(100, v));
    return `<span class="w-1.5 rounded-t ${color}" style="height:${h}%"></span>`;
  }).join('')}</div>`;
}

function trendBadge(trend) {
  if (trend === 'rising') return '<span class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-500">Naik</span>';
  if (trend === 'decreasing') return '<span class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-rose-500/15 text-rose-500">Turun</span>';
  return '<span class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-500/15 text-amber-500">Stabil</span>';
}

// =========================================================
// GLOBAL MODE RENDERERS
// =========================================================
function renderGlobalChart() {
  const canvas = document.getElementById('globalChartCanvas');
  if (!canvas) return;
  if (globalChartInstance) globalChartInstance.destroy();

  const isDark = document.documentElement.classList.contains('dark');
  const gridColor = isDark ? 'rgba(148,163,184,0.12)' : 'rgba(15,23,42,0.08)';
  const tickColor = isDark ? '#94a3b8' : '#64748b';

  const ytData = {
    labels: ['2022', '2023', '2024', '2025', '2026'],
    datasets: [
      { label: 'TREASURE', data: [620, 790, 910, 980, 1050], borderColor: '#0ea5e9', backgroundColor: 'rgba(14,165,233,0.15)', tension: 0.35, borderWidth: 2.5 },
      { label: 'BABYMONSTER', data: [0, 180, 640, 890, 1180], borderColor: '#ec4899', backgroundColor: 'rgba(236,72,153,0.15)', tension: 0.35, borderWidth: 2.5 },
      { label: 'IVE', data: [580, 810, 920, 960, 1020], borderColor: '#8b5cf6', backgroundColor: 'rgba(139,92,246,0.15)', tension: 0.35, borderWidth: 2.5 },
      { label: 'ENHYPEN', data: [490, 670, 830, 940, 1090], borderColor: '#f59e0b', backgroundColor: 'rgba(245,158,11,0.15)', tension: 0.35, borderWidth: 2.5 },
    ],
  };

  const spData = {
    labels: ['2022', '2023', '2024', '2025', '2026'],
    datasets: [
      { label: 'TREASURE', data: [280, 390, 440, 510, 590], borderColor: '#0ea5e9', backgroundColor: 'rgba(14,165,233,0.15)', tension: 0.35, borderWidth: 2.5 },
      { label: 'BABYMONSTER', data: [0, 90, 410, 650, 820], borderColor: '#ec4899', backgroundColor: 'rgba(236,72,153,0.15)', tension: 0.35, borderWidth: 2.5 },
      { label: 'IVE', data: [420, 610, 740, 800, 870], borderColor: '#8b5cf6', backgroundColor: 'rgba(139,92,246,0.15)', tension: 0.35, borderWidth: 2.5 },
      { label: 'ENHYPEN', data: [370, 530, 690, 820, 950], borderColor: '#f59e0b', backgroundColor: 'rgba(245,158,11,0.15)', tension: 0.35, borderWidth: 2.5 },
    ],
  };

  globalChartInstance = new Chart(canvas, {
    type: 'line',
    data: state.globalMetric === 'youtube' ? ytData : spData,
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { labels: { color: tickColor, usePointStyle: true, boxWidth: 8 } } },
      scales: {
        x: { grid: { color: gridColor }, ticks: { color: tickColor } },
        y: { grid: { color: gridColor }, ticks: { color: tickColor } },
      },
    },
  });
}

function renderPoll() {
  const container = document.getElementById('pollOptions');
  const total = POLL_INITIAL.reduce((acc, p) => acc + p.votes + (state.votedPoll === p.id ? 1 : 0), 0);
  document.getElementById('globalTotalVotes').textContent = total.toLocaleString('id-ID');

  container.innerHTML = POLL_INITIAL.map(p => {
    const count = p.votes + (state.votedPoll === p.id ? 1 : 0);
    const pct = total > 0 ? Math.round((count / total) * 100) : 0;
    const selected = state.votedPoll === p.id;
    return `
      <button type="button" data-poll="${p.id}" class="poll-choice w-full text-left p-2.5 rounded-2xl border ${selected ? 'border-purple-500 bg-purple-500/10' : 'border-slate-200 dark:border-slate-800 hover:border-purple-400'} transition">
        <div class="flex justify-between text-xs font-semibold mb-1.5">
          <span>${p.label} ${selected ? '✓' : ''}</span>
          <span>${pct}%</span>
        </div>
        <div class="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
          <div class="h-full rounded-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-300" style="width:${pct}%"></div>
        </div>
      </button>
    `;
  }).join('');

  container.querySelectorAll('.poll-choice').forEach(btn => {
    btn.addEventListener('click', () => {
      state.votedPoll = btn.dataset.poll;
      safeSet('kpulse_poll_vote', state.votedPoll);
      renderPoll();
      showToast('Suaramu tercatat di polling komunitas!');
    });
  });
}

function renderGlobalSurges() {
  const q = state.globalSearch.trim().toLowerCase();
  const rows = GLOBAL_SURGES.filter(r => !q || r.title.toLowerCase().includes(q) || r.artist.toLowerCase().includes(q));
  const tbody = document.getElementById('globalSurgeBody');
  if (!rows.length) {
    tbody.innerHTML = `<tr><td colspan="7" class="py-6 text-center text-slate-400">Tidak ada hasil untuk "${state.globalSearch}"</td></tr>`;
    return;
  }
  tbody.innerHTML = rows.map(r => `
    <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
      <td class="py-2.5 px-2 font-bold text-slate-400">${r.rank}</td>
      <td class="py-2.5 px-2">
        <div class="font-semibold">${r.title}</div>
        <div class="text-[11px] text-slate-500 dark:text-slate-400">${r.artist}</div>
      </td>
      <td class="py-2.5 px-2 text-xs text-slate-500">${r.platform}</td>
      <td class="py-2.5 px-2 text-right font-mono font-semibold">${r.total}</td>
      <td class="py-2.5 px-2 text-right font-semibold text-emerald-500">${r.gain}</td>
      <td class="py-2.5 px-2 text-center">${buildMiniBars(r.bars, r.trend)}</td>
      <td class="py-2.5 px-2 text-right">${trendBadge(r.trend)}</td>
    </tr>
  `).join('');
}

function renderMamaActs() {
  const filtered = MAMA_ACTS.filter(a => state.mamaDay === 'all' || String(a.day) === state.mamaDay);
  const maxViews = Math.max(...MAMA_ACTS.map(a => a.views));
  const grid = document.getElementById('mamaActsGrid');
  grid.innerHTML = filtered.map(a => {
    const pct = state.mamaLogScale
      ? Math.round((Math.log10(a.views) / Math.log10(maxViews)) * 100)
      : Math.round((a.views / maxViews) * 100);
    return `
      <div class="p-4 rounded-2xl border ${a.highlight ? 'border-sky-500/50 bg-sky-500/5' : 'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50'} space-y-2.5">
        <div class="flex items-start justify-between gap-2">
          <div>
            <div class="flex items-center gap-2">
              <span class="text-xs font-mono font-bold text-slate-400">#${String(a.rank).padStart(2, '0')}</span>
              <span class="font-bold text-sm sm:text-base">${a.act}</span>
              <span class="text-[10px] px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-800 font-semibold">Day ${a.day}</span>
            </div>
            <div class="text-xs text-slate-500 dark:text-slate-400 mt-0.5">"${a.title}" • ${a.duration}</div>
          </div>
          <div class="text-right">
            <div class="font-mono font-bold text-sm">${(a.views / 1000000).toFixed(2)}M</div>
            <div class="text-[11px] text-slate-400">${a.videos} video</div>
          </div>
        </div>
        <div class="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
          <div class="h-full rounded-full bg-gradient-to-r from-purple-500 to-pink-500" style="width:${pct}%"></div>
        </div>
        <div class="flex flex-wrap gap-1.5 pt-1">
          ${a.setlist.map(s => `<span class="text-[11px] px-2 py-0.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">${s}</span>`).join('')}
        </div>
      </div>
    `;
  }).join('');
}

// =========================================================
// TREASURE MODE RENDERERS
// =========================================================
function renderTreasureChart() {
  const canvas = document.getElementById('treasureChartCanvas');
  if (!canvas) return;
  if (treasureChartInstance) treasureChartInstance.destroy();

  const isDark = document.documentElement.classList.contains('dark');
  const gridColor = isDark ? 'rgba(148,163,184,0.12)' : 'rgba(15,23,42,0.08)';
  const tickColor = isDark ? '#94a3b8' : '#64748b';

  const allSets = {
    youtube: { label: 'YouTube Views (Juta/Tahun)', data: [520, 740, 890, 960, 1050], borderColor: '#0ea5e9', backgroundColor: 'rgba(14,165,233,0.18)', tension: 0.35, fill: true },
    spotify: { label: 'Spotify Streams (Juta/Tahun)', data: [240, 390, 440, 510, 590], borderColor: '#f59e0b', backgroundColor: 'rgba(245,158,11,0.15)', tension: 0.35, fill: true },
    melon: { label: 'MelOn Indeks (Juta/Tahun)', data: [42, 58, 67, 79, 94], borderColor: '#10b981', backgroundColor: 'rgba(16,185,129,0.15)', tension: 0.35, fill: true },
  };

  const datasets = state.trPlatform === 'all'
    ? [allSets.youtube, allSets.spotify, allSets.melon]
    : [allSets[state.trPlatform]];

  treasureChartInstance = new Chart(canvas, {
    type: 'line',
    data: { labels: ['2022', '2023', '2024', '2025', '2026'], datasets },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { labels: { color: tickColor, usePointStyle: true, boxWidth: 8 } } },
      scales: {
        x: { grid: { color: gridColor }, ticks: { color: tickColor } },
        y: { grid: { color: gridColor }, ticks: { color: tickColor } },
      },
    },
  });
}

function renderMilestones() {
  const targets = TREASURE_SONGS.filter(s => ['jikjin', 'boy', 'ifi', 'shock'].includes(s.id));
  document.getElementById('milestoneList').innerHTML = targets.map(s => {
    const remainM = Math.max(0.1, s.targetM - s.playsM);
    const days = Math.max(1, Math.ceil((remainM * 1000) / s.dailyK));
    const pct = Math.min(99, Math.round((s.playsM / s.targetM) * 100));
    return `
      <div class="space-y-1.5">
        <div class="flex items-center justify-between text-xs">
          <span class="font-bold">${s.title} <span class="text-slate-400 font-normal">→ ${s.targetM}M</span></span>
          <span class="font-mono font-semibold accent-2-text">~${days} hari lagi</span>
        </div>
        <div class="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
          <div class="h-full rounded-full accent-gradient" style="width:${pct}%"></div>
        </div>
        <div class="flex justify-between text-[11px] text-slate-400">
          <span>Saat ini: ${s.playsM}M plays</span>
          <span>${pct}%</span>
        </div>
      </div>
    `;
  }).join('');
}

function renderTreasureSongs() {
  const q = state.trSearch.trim().toLowerCase();
  let list = TREASURE_SONGS.filter(s => !q || s.title.toLowerCase().includes(q) || s.era.toLowerCase().includes(q));
  if (state.trSort === 'total') list.sort((a, b) => b.playsM - a.playsM);
  else if (state.trSort === 'daily') list.sort((a, b) => b.dailyK - a.dailyK);
  else if (state.trSort === 'year') list.sort((a, b) => b.year - a.year);

  const tbody = document.getElementById('trSongTableBody');
  if (!list.length) {
    tbody.innerHTML = `<tr><td colspan="6" class="py-6 text-center text-slate-400">Lagu tidak ditemukan.</td></tr>`;
    return;
  }
  tbody.innerHTML = list.map((s, idx) => `
    <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
      <td class="py-2.5 px-2 font-bold text-slate-400">${idx + 1}</td>
      <td class="py-2.5 px-2">
        <div class="font-semibold">${s.title}</div>
        <div class="text-[11px] text-slate-500 dark:text-slate-400">${s.era} • ${s.year}</div>
      </td>
      <td class="py-2.5 px-2 text-right font-mono font-bold">${s.playsM.toFixed(1)}M</td>
      <td class="py-2.5 px-2 text-right font-mono text-emerald-500 font-semibold">+${s.dailyK}K/hr</td>
      <td class="py-2.5 px-2 text-center">${buildMiniBars(s.bars, s.trend)}</td>
      <td class="py-2.5 px-2 text-xs">
        <span class="px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-medium">${s.passing}</span>
      </td>
    </tr>
  `).join('');
}

function renderAwardsAndStages() {
  document.getElementById('musicShowList').innerHTML = MUSIC_SHOW_WINS.map(w => `
    <div class="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/70 dark:border-slate-800 flex items-center justify-between gap-2">
      <div>
        <div class="font-bold text-sm">${w.song} — ${w.show}</div>
        <div class="text-xs text-slate-500 dark:text-slate-400">${w.date}</div>
      </div>
      <span class="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-sky-500/15 text-sky-500 shrink-0">${w.badge}</span>
    </div>
  `).join('');

  document.getElementById('majorAwardsList').innerHTML = MAJOR_AWARDS_2026.map(a => `
    <div class="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/70 dark:border-slate-800 flex items-center justify-between gap-2">
      <div>
        <div class="font-bold text-sm">${a.event}</div>
        <div class="text-xs text-slate-500 dark:text-slate-400">${a.prize} • ${a.date}</div>
      </div>
      <span class="text-[11px] font-bold px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-500 shrink-0">${a.count}</span>
    </div>
  `).join('');

  const stages = TREASURE_STAGES.filter(s => state.stageEvent === 'all' || s.eventId === state.stageEvent);
  document.getElementById('stageArchiveGrid').innerHTML = stages.map(s => `
    <div class="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 space-y-3">
      <div class="flex items-start justify-between gap-2">
        <div>
          <div class="text-xs font-semibold accent-text">${s.date} • ${s.venue}</div>
          <h3 class="font-bold text-base mt-0.5">${s.event}</h3>
          <div class="text-xs text-slate-500 dark:text-slate-400">Tema: "${s.theme}" • Durasi ${s.duration}</div>
        </div>
        <span class="text-xs font-mono font-bold px-2.5 py-1 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shrink-0">${s.totalViews}</span>
      </div>
      <div class="flex flex-wrap gap-1.5">
        ${s.setlist.map(track => `<span class="text-[11px] font-semibold px-2.5 py-0.5 rounded-lg bg-sky-500/10 text-sky-600 dark:text-sky-300 border border-sky-500/20">${track}</span>`).join('')}
      </div>
      <div class="space-y-1 pt-2 border-t border-slate-200/70 dark:border-slate-800 text-xs">
        ${s.breakdown.map(b => `
          <div class="flex justify-between text-slate-600 dark:text-slate-300">
            <span>${b.label}</span>
            <span class="font-mono font-semibold">${b.views}</span>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');
}

function renderSchedule() {
  const list = TREASURE_SCHEDULE.filter(item => state.schedCat === 'all' || item.cat === state.schedCat);
  const catLabel = { tour: 'Tur & Konser', content: 'Konten & TV', birthday: 'Ulang Tahun', anniversary: 'Anniversary' };
  const catColor = {
    tour: 'bg-sky-500/15 text-sky-500',
    content: 'bg-emerald-500/15 text-emerald-500',
    birthday: 'bg-amber-500/15 text-amber-500',
    anniversary: 'bg-purple-500/15 text-purple-500',
  };

  document.getElementById('scheduleGrid').innerHTML = list.map(item => {
    const reminded = state.reminders.includes(item.id);
    return `
      <div class="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 flex flex-col justify-between gap-3">
        <div>
          <div class="flex items-center justify-between gap-2 mb-2">
            <span class="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${catColor[item.cat]}">${catLabel[item.cat]}</span>
            <span class="text-xs font-mono font-semibold text-slate-500">${item.date}</span>
          </div>
          <div class="font-bold text-sm">${item.title}</div>
          <div class="text-xs text-slate-500 dark:text-slate-400 mt-1">${item.detail}</div>
        </div>
        <button type="button" data-remind="${item.id}" class="remind-btn w-full py-1.5 rounded-xl text-xs font-semibold border transition ${reminded ? 'border-sky-500 bg-sky-500/15 text-sky-500' : 'border-slate-200 dark:border-slate-700 hover:border-sky-400'}">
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
      safeSet('kpulse_reminders', JSON.stringify(state.reminders));
      renderSchedule();
    });
  });
}

// =========================================================
// INIT & EVENT LISTENERS
// =========================================================
function init() {
  const switcherBtn = document.getElementById('switcherBtn');
  const switcherMenu = document.getElementById('switcherMenu');
  switcherBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    switcherMenu.classList.toggle('hidden');
  });
  switcherMenu.addEventListener('click', (e) => e.stopPropagation());
  document.addEventListener('click', () => switcherMenu.classList.add('hidden'));

  document.getElementById('switcherSearch').addEventListener('input', (e) => {
    state.switcherSearch = e.target.value;
    renderSwitcherUI();
  });

  document.getElementById('onboardSearch').addEventListener('input', (e) => {
    state.onboardSearch = e.target.value;
    renderOnboardingUI();
  });

  document.getElementById('logoBtn').addEventListener('click', () => setMode('global'));

  document.getElementById('copyUrlBtn').addEventListener('click', () => {
    const url = 'https://' + document.getElementById('urlPreviewText').textContent;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(() => showToast('Link disalin: ' + url)).catch(() => fallbackCopy(url));
    } else {
      fallbackCopy(url);
    }
  });

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
    showToast('Link disalin: ' + text);
  }

  document.querySelectorAll('.theme-btn').forEach(btn => {
    btn.addEventListener('click', () => applyTheme(btn.dataset.theme));
  });

  const modal = document.getElementById('onboardingModal');
  document.getElementById('openOnboardingBtn').addEventListener('click', () => {
    renderOnboardingUI();
    modal.classList.remove('hidden');
  });
  document.querySelector('#onboardingModal [data-pick="global"]').addEventListener('click', () => {
    modal.classList.add('hidden');
    setMode('global');
  });

  document.querySelectorAll('.tr-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.trTab = btn.dataset.tab;
      document.querySelectorAll('.tr-tab-btn').forEach(b => {
        const active = b.dataset.tab === state.trTab;
        b.className = active
          ? 'tr-tab-btn px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold accent-bg text-white shadow-sm whitespace-nowrap transition'
          : 'tr-tab-btn px-4 py-2 rounded-2xl text-xs sm:text-sm font-semibold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-sky-400 whitespace-nowrap transition';
      });
      document.querySelectorAll('.tr-tab-panel').forEach(p => p.classList.add('hidden'));
      document.getElementById('tab-' + state.trTab).classList.remove('hidden');
      if (state.trTab === 'streaming') renderTreasureChart();
    });
  });

  document.querySelectorAll('.tr-platform-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.trPlatform = btn.dataset.platform;
      document.querySelectorAll('.tr-platform-btn').forEach(b => {
        const active = b.dataset.platform === state.trPlatform;
        b.className = active
          ? 'tr-platform-btn px-2.5 py-1 rounded-lg bg-white dark:bg-slate-700 shadow-sm'
          : 'tr-platform-btn px-2.5 py-1 rounded-lg text-slate-500 dark:text-slate-400';
      });
      renderTreasureChart();
    });
  });

  document.getElementById('trSongSearch').addEventListener('input', (e) => {
    state.trSearch = e.target.value;
    renderTreasureSongs();
  });
  document.getElementById('trSongSort').addEventListener('change', (e) => {
    state.trSort = e.target.value;
    renderTreasureSongs();
  });

  document.querySelectorAll('.stage-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.stageEvent = btn.dataset.event;
      document.querySelectorAll('.stage-filter-btn').forEach(b => {
        const active = b.dataset.event === state.stageEvent;
        b.className = active
          ? 'stage-filter-btn px-3 py-1 rounded-lg bg-white dark:bg-slate-700 shadow-sm'
          : 'stage-filter-btn px-3 py-1 rounded-lg text-slate-500 dark:text-slate-400';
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
          : 'sched-filter-btn px-2.5 py-1 rounded-lg text-slate-500 dark:text-slate-400';
      });
      renderSchedule();
    });
  });

  document.querySelectorAll('.global-chart-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      state.globalMetric = btn.dataset.metric;
      document.querySelectorAll('.global-chart-tab').forEach(b => {
        const active = b.dataset.metric === state.globalMetric;
        b.className = active
          ? 'global-chart-tab px-2.5 py-1 rounded-lg bg-white dark:bg-slate-700 shadow-sm'
          : 'global-chart-tab px-2.5 py-1 rounded-lg text-slate-500 dark:text-slate-400';
      });
      renderGlobalChart();
    });
  });

  document.getElementById('globalSearchInput').addEventListener('input', (e) => {
    state.globalSearch = e.target.value;
    renderGlobalSurges();
  });

  document.querySelectorAll('.mama-day-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.mamaDay = btn.dataset.day;
      document.querySelectorAll('.mama-day-btn').forEach(b => {
        const active = b.dataset.day === state.mamaDay;
        b.className = active
          ? 'mama-day-btn px-2.5 py-1 rounded-lg bg-white dark:bg-slate-700 shadow-sm'
          : 'mama-day-btn px-2.5 py-1 rounded-lg text-slate-500 dark:text-slate-400';
      });
      renderMamaActs();
    });
  });

  document.getElementById('mamaScaleBtn').addEventListener('click', (e) => {
    state.mamaLogScale = !state.mamaLogScale;
    e.target.textContent = state.mamaLogScale ? 'Skala: Log' : 'Skala: Linear';
    renderMamaActs();
  });

  window.addEventListener('hashchange', () => {
    if (window.location.hash === '#/') setMode('global', true);
    else if (window.location.hash === '#/treasure') setMode('treasure', true);
  });

  renderOnboardingUI();
  renderSwitcherUI();
  renderPoll();
  renderGlobalSurges();
  renderMamaActs();
  renderMilestones();
  renderTreasureSongs();
  renderAwardsAndStages();
  renderSchedule();
  applyTheme(state.theme);

  if (window.location.hash === '#/') {
    setMode('global', true);
  } else if (window.location.hash === '#/treasure') {
    setMode('treasure', true);
  } else if (state.mode === 'global' || state.mode === 'treasure') {
    setMode(state.mode);
  } else {
    setMode('treasure');
    modal.classList.remove('hidden');
  }

  if (window.lucide && window.lucide.createIcons) {
    window.lucide.createIcons();
  }
}

window.addEventListener('DOMContentLoaded', init);
