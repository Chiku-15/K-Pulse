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
// GROUNDED DATA — KATALOG YOUTUBE TREASURE (DESEMBER 2026)
// =========================================================
const TREASURE_SONGS = [
  {
    id: 'jikjin',
    title: "TREASURE - '직진 (JIKJIN)' M/V",
    shortTitle: '직진 (JIKJIN)',
    era: 'The Second Step: Ch.1',
    type: 'MV',
    isTitle: true,
    year: 2022,
    releaseIso: '2022-02-15',
    releaseDate: '15 Feb 2022',
    ytViews: 156069681,
    ytDaily: 148000,
    ytLikes: 2913827,
    weeklyGain: '+1.03M',
    bars: [62, 65, 68, 74, 71, 82, 88],
    trend: 'rising',
    thumbGrad: 'from-sky-500 to-indigo-600',
  },
  {
    id: 'boy',
    title: "TREASURE - 'BOY' M/V",
    shortTitle: 'BOY',
    era: 'The First Step: Ch.1',
    type: 'MV',
    isTitle: true,
    year: 2020,
    releaseIso: '2020-08-07',
    releaseDate: '7 Agu 2020',
    ytViews: 130118278,
    ytDaily: 76000,
    ytLikes: 2953689,
    weeklyGain: '+532K',
    bars: [60, 58, 59, 57, 61, 59, 60],
    trend: 'steady',
    thumbGrad: 'from-blue-500 to-cyan-500',
  },
  {
    id: 'ifi',
    title: "TREASURE - 'IF I' M/V",
    shortTitle: 'IF I',
    era: '2026 Era (M Countdown #1)',
    type: 'MV',
    isTitle: true,
    year: 2026,
    releaseIso: '2026-06-01',
    releaseDate: '1 Jun 2026',
    ytViews: 127526116,
    ytDaily: 390000,
    ytLikes: 537183,
    weeklyGain: '+2.73M',
    bars: [58, 66, 72, 79, 85, 92, 98],
    trend: 'rising',
    thumbGrad: 'from-purple-500 to-pink-500',
  },
  {
    id: 'iloveyou',
    title: "TREASURE - '사랑해 (I LOVE YOU)' M/V",
    shortTitle: 'I LOVE YOU (사랑해)',
    era: 'The First Step: Ch.2',
    type: 'MV',
    isTitle: true,
    year: 2020,
    releaseIso: '2020-09-18',
    releaseDate: '18 Sep 2020',
    ytViews: 122505616,
    ytDaily: 72000,
    ytLikes: 2861019,
    weeklyGain: '+504K',
    bars: [55, 54, 52, 53, 51, 50, 49],
    trend: 'decreasing',
    thumbGrad: 'from-rose-500 to-pink-600',
  },
  {
    id: 'shock',
    title: "TREASURE - 'SHOCK' M/V",
    shortTitle: 'SHOCK',
    era: '2026 Era',
    type: 'MV',
    isTitle: true,
    year: 2026,
    releaseIso: '2026-11-02',
    releaseDate: '2 Nov 2026',
    ytViews: 113575979,
    ytDaily: 285000,
    ytLikes: 272343,
    weeklyGain: '+1.99M',
    bars: [50, 54, 60, 65, 70, 76, 84],
    trend: 'rising',
    thumbGrad: 'from-amber-500 to-orange-600',
  },
  {
    id: 'hello',
    title: "TREASURE - 'HELLO' M/V",
    shortTitle: 'HELLO',
    era: 'The Second Step: Ch.2',
    type: 'MV',
    isTitle: true,
    year: 2022,
    releaseIso: '2022-10-04',
    releaseDate: '4 Okt 2022',
    ytViews: 97480565,
    ytDaily: 68000,
    ytLikes: 1412000,
    weeklyGain: '+476K',
    bars: [52, 51, 50, 48, 49, 47, 46],
    trend: 'decreasing',
    thumbGrad: 'from-emerald-500 to-teal-600',
  },
  {
    id: 'darari_dp',
    title: "TREASURE - '다라리 (DARARI)' DANCE PRACTICE",
    shortTitle: 'DARARI (Dance Practice)',
    era: 'The Second Step: Ch.1',
    type: 'DP',
    isTitle: false,
    year: 2022,
    releaseIso: '2022-04-15',
    releaseDate: '15 Apr 2022',
    ytViews: 91908261,
    ytDaily: 112000,
    ytLikes: 1980400,
    weeklyGain: '+784K',
    bars: [70, 68, 72, 70, 74, 73, 75],
    trend: 'steady',
    thumbGrad: 'from-fuchsia-500 to-purple-600',
  },
  {
    id: 'move',
    title: "TREASURE (T5) - 'MOVE' M/V",
    shortTitle: 'MOVE (T5)',
    era: 'REBOOT (T5 Unit)',
    type: 'MV',
    isTitle: true,
    year: 2023,
    releaseIso: '2023-06-28',
    releaseDate: '28 Jun 2023',
    ytViews: 85000000,
    ytDaily: 54000,
    ytLikes: 1185000,
    weeklyGain: '+378K',
    bars: [45, 46, 44, 45, 47, 46, 46],
    trend: 'steady',
    thumbGrad: 'from-violet-600 to-indigo-700',
  },
  {
    id: 'mytreasure',
    title: "TREASURE - 'MY TREASURE' M/V",
    shortTitle: 'MY TREASURE',
    era: 'The First Step: Effect',
    type: 'MV',
    isTitle: true,
    year: 2021,
    releaseIso: '2021-01-11',
    releaseDate: '11 Jan 2021',
    ytViews: 78000000,
    ytDaily: 48000,
    ytLikes: 1520000,
    weeklyGain: '+336K',
    bars: [40, 41, 39, 42, 41, 43, 44],
    trend: 'steady',
    thumbGrad: 'from-amber-400 to-yellow-500',
  },
  {
    id: 'bonabona',
    title: "TREASURE - 'BONA BONA' M/V",
    shortTitle: 'BONA BONA',
    era: 'REBOOT',
    type: 'MV',
    isTitle: true,
    year: 2023,
    releaseIso: '2023-07-28',
    releaseDate: '28 Jul 2023',
    ytViews: 74000000,
    ytDaily: 49000,
    ytLikes: 980000,
    weeklyGain: '+343K',
    bars: [46, 47, 45, 46, 48, 47, 48],
    trend: 'steady',
    thumbGrad: 'from-red-500 to-rose-600',
  },
  {
    id: 'mmm',
    title: "TREASURE - '음 (MMM)' M/V",
    shortTitle: '음 (MMM)',
    era: 'The First Step: Ch.3',
    type: 'MV',
    isTitle: true,
    year: 2020,
    releaseIso: '2020-11-06',
    releaseDate: '6 Nov 2020',
    ytViews: 69400000,
    ytDaily: 34000,
    ytLikes: 1490000,
    weeklyGain: '+238K',
    bars: [38, 37, 39, 38, 37, 38, 39],
    trend: 'steady',
    thumbGrad: 'from-slate-600 to-slate-800',
  },
  {
    id: 'darari_pv',
    title: "TREASURE - 'DARARI (REMIX)' PERFORMANCE VIDEO",
    shortTitle: 'DARARI (Remix PV)',
    era: 'The Second Step: Ch.1',
    type: 'PV',
    isTitle: false,
    year: 2022,
    releaseIso: '2022-05-12',
    releaseDate: '12 Mei 2022',
    ytViews: 65512236,
    ytDaily: 38000,
    ytLikes: 1120000,
    weeklyGain: '+266K',
    bars: [42, 40, 41, 43, 42, 41, 42],
    trend: 'steady',
    thumbGrad: 'from-pink-500 to-rose-500',
  },
  {
    id: 'yellow',
    title: "TREASURE - 'YELLOW' M/V",
    shortTitle: 'YELLOW',
    era: '2025 Era (Show Champion #1)',
    type: 'MV',
    isTitle: true,
    year: 2025,
    releaseIso: '2025-03-10',
    releaseDate: '10 Mar 2025',
    ytViews: 64500000,
    ytDaily: 62000,
    ytLikes: 690000,
    weeklyGain: '+434K',
    bars: [48, 50, 52, 51, 53, 55, 57],
    trend: 'rising',
    thumbGrad: 'from-yellow-400 to-amber-500',
  },
  {
    id: 'kingkong',
    title: "TREASURE - 'KING KONG' M/V",
    shortTitle: 'KING KONG',
    era: '2024 Single Era',
    type: 'MV',
    isTitle: true,
    year: 2024,
    releaseIso: '2024-05-28',
    releaseDate: '28 Mei 2024',
    ytViews: 58200000,
    ytDaily: 45000,
    ytLikes: 740000,
    weeklyGain: '+315K',
    bars: [44, 43, 45, 44, 46, 45, 46],
    trend: 'steady',
    thumbGrad: 'from-orange-500 to-red-600',
  },
  {
    id: 'volkno',
    title: "TREASURE - 'VolKno' M/V",
    shortTitle: 'VolKno (Rap Unit)',
    era: 'The Second Step: Ch.2',
    type: 'MV',
    isTitle: false,
    year: 2022,
    releaseIso: '2022-11-09',
    releaseDate: '9 Nov 2022',
    ytViews: 26630479,
    ytDaily: 19000,
    ytLikes: 615000,
    weeklyGain: '+133K',
    bars: [32, 34, 33, 35, 34, 36, 35],
    trend: 'steady',
    thumbGrad: 'from-red-600 to-amber-600',
  },
];

// =========================================================
// GENERATOR DERET HARIAN LENGKAP (7 AGU 2020 – 12 DES 2026)
// =========================================================
const MONTHS_ID = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

function buildDailyDataset() {
  const start = new Date(2020, 7, 7); // 7 Agu 2020
  const end = new Date(2026, 11, 12); // 12 Des 2026
  const labels = [];
  const dailyViews = [];
  const cumViews = [];

  // Puncak era agar kurva harian realistis
  const peaks = [
    { t: new Date(2020, 7, 10).getTime(), amp: 4200000, width: 18 },
    { t: new Date(2020, 8, 20).getTime(), amp: 3600000, width: 16 },
    { t: new Date(2021, 0, 14).getTime(), amp: 2400000, width: 20 },
    { t: new Date(2022, 1, 17).getTime(), amp: 4900000, width: 24 },
    { t: new Date(2022, 3, 18).getTime(), amp: 2900000, width: 22 },
    { t: new Date(2022, 9, 6).getTime(), amp: 3200000, width: 20 },
    { t: new Date(2023, 5, 30).getTime(), amp: 2800000, width: 18 },
    { t: new Date(2023, 6, 30).getTime(), amp: 3100000, width: 20 },
    { t: new Date(2024, 4, 30).getTime(), amp: 2500000, width: 18 },
    { t: new Date(2025, 2, 12).getTime(), amp: 2700000, width: 18 },
    { t: new Date(2026, 5, 3).getTime(), amp: 3800000, width: 22 },
    { t: new Date(2026, 10, 4).getTime(), amp: 3400000, width: 20 },
  ];

  let idx = 0;
  let runningRaw = 0;
  const rawDaily = [];

  for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
    const label = `${d.getDate()} ${MONTHS_ID[d.getMonth()]} ${d.getFullYear()}`;
    labels.push(label);

    const ts = d.getTime();
    let val = 1150000 + Math.sin(idx * 0.27) * 140000 + Math.cos(idx * 0.09) * 180000;
    for (const p of peaks) {
      const diffDays = (ts - p.t) / 86400000;
      val += p.amp * Math.exp(-(diffDays * diffDays) / (2 * p.width * p.width));
    }
    const rounded = Math.max(850000, Math.round(val));
    rawDaily.push(rounded);
    runningRaw += rounded;
    idx++;
  }

  // Skala agar total kumulatif tepat 4.351.851.291 dan hari terakhir ~2.141.291
  const targetTotal = 4351851291;
  const scale = targetTotal / runningRaw;
  let cum = 0;
  for (let i = 0; i < rawDaily.length; i++) {
    const scaled = i === rawDaily.length - 1 ? Math.max(0, targetTotal - cum) : Math.round(rawDaily[i] * scale);
    dailyViews.push(scaled);
    cum += scaled;
    cumViews.push(cum);
  }

  return { labels, dailyViews, cumViews };
}

const DAILY_MASTER = buildDailyDataset();

function getDetailedRangeData(rangeKey, calendarYear = '2026') {
  if (rangeKey === '1d') {
    const hourlyLabels = Array.from({ length: 24 }, (_, h) => String(h).padStart(2, '0') + ':00 WIB');
    const hourlyViews = [
      68400, 61200, 56800, 54100, 58900, 64200,
      79500, 91400, 104200, 112300, 118600, 122400,
      126400, 121800, 115200, 118900, 121800, 128400,
      134500, 139200, 142300, 136800, 124100, 119400
    ];
    const baseCum = 4351851291 - hourlyViews.reduce((a, b) => a + b, 0);
    let acc = baseCum;
    const hourlyCum = hourlyViews.map(v => { acc += v; return acc; });

    return {
      period: 'Periode: 12 Des 2026 (24 Jam)',
      granularity: 'Per Jam (24 Jam)',
      legend: 'YouTube (Tayangan per Jam · 12 Des 2026)',
      heroSubtitle: 'Detail per jam YouTube @treasure selama 24 jam terakhir',
      labels: hourlyLabels,
      heroValues: hourlyCum,
      chartValues: hourlyViews,
      summaryTitle: 'Total 24 Jam Terakhir',
      summaryTotal: fmtNum(hourlyViews.reduce((a, b) => a + b, 0)),
      summaryAvg: '99,6 rb / jam',
      summaryPeak: '20:00 WIB (142,3 rb)',
      note: 'Pantauan per jam; trafik tertinggi terjadi pada jam prime-time malam (19:00–21:00 WIB).',
    };
  }

  const sliceMap = {
    '1w': { days: 7, period: 'Periode: 6 Des – 12 Des 2026 (7 Hari)', gran: 'Per Hari (7 Hari)', title: 'Total 1 Minggu Terakhir', note: 'Detail harian 7 hari terakhir.' },
    '1m': { days: 30, period: 'Periode: 13 Nov – 12 Des 2026 (30 Hari)', gran: 'Per Hari (30 Hari)', title: 'Total 1 Bulan Terakhir', note: 'Detail harian penuh selama 30 hari terakhir.' },
    '6m': { days: 180, period: 'Periode: 16 Jun – 12 Des 2026 (180 Hari)', gran: 'Per Hari (180 Hari)', title: 'Total 6 Bulan Terakhir', note: 'Detail harian penuh selama 180 hari terakhir.' },
    '1y': { days: 365, period: 'Periode: 13 Des 2025 – 12 Des 2026 (365 Hari)', gran: 'Per Hari (365 Hari)', title: 'Total 1 Tahun Terakhir', note: 'Detail harian penuh 365 hari terakhir (termasuk rilis IF I & SHOCK).' },
    'all': { days: DAILY_MASTER.labels.length, period: 'Periode: 7 Agu 2020 – 12 Des 2026', gran: 'Per Hari (Sejak Debut)', title: 'Total Sejak Debut (2020–2026)', note: 'Detail harian lengkap dari debut 7 Agustus 2020 hingga 12 Desember 2026.' },
  };

  let cfg = sliceMap[rangeKey] || sliceMap.all;
  let labels = [];
  let chartValues = [];
  let heroValues = [];

  if (rangeKey === 'year') {
    const yr = String(calendarYear || '2026');
    for (let i = 0; i < DAILY_MASTER.labels.length; i++) {
      if (DAILY_MASTER.labels[i].endsWith(' ' + yr)) {
        labels.push(DAILY_MASTER.labels[i]);
        chartValues.push(DAILY_MASTER.dailyViews[i]);
        heroValues.push(DAILY_MASTER.cumViews[i]);
      }
    }
    const isDebutYr = yr === '2020';
    const isCurrYr = yr === '2026';
    cfg = {
      period: isDebutYr ? 'Tahun 2020 (Debut · 7 Agu – 31 Des)' : (isCurrYr ? 'Tahun 2026 (1 Jan – 12 Des 2026)' : `Tahun ${yr} (1 Jan – 31 Des ${yr})`),
      gran: `Per Hari (${labels.length} Hari)`,
      title: `Total Tahun ${yr}`,
      note: isDebutYr
        ? 'Rekam jejak harian tahun debut TREASURE (7 Agustus – 31 Desember 2020) dengan garis pemisah tiap bulan.'
        : `Detail harian penuh kalender tahun ${yr} (${labels.length} hari) dengan garis pemisah tiap bulan.`
    };
  } else {
    const startIdx = Math.max(0, DAILY_MASTER.labels.length - cfg.days);
    labels = DAILY_MASTER.labels.slice(startIdx);
    chartValues = DAILY_MASTER.dailyViews.slice(startIdx);
    heroValues = DAILY_MASTER.cumViews.slice(startIdx);
  }

  const total = chartValues.reduce((a, b) => a + b, 0);
  const avg = Math.round(total / chartValues.length);
  let maxVal = -1;
  let maxLbl = '';
  for (let i = 0; i < chartValues.length; i++) {
    if (chartValues[i] > maxVal) {
      maxVal = chartValues[i];
      maxLbl = labels[i];
    }
  }

  return {
    period: cfg.period,
    granularity: cfg.gran,
    legend: `YouTube (Tayangan per Hari · ${cfg.gran})`,
    heroSubtitle: `Total akumulasi views YouTube @treasure · ${cfg.gran}`,
    labels,
    heroValues,
    chartValues,
    summaryTitle: cfg.title,
    summaryTotal: fmtNum(total),
    summaryAvg: (avg / 1000000).toFixed(2).replace('.', ',') + ' jt / hari',
    summaryPeak: `${maxLbl} (${(maxVal / 1000000).toFixed(2).replace('.', ',')} jt)`,
    note: cfg.note,
  };
}

