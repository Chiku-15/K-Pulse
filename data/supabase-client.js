// =========================================================
// K-PULSE — SUPABASE REAL-TIME BACKEND CONNECTOR
// Sinkronisasi global untuk:
// 1. Vote & Usulan Artis Berikutnya (artist_candidates & artist_votes)
// 2. Polling Fandom & Fan Voting KPMA 2027 (poll_votes)
// 3. Ulasan & Rating Album Komunitas (album_reviews)
// =========================================================
window.KPULSE_SUPABASE = (function () {
  const SUPABASE_URL = 'https://fjowuhqzmaemxdyvlnva.supabase.co';
  const SUPABASE_KEY = 'sb_publishable_6DMgvjbqVKVIHXmYkxNxyw_RiRzhkWR';
  const REST_BASE = SUPABASE_URL + '/rest/v1';

  function getDeviceId() {
    let id = '';
    try { id = localStorage.getItem('kpulse_device_id') || ''; } catch (e) {}
    if (!id) {
      id = 'dev_' + Math.random().toString(36).slice(2, 10) + '_' + Date.now().toString(36);
      try { localStorage.setItem('kpulse_device_id', id); } catch (e) {}
    }
    return id;
  }

  function headers(extra) {
    const base = {
      'apikey': SUPABASE_KEY,
      'Content-Type': 'application/json',
    };
    if (SUPABASE_KEY.startsWith('eyJ')) {
      base['Authorization'] = 'Bearer ' + SUPABASE_KEY;
    }
    return Object.assign(base, extra || {});
  }

  const state = {
    connected: false,
    lastError: '',
    deviceId: getDeviceId(),
    remoteCandidates: [],
    artistVoteCounts: {},
    userArtistPicks: [],
    pollCounts: {},
    userPollChoices: {},
    albumReviews: [],
  };

  async function apiGet(path) {
    const res = await fetch(REST_BASE + path, { headers: headers() });
    if (!res.ok) throw new Error('Supabase GET ' + path + ' failed: ' + res.status);
    return res.json();
  }

  async function apiPost(path, body, prefer) {
    const res = await fetch(REST_BASE + path, {
      method: 'POST',
      headers: headers({ 'Prefer': prefer || 'return=representation' }),
      body: JSON.stringify(body),
    });
    if (!res.ok) throw new Error('Supabase POST ' + path + ' failed: ' + res.status);
    return res.status === 204 ? null : res.json();
  }

  async function apiDelete(path) {
    const res = await fetch(REST_BASE + path, {
      method: 'DELETE',
      headers: headers(),
    });
    if (!res.ok) throw new Error('Supabase DELETE ' + path + ' failed: ' + res.status);
    return true;
  }

  async function syncAll() {
    try {
      const [cands, avotes, pvotes, reviews] = await Promise.all([
        apiGet('/artist_candidates?select=*'),
        apiGet('/artist_votes?select=device_id,artist_id'),
        apiGet('/poll_votes?select=device_id,poll_scope,category_key,choice_id'),
        apiGet('/album_reviews?select=*&order=created_at.desc&limit=50'),
      ]);

      state.remoteCandidates = Array.isArray(cands) ? cands : [];
      const counts = {};
      const myPicks = [];
      (Array.isArray(avotes) ? avotes : []).forEach(row => {
        counts[row.artist_id] = (counts[row.artist_id] || 0) + 1;
        if (row.device_id === state.deviceId && !myPicks.includes(row.artist_id)) {
          myPicks.push(row.artist_id);
        }
      });
      state.artistVoteCounts = counts;
      state.userArtistPicks = myPicks.slice(0, 3);
      try { localStorage.setItem('pw_artist_vote_picks', JSON.stringify(state.userArtistPicks)); } catch (e) {}

      const pCounts = {};
      const myPolls = {};
      (Array.isArray(pvotes) ? pvotes : []).forEach(row => {
        const k = row.poll_scope + '::' + row.category_key;
        pCounts[k] = pCounts[k] || {};
        pCounts[k][row.choice_id] = (pCounts[k][row.choice_id] || 0) + 1;
        if (row.device_id === state.deviceId) {
          myPolls[k] = row.choice_id;
        }
      });
      state.pollCounts = pCounts;
      state.userPollChoices = myPolls;

      if (window.__pwmaFanVotes) {
        Object.keys(pCounts).forEach(k => {
          if (k.startsWith('kpma_fanvote::')) {
            const catKey = k.slice('kpma_fanvote::'.length);
            window.__pwmaFanVotes.extraCounts[catKey] = Object.assign({}, pCounts[k]);
            if (myPolls[k]) {
              window.__pwmaFanVotes.userVotes[catKey] = myPolls[k];
            }
          }
        });
      }

      const homeKey = 'home_weekly::top10';
      if (myPolls[homeKey] && typeof window.state === 'object' && window.state) {
        window.state.votedPoll = myPolls[homeKey];
      }

      state.albumReviews = Array.isArray(reviews) ? reviews : [];
      state.connected = true;
      state.lastError = '';

      if (typeof window.renderArtistUnlockVote === 'function') window.renderArtistUnlockVote();
      if (typeof window.renderSurgesAndPoll === 'function') window.renderSurgesAndPoll();
    } catch (err) {
      state.connected = false;
      state.lastError = String((err && err.message) || err || 'Koneksi gagal');
      if (typeof window.renderArtistUnlockVote === 'function') window.renderArtistUnlockVote();
    }
  }

  async function ensureCandidate(item) {
    try {
      await apiPost(
        '/artist_candidates?on_conflict=id',
        { id: item.id, name: item.name, agency: item.agency || 'Agensi Lain' },
        'resolution=ignore-duplicates,return=minimal'
      );
    } catch (e) {}
  }

  async function castArtistVote(item) {
    await ensureCandidate(item);
    await apiPost(
      '/artist_votes?on_conflict=device_id,artist_id',
      { device_id: state.deviceId, artist_id: item.id },
      'resolution=ignore-duplicates,return=minimal'
    );
    await syncAll();
  }

  async function removeArtistVote(artistId) {
    await apiDelete('/artist_votes?device_id=eq.' + encodeURIComponent(state.deviceId) + '&artist_id=eq.' + encodeURIComponent(artistId));
    await syncAll();
  }

  async function resetMyArtistVotes() {
    await apiDelete('/artist_votes?device_id=eq.' + encodeURIComponent(state.deviceId));
    await syncAll();
  }

  async function castPollVote(pollScope, categoryKey, choiceId) {
    const k = pollScope + '::' + categoryKey;
    const prev = state.userPollChoices[k];
    state.pollCounts[k] = state.pollCounts[k] || {};
    if (prev && state.pollCounts[k][prev]) {
      state.pollCounts[k][prev] = Math.max(0, state.pollCounts[k][prev] - 1);
    }
    state.userPollChoices[k] = choiceId;
    state.pollCounts[k][choiceId] = (state.pollCounts[k][choiceId] || 0) + 1;

    try {
      await apiPost(
        '/poll_votes?on_conflict=device_id,poll_scope,category_key',
        {
          device_id: state.deviceId,
          poll_scope: pollScope,
          category_key: categoryKey,
          choice_id: choiceId,
        },
        'resolution=merge-duplicates,return=minimal'
      );
    } catch (e) {}
  }

  async function submitAlbumReview(payload) {
    const row = {
      device_id: state.deviceId,
      artist_id: payload.artist_id || 'treasure',
      album_title: payload.album_title,
      reviewer_name: payload.reviewer_name || 'Teume',
      rating: Number(payload.rating) || 5,
      comment: payload.comment,
    };
    const inserted = await apiPost('/album_reviews', row, 'return=representation');
    if (Array.isArray(inserted) && inserted[0]) {
      state.albumReviews.unshift(inserted[0]);
    }
    return inserted;
  }

  async function deletePollVote(pollScope, categoryKey) {
    const k = pollScope + '::' + categoryKey;
    const prev = state.userPollChoices[k];
    if (prev && state.pollCounts[k] && state.pollCounts[k][prev]) {
      state.pollCounts[k][prev] = Math.max(0, state.pollCounts[k][prev] - 1);
    }
    delete state.userPollChoices[k];
    try {
      await apiDelete('/poll_votes?device_id=eq.' + encodeURIComponent(state.deviceId) + '&poll_scope=eq.' + encodeURIComponent(pollScope) + '&category_key=eq.' + encodeURIComponent(categoryKey));
    } catch (e) {}
  }

  return {
    state,
    syncAll,
    ensureCandidate,
    castArtistVote,
    removeArtistVote,
    resetMyArtistVotes,
    castPollVote,
    deletePollVote,
    submitAlbumReview,
  };
})();