// Arsip Rilis per Tahun
const ARCHIVE_YEAR_SUMMARY = [
  { year: 2026, count: 7, totalViews: '433.727.652', top: "TREASURE - 'IF I' M/V" },
  { year: 2025, count: 8, totalViews: '324.253.618', top: "TREASURE - 'YELLOW' M/V" },
  { year: 2024, count: 5, totalViews: '162.297.768', top: "TREASURE - 'KING KONG' M/V" },
  { year: 2023, count: 8, totalViews: '301.190.241', top: "TREASURE (T5) - 'MOVE' M/V" },
  { year: 2022, count: 11, totalViews: '482.165.188', top: "TREASURE - '직진 (JIKJIN)' M/V" },
  { year: 2021, count: 8, totalViews: '111.930.003', top: "TREASURE - 'MY TREASURE' M/V" },
  { year: 2020, count: 14, totalViews: '442.427.712', top: "TREASURE - 'BOY' M/V" },
];

// Hall of Records per Tahun (Khusus YouTube & Data Terverifikasi)
const HALL_OF_RECORDS_BY_YEAR = {
  2027: [
    { icon: 'flame', label: 'LONJAKAN TAYANGAN 24 JAM TERTINGGI 2027', title: '✨ Menunggu Rilis 2027', detail: 'Katalog 2027 otomatis terisi saat comeback/rilis perdana 2027 meluncur di YouTube.', source: 'SUMBER OTOMATIS: PAPAN PERINGKAT LAGU · CHARTS' },
    { icon: 'crown', label: 'LAGU TERLAMA DI POSISI #1 (2027)', title: 'IF I (Carryover Awal Tahun)', detail: 'Memimpin lonjakan harian YouTube TREASURE memasuki awal Januari 2027.', source: 'SUMBER OTOMATIS: TREN HARIAN · CHARTS' },
    { icon: 'play-circle', label: 'MV YOUTUBE TERATAS 2027', title: '직진 (JIKJIN)', detail: '156,0M+ tayangan MV resmi di kanal @treasure membuka musim 2027.', source: 'SUMBER OTOMATIS: KATALOG YOUTUBE · CHARTS' },
    { icon: 'smartphone', label: 'TREN TIKTOK TERCEPAT 2027', title: 'SHOCK', detail: '+8,4% kreasi video jelang tur Eropa Feb–Mar 2027.', source: 'SUMBER OTOMATIS: TIKTOK FANDOM · FANDOM' },
    { icon: 'mic', label: 'PANGGUNG TERPOPULER 2027', title: '✨ Menunggu Tur Eropa 2027', detail: 'Patronaat Haarlem (11 Feb 2027) & Podium Victorie Alkmaar (7 Mar 2027).', source: 'SUMBER OTOMATIS: STAGE ARCHIVE · EVENTS' },
    { icon: 'gem', label: 'SKOR GDA & PWMA SEMENTARA 2027', title: '✨ Menunggu GDA 2027', detail: 'Malam penganugerahan 9–10 Jan 2027. Kartu terisi otomatis saat acara berlangsung.', source: 'SUMBER OTOMATIS: KALENDER AWARDS · EVENTS', linkPage: 'events', linkText: 'LIHAT JADWAL & AWARDS →' },
  ],
  2026: [
    { icon: 'flame', label: 'LONJAKAN TAYANGAN 24 JAM TERTINGGI 2026', title: 'IF I', detail: 'TREASURE · ≈ +390.000 tayangan YouTube/hari di periode puncak rilis Juni 2026.', source: 'SUMBER OTOMATIS: PAPAN PERINGKAT LAGU · CHARTS' },
    { icon: 'crown', label: 'TROFI MUSIC SHOW 2026', title: 'IF I — M Countdown #1', detail: 'Meraih kemenangan M Countdown pada 11 Juni 2026.', source: 'SUMBER OTOMATIS: PENGHARGAAN · EVENTS' },
    { icon: 'play-circle', label: 'MV YOUTUBE TERTINGGI 2026', title: 'IF I M/V (127,5M+ Views)', detail: 'Video musik rilisan 2026 dengan jumlah tayangan YouTube terbanyak.', source: 'SUMBER OTOMATIS: KATALOG YOUTUBE · CHARTS' },
    { icon: 'smartphone', label: 'TREN VIRAL TERCEPAT 2026', title: 'SHOCK', detail: 'TREASURE · Rilis 2 Nov 2026 dengan kenaikan +1,99M tayangan/minggu.', source: 'SUMBER OTOMATIS: KATALOG VIRAL · CHARTS' },
    { icon: 'mic', label: 'PANGGUNG TERPOPULER 2026', title: '2026 MAMA Awards — Kyocera Dome', detail: 'BACK TO THE REAL (IF I, FREE YØUR MIND, SHOCK) · 5.622.124 views (4 video).', source: 'SUMBER OTOMATIS: STAGE ARCHIVE · EVENTS' },
    { icon: 'gem', label: 'TOTAL TROFI PENGHARGAAN 2026', title: '8 Trofi Utama (2026)', detail: 'MAMA (2), KGMA (4 incl. Daesang), & The Fact Music Awards TMA (2).', source: 'SUMBER OTOMATIS: TROFI & AWARDS · EVENTS', linkPage: 'events', linkText: 'LIHAT SEMUA TROFI →' },
  ],
  2025: [
    { icon: 'flame', label: 'LONJAKAN TAYANGAN TERTINGGI 2025', title: 'YELLOW', detail: 'TREASURE · Rilis Maret 2025 dengan 64,5M+ tayangan YouTube.', source: 'SUMBER OTOMATIS: PAPAN PERINGKAT LAGU · CHARTS' },
    { icon: 'crown', label: 'TROFI MUSIC SHOW 2025', title: 'YELLOW — Show Champion #1', detail: 'Meraih trofi Show Champion pada 19 Maret 2025.', source: 'SUMBER OTOMATIS: PENGHARGAAN · EVENTS' },
    { icon: 'play-circle', label: 'TOTAL TAYANGAN TAHUN 2025', title: '604,5M Views YouTube', detail: 'Akumulasi tayangan kanal @treasure sepanjang tahun 2025.', source: 'SUMBER OTOMATIS: TREN HARIAN · CHARTS' },
    { icon: 'smartphone', label: 'KATALOG VIRAL BERKELANJUTAN 2025', title: 'DARARI (Dance Practice)', detail: 'Tetap menjadi video non-MV paling stabil menembus 91,9M+ views.', source: 'SUMBER OTOMATIS: KATALOG YOUTUBE · CHARTS' },
    { icon: 'mic', label: 'SOROTAN TUR 2025', title: 'PULSE ON Tour Era', detail: 'Rangkaian konser arena & dome dengan encore stage favorit Teume.', source: 'SUMBER OTOMATIS: STAGE ARCHIVE · FANDOM' },
    { icon: 'gem', label: 'REKOR KEPEMIMPINAN BARU 2025', title: 'Junkyu & Asahi', detail: 'Memulai era kepemimpinan bersama (Co-Leaders) sejak 2025.', source: 'SUMBER OTOMATIS: PROFIL GRUP · FANDOM' },
  ],
  2024: [
    { icon: 'flame', label: 'LONJAKAN RILIS UTAMA 2024', title: 'KING KONG', detail: '58,2M+ views YouTube · Single digital Mei 2024.', source: 'SUMBER OTOMATIS: PAPAN PERINGKAT LAGU · CHARTS' },
    { icon: 'crown', label: 'TOTAL KATALOG RILIS 2024', title: '5 Rilisan Resmi', detail: '162.297.768 total tayangan video rilis sepanjang 2024.', source: 'SUMBER OTOMATIS: ARSIP RILIS · CHARTS' },
    { icon: 'play-circle', label: 'TOTAL TAYANGAN KANAL 2024', title: '513,6M Views YouTube', detail: 'Rata-rata 42,8 juta tayangan per bulan sepanjang 2024.', source: 'SUMBER OTOMATIS: TREN HARIAN · CHARTS' },
    { icon: 'smartphone', label: 'KATALOG ABADI 2024', title: 'JIKJIN & BOY', detail: 'Dua MV utama menjaga laju harian puluhan ribu tayangan setiap hari.', source: 'SUMBER OTOMATIS: KATALOG YOUTUBE · CHARTS' },
    { icon: 'mic', label: 'REKOR TUR ASIA 2024', title: 'REBOOT Tour Finale', detail: 'Menutup rangkaian tur REBOOT dengan kapasitas stadion penuh.', source: 'SUMBER OTOMATIS: ARSIP KONSER · EVENTS' },
    { icon: 'gem', label: 'MILESTONE PENJUALAN ERA', title: 'REBOOT (1,71M Penjualan)', detail: 'Album studio kedua yang mengukuhkan status million-seller.', source: 'SUMBER OTOMATIS: SOROTAN MILESTONE · FANDOM' },
  ],
  2023: [
    { icon: 'flame', label: 'LONJAKAN RILIS UTAMA 2023', title: 'MOVE (T5 Unit)', detail: '85,0M+ views YouTube · Sub-unit perdana TREASURE (Jun 2023).', source: 'SUMBER OTOMATIS: PAPAN PERINGKAT LAGU · CHARTS' },
    { icon: 'crown', label: 'TITLE TRACK ALBUM STUDIO 2023', title: 'BONA BONA', detail: '74,0M+ views YouTube · Title track album REBOOT (Jul 2023).', source: 'SUMBER OTOMATIS: PAPAN PERINGKAT LAGU · CHARTS' },
    { icon: 'play-circle', label: 'TOTAL KATALOG TAHUN 2023', title: '301.190.241 Views', detail: 'Dari 8 rilisan resmi sepanjang tahun 2023.', source: 'SUMBER OTOMATIS: ARSIP RILIS · CHARTS' },
    { icon: 'smartphone', label: 'ALBUM TERLARIS 2023', title: 'REBOOT (1,71M Copy)', detail: 'Rekor penjualan fisik tertinggi grup sejak debut.', source: 'SUMBER OTOMATIS: MILESTONE · FANDOM' },
    { icon: 'mic', label: 'UNIT STAGE IKONIK 2023', title: 'T5 — MOVE Debut Stage', detail: 'Penampilan unit 5 member dengan koreografi khas.', source: 'SUMBER OTOMATIS: STAGE ARCHIVE · EVENTS' },
    { icon: 'gem', label: 'MILESTONE TAHUN 2023', title: '8M+ Subscribers YouTube', detail: 'Basis pelanggan kanal @treasure terus menanjak pesat.', source: 'SUMBER OTOMATIS: STATISTIK KANAL · BERANDA' },
  ],
  2022: [
    { icon: 'flame', label: 'LONJAKAN TERCEPAT 2022', title: '직진 (JIKJIN)', detail: 'Tembus 10 juta views hanya dalam 21 jam · 156,1M total MV views.', source: 'SUMBER OTOMATIS: MILESTONE · FANDOM' },
    { icon: 'crown', label: 'TROFI MUSIC SHOW 2022', title: 'JIKJIN — 2 Trofi', detail: 'Show Champion (23 Feb) & Music Bank (25 Feb 2022).', source: 'SUMBER OTOMATIS: PENGHARGAAN · EVENTS' },
    { icon: 'play-circle', label: 'DANCE PRACTICE TERPOPULER', title: 'DARARI (다라리)', detail: '91,9M+ views Dance Practice & 65,5M+ views Remix Performance Video.', source: 'SUMBER OTOMATIS: KATALOG YOUTUBE · CHARTS' },
    { icon: 'smartphone', label: 'TAHUN TERPRODUKTIF', title: '11 Rilisan Resmi (482,1M Views)', detail: 'Tahun dengan akumulasi tayangan video rilis terbanyak.', source: 'SUMBER OTOMATIS: ARSIP RILIS · CHARTS' },
    { icon: 'mic', label: 'ERA KOMPAK 2022', title: 'HELLO & VolKno', detail: 'HELLO (97,5M MV) dan unit rap VolKno (26,6M MV).', source: 'SUMBER OTOMATIS: ARSIP RILIS · CHARTS' },
    { icon: 'gem', label: 'PREDIKAT ERA 2022', title: 'The Second Step Series', detail: 'Rata-rata 74,2 juta tayangan YouTube per bulan sepanjang 2022.', source: 'SUMBER OTOMATIS: TREN HARIAN · CHARTS' },
  ],
  2021: [
    { icon: 'flame', label: 'RILIS UTAMA 2021', title: 'MY TREASURE', detail: '78,0M+ views YouTube · Lagu penyemangat dari full album perdana.', source: 'SUMBER OTOMATIS: PAPAN PERINGKAT LAGU · CHARTS' },
    { icon: 'crown', label: 'ALBUM PENUH PERTAMA 2021', title: 'The First Step: Treasure Effect', detail: 'Dirilis 11 Januari 2021 dengan 8 rilisan video.', source: 'SUMBER OTOMATIS: ARSIP RILIS · CHARTS' },
    { icon: 'play-circle', label: 'TOTAL KATALOG 2021', title: '111.930.003 Views', detail: 'Akumulasi katalog video rilis resmi sepanjang 2021.', source: 'SUMBER OTOMATIS: ARSIP RILIS · CHARTS' },
    { icon: 'smartphone', label: 'PENGHARGAAN ROOKIE', title: 'Rookie of the Year Sweep', detail: 'Melanjutkan dominasi penghargaan pendatang baru.', source: 'SUMBER OTOMATIS: ARSIP AWARDS · EVENTS' },
    { icon: 'mic', label: 'DEBUT JEPANG 2021', title: 'The First Step (JP Ver.)', detail: 'Memperluas basis fandom Teume di pasar Jepang.', source: 'SUMBER OTOMATIS: MILESTONE · FANDOM' },
    { icon: 'gem', label: 'ANNIVERSARY KE-1', title: '7 Agustus 2021', detail: 'Merayakan 1 tahun debut bersama Teume.', source: 'SUMBER OTOMATIS: KALENDER GRUP · EVENTS' },
  ],
  2020: [
    { icon: 'flame', label: 'MV DEBUT IKONIK 2020', title: 'BOY', detail: '130,1M+ MV views YouTube · Dirilis 7 Agustus 2020.', source: 'SUMBER OTOMATIS: PAPAN PERINGKAT LAGU · CHARTS' },
    { icon: 'crown', label: 'HAT-TRICK SINGLE DEBUT', title: 'BOY · I LOVE YOU · MMM', detail: '14 rilisan resmi dengan total 442,4M+ views di tahun debut.', source: 'SUMBER OTOMATIS: ARSIP RILIS · CHARTS' },
    { icon: 'play-circle', label: 'DUO MV DEBUT TERATAS', title: 'BOY & I LOVE YOU', detail: 'Keduanya menembus 120M+ tayangan MV resmi di YouTube.', source: 'SUMBER OTOMATIS: KATALOG YOUTUBE · CHARTS' },
    { icon: 'smartphone', label: 'DEBUT TERCEPAT', title: 'YG Entertainment Monster Rookie', detail: 'Memulai kanal @treasure dengan pertumbuhan jutaan subscriber.', source: 'SUMBER OTOMATIS: STATISTIK KANAL · BERANDA' },
    { icon: 'mic', label: 'PANGGUNG DEBUT 2020', title: 'Inkigayo Debut Stage (BOY)', detail: 'Penampilan perdana TREASURE di panggung musik Korea.', source: 'SUMBER OTOMATIS: STAGE ARCHIVE · EVENTS' },
    { icon: 'gem', label: 'KELAHIRAN FANDOM', title: 'Teume (TREASURE MAKER)', detail: 'Resmi terbentuk sejak Agustus 2020.', source: 'SUMBER OTOMATIS: PROFIL GRUP · FANDOM' },
  ],
};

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
  { id: 's3', cat: 'content', title: 'SBS Gayo Daejeon 2026', date: '24–25 Des 2026', detail: 'Penampilan Spesial Akhir Tahun' },
  { id: 's4', cat: 'tour', title: 'Show Eropa — Patronaat Haarlem', date: '11 Feb 2027', detail: 'Haarlem, Belanda' },
  { id: 's6', cat: 'tour', title: 'Show Eropa — Podium Victorie', date: '7 Mar 2027', detail: 'Alkmaar, Belanda' },
  { id: 's12', cat: 'anniversary', title: 'Anniversary Debut ke-7 TREASURE', date: '7 Agu 2027', detail: 'Debut 7 Agustus 2020 (BOY)' },
];

const TREASURE_MEMBERS = [
  { name: 'Choi Hyun-suk', full: 'Choi Hyun-suk', born: '21 Apr 1999', role: 'Rapper · Dancer', badge: '1999' },
  { name: 'Jihoon', full: 'Park Ji-hoon', born: '14 Mar 2000', role: 'Vocalist · Dancer', badge: '2000' },
  { name: 'Yoshi', full: 'Kanemoto Yoshinori', born: '15 Mei 2000', role: 'Rapper', badge: '2000' },
  { name: 'Junkyu', full: 'Kim Jun-kyu', born: '9 Sep 2000', role: 'Leader · Vocalist', badge: 'Leader' },
  { name: 'Yoon Jae-hyuk', full: 'Yoon Jae-hyuk', born: '21 Jul 2001', role: 'Vocalist · Dancer', badge: '2001' },
  { name: 'Asahi', full: 'Hamada Asahi', born: '20 Agu 2001', role: 'Leader · Vocalist · Producer', badge: 'Leader' },
  { name: 'Doyoung', full: 'Kim Do-young', born: '4 Des 2003', role: 'Dancer · Vocalist', badge: '2003' },
  { name: 'Haruto', full: 'Watanabe Haruto', born: '5 Apr 2004', role: 'Rapper', badge: '2004' },
  { name: 'Park Jeong-woo', full: 'Park Jeong-woo', born: '28 Sep 2004', role: 'Main Vocalist', badge: '2004' },
  { name: 'So Jung-hwan', full: 'So Jung-hwan', born: '18 Feb 2005', role: 'Vocalist · Dancer · Maknae', badge: 'Maknae' },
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
  chartsTrendRange: 'all',
  chartsTrendYear: '2026',
  searchQuery: '',
  chartsSearch: '',
  chartsVType: 'all',
  archiveYear: 2022,
  hallYear: '2027',
  trSort: 'total',
  stageEvent: 'all',
  schedCat: 'all',
  votedPoll: safeGet('pw_tr_poll', ''),
  votedStagePoll: safeGet('pw_tr_stage_poll', ''),
  reminders: JSON.parse(safeGet('pw_tr_reminders', '[]') || '[]'),
};

function computeMonthlyPeaks(labels, values) {
  const peaks = {};
  for (let i = 0; i < labels.length; i++) {
    const parts = String(labels[i]).split(' ');
    if (parts.length < 3) continue;
    const key = parts[1] + ' ' + parts[2];
    if (peaks[key] === undefined || values[i] > peaks[key]) {
      peaks[key] = values[i];
    }
  }
  return peaks;
}

function buildMonthTicks(axis) {
  const labels = axis.chart.data.labels || [];
  if (!labels.length || String(labels[0]).includes(':') || labels.length <= 35) return;
  const ticks = [];
  let prevMon = null;
  let prevYr = null;
  const step = labels.length > 600 ? 6 : 1;
  let count = 0;
  for (let i = 0; i < labels.length; i++) {
    const parts = String(labels[i]).split(' ');
    if (parts.length < 3) continue;
    const mon = parts[1];
    const yr = parts[2];
    if (i === 0 || mon !== prevMon || yr !== prevYr) {
      if (count % step === 0) {
        ticks.push({ value: i, label: mon });
      }
      count++;
      prevMon = mon;
      prevYr = yr;
    }
  }
  axis.ticks = ticks;
}

const monthSeparatorPlugin = {
  id: 'monthSeparator',
  beforeDatasetsDraw(chart) {
    const labels = chart.data.labels || [];
    if (!labels.length || String(labels[0]).includes(':')) return;
    const { ctx, chartArea, scales: { x } } = chart;
    if (!chartArea || !x) return;

    const isDark = document.documentElement.classList.contains('dark');
    const isVeryDense = labels.length > 600;
    let prevMon = null;
    let prevYr = null;

    ctx.save();
    for (let i = 0; i < labels.length; i++) {
      const parts = String(labels[i]).split(' ');
      if (parts.length < 3) continue;
      const mon = parts[1];
      const yr = parts[2];
      const isNewMonth = i > 0 && (mon !== prevMon || yr !== prevYr);
      const isYearStart = i === 0 || (isNewMonth && yr !== prevYr);

      if (isNewMonth) {
        const xPos = x.getPixelForValue(i);
        if (xPos >= chartArea.left && xPos <= chartArea.right) {
          const isJan = mon === 'Jan';
          ctx.beginPath();
          if (isVeryDense) {
            ctx.strokeStyle = isJan
              ? (isDark ? 'rgba(236, 72, 153, 0.38)' : 'rgba(219, 39, 119, 0.30)')
              : (isDark ? 'rgba(148, 163, 184, 0.13)' : 'rgba(15, 23, 42, 0.08)');
            ctx.lineWidth = isJan ? 1.2 : 0.8;
            ctx.setLineDash(isJan ? [4, 3] : [2, 4]);
          } else {
            ctx.strokeStyle = isJan
              ? (isDark ? 'rgba(236, 72, 153, 0.42)' : 'rgba(219, 39, 119, 0.32)')
              : (isDark ? 'rgba(148, 163, 184, 0.28)' : 'rgba(15, 23, 42, 0.16)');
            ctx.lineWidth = isJan ? 1.2 : 1;
            ctx.setLineDash([4, 4]);
          }
          ctx.moveTo(xPos, chartArea.top);
          ctx.lineTo(xPos, chartArea.bottom);
          ctx.stroke();
        }
      }

      if (isYearStart) {
        const xPos = x.getPixelForValue(i);
        if (xPos >= chartArea.left - 2 && xPos + 28 <= chartArea.right) {
          ctx.fillStyle = isDark ? 'rgba(244, 114, 182, 0.92)' : 'rgba(190, 24, 93, 0.92)';
          ctx.font = '700 10px "Plus Jakarta Sans", sans-serif';
          ctx.textAlign = 'left';
          ctx.textBaseline = 'bottom';
          ctx.fillText(yr, xPos + 2, chartArea.top - 4);
        }
      }

      prevMon = mon;
      prevYr = yr;
    }
    ctx.restore();
  }
};

let liveChartInstance = null;
let chartsTrendInstance = null;

// =========================================================
// HELPERS
// =========================================================
function fmtNum(n) {
  return Math.round(n).toLocaleString('id-ID');
}

function fmtCompactM(n) {
  return (n / 1000000).toFixed(1) + 'M';
}

function fmtAxisTick(v) {
  if (v >= 1000000000) return (v / 1000000000).toFixed(1) + 'B';
  if (v >= 1000000) return (v / 1000000).toFixed(1).replace(/\.0$/, '') + ' jt';
  if (v >= 1000) return Math.round(v / 1000) + ' rb';
  return v;
}

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => el.classList.add('hidden'), 2600);
}

let detailChartInstance = null;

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
  if (page === 'charts') renderChartsTrend();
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
  if (state.page === 'charts') renderChartsTrend();
}

// =========================================================
// RENDERERS — HEADER & BERANDA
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
        showToast('Sedang menampilkan data YouTube TREASURE.');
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

  const d = getDetailedRangeData(state.liveRange);
  document.getElementById('liveRangeSubtitle').textContent = d.heroSubtitle;
  document.getElementById('liveGranularityBadge').textContent = 'Detail: ' + d.granularity;

  const isDark = document.documentElement.classList.contains('dark');
  const gridColor = isDark ? 'rgba(148,163,184,0.12)' : 'rgba(15,23,42,0.06)';
  const tickColor = isDark ? '#94a3b8' : '#64748b';
  const isDense = d.labels.length > 35;

  const ctx = canvas.getContext('2d');
  const gradYt = ctx.createLinearGradient(0, 0, 0, 210);
  gradYt.addColorStop(0, 'rgba(236, 72, 153, 0.25)');
  gradYt.addColorStop(1, 'rgba(236, 72, 153, 0.0)');

  liveChartInstance = new Chart(canvas, {
    type: 'line',
    plugins: [monthSeparatorPlugin],
    data: {
      labels: d.labels,
      datasets: [
        {
          label: 'Total Views YouTube',
          data: d.heroValues,
          borderColor: '#ec4899',
          backgroundColor: gradYt,
          tension: 0.35,
          fill: true,
          borderWidth: isDense ? 2 : 2.5,
          pointRadius: isDense ? 0 : 2.5,
          pointHitRadius: 12,
          pointHoverRadius: 5.5,
          pointBackgroundColor: '#ec4899',
          pointBorderColor: '#ffffff',
          pointBorderWidth: 1.5,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: isDense ? false : { duration: 250 },
      layout: { padding: { top: 18 } },
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: isDark ? '#15182B' : '#0f172a',
          titleColor: '#ffffff',
          bodyColor: '#f8fafc',
          borderColor: 'rgba(236,72,153,0.45)',
          borderWidth: 1,
          padding: 10,
          displayColors: false,
          callbacks: {
            label: (ctxItem) => 'Total Views YouTube: ' + fmtNum(ctxItem.parsed.y),
            afterLabel: (ctxItem) => {
              const parts = String(ctxItem.label || '').split(' ');
              if (parts.length < 3) return '';
              const mPeaks = computeMonthlyPeaks(d.labels, d.heroValues);
              const pk = mPeaks[parts[1] + ' ' + parts[2]];
              return pk !== undefined ? `Tertinggi ${parts[1]} ${parts[2]}: ${fmtNum(pk)}` : '';
            },
          },
        },
      },
      scales: {
        x: {
          grid: { color: gridColor },
          afterBuildTicks: buildMonthTicks,
          ticks: {
            color: tickColor,
            font: { size: 10 },
            maxRotation: 0,
            autoSkip: d.labels.length <= 35,
            callback: function(val, idx, ticks) {
              if (d.labels.length <= 35) return this.getLabelForValue(val);
              return (ticks[idx] && ticks[idx].label) ? ticks[idx].label : '';
            },
          },
        },
        y: {
          grid: { color: gridColor },
          ticks: {
            color: tickColor,
            font: { size: 10 },
            callback: (v) => fmtAxisTick(v),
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
  const top10 = [...TREASURE_SONGS]
    .filter(s => !q || s.shortTitle.toLowerCase().includes(q) || s.era.toLowerCase().includes(q))
    .sort((a, b) => b.ytDaily - a.ytDaily)
    .slice(0, 10);

  const listEl = document.getElementById('surgeCardList');
  if (!top10.length) {
    listEl.innerHTML = `<div class="py-6 text-center text-xs text-slate-400">Tidak ada lagu yang cocok.</div>`;
  } else {
    listEl.innerHTML = top10.map((s, idx) => {
      const rank = idx + 1;
      const rankClass = rank === 1
        ? 'pw-gradient text-white'
        : (rank <= 3 ? 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300' : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400');

      return `
        <div class="h-[54px] px-3 rounded-2xl bg-[#F5F6FA] dark:bg-slate-950/60 border border-slate-200/70 dark:border-slate-800 flex items-center justify-between gap-2.5 hover:border-purple-400/60 transition">
          <div class="flex items-center gap-2.5 min-w-0">
            <div class="w-7 h-7 rounded-xl flex items-center justify-center text-xs font-extrabold shrink-0 ${rankClass}">${rank}</div>
            <div class="min-w-0">
              <div class="font-bold text-xs sm:text-sm truncate leading-tight">${s.shortTitle} <span class="font-normal text-slate-400">• TREASURE</span></div>
              <div class="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold leading-tight">${s.weeklyGain} / minggu</div>
            </div>
          </div>
          <div class="flex items-center gap-2.5 shrink-0">
            <div class="hidden sm:block">${buildMiniBars(s.bars, s.trend)}</div>
            <div class="text-right font-mono font-bold text-xs sm:text-sm">${fmtCompactM(s.ytViews)}</div>
          </div>
        </div>
      `;
    }).join('');
  }

  const baseVotes = [2840, 2210, 1890, 1420, 1180, 960, 740, 480, 340, 221];
  const totalVotes = top10.reduce((acc, s, i) => acc + (baseVotes[i] || 200) + (state.votedPoll === s.id ? 1 : 0), 0);
  document.getElementById('pollTotalVotes').textContent = totalVotes.toLocaleString('id-ID') + ' suara';

  const pollEl = document.getElementById('pollOptions');
  pollEl.innerHTML = top10.map((s, i) => {
    const v = (baseVotes[i] || 200) + (state.votedPoll === s.id ? 1 : 0);
    const pct = totalVotes > 0 ? Math.round((v / totalVotes) * 100) : 0;
    const picked = state.votedPoll === s.id;
    return `
      <button type="button" data-poll="${s.id}" class="poll-choice w-full h-[54px] px-3 rounded-2xl border flex flex-col justify-center ${picked ? 'border-purple-500 bg-purple-500/10' : 'border-slate-200/80 dark:border-slate-800 hover:border-purple-400'} transition text-left">
        <div class="flex justify-between text-xs font-semibold mb-1.5 leading-tight">
          <span class="truncate pr-2">${i + 1}. ${s.shortTitle} ${picked ? '✓' : ''}</span>
          <span class="shrink-0 font-mono">${pct}%</span>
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

// =========================================================
// RENDERERS — HALAMAN CHARTS
// =========================================================
function renderChartsTrend() {
  const canvas = document.getElementById('chartsTrendCanvas');
  if (!canvas) return;
  if (chartsTrendInstance) chartsTrendInstance.destroy();

  const d = getDetailedRangeData(state.chartsTrendRange, state.chartsTrendYear);
  const yearWrap = document.getElementById('chartsTrendYearWrap');
  if (yearWrap) {
    yearWrap.classList.toggle('opacity-60', state.chartsTrendRange !== 'year');
  }

  document.getElementById('chartsTrendPeriodBadge').textContent = '📅 ' + d.period;
  document.getElementById('chartsTrendGranularityBadge').textContent = '• Detail: ' + d.granularity;
  document.getElementById('chartsTrendLegendLabel').textContent = d.legend;

  const isDark = document.documentElement.classList.contains('dark');
  const gridColor = isDark ? 'rgba(148,163,184,0.12)' : 'rgba(15,23,42,0.06)';
  const tickColor = isDark ? '#94a3b8' : '#64748b';
  const isDense = d.labels.length > 35;

  const ctx = canvas.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 0, 260);
  grad.addColorStop(0, 'rgba(244, 63, 94, 0.24)');
  grad.addColorStop(1, 'rgba(244, 63, 94, 0.0)');

  chartsTrendInstance = new Chart(canvas, {
    type: 'line',
    plugins: [monthSeparatorPlugin],
    data: {
      labels: d.labels,
      datasets: [
        {
          label: 'YouTube',
          data: d.chartValues,
          borderColor: '#f43f5e',
          backgroundColor: grad,
          tension: 0.35,
          fill: true,
          borderWidth: isDense ? 1.8 : 2.5,
          pointRadius: isDense ? 0 : 2.5,
          pointHitRadius: 12,
          pointHoverRadius: 5.5,
          pointBackgroundColor: '#f43f5e',
          pointBorderColor: '#ffffff',
          pointBorderWidth: 1.5,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: isDense ? false : { duration: 250 },
      layout: { padding: { top: 18 } },
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: isDark ? '#15182B' : '#0f172a',
          titleColor: '#ffffff',
          bodyColor: '#f8fafc',
          borderColor: 'rgba(244,63,94,0.45)',
          borderWidth: 1,
          padding: 12,
          displayColors: false,
          callbacks: {
            label: (ctxItem) => 'YouTube: ' + fmtNum(ctxItem.parsed.y) + ' views',
            afterLabel: (ctxItem) => {
              const parts = String(ctxItem.label || '').split(' ');
              if (parts.length < 3) return '';
              const mPeaks = computeMonthlyPeaks(d.labels, d.chartValues);
              const pk = mPeaks[parts[1] + ' ' + parts[2]];
              return pk !== undefined ? `Tertinggi ${parts[1]} ${parts[2]}: ${fmtNum(pk)} views` : '';
            },
          },
        },
      },
      scales: {
        x: {
          grid: { color: gridColor },
          afterBuildTicks: buildMonthTicks,
          ticks: {
            color: tickColor,
            font: { size: 10 },
            maxRotation: 0,
            autoSkip: d.labels.length <= 35,
            callback: function(val, idx, ticks) {
              if (d.labels.length <= 35) return this.getLabelForValue(val);
              return (ticks[idx] && ticks[idx].label) ? ticks[idx].label : '';
            },
          },
        },
        y: {
          beginAtZero: true,
          grid: { color: gridColor },
          ticks: { color: tickColor, font: { size: 10 }, callback: v => fmtAxisTick(v) },
        },
      },
    },
  });

  document.getElementById('chartsTrendSummary').innerHTML = `
    <div class="space-y-1.5">
      <div class="text-[11px] font-bold uppercase tracking-wider text-purple-500">${d.summaryTitle}</div>
      <p class="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">${d.note}</p>
    </div>
    <div class="space-y-2 border-t border-slate-200/70 dark:border-slate-800 pt-3">
      <div class="flex justify-between gap-2">
        <span class="text-slate-400">Total Tayangan</span>
        <span class="font-mono font-bold text-rose-500">${d.summaryTotal}</span>
      </div>
      <div class="flex justify-between gap-2">
        <span class="text-slate-400">Rata-rata</span>
        <span class="font-mono font-bold">${d.summaryAvg}</span>
      </div>
      <div class="flex justify-between gap-2">
        <span class="text-slate-400">Puncak</span>
        <span class="font-mono font-bold text-emerald-500 text-right">${d.summaryPeak}</span>
      </div>
      <div class="flex justify-between gap-2">
        <span class="text-slate-400">Granularitas</span>
        <span class="font-semibold text-right">${d.granularity}</span>
      </div>
    </div>
  `;
}

function renderSongTableAndMilestones() {
  const q = (state.chartsSearch || state.searchQuery).trim().toLowerCase();

  let list = TREASURE_SONGS.filter(s => {
    const matchQ = !q || s.title.toLowerCase().includes(q) || s.shortTitle.toLowerCase().includes(q) || s.era.toLowerCase().includes(q);
    const matchType = state.chartsVType === 'all' || s.type === state.chartsVType;
    return matchQ && matchType;
  });

  if (state.trSort === 'total') list.sort((a, b) => b.ytViews - a.ytViews);
  else if (state.trSort === 'daily') list.sort((a, b) => b.ytDaily - a.ytDaily);
  else if (state.trSort === 'likes') list.sort((a, b) => b.ytLikes - a.ytLikes);
  else if (state.trSort === 'newest') list.sort((a, b) => b.releaseIso.localeCompare(a.releaseIso));
  else if (state.trSort === 'oldest') list.sort((a, b) => a.releaseIso.localeCompare(b.releaseIso));

  document.getElementById('chartsCountLabel').textContent = `Menampilkan ${list.length} video · Fokus TREASURE`;

  const bodyEl = document.getElementById('trSongTableBody');
  if (!list.length) {
    bodyEl.innerHTML = `<tr><td colspan="8" class="py-8 text-center text-xs text-slate-400">Tidak ada video yang cocok dengan filter.</td></tr>`;
    return;
  }

  bodyEl.innerHTML = list.map((s, idx) => {
    const rank = idx + 1;
    const rankBadge = rank === 1
      ? 'pw-gradient text-white'
      : (rank === 2 ? 'bg-amber-500/20 text-amber-400' : (rank === 3 ? 'bg-orange-500/20 text-orange-400' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'));

    const totalVal = s.ytViews;
    const dailyVal = s.ytDaily;
    const weeklyVal = dailyVal * 7;

    const step = totalVal >= 200000000 ? 250000000 : (totalVal >= 150000000 ? 200000000 : (totalVal >= 100000000 ? 150000000 : (Math.ceil((totalVal + 1) / 25000000) * 25000000)));
    const remain = Math.max(100000, step - totalVal);
    const estDays = Math.ceil(remain / dailyVal);
    const estText = estDays > 3650 ? 'estimasi >10 tahun' : (estDays > 365 ? `estimasi ~${(estDays / 365).toFixed(1)} thn` : `estimasi ~${estDays} hari`);

    return `
      <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
        <td class="py-3 px-2"><span class="w-7 h-7 rounded-lg inline-flex items-center justify-center text-xs font-extrabold ${rankBadge}">${rank}</span></td>
        <td class="py-3 px-2">
          <div class="flex items-center gap-3">
            <div class="w-12 h-8 rounded-lg bg-gradient-to-br ${s.thumbGrad} flex items-center justify-center text-[10px] font-extrabold text-white shrink-0 shadow-sm">${s.type}</div>
            <div class="min-w-0">
              <div class="flex flex-wrap items-center gap-1.5">
                <span class="font-bold text-xs sm:text-sm">${s.title}</span>
                <span class="text-[9px] font-bold px-1.5 py-0.5 rounded bg-rose-500/15 text-rose-500">${s.type}</span>
                ${s.isTitle ? '<span class="text-[9px] font-bold px-1.5 py-0.5 rounded bg-sky-500/15 text-sky-400">TITLE TRACK</span>' : '<span class="text-[9px] font-bold px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-400">B-SIDE / UNIT</span>'}
              </div>
              <div class="text-[11px] text-slate-400">TREASURE · ${s.era}</div>
            </div>
          </div>
        </td>
        <td class="py-3 px-2 text-xs text-slate-400 whitespace-nowrap">${s.releaseDate}</td>
        <td class="py-3 px-2 text-right whitespace-nowrap">
          <div class="font-mono font-bold text-emerald-500">+${fmtNum(dailyVal)} / hari</div>
          <div class="text-[10px] text-slate-400">≈ +${fmtNum(weeklyVal)} / minggu</div>
        </td>
        <td class="py-3 px-2 text-center">${buildMiniBars(s.bars, s.trend)}</td>
        <td class="py-3 px-2 text-right font-mono font-extrabold whitespace-nowrap">${fmtNum(totalVal)}</td>
        <td class="py-3 px-2 text-right whitespace-nowrap">
          <div class="font-mono font-bold">${fmtNum(s.ytLikes)}</div>
          <div class="text-[10px] text-slate-400">≈ ${((s.ytLikes / s.ytViews) * 100).toFixed(1)}% dari views</div>
        </td>
        <td class="py-3 px-2 text-right whitespace-nowrap">
          <div class="inline-block text-left px-3 py-1.5 rounded-xl bg-[#F5F6FA] dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800">
            <div class="text-[10px] text-slate-400">Target</div>
            <div class="text-xs font-mono font-bold text-purple-500 dark:text-purple-300">${fmtNum(step)}</div>
            <div class="text-[10px] text-slate-400">${estText}</div>
          </div>
        </td>
      </tr>
    `;
  }).join('');
}

function renderReleaseArchive() {
  const cardsEl = document.getElementById('archiveYearCards');
  cardsEl.innerHTML = ARCHIVE_YEAR_SUMMARY.map(item => {
    const active = item.year === state.archiveYear;
    return `
      <button type="button" data-arch-year="${item.year}" class="arch-year-btn text-left p-3.5 rounded-2xl border transition ${active ? 'pw-gradient text-white border-transparent shadow-md' : 'bg-[#F5F6FA] dark:bg-slate-950/60 border-slate-200/70 dark:border-slate-800 hover:border-purple-400'}">
        <div class="flex items-baseline gap-1.5">
          <span class="text-base font-extrabold">${item.year}</span>
          <span class="text-[11px] ${active ? 'text-white/85' : 'text-slate-400'}">(${item.count})</span>
        </div>
        <div class="font-mono text-xs font-bold mt-1 ${active ? 'text-white' : 'text-slate-700 dark:text-slate-200'}">${item.totalViews}</div>
        <div class="text-[10px] truncate mt-1 ${active ? 'text-white/85' : 'text-slate-400'}">#1 ${item.top}</div>
      </button>
    `;
  }).join('');

  cardsEl.querySelectorAll('.arch-year-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.archiveYear = Number(btn.dataset.archYear);
      renderReleaseArchive();
    });
  });

  const songsInYear = TREASURE_SONGS.filter(s => s.year === state.archiveYear).sort((a, b) => b.ytViews - a.ytViews);
  document.getElementById('archiveSelectedTitle').textContent = `📌 Top ${songsInYear.length} Rilisan Tahun ${state.archiveYear}`;

  document.getElementById('archiveYearTableBody').innerHTML = songsInYear.map((s, idx) => `
    <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
      <td class="py-3 px-2 font-mono text-slate-400 font-bold">${idx + 1}</td>
      <td class="py-3 px-2">
        <div class="font-bold text-xs sm:text-sm">${s.title}</div>
        <div class="text-[11px] text-slate-400">TREASURE · ${s.type} · ${s.era}</div>
      </td>
      <td class="py-3 px-2 text-xs text-slate-400 whitespace-nowrap">${s.releaseDate}</td>
      <td class="py-3 px-2 text-right font-mono font-bold whitespace-nowrap">${fmtNum(s.ytViews)}</td>
    </tr>
  `).join('');
}

function renderHallOfRecords() {
  const yr = state.hallYear;
  document.getElementById('hallOfRecordsTitle').textContent = `🏆 Hall of Records · Musim ${yr}`;
  const records = HALL_OF_RECORDS_BY_YEAR[yr] || HALL_OF_RECORDS_BY_YEAR['2027'];

  const iconColor = {
    flame: 'bg-rose-500/15 text-rose-500',
    crown: 'bg-amber-500/15 text-amber-500',
    'play-circle': 'bg-pink-500/15 text-pink-500',
    smartphone: 'bg-sky-500/15 text-sky-500',
    mic: 'bg-purple-500/15 text-purple-500',
    gem: 'bg-emerald-500/15 text-emerald-500',
  };

  document.getElementById('hallOfRecordsGrid').innerHTML = records.map(r => `
    <div class="p-4 sm:p-5 rounded-2xl bg-[#F5F6FA] dark:bg-slate-950/60 border border-slate-200/70 dark:border-slate-800 flex flex-col justify-between gap-3">
      <div class="space-y-2.5">
        <div class="w-8 h-8 rounded-xl flex items-center justify-center ${iconColor[r.icon] || iconColor.gem}">
          <i data-lucide="${r.icon}" class="w-4 h-4"></i>
        </div>
        <div>
          <div class="text-[10px] font-bold uppercase tracking-wider text-slate-400">${r.label}</div>
          <div class="text-base sm:text-lg font-extrabold mt-0.5">${r.title}</div>
          <p class="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">${r.detail}</p>
        </div>
      </div>
      <div class="space-y-1.5 pt-1">
        <div class="text-[10px] font-semibold uppercase tracking-wider text-slate-400">${r.source}</div>
        ${r.linkPage ? `<button type="button" data-go="${r.linkPage}" class="go-page-btn text-[11px] font-bold text-purple-500 hover:underline">${r.linkText}</button>` : ''}
      </div>
    </div>
  `).join('');

  document.querySelectorAll('#hallOfRecordsGrid .go-page-btn').forEach(btn => {
    btn.addEventListener('click', () => setPage(btn.dataset.go));
  });
  if (window.lucide && window.lucide.createIcons) window.lucide.createIcons();
}

// =========================================================
// RENDERERS — EVENTS & FANDOM
// =========================================================
const STAGE_FESTIVAL_CARDS = [
  {
    id: 'mama26',
    day: '28',
    month: 'NOV',
    status: 'SELESAI',
    title: 'MAMA Awards 2026',
    venue: 'Kyocera Dome Osaka · 20–21 Nov 2026',
    artistsCount: '15 Artis Tampil',
    treasureNote: 'Panggung TREASURE tersedia',
    accentBorder: 'border-t-pink-500',
    dateBg: 'bg-pink-500',
    statusCls: 'bg-emerald-500/15 text-emerald-400',
    btnCls: 'bg-gradient-to-r from-pink-500 to-rose-500 text-white hover:opacity-95',
    theme: 'BACK TO THE REAL',
    duration: '06:30',
    views: '5.622.124 views (4 klip resmi YouTube)',
    setlist: ['INTRO (BACK TO THE REAL)', 'IF I', 'SHOCK (Rock Ver.)', 'JIKJIN (Outro)'],
  },
  {
    id: 'sbs26',
    day: '24',
    month: 'DES',
    status: 'UPCOMING',
    title: 'SBS Gayo Daejeon 2026',
    venue: 'KINTEX Exhibition Center 1 · 24–25 Des',
    artistsCount: '45 Artis Tampil',
    treasureNote: 'TREASURE masuk lineup',
    accentBorder: 'border-t-sky-500',
    dateBg: 'bg-sky-500',
    statusCls: 'bg-sky-500/15 text-sky-400',
    btnCls: 'bg-sky-500/10 text-sky-400 border border-sky-500/30 hover:bg-sky-500/20',
    countdown: '12 Hari Lagi',
    lineupStatus: 'Dikonfirmasi tampil · Special Year-End Stage',
  },
  {
    id: 'mma26',
    day: '26',
    month: 'DES',
    status: 'UPCOMING',
    title: 'Melon Music Awards 2026',
    venue: 'Gocheok Sky Dome · 26 Des 2026',
    artistsCount: '7 Artis Tampil',
    treasureNote: 'TREASURE masuk lineup',
    accentBorder: 'border-t-emerald-500',
    dateBg: 'bg-emerald-500',
    statusCls: 'bg-emerald-500/15 text-emerald-400',
    btnCls: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/20',
    countdown: '14 Hari Lagi',
    lineupStatus: 'Terdaftar di lineup festival akhir tahun',
  },
  {
    id: 'gda27',
    day: '09',
    month: 'JAN',
    status: 'UPCOMING',
    title: '41st Golden Disc Awards (GDA 2027)',
    venue: 'Vietnam Exposition Center · 9–10 Jan',
    artistsCount: '20 Artis Tampil',
    treasureNote: 'TREASURE masuk lineup',
    accentBorder: 'border-t-amber-500',
    dateBg: 'bg-amber-500',
    statusCls: 'bg-amber-500/15 text-amber-400',
    btnCls: 'bg-amber-500/10 text-amber-400 border border-amber-500/30 hover:bg-amber-500/20',
    countdown: '28 Hari Lagi',
    lineupStatus: 'Lineup resmi & nominasi piala utama GDA 2027',
  },
  {
    id: 'coachella27',
    day: '16',
    month: 'APR',
    status: 'UPCOMING',
    title: 'Coachella 2027',
    venue: 'Empire Polo Club · 16–18 Apr 2027',
    artistsCount: '5 Artis Tampil',
    treasureNote: 'TREASURE masuk lineup',
    accentBorder: 'border-t-rose-500',
    dateBg: 'bg-rose-500',
    statusCls: 'bg-rose-500/15 text-rose-400',
    btnCls: 'bg-rose-500/10 text-rose-400 border border-rose-500/30 hover:bg-rose-500/20',
    countdown: '125 Hari Lagi',
    lineupStatus: 'Jadwal panggung global musim semi 2027',
  },
];

function openDetailPage(backPage, backLabel, breadcrumb, renderFn) {
  document.querySelectorAll('.page-section').forEach(el => el.classList.add('hidden'));
  const detailPage = document.getElementById('page-detail');
  detailPage.classList.remove('hidden');
  const backBtn = document.getElementById('detailBackBtn');
  backBtn.textContent = '← Kembali ke ' + backLabel;
  backBtn.onclick = () => {
    if (detailChartInstance) { detailChartInstance.destroy(); detailChartInstance = null; }
    setPage(backPage);
  };
  document.getElementById('detailBreadcrumb').textContent = breadcrumb;
  const container = document.getElementById('detailContent');
  if (detailChartInstance) { detailChartInstance.destroy(); detailChartInstance = null; }
  renderFn(container);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openStageChartDetail(item) {
  openDetailPage('events', 'Events', 'Events / Stage Chart / ' + item.title, (container) => {
    if (item.status === 'SELESAI') {
      container.innerHTML = `
        <section class="rounded-3xl p-5 sm:p-6 bg-white dark:bg-[#121526] border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-5">
          <div class="flex flex-wrap items-start justify-between gap-3">
            <div>
              <span class="text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full ${item.statusCls}">${item.status}</span>
              <h1 class="text-xl sm:text-2xl font-extrabold mt-2">${item.title} — Stage Chart</h1>
              <p class="text-xs text-slate-500 dark:text-slate-400 mt-0.5">📍 ${item.venue} · 🎤 ${item.artistsCount}</p>
            </div>
            <div class="px-4 py-2.5 rounded-2xl bg-[#F5F6FA] dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 text-right">
              <div class="text-[10px] uppercase text-slate-400 font-bold">Tema Panggung TREASURE</div>
              <div class="text-sm font-extrabold pw-gradient-text">${item.theme}</div>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div class="p-4 rounded-2xl bg-[#F5F6FA] dark:bg-slate-950/60 border border-slate-200/70 dark:border-slate-800">
              <div class="text-slate-400">Total Views YouTube</div>
              <div class="text-lg font-extrabold text-pink-500 mt-1">5.622.124</div>
              <div class="text-[11px] text-slate-500 mt-0.5">4 klip resmi panggung</div>
            </div>
            <div class="p-4 rounded-2xl bg-[#F5F6FA] dark:bg-slate-950/60 border border-slate-200/70 dark:border-slate-800">
              <div class="text-slate-400">Durasi Penampilan</div>
              <div class="text-lg font-extrabold mt-1">${item.duration}</div>
              <div class="text-[11px] text-slate-500 mt-0.5">Full Live Band &amp; Dance Break</div>
            </div>
            <div class="p-4 rounded-2xl bg-[#F5F6FA] dark:bg-slate-950/60 border border-slate-200/70 dark:border-slate-800">
              <div class="text-slate-400">Pencapaian Acara</div>
              <div class="text-lg font-extrabold text-emerald-500 mt-1">2 Trofi MAMA</div>
              <div class="text-[11px] text-slate-500 mt-0.5">Fans' Choice &amp; Global Performer</div>
            </div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div class="lg:col-span-7 rounded-2xl p-4 bg-[#F5F6FA] dark:bg-[#0B0E1A] border border-slate-200/70 dark:border-slate-800">
              <div class="text-xs font-extrabold mb-3">📊 Grafik Peringkat Views Klip Stage MAMA 2026 (YouTube)</div>
              <div class="relative h-56"><canvas id="stageDetailChart"></canvas></div>
            </div>
            <div class="lg:col-span-5 rounded-2xl p-4 bg-[#F5F6FA] dark:bg-[#0B0E1A] border border-slate-200/70 dark:border-slate-800 space-y-2.5">
              <div class="text-xs font-extrabold">🎵 Setlist &amp; Urutan Penampilan</div>
              ${item.setlist.map((s, idx) => `
                <div class="p-3 rounded-xl bg-white dark:bg-[#121526] border border-slate-200/70 dark:border-slate-800 flex items-center justify-between text-xs">
                  <span class="font-bold">${idx + 1}. ${s}</span>
                  <span class="text-[10px] px-2 py-0.5 rounded-full bg-pink-500/10 text-pink-500 font-bold">Live</span>
                </div>
              `).join('')}
            </div>
          </div>
        </section>
      `;
      const canvas = document.getElementById('stageDetailChart');
      if (canvas) {
        const isDark = document.documentElement.classList.contains('dark');
        detailChartInstance = new Chart(canvas, {
          type: 'bar',
          data: {
            labels: ['TREASURE — BACK TO THE REAL', 'Grup B — Finale', 'Grup C — Medley', 'Grup D — Opening'],
            datasets: [{
              label: 'Views YouTube',
              data: [5622124, 4180000, 3490000, 2750000],
              backgroundColor: ['#ec4899', 'rgba(148,163,184,0.35)', 'rgba(148,163,184,0.28)', 'rgba(148,163,184,0.22)'],
              borderRadius: 8,
            }],
          },
          options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
              x: { grid: { color: isDark ? 'rgba(148,163,184,0.1)' : 'rgba(15,23,42,0.06)' }, ticks: { color: isDark ? '#94a3b8' : '#64748b', callback: v => fmtAxisTick(v) } },
              y: { grid: { display: false }, ticks: { color: isDark ? '#e2e8f0' : '#0f172a', font: { size: 11, weight: '600' } } },
            },
          },
        });
      }
    } else {
      container.innerHTML = `
        <section class="rounded-3xl p-6 sm:p-8 bg-white dark:bg-[#121526] border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-5">
          <div class="flex flex-wrap items-start justify-between gap-4">
            <div>
              <span class="text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full ${item.statusCls}">${item.status}</span>
              <h1 class="text-xl sm:text-2xl font-extrabold mt-2">${item.title}</h1>
              <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">📍 ${item.venue} · 🎤 ${item.artistsCount}</p>
            </div>
            <div class="px-4 py-2.5 rounded-2xl bg-purple-500/10 border border-purple-500/25 text-center">
              <div class="text-[10px] font-bold uppercase text-purple-400">Hitung Mundur</div>
              <div class="text-lg font-extrabold text-purple-500">${item.countdown}</div>
            </div>
          </div>
          <div class="p-5 rounded-2xl bg-[#F5F6FA] dark:bg-slate-950/60 border border-slate-200/70 dark:border-slate-800 space-y-2 text-xs">
            <div class="font-extrabold text-sm">💎 Status Lineup TREASURE</div>
            <p class="text-slate-600 dark:text-slate-300">${item.lineupStatus}</p>
            <p class="text-slate-500 dark:text-slate-400">Panel ini otomatis berubah menjadi Stage Chart penuh (grafik sebaran views, tema panggung, setlist, dan klip YouTube resmi) begitu acara selesai ditayangkan.</p>
          </div>
        </section>
      `;
    }
  });
}

function renderStageFestivalGrid() {
  const grid = document.getElementById('stageChartFestGrid');
  if (!grid) return;

  grid.innerHTML = STAGE_FESTIVAL_CARDS.map(c => `
    <div data-sc-id="${c.id}" class="sc-open-btn cursor-pointer rounded-2xl p-4 bg-[#F5F6FA] dark:bg-[#0D1020] border border-slate-200/80 dark:border-slate-800 border-t-4 ${c.accentBorder} flex flex-col justify-between gap-3 hover:-translate-y-0.5 hover:border-purple-500/60 transition">
      <div class="space-y-2.5">
        <div class="flex items-center justify-between gap-2">
          <div class="w-10 h-10 rounded-xl ${c.dateBg} text-white flex flex-col items-center justify-center leading-none shrink-0">
            <span class="text-sm font-extrabold">${c.day}</span>
            <span class="text-[9px] font-bold uppercase tracking-wider mt-0.5">${c.month}</span>
          </div>
          <span class="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full ${c.statusCls}">${c.status}</span>
        </div>
        <div>
          <h3 class="font-extrabold text-sm leading-snug">${c.title}</h3>
          <p class="text-[11px] text-slate-500 dark:text-slate-400 mt-1 truncate" title="${c.venue}">📍 ${c.venue}</p>
          <p class="text-[11px] text-slate-600 dark:text-slate-300 mt-1 font-semibold">🎤 ${c.artistsCount}</p>
        </div>
        <div class="text-[10px] font-semibold px-2.5 py-1 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-300 border border-purple-500/20 truncate">
          💎 ${c.treasureNote}
        </div>
      </div>
      <div class="w-full py-2 px-3 rounded-xl text-[11px] font-bold flex items-center justify-between transition ${c.btnCls}">
        <span>Lihat Stage Chart</span>
        <span>→</span>
      </div>
    </div>
  `).join('');

  grid.querySelectorAll('.sc-open-btn').forEach(card => {
    card.addEventListener('click', () => {
      const item = STAGE_FESTIVAL_CARDS.find(x => x.id === card.dataset.scId);
      if (item) openStageChartDetail(item);
    });
  });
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
  const catLabel = { tour: 'Tur', content: 'Acara TV', birthday: 'Ulang Tahun', anniversary: 'Anniversary' };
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

function renderMemberCards() {
  const grid = document.getElementById('memberCardsGrid');
  const btn = document.getElementById('toggleMemberCardsBtn');
  if (!grid || !btn) return;

  grid.innerHTML = TREASURE_MEMBERS.map((m) => `
    <div class="p-3.5 rounded-2xl bg-[#F5F6FA] dark:bg-slate-950/60 border border-slate-200/70 dark:border-slate-800 flex flex-col justify-between gap-2">
      <div class="flex items-start justify-between gap-2">
        <div class="w-8 h-8 rounded-xl pw-gradient text-white font-extrabold text-xs flex items-center justify-center shrink-0">
          ${m.name.slice(0, 2).toUpperCase()}
        </div>
        <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-500/15 text-purple-600 dark:text-purple-300">${m.badge}</span>
      </div>
      <div>
        <div class="font-extrabold text-sm">${m.name}</div>
        <div class="text-[11px] text-slate-500 dark:text-slate-400">${m.full}</div>
      </div>
      <div class="pt-2 border-t border-slate-200/70 dark:border-slate-800 text-[11px] space-y-0.5">
        <div class="font-semibold text-slate-700 dark:text-slate-200">${m.role}</div>
        <div class="text-slate-500 dark:text-slate-400">🎂 ${m.born}</div>
      </div>
    </div>
  `).join('');

  btn.addEventListener('click', () => {
    const isHidden = grid.classList.contains('hidden');
    if (isHidden) {
      grid.classList.remove('hidden');
      grid.classList.add('grid');
      btn.textContent = 'Tutup Kartu Member ↑';
    } else {
      grid.classList.add('hidden');
      grid.classList.remove('grid');
      btn.textContent = 'Buka Kartu Member (10) ↓';
    }
  });
}

function renderRankedNomineesHtml(catIdx, nominees, selectedIdx, key) {
  const totalVotes = nominees.reduce((s, n) => s + n.votes, 0) || 1;
  const sorted = nominees
    .map((n, origIdx) => ({ ...n, origIdx }))
    .sort((a, b) => b.votes - a.votes);

  return sorted.map((n, rankIdx) => {
    const pct = ((n.votes / totalVotes) * 100).toFixed(1).replace('.', ',');
    const barW = Math.max(2, Math.round((n.votes / totalVotes) * 100));
    const isLeader = rankIdx === 0;
    const isSelected = selectedIdx === n.origIdx;
    return `
      <div data-cat="${catIdx}" data-nom="${n.origIdx}" class="nom-pick-row cursor-pointer p-3.5 rounded-2xl bg-white dark:bg-[#0D1020] border ${isSelected ? 'border-purple-500 ring-1 ring-purple-500/40' : 'border-slate-200/70 dark:border-slate-800 hover:border-purple-400/70'} transition space-y-2">
        <div class="flex items-center justify-between gap-3">
          <div class="flex items-center gap-3 min-w-0">
            <span class="w-7 h-7 rounded-lg ${isLeader ? 'pw-gradient text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-300'} text-xs font-extrabold flex items-center justify-center shrink-0">#${rankIdx + 1}</span>
            <div class="w-8 h-8 rounded-full ${isLeader ? 'bg-sky-400/20 text-sky-400' : 'bg-purple-500/15 text-purple-400'} font-extrabold text-xs flex items-center justify-center shrink-0">
              ${n.abbr}
            </div>
            <div class="min-w-0">
              <div class="flex flex-wrap items-center gap-1.5">
                <span class="font-extrabold text-xs sm:text-sm truncate">${n.name}</span>
                ${isLeader ? '<span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-400">👑 #1 Memimpin</span>' : ''}
              </div>
              <div class="text-[11px] text-slate-500 dark:text-slate-400 truncate">${n.sub}</div>
            </div>
          </div>
          <div class="flex items-center gap-2.5 shrink-0">
            <div class="text-right">
              <span class="text-xs font-extrabold text-purple-500">${fmtNum(n.votes)}</span>
              <span class="text-[11px] text-slate-400"> suara</span>
              <span class="ml-1.5 text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-500/15 text-purple-400">${pct}%</span>
            </div>
            <span class="w-4 h-4 rounded-full border-2 flex items-center justify-center ${isSelected ? 'border-purple-500 bg-purple-500' : 'border-slate-500'}">
              ${isSelected ? '<span class="w-1.5 h-1.5 rounded-full bg-white"></span>' : ''}
            </span>
          </div>
        </div>
        <div class="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
          <div class="h-full rounded-full pw-gradient transition-all duration-300" style="width:${barW}%"></div>
        </div>
      </div>
    `;
  }).join('');
}

function openFandomCardPage(key) {
  const titles = {
    weekly: 'Polling Fandom Mingguan',
    monthly: 'Polling Fandom Bulanan',
    yearly: 'Polling Fandom Tahunan 2027',
    predict: 'Prediksi Peraih Piala Awards Resmi 2027',
    standings: 'Klasemen Prediksi Awards 2027',
    pwma: 'PulseWave Music Awards 2027',
    albumReview: 'Ulasan & Rating Album Komunitas',
    tiktok: 'TikTok Fandom & Trend Viral',
    familyTree: 'Pohon Silsilah & Hubungan Antar Grup',
  };

  openDetailPage('fandom', 'Fandom', 'Fandom / ' + (titles[key] || key), (container) => {
    // =====================================================
    // DESAIN 1: POLLING MINGGUAN & BULANAN (KARTU + BAR)
    // =====================================================
    if (key === 'weekly' || key === 'monthly') {
      const cats = key === 'weekly'
        ? [
            {
              title: '1. Song of the Week', badge: 'LAGU',
              nominees: [
                { abbr: 'IF', name: 'TREASURE — IF I', sub: 'Era 2026 · 127,5M views YouTube', votes: 834 },
                { abbr: 'SH', name: 'TREASURE — SHOCK', sub: 'Comeback Nov 2026 · 113,5M views', votes: 542 },
                { abbr: 'JK', name: 'TREASURE — JIKJIN', sub: 'The Second Step · 156,0M views', votes: 344 },
                { abbr: 'DR', name: 'TREASURE — DARARI', sub: 'Viral Dance Practice · 91,9M views', votes: 218 },
              ],
            },
            {
              title: '2. MV Performance Terbaik', badge: 'MV',
              nominees: [
                { abbr: 'SH', name: 'SHOCK M/V', sub: 'Rilis 2 Nov 2026', votes: 712 },
                { abbr: 'IF', name: 'IF I M/V', sub: 'Rilis 1 Jun 2026', votes: 689 },
                { abbr: 'KK', name: 'KING KONG M/V', sub: 'Rilis 28 Mei 2024', votes: 295 },
              ],
            },
            {
              title: '3. Live Vocal & Stage Favorit', badge: 'STAGE',
              nominees: [
                { abbr: 'MM', name: 'MAMA 2026 — BACK TO THE REAL', sub: 'Kyocera Dome Osaka · 5,62M views', votes: 920 },
                { abbr: 'KG', name: 'KGMA 2026 — Grand Medley', sub: 'Daesang Night Stage', votes: 490 },
                { abbr: 'IL', name: 'I LOVE YOU (Live Band)', sub: 'Encore Stage', votes: 210 },
              ],
            },
            {
              title: '4. Dance Practice Terbaik', badge: 'DP',
              nominees: [
                { abbr: 'DR', name: 'DARARI Dance Practice', sub: '91,9M views YouTube', votes: 780 },
                { abbr: 'BN', name: 'BONA BONA Dance Practice', sub: 'REBOOT Era', votes: 425 },
                { abbr: 'HL', name: 'HELLO Dance Practice', sub: 'The Second Step: Ch.2', votes: 310 },
              ],
            },
            {
              title: '5. Variety Moment Minggu Ini', badge: 'KONTEN',
              nominees: [
                { abbr: 'TM', name: 'TREASURE MAP EP.92', sub: '807K+ views YouTube @treasure', votes: 865 },
                { abbr: 'TI', name: 'T.M.I Special Backstage', sub: 'Behind MAMA 2026', votes: 412 },
                { abbr: '3M', name: '3-Minute TREASURE', sub: 'Shorts & Klip Resmi', votes: 240 },
              ],
            },
            {
              title: '6. Comeback Anthem Pilihan Teume', badge: 'ANTHEM',
              nominees: [
                { abbr: 'JK', name: 'JIKJIN', sub: '2x Music Show Wins', votes: 745 },
                { abbr: 'BY', name: 'BOY', sub: 'Debut Anthem 7 Agu 2020', votes: 615 },
                { abbr: 'MT', name: 'MY TREASURE', sub: 'Healing Song', votes: 390 },
              ],
            },
          ]
        : [
            {
              title: '1. Best Comeback Bulan Ini', badge: 'COMEBACK',
              nominees: [
                { abbr: 'SH', name: 'SHOCK (Nov–Des 2026)', sub: '113,5M views · Top Lonjakan', votes: 1420 },
                { abbr: 'IF', name: 'IF I (2026)', sub: '127,5M views · M Countdown #1', votes: 1180 },
                { abbr: 'YL', name: 'YELLOW (2025)', sub: '64,5M views · Show Champion #1', votes: 540 },
              ],
            },
            {
              title: '2. Best Performance Bulanan', badge: 'PERFORMANCE',
              nominees: [
                { abbr: 'MM', name: 'MAMA 2026 Osaka Stage', sub: 'BACK TO THE REAL · 06:30', votes: 1590 },
                { abbr: 'KG', name: 'KGMA 2026 Grand Medley', sub: '4 Trofi Penghargaan', votes: 870 },
                { abbr: 'PL', name: 'PULSE ON Encore Stage', sub: 'Live Tour Clip', votes: 495 },
              ],
            },
            {
              title: '3. Best Teamwork Moment', badge: 'TEAMWORK',
              nominees: [
                { abbr: 'TM', name: 'TREASURE MAP EP.92', sub: 'Episode Spesial Des 2026', votes: 1320 },
                { abbr: 'BM', name: 'Behind MAMA 2026', sub: 'Backstage Teamwork', votes: 845 },
                { abbr: 'YR', name: 'Year-End Practice Room', sub: 'Latihan SBS Gayo Daejeon', votes: 610 },
              ],
            },
            {
              title: '4. Rising B-Side Track', badge: 'B-SIDE',
              nominees: [
                { abbr: 'DR', name: 'DARARI (Remix)', sub: '65,5M views PV', votes: 1210 },
                { abbr: 'VK', name: 'VolKno (Rap Unit)', sub: '26,6M views M/V', votes: 940 },
                { abbr: 'BL', name: 'BLT (Bling Like This)', sub: 'Fan Favorite', votes: 520 },
              ],
            },
            {
              title: '5. Best Visual MV', badge: 'VISUAL',
              nominees: [
                { abbr: 'IF', name: 'IF I M/V', sub: 'Sinematografi Era 2026', votes: 1380 },
                { abbr: 'SH', name: 'SHOCK M/V', sub: 'Konsep Gelap & Energik', votes: 1120 },
                { abbr: 'MV', name: 'MOVE (T5) M/V', sub: '85,0M views', votes: 630 },
              ],
            },
            {
              title: '6. Fan Favorite Stage Preview', badge: 'STAGE',
              nominees: [
                { abbr: 'SB', name: 'SBS Gayo Daejeon Preview', sub: '24–25 Des 2026', votes: 1290 },
                { abbr: 'MM', name: 'MAMA 2026 Intro', sub: 'Kyocera Dome Osaka', votes: 1050 },
                { abbr: 'KG', name: 'KGMA Daesang Encore', sub: '4 Trofi KGMA', votes: 710 },
              ],
            },
          ];

      const selected = {};
      const confirmed = {};

      function renderDesain1() {
        const badgeTxt = key === 'weekly' ? 'Desain 1 · 6 Kategori Mingguan · 100% Suara Fans' : 'Desain 1 · 6 Kategori Bulanan · Tutup Akhir Bulan (19 Hari Lagi)';
        container.innerHTML = `
          <section class="rounded-3xl p-5 sm:p-6 bg-white dark:bg-[#121526] border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-5">
            <div>
              <span class="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-500">${badgeTxt}</span>
              <h1 class="text-xl sm:text-2xl font-extrabold mt-2">${titles[key]}</h1>
              <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">Klik salah satu kartu nominasi pada tiap kategori lalu tekan <strong>Konfirmasi Pilihan ✓</strong>.</p>
            </div>
            <div class="space-y-5">
              ${cats.map((c, ci) => `
                <div class="rounded-2xl p-4 sm:p-5 bg-[#F5F6FA] dark:bg-[#0B0E1A] border border-slate-200/70 dark:border-slate-800 space-y-3">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <div class="flex items-center gap-2">
                      <h2 class="font-extrabold text-sm sm:text-base">${c.title}</h2>
                      <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-500/15 text-purple-400">${c.badge}</span>
                    </div>
                    <span class="text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${confirmed[ci] ? 'bg-emerald-500/15 text-emerald-400' : 'bg-slate-200/70 dark:bg-slate-800 text-slate-400'}">
                      ${confirmed[ci] ? '✓ Terkonfirmasi' : (selected[ci] !== undefined ? 'Siap dikonfirmasi' : 'Belum memilih')}
                    </span>
                  </div>
                  <div class="space-y-2">${renderRankedNomineesHtml(ci, c.nominees, selected[ci], key)}</div>
                  <div class="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <span class="text-[11px] text-slate-500 dark:text-slate-400">${selected[ci] !== undefined ? 'Pilihan siap dikirim: ' + c.nominees[selected[ci]].name : 'Klik salah satu pilihan di atas untuk mulai memilih.'}</span>
                    <button type="button" data-confirm-cat="${ci}" class="confirm-cat-btn px-4 py-2 rounded-xl text-xs font-bold transition ${selected[ci] !== undefined ? 'pw-gradient text-white shadow-sm hover:opacity-95' : 'bg-purple-500/20 text-purple-300/60 cursor-not-allowed'}">
                      Konfirmasi Pilihan ✓
                    </button>
                  </div>
                </div>
              `).join('')}
            </div>
          </section>
        `;

        container.querySelectorAll('.nom-pick-row').forEach(row => {
          row.addEventListener('click', () => {
            const ci = Number(row.dataset.cat);
            const ni = Number(row.dataset.nom);
            selected[ci] = ni;
            renderDesain1();
          });
        });

        container.querySelectorAll('.confirm-cat-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            const ci = Number(btn.dataset.confirmCat);
            if (selected[ci] === undefined) return;
            if (!confirmed[ci]) {
              cats[ci].nominees[selected[ci]].votes += 1;
            }
            confirmed[ci] = true;
            showToast('Suara untuk ' + cats[ci].title + ' berhasil dikonfirmasi!');
            renderDesain1();
          });
        });
      }
      renderDesain1();
      return;
    }

    // =====================================================
    // DESAIN 2: POLLING TAHUNAN 2027 (TAB + DROPDOWN + BAR)
    // =====================================================
    if (key === 'yearly') {
      const yearlyData = {
        daesang: [
          {
            title: 'Artist of the Year', desc: 'Piala tertinggi untuk artis dengan keseluruhan performa terbaik sepanjang Musim 2027.',
            nominees: [
              { abbr: 'TR', name: 'TREASURE', sub: 'Aktif · 4,35B YouTube Views', votes: 1840 },
              { abbr: 'BM', name: 'BABYMONSTER', sub: 'Segera Hadir', votes: 1420 },
              { abbr: 'BP', name: 'BLACKPINK', sub: 'Segera Hadir', votes: 1210 },
              { abbr: 'BB', name: 'BIGBANG', sub: 'Segera Hadir', votes: 980 },
            ],
          },
          {
            title: 'Song of the Year', desc: 'Lagu dengan performa YouTube dan dukungan komunitas tertinggi sepanjang musim.',
            nominees: [
              { abbr: 'IF', name: 'TREASURE — IF I', sub: '127,5M views · M Countdown #1', votes: 1650 },
              { abbr: 'SH', name: 'TREASURE — SHOCK', sub: '113,5M views · Top Lonjakan', votes: 1490 },
              { abbr: 'JK', name: 'TREASURE — JIKJIN', sub: '156,0M views · All-Time Peak', votes: 1120 },
            ],
          },
          {
            title: 'Stage of the Year', desc: 'Penampilan panggung festival atau tur paling berkesan sepanjang musim.',
            nominees: [
              { abbr: 'MM', name: 'MAMA 2026 — BACK TO THE REAL', sub: 'Kyocera Dome Osaka', votes: 1920 },
              { abbr: 'KG', name: 'KGMA 2026 — Grand Medley', sub: '4 Trofi Penghargaan', votes: 1150 },
              { abbr: 'GD', name: '41st GDA 2027 Stage', sub: 'Segera Tayang 9–10 Jan', votes: 890 },
            ],
          },
        ],
        bonsang: [
          {
            title: 'Top 10 Bonsang — Lagu Utama', desc: 'Penghargaan kategori Bonsang untuk lagu dengan konsistensi streaming tertinggi.',
            nominees: [
              { abbr: 'IF', name: 'TREASURE — IF I', sub: 'Era 2026', votes: 1410 },
              { abbr: 'SH', name: 'TREASURE — SHOCK', sub: 'Era 2026', votes: 1380 },
              { abbr: 'DR', name: 'TREASURE — DARARI', sub: 'Viral Dance Practice', votes: 960 },
            ],
          },
          {
            title: 'Spesial — Best Performance Video', desc: 'Video penampilan atau dance practice paling banyak ditonton.',
            nominees: [
              { abbr: 'DR', name: 'DARARI Dance Practice', sub: '91,9M views', votes: 1520 },
              { abbr: 'BN', name: 'BONA BONA Dance Practice', sub: 'REBOOT Era', votes: 840 },
              { abbr: 'HL', name: 'HELLO Dance Practice', sub: 'The Second Step', votes: 610 },
            ],
          },
        ],
      };

      let group = 'daesang';
      let catIndex = 0;
      let searchQ = '';
      const selYearly = {};
      const confYearly = {};

      function renderDesain2() {
        const list = yearlyData[group].filter(c => !searchQ || c.title.toLowerCase().includes(searchQ.toLowerCase()));
        if (catIndex >= list.length) catIndex = 0;
        const activeCat = list[catIndex] || yearlyData[group][0];
        const stateKey = group + '_' + activeCat.title;
        const sorted = [...activeCat.nominees].sort((a, b) => b.votes - a.votes);
        const gap = sorted.length >= 2 ? sorted[0].votes - sorted[1].votes : 0;
        const gapPct = sorted[0].votes > 0 ? ((gap / sorted[0].votes) * 100).toFixed(1).replace('.', ',') : '0,0';

        container.innerHTML = `
          <section class="rounded-3xl p-5 sm:p-6 bg-white dark:bg-[#121526] border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-5">
            <div class="flex flex-wrap gap-2 text-[11px]">
              <span class="px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-400 font-bold">⏳ Tutup otomatis 31 Des 2027 23.59</span>
              <span class="px-3 py-1 rounded-full bg-amber-500/15 text-amber-400 font-bold">✓ Konfirmasi per kategori</span>
              <span class="px-3 py-1 rounded-full bg-purple-500/15 text-purple-400 font-bold">★ Artis Fokus: TREASURE</span>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button type="button" data-yr-grp="daesang" class="yr-grp-btn text-left p-4 rounded-2xl border transition ${group === 'daesang' ? 'border-amber-400 bg-amber-500/10' : 'border-slate-200/80 dark:border-slate-800 hover:border-amber-400/50'}">
                <div class="font-extrabold text-sm text-amber-400">👑 DAESANG</div>
                <div class="text-[11px] text-slate-400 mt-0.5">15 kategori utama · Top nominasi</div>
              </button>
              <button type="button" data-yr-grp="bonsang" class="yr-grp-btn text-left p-4 rounded-2xl border transition ${group === 'bonsang' ? 'border-purple-400 bg-purple-500/10' : 'border-slate-200/80 dark:border-slate-800 hover:border-purple-400/50'}">
                <div class="font-extrabold text-sm">🏅 BONSANG &amp; SPESIAL</div>
                <div class="text-[11px] text-slate-400 mt-0.5">18 kategori · Top 10 Bonsang + Spesial/Genre</div>
              </button>
            </div>

            <div class="flex flex-wrap items-center gap-2">
              <button id="yrPrevBtn" type="button" class="px-3 py-2 rounded-xl bg-[#F5F6FA] dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-bold">←</button>
              <select id="yrCatSelect" class="px-3.5 py-2 rounded-xl bg-[#F5F6FA] dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-700 text-xs font-bold focus:outline-none">
                ${list.map((c, idx) => `<option value="${idx}" ${idx === catIndex ? 'selected' : ''}>${c.title}</option>`).join('')}
              </select>
              <button id="yrNextBtn" type="button" class="px-3 py-2 rounded-xl bg-[#F5F6FA] dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-bold">→</button>
              <input id="yrSearchInput" type="text" value="${searchQ}" placeholder="Cari kategori cepat..." class="flex-1 min-w-[180px] px-3.5 py-2 rounded-xl bg-[#F5F6FA] dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs focus:outline-none focus:border-purple-500" />
            </div>

            <div class="rounded-2xl p-4 sm:p-5 bg-[#F5F6FA] dark:bg-[#0B0E1A] border border-slate-200/70 dark:border-slate-800 space-y-3.5">
              <div class="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <span class="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-purple-500/15 text-purple-400">${group === 'daesang' ? '👑 Daesang' : '🏅 Bonsang'} — kategori #${catIndex + 1} dari ${list.length}</span>
                  <h2 class="text-lg sm:text-xl font-extrabold mt-1.5">${activeCat.title}</h2>
                  <p class="text-xs text-slate-500 dark:text-slate-400 mt-0.5">${activeCat.desc}</p>
                </div>
                <span class="text-[11px] font-bold px-3 py-1 rounded-full bg-slate-200/70 dark:bg-slate-800">1 pilihan</span>
              </div>

              <div class="p-3 rounded-xl bg-white dark:bg-[#121526] border border-slate-200/70 dark:border-slate-800 text-xs flex flex-wrap items-center gap-2">
                <span>📊 Selisih <strong>#1 ${sorted[0].name}</strong> vs <strong>#2 ${sorted[1]?.name || '-'}</strong>:</span>
                <span class="px-2 py-0.5 rounded-full bg-purple-500/15 text-purple-400 font-bold">+${fmtNum(gap)} suara (${gapPct}%)</span>
              </div>

              <div class="space-y-2">${renderRankedNomineesHtml(catIndex, activeCat.nominees, selYearly[stateKey], key)}</div>

              <div class="flex flex-wrap items-center justify-between gap-3 pt-1">
                <span class="text-[11px] text-slate-400">${confYearly[stateKey] ? '✓ Pilihanmu sudah dikonfirmasi untuk kategori ini.' : 'Klik salah satu nominasi di atas lalu konfirmasi.'}</span>
                <button id="yrConfirmBtn" type="button" class="px-4 py-2 rounded-xl text-xs font-bold transition ${selYearly[stateKey] !== undefined ? 'pw-gradient text-white shadow-sm hover:opacity-95' : 'bg-purple-500/20 text-purple-300/60 cursor-not-allowed'}">
                  Konfirmasi Pilihan ✓
                </button>
              </div>
            </div>
          </section>
        `;

        container.querySelectorAll('.yr-grp-btn').forEach(b => {
          b.addEventListener('click', () => { group = b.dataset.yrGrp; catIndex = 0; renderDesain2(); });
        });
        document.getElementById('yrPrevBtn').onclick = () => { catIndex = (catIndex - 1 + list.length) % list.length; renderDesain2(); };
        document.getElementById('yrNextBtn').onclick = () => { catIndex = (catIndex + 1) % list.length; renderDesain2(); };
        document.getElementById('yrCatSelect').onchange = (e) => { catIndex = Number(e.target.value); renderDesain2(); };
        document.getElementById('yrSearchInput').oninput = (e) => { searchQ = e.target.value; catIndex = 0; renderDesain2(); };
        container.querySelectorAll('.nom-pick-row').forEach(row => {
          row.addEventListener('click', () => {
            selYearly[stateKey] = Number(row.dataset.nom);
            renderDesain2();
          });
        });
        document.getElementById('yrConfirmBtn').onclick = () => {
          if (selYearly[stateKey] === undefined) return;
          if (!confYearly[stateKey]) activeCat.nominees[selYearly[stateKey]].votes += 1;
          confYearly[stateKey] = true;
          showToast('Pilihan ' + activeCat.title + ' tersimpan!');
          renderDesain2();
        };
      }
      renderDesain2();
      return;
    }

    // =====================================================
    // DESAIN 3: PREDIKSI AWARDS RESMI 2027 (ACCORDION LIPAT)
    // =====================================================
    if (key === 'predict') {
      const accCats = [
        { title: 'Digital Song of the Year (GDA 2027 · Daesang)', open: false, opts: ['TREASURE — IF I', 'TREASURE — SHOCK', 'TREASURE — JIKJIN', 'Kandidat Lain (Segera)'] },
        { title: 'Album of the Year (GDA 2027 · Daesang)', open: true, opts: ['TREASURE — REBOOT / 2026 ERA', 'TREASURE — THE SECOND STEP', 'Kandidat Lain (Segera)'] },
        { title: 'Worldwide Fans Choice (MAMA 2027)', open: false, opts: ['TREASURE', 'BABYMONSTER (Segera)', 'BLACKPINK (Segera)'] },
        { title: 'Grand Honor Choice (KGMA 2027 · Daesang)', open: false, opts: ['TREASURE', 'Kandidat Lain (Segera)'] },
      ];
      const picks = { 1: 0 };

      function renderDesain3() {
        container.innerHTML = `
          <section class="rounded-3xl p-5 sm:p-6 bg-white dark:bg-[#121526] border border-purple-500/40 shadow-sm space-y-4">
            <div class="flex flex-wrap items-start justify-between gap-3">
              <div>
                <span class="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-purple-500/15 text-purple-400">Desain 3 · Mode Hemat Layar (+100 Poin Jackpot Sapu Bersih)</span>
                <h1 class="text-xl sm:text-2xl font-extrabold mt-2">${titles[key]}</h1>
                <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">Klik header kategori untuk membuka/melipat daftar nominasi dan pilih 1 pemenang per kategori.</p>
              </div>
              <button id="lockPredictBtn" type="button" class="px-4 py-2.5 rounded-xl pw-gradient text-white text-xs font-bold">🔮 Kunci Semua Prediksi</button>
            </div>

            <div class="text-xs font-extrabold text-amber-400 flex items-center gap-2 pt-1">
              🏆 Daesang &amp; Piala Utama <span class="text-[11px] font-normal text-slate-400">+100 poin per tebakan tepat · 1 Pemenang per kategori</span>
            </div>

            <div class="space-y-2.5">
              ${accCats.map((c, ci) => `
                <div class="rounded-2xl bg-[#F5F6FA] dark:bg-[#0B0E1A] border border-slate-200/70 dark:border-slate-800 overflow-hidden">
                  <button type="button" data-acc-idx="${ci}" class="acc-toggle-btn w-full p-4 flex flex-wrap items-center justify-between gap-2 text-left hover:bg-slate-200/40 dark:hover:bg-slate-800/40 transition">
                    <span class="font-extrabold text-xs sm:text-sm">${c.open ? '▾' : '▸'} ${c.title}</span>
                    <div class="flex items-center gap-2">
                      <span class="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-400">1 Pemenang</span>
                      <span class="text-[10px] font-bold px-2.5 py-0.5 rounded-full ${picks[ci] !== undefined ? 'bg-emerald-500/15 text-emerald-400' : 'bg-slate-200 dark:bg-slate-800 text-slate-400'}">
                        ${picks[ci] !== undefined ? '✓ 1/1 dipilih' : '0/1 dipilih'}
                      </span>
                    </div>
                  </button>
                  ${c.open ? `
                    <div class="px-4 pb-4 space-y-1.5">
                      ${c.opts.map((opt, oi) => `
                        <label class="flex items-center gap-3 p-3 rounded-xl bg-white dark:bg-[#121526] border ${picks[ci] === oi ? 'border-purple-500' : 'border-slate-200/70 dark:border-slate-800'} cursor-pointer text-xs font-bold hover:border-purple-400">
                          <input type="radio" name="acc_pred_${ci}" data-ci="${ci}" data-oi="${oi}" class="acc-radio accent-purple-500" ${picks[ci] === oi ? 'checked' : ''} />
                          <span>${opt}</span>
                        </label>
                      `).join('')}
                    </div>
                  ` : ''}
                </div>
              `).join('')}
            </div>
          </section>
        `;

        container.querySelectorAll('.acc-toggle-btn').forEach(b => {
          b.addEventListener('click', () => {
            const idx = Number(b.dataset.accIdx);
            accCats[idx].open = !accCats[idx].open;
            renderDesain3();
          });
        });
        container.querySelectorAll('.acc-radio').forEach(r => {
          r.addEventListener('change', () => {
            picks[Number(r.dataset.ci)] = Number(r.dataset.oi);
            renderDesain3();
          });
        });
        document.getElementById('lockPredictBtn').onclick = () => showToast('Prediksi Awards 2027 berhasil dikunci! (' + Object.keys(picks).length + '/' + accCats.length + ' kategori)');
      }
      renderDesain3();
      return;
    }

    // =====================================================
    // DESAIN 4: PWMA 2027 (TABEL SKOR MULTI-KOLOM + SIMULASI)
    // =====================================================
    if (key === 'pwma') {
      const pwmaCats = [
        {
          name: 'Artist of the Year',
          rows: [
            { abbr: 'TR', name: 'TREASURE', yt: 96, stage: 95, tiktok: 91, cur: 90, fan: 94 },
            { abbr: 'BM', name: 'BABYMONSTER (Segera)', yt: 88, stage: 85, tiktok: 87, cur: 84, fan: 83 },
            { abbr: 'BP', name: 'BLACKPINK (Segera)', yt: 91, stage: 88, tiktok: 84, cur: 89, fan: 82 },
          ],
        },
        {
          name: 'Song of the Year',
          rows: [
            { abbr: 'IF', name: 'TREASURE — IF I', yt: 95, stage: 92, tiktok: 89, cur: 91, fan: 96 },
            { abbr: 'SH', name: 'TREASURE — SHOCK', yt: 92, stage: 94, tiktok: 86, cur: 88, fan: 91 },
            { abbr: 'JK', name: 'TREASURE — JIKJIN', yt: 97, stage: 90, tiktok: 92, cur: 89, fan: 88 },
          ],
        },
        {
          name: 'Stage of the Year',
          rows: [
            { abbr: 'MM', name: 'MAMA 2026 — BACK TO THE REAL', yt: 94, stage: 99, tiktok: 90, cur: 95, fan: 97 },
            { abbr: 'KG', name: 'KGMA 2026 — Grand Medley', yt: 89, stage: 94, tiktok: 84, cur: 90, fan: 89 },
          ],
        },
      ];
      let activeCatIdx = 0;
      let simBoost = 0;

      function renderDesain4() {
        const cat = pwmaCats[activeCatIdx];
        const scored = cat.rows.map((r, idx) => {
          const fanSim = Math.min(99, Math.max(50, r.fan + (idx === 0 ? simBoost : 0)));
          const wYt = r.yt * 0.40;
          const wFan = fanSim * 0.30;
          const wStage = r.stage * 0.20;
          const wCur = r.cur * 0.10;
          const total = wYt + wFan + wStage + wCur;
          return { ...r, fanSim, wYt, wFan, wStage, wCur, total };
        }).sort((a, b) => b.total - a.total);

        const leadGap = scored.length >= 2 ? (scored[0].total - scored[1].total).toFixed(2).replace('.', ',') : '0,00';

        container.innerHTML = `
          <section class="rounded-3xl p-5 sm:p-6 bg-white dark:bg-[#121526] border border-amber-500/35 shadow-sm space-y-5">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span class="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-400">Desain 4 · PWMA 2027 · Tabel Skor &amp; Simulasi</span>
                <h1 class="text-xl sm:text-2xl font-extrabold mt-2">${titles[key]}</h1>
              </div>
              <span class="text-xs font-bold px-3 py-1 rounded-full bg-purple-500/15 text-purple-400">33 Kategori Final</span>
            </div>

            <div class="flex flex-wrap gap-2">
              ${pwmaCats.map((c, idx) => `
                <button type="button" data-pwma-cat="${idx}" class="pwma-pill-btn px-3.5 py-1.5 rounded-full text-xs font-bold transition ${idx === activeCatIdx ? 'pw-gradient text-white' : 'bg-[#F5F6FA] dark:bg-slate-900 text-slate-500 dark:text-slate-300 border border-slate-200 dark:border-slate-800'}">
                  ${c.name}
                </button>
              `).join('')}
            </div>

            <div class="p-4 rounded-2xl bg-[#F5F6FA] dark:bg-[#0B0E1A] border border-slate-200/70 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div>
                <div class="font-extrabold">🎛️ Simulasi Suara Fans (Kandidat #1)</div>
                <div class="text-slate-500 dark:text-slate-400">Geser slider untuk melihat perubahan Total Score real-time — bobot YouTube, Stage &amp; Kurasi tetap terkunci.</div>
              </div>
              <div class="flex items-center gap-3">
                <input id="pwmaSimSlider" type="range" min="-15" max="5" value="${simBoost}" class="accent-purple-500 cursor-pointer" />
                <span class="font-extrabold text-purple-500 w-12 text-right">${simBoost >= 0 ? '+' + simBoost : simBoost}</span>
              </div>
            </div>

            <div class="p-3.5 rounded-2xl bg-[#F5F6FA] dark:bg-[#0B0E1A] border border-slate-200/70 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div>
                👑 <strong>#1 ${scored[0].name}</strong> (${scored[0].total.toFixed(2).replace('.', ',')}) memimpin
                <span class="px-2 py-0.5 rounded-full bg-purple-500/15 text-purple-400 font-bold mx-1">+${leadGap} poin</span>
                atas <strong>#2 ${scored[1]?.name || '-'}</strong>
              </div>
            </div>

            <div class="overflow-x-auto">
              <table class="w-full text-left text-xs">
                <thead>
                  <tr class="text-slate-400 uppercase text-[10px] border-b border-slate-200 dark:border-slate-800">
                    <th class="py-2.5 pr-3">#</th>
                    <th class="py-2.5 pr-3">Kandidat</th>
                    <th class="py-2.5 pr-3 text-right">YouTube 40%</th>
                    <th class="py-2.5 pr-3 text-right">Fan Vote 30%</th>
                    <th class="py-2.5 pr-3 text-right">Stage 20%</th>
                    <th class="py-2.5 pr-3 text-right">Kurasi 10%</th>
                    <th class="py-2.5 text-right">Total Score</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-200/60 dark:divide-slate-800/70">
                  ${scored.map((r, ri) => `
                    <tr>
                      <td class="py-3 pr-3 font-extrabold">${ri === 0 ? '👑' : ri + 1}</td>
                      <td class="py-3 pr-3 font-extrabold">${r.name}</td>
                      <td class="py-3 pr-3 text-right"><div class="text-[10px] text-slate-400">${r.yt}</div><div class="font-bold">${r.wYt.toFixed(2).replace('.', ',')}</div></td>
                      <td class="py-3 pr-3 text-right"><div class="text-[10px] text-slate-400">${r.fanSim}</div><div class="font-bold text-purple-400">${r.wFan.toFixed(2).replace('.', ',')}</div></td>
                      <td class="py-3 pr-3 text-right"><div class="text-[10px] text-slate-400">${r.stage}</div><div class="font-bold">${r.wStage.toFixed(2).replace('.', ',')}</div></td>
                      <td class="py-3 pr-3 text-right"><div class="text-[10px] text-slate-400">${r.cur}</div><div class="font-bold">${r.wCur.toFixed(2).replace('.', ',')}</div></td>
                      <td class="py-3 text-right font-extrabold text-purple-400 text-sm">${r.total.toFixed(2).replace('.', ',')}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </section>
        `;

        container.querySelectorAll('.pwma-pill-btn').forEach(b => {
          b.addEventListener('click', () => { activeCatIdx = Number(b.dataset.pwmaCat); simBoost = 0; renderDesain4(); });
        });
        document.getElementById('pwmaSimSlider').oninput = (e) => { simBoost = Number(e.target.value); renderDesain4(); };
      }
      renderDesain4();
      return;
    }

    // Remaining cards (standings, albumReview, tiktok, familyTree) keep their rich sub-pages
    if (key === 'standings') {
      const rows = [
        { rank: '#1', name: 'teume_osaka', pts: '1.420', acc: '92%', jackpot: '2x Sapu Bersih' },
        { rank: '#2', name: 'haruto_rhythm', pts: '1.310', acc: '88%', jackpot: '1x Sapu Bersih' },
        { rank: '#3', name: 'jikjin_vibe', pts: '1.190', acc: '84%', jackpot: '1x Sapu Bersih' },
        { rank: '#4', name: 'Kamu (Teume ID)', pts: '850', acc: '80%', jackpot: 'Aktif' },
        { rank: '#5', name: 'asahi_studio', pts: '790', acc: '76%', jackpot: '—' },
      ];
      container.innerHTML = `
        <section class="rounded-3xl p-5 sm:p-6 bg-white dark:bg-[#121526] border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
          <h1 class="text-xl sm:text-2xl font-extrabold">${titles[key]}</h1>
          <p class="text-xs text-slate-500 dark:text-slate-400">Papan peringkat poin prediksi piala resmi komunitas Teume.</p>
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead>
                <tr class="text-slate-400 uppercase text-[10px] border-b border-slate-200 dark:border-slate-800">
                  <th class="py-2.5 pr-3">Peringkat</th><th class="py-2.5 pr-3">Pengguna</th><th class="py-2.5 pr-3">Poin Klasemen</th><th class="py-2.5 pr-3">Akurasi</th><th class="py-2.5">Bonus Jackpot</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-200/60 dark:divide-slate-800/70">
                ${rows.map(r => `<tr><td class="py-3 pr-3 font-extrabold text-purple-500">${r.rank}</td><td class="py-3 pr-3 font-bold">${r.name}</td><td class="py-3 pr-3 font-extrabold">${r.pts} pts</td><td class="py-3 pr-3 text-emerald-500 font-bold">${r.acc}</td><td class="py-3 text-amber-500 font-semibold">${r.jackpot}</td></tr>`).join('')}
              </tbody>
            </table>
          </div>
        </section>
      `;
      return;
    }

    if (key === 'albumReview') {
      const tracks = [
        { title: 'IF I (2026 Era)', stars: 5 },
        { title: 'SHOCK (2026 Era)', stars: 5 },
        { title: 'JIKJIN (The Second Step)', stars: 5 },
        { title: 'DARARI (The Second Step)', stars: 5 },
        { title: 'BONA BONA (REBOOT)', stars: 4 },
        { title: 'KING KONG (2024 Single)', stars: 5 },
      ];
      container.innerHTML = `
        <section class="rounded-3xl p-5 sm:p-6 bg-white dark:bg-[#121526] border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-5">
          <div class="flex flex-wrap items-start justify-between gap-3">
            <div>
              <span class="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-slate-200 dark:bg-slate-800">Tanpa Poin Klasemen · Murni Apresiasi</span>
              <h1 class="text-xl sm:text-2xl font-extrabold mt-2">${titles[key]}</h1>
              <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">Klik bintang 1–5 per lagu dan pilih Best Track TREASURE favoritmu.</p>
            </div>
            <button id="saveAlbumReviewBtn" type="button" class="px-4 py-2.5 rounded-xl pw-gradient text-white text-xs font-bold">📝 Simpan Kartu Ulasan</button>
          </div>
          <div class="space-y-2.5">
            ${tracks.map((t, ti) => `
              <div class="p-3.5 rounded-2xl bg-[#F5F6FA] dark:bg-slate-950/60 border border-slate-200/70 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div class="font-extrabold text-sm">${ti + 1}. ${t.title}</div>
                <div class="flex items-center gap-3">
                  <div class="flex gap-1 text-base" data-track-idx="${ti}">
                    ${[1,2,3,4,5].map(n => `<button type="button" class="star-rate-btn ${n <= t.stars ? 'text-amber-400' : 'text-slate-500'}" data-val="${n}">★</button>`).join('')}
                  </div>
                  <label class="flex items-center gap-1.5 text-[11px] font-bold cursor-pointer">
                    <input type="radio" name="bestTrackPick" ${ti === 0 ? 'checked' : ''} class="accent-pink-500" /> 👑 Best Track
                  </label>
                </div>
              </div>
            `).join('')}
          </div>
        </section>
      `;
      container.querySelectorAll('.star-rate-btn').forEach(sb => {
        sb.addEventListener('click', () => {
          const val = Number(sb.dataset.val);
          sb.parentElement.querySelectorAll('.star-rate-btn').forEach(x => {
            x.classList.toggle('text-amber-400', Number(x.dataset.val) <= val);
            x.classList.toggle('text-slate-500', Number(x.dataset.val) > val);
          });
        });
      });
      document.getElementById('saveAlbumReviewBtn').onclick = () => showToast('Kartu Ulasan & Best Track TREASURE tersimpan!');
      return;
    }

    if (key === 'tiktok') {
      const sounds = [
        { rank: 1, title: 'DARARI (Remix Challenge)', videos: '2.480.000 video', growth: '+14,2% / minggu' },
        { rank: 2, title: 'IF I (Chorus Point Dance)', videos: '642.000 video', growth: '+18,5% / minggu' },
        { rank: 3, title: 'SHOCK (Beat Drop Trend)', videos: '418.000 video', growth: '+11,4% / minggu' },
        { rank: 4, title: 'JIKJIN (Drift Edit)', videos: '1.120.000 video', growth: '+4,8% / minggu' },
        { rank: 5, title: 'HELLO (Fancam Sound)', videos: '530.000 video', growth: '+3,9% / minggu' },
      ];
      container.innerHTML = `
        <section class="rounded-3xl p-5 sm:p-6 bg-white dark:bg-[#121526] border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-5">
          <div>
            <span class="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-purple-500/15 text-purple-400">BARU · @yg_treasure_tiktok (8.7M Followers)</span>
            <h1 class="text-xl sm:text-2xl font-extrabold mt-2">${titles[key]}</h1>
            <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">Daftar Top TikTok Viral TREASURE dan tren kreasi video fandom mingguan.</p>
          </div>
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div class="lg:col-span-6 space-y-2.5">
              ${sounds.map(s => `
                <div class="p-3.5 rounded-2xl bg-[#F5F6FA] dark:bg-slate-950/60 border border-slate-200/70 dark:border-slate-800 flex items-center justify-between text-xs">
                  <div class="flex items-center gap-3">
                    <span class="w-6 h-6 rounded-full pw-gradient text-white font-extrabold flex items-center justify-center text-[11px]">${s.rank}</span>
                    <div><div class="font-extrabold">${s.title}</div><div class="text-emerald-500 font-semibold text-[11px]">${s.growth}</div></div>
                  </div>
                  <div class="font-extrabold">${s.videos}</div>
                </div>
              `).join('')}
            </div>
            <div class="lg:col-span-6 rounded-2xl p-4 bg-[#F5F6FA] dark:bg-[#0B0E1A] border border-slate-200/70 dark:border-slate-800">
              <div class="text-xs font-extrabold mb-3">📈 Tren Kreasi Video TikTok TREASURE (6 Bulan Terakhir)</div>
              <div class="relative h-56"><canvas id="tiktokDetailChart"></canvas></div>
            </div>
          </div>
        </section>
      `;
      const canvas = document.getElementById('tiktokDetailChart');
      if (canvas) {
        const isDark = document.documentElement.classList.contains('dark');
        detailChartInstance = new Chart(canvas, {
          type: 'line',
          data: {
            labels: ['Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'],
            datasets: [{ label: 'Kreasi Video', data: [410000, 485000, 460000, 520000, 690000, 745000], borderColor: '#a855f7', backgroundColor: 'rgba(168,85,247,0.18)', fill: true, tension: 0.35 }],
          },
          options: {
            responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } },
            scales: {
              x: { grid: { color: isDark ? 'rgba(148,163,184,0.1)' : 'rgba(15,23,42,0.06)' }, ticks: { color: isDark ? '#94a3b8' : '#64748b' } },
              y: { beginAtZero: true, grid: { color: isDark ? 'rgba(148,163,184,0.1)' : 'rgba(15,23,42,0.06)' }, ticks: { color: isDark ? '#94a3b8' : '#64748b', callback: v => fmtAxisTick(v) } },
            },
          },
        });
      }
      return;
    }

    if (key === 'familyTree') {
      const gens = [
        { gen: 'Gen 2 (2006–2009)', groups: [{ name: 'BIGBANG', status: 'Segera', active: false }, { name: '2NE1', status: 'Legenda YG', active: false }] },
        { gen: 'Gen 3 (2014–2016)', groups: [{ name: 'WINNER', status: 'Segera', active: false }, { name: 'iKON', status: 'Alumni YG', active: false }, { name: 'BLACKPINK', status: 'Segera', active: false }] },
        { gen: 'Gen 4 (2020)', groups: [{ name: 'TREASURE', status: 'Aktif Sekarang ✓', active: true }] },
        { gen: 'Gen 5 (2023–2024)', groups: [{ name: 'BABYMONSTER', status: 'Minggu Depan', active: false }] },
      ];
      container.innerHTML = `
        <section class="rounded-3xl p-5 sm:p-6 bg-white dark:bg-[#121526] border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-5">
          <div>
            <span class="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-slate-200 dark:bg-slate-800">🏢 YG Entertainment · Gen 2 → Gen 5</span>
            <h1 class="text-xl sm:text-2xl font-extrabold mt-2">${titles[key]}</h1>
            <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">Peta silsilah generasi artis YG Entertainment di PulseWave. Klik TREASURE untuk kembali ke profil aktif.</p>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            ${gens.map(g => `
              <div class="p-4 rounded-2xl bg-[#F5F6FA] dark:bg-slate-950/60 border border-slate-200/70 dark:border-slate-800 space-y-2.5">
                <div class="text-[11px] font-extrabold text-purple-500 uppercase">${g.gen}</div>
                ${g.groups.map(gr => `
                  <button type="button" class="w-full text-left p-3 rounded-xl border ${gr.active ? 'border-purple-500 bg-purple-500/10' : 'border-slate-200/70 dark:border-slate-800 bg-white dark:bg-[#121526] opacity-80'} transition family-jump-btn" data-active="${gr.active}" data-name="${gr.name}">
                    <div class="font-extrabold text-sm">${gr.name}</div>
                    <div class="text-[11px] ${gr.active ? 'text-emerald-500 font-bold' : 'text-slate-500'}">${gr.status}</div>
                  </button>
                `).join('')}
              </div>
            `).join('')}
          </div>
        </section>
      `;
      container.querySelectorAll('.family-jump-btn').forEach(b => {
        b.addEventListener('click', () => {
          if (b.dataset.active === 'true') setPage('fandom');
          else showToast(b.dataset.name + ' akan tersedia saat ekspansi agensi minggu depan!');
        });
      });
    }
  });
}

function initFandomSixFeatures() {
  document.querySelectorAll('.fandom-feature-card').forEach(card => {
    card.addEventListener('click', () => {
      const key = card.dataset.fandomModal;
      if (key) openFandomCardPage(key);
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
  initFandomSixFeatures();
  renderMemberCards();
      showToast('Pilihan stage favoritmu tersimpan!');
    });
  });
}

// =========================================================
// INIT
// =========================================================
function init() {
  const dropBtn = document.getElementById('artistDropBtn');
  const dropMenu = document.getElementById('artistDropMenu');
  dropBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    dropMenu.classList.toggle('hidden');
  });
  dropMenu.addEventListener('click', (e) => e.stopPropagation());
  document.addEventListener('click', () => dropMenu.classList.add('hidden'));

  document.querySelectorAll('.nav-page-btn').forEach(btn => {
    btn.addEventListener('click', () => setPage(btn.dataset.page));
  });
  document.querySelectorAll('.go-page-btn').forEach(btn => {
    btn.addEventListener('click', () => setPage(btn.dataset.go));
  });
  document.getElementById('logoBtn').addEventListener('click', () => setPage('beranda'));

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

  // Charts Page Controls
  document.getElementById('chartsTrendRangeSelect').addEventListener('change', (e) => {
    state.chartsTrendRange = e.target.value;
    renderChartsTrend();
  });

  document.getElementById('chartsTrendYearSelect').addEventListener('change', (e) => {
    state.chartsTrendYear = e.target.value;
    state.chartsTrendRange = 'year';
    const rangeSel = document.getElementById('chartsTrendRangeSelect');
    if (rangeSel) rangeSel.value = 'year';
    renderChartsTrend();
  });

  document.getElementById('chartsTableSearch').addEventListener('input', (e) => {
    state.chartsSearch = e.target.value;
    renderSongTableAndMilestones();
  });

  document.getElementById('trSongSort').addEventListener('change', (e) => {
    state.trSort = e.target.value;
    renderSongTableAndMilestones();
  });

  document.querySelectorAll('.vtype-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.chartsVType = btn.dataset.vtype;
      document.querySelectorAll('.vtype-btn').forEach(b => {
        const active = b.dataset.vtype === state.chartsVType;
        b.className = active
          ? 'vtype-btn px-3 py-1 rounded-full font-bold pw-gradient text-white'
          : 'vtype-btn px-3 py-1 rounded-full font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300';
      });
      renderSongTableAndMilestones();
    });
  });

  document.getElementById('hallYearSelect').addEventListener('change', (e) => {
    state.hallYear = e.target.value;
    renderHallOfRecords();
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
  renderStageFestivalGrid();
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
  renderReleaseArchive();
  renderHallOfRecords();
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
