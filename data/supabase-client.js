// =========================================================
// K-PULSE — SUPABASE REAL-TIME BACKEND CONNECTOR
// Menggunakan SDK resmi @supabase/supabase-js v2 agar kompatibel
// penuh dengan kunci format baru sb_publishable_... maupun legacy JWT.
// =========================================================
window.KPULSE_SUPABASE = (function () {
  const SUPABASE_URL = 'https://fjowuhqzmaemxdyvlnva.supabase.co';
  const SUPABASE_KEY = 'sb_publishable_6DMgvjbqVKVIHXmYkxNxyw_RiRzhkWR';
  const REST_BASE = SUPABASE_URL + '/rest/v1';

  let client = null;
  function getClient() {
    if (!client && window.supabase && typeof window.supabase.createClient === 'function') {
      client = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
          detectSessionInUrl: false,
        },
      });
    }
    return client;
  }

  function getDeviceId() {
    let id = '';
    try { id = localStorage.getItem('kpulse_device_id') || ''; } catch (e) {}
    if (!id) {
      id = 'dev_' + Math.random().toString(36).slice(2, 10) + '_' + Date.now().toString(36);
      try { localStorage.setItem('kpulse_device_id', id); } catch (e) {}
    }
    return id;
  }

  function fallbackHeaders(extra) {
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

  function formatErr(err, ctx) {
    if (!err) return ctx + ': gagal';
    const msg = err.message || err.error_description || err.hint || String(err);
    const code = err.code || err.status || '';
    return ctx + (code ? ' [' + code + ']' : '') + ': ' + msg;
  }

  async function syncAll() {
    try {
      const sb = getClient();
      let cands, avotes, pvotes, reviews;

      if (sb) {
        const [rCands, rAvotes, rPvotes, rReviews] = await Promise.all([
          sb.from('artist_candidates').select('*'),
          sb.from('artist_votes').select('device_id,artist_id'),
          sb.from('poll_votes').select('device_id,poll_scope,category_key,choice_id'),
          sb.from('album_reviews').select('*').order('created_at', { ascending: false }).limit(50),
        ]);
        if (rCands.error) throw new Error(formatErr(rCands.error, 'artist_candidates'));
        if (rAvotes.error) throw new Error(formatErr(rAvotes.error, 'artist_votes'));
        if (rPvotes.error) throw new Error(formatErr(rPvotes.error, 'poll_votes'));
        if (rReviews.error) throw new Error(formatErr(rReviews.error, 'album_reviews'));
        cands = rCands.data;
        avotes = rAvotes.data;
        pvotes = rPvotes.data;
        reviews = rReviews.data;
      } else {
        // Fallback jika CDN @supabase/supabase-js gagal dimuat
        const get = async (path) => {
          const res = await fetch(REST_BASE + path, { headers: fallbackHeaders() });
          if (!res.ok) throw new Error('Supabase GET ' + path + ' failed: ' + res.status);
          return res.json();
        };
        [cands, avotes, pvotes, reviews] = await Promise.all([
          get('/artist_candidates?select=*'),
          get('/artist_votes?select=device_id,artist_id'),
          get('/poll_votes?select=device_id,poll_scope,category_key,choice_id'),
          get('/album_reviews?select=*&order=created_at.desc&limit=50'),
        ]);
      }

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
      const sb = getClient();
      const payload = { id: item.id, name: item.name, agency: item.agency || 'Agensi Lain' };
      if (sb) {
        await sb.from('artist_candidates').upsert(payload, { onConflict: 'id', ignoreDuplicates: true });
      } else {
        await fetch(REST_BASE + '/artist_candidates?on_conflict=id', {
          method: 'POST',
          headers: fallbackHeaders({ 'Prefer': 'resolution=ignore-duplicates,return=minimal' }),
          body: JSON.stringify(payload),
        });
      }
    } catch (e) {}
  }

  async function castArtistVote(item) {
    await ensureCandidate(item);
    const sb = getClient();
    const payload = { device_id: state.deviceId, artist_id: item.id };
    if (sb) {
      const { error } = await sb.from('artist_votes').upsert(payload, { onConflict: 'device_id,artist_id', ignoreDuplicates: true });
      if (error) throw new Error(formatErr(error, 'castArtistVote'));
    } else {
      const res = await fetch(REST_BASE + '/artist_votes?on_conflict=device_id,artist_id', {
        method: 'POST',
        headers: fallbackHeaders({ 'Prefer': 'resolution=ignore-duplicates,return=minimal' }),
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('Supabase POST /artist_votes failed: ' + res.status);
    }
    await syncAll();
  }

  async function removeArtistVote(artistId) {
    const sb = getClient();
    if (sb) {
      const { error } = await sb.from('artist_votes').delete().eq('device_id', state.deviceId).eq('artist_id', artistId);
      if (error) throw new Error(formatErr(error, 'removeArtistVote'));
    } else {
      const res = await fetch(REST_BASE + '/artist_votes?device_id=eq.' + encodeURIComponent(state.deviceId) + '&artist_id=eq.' + encodeURIComponent(artistId), {
        method: 'DELETE',
        headers: fallbackHeaders(),
      });
      if (!res.ok) throw new Error('Supabase DELETE /artist_votes failed: ' + res.status);
    }
    await syncAll();
  }

  async function resetMyArtistVotes() {
    const sb = getClient();
    if (sb) {
      const { error } = await sb.from('artist_votes').delete().eq('device_id', state.deviceId);
      if (error) throw new Error(formatErr(error, 'resetMyArtistVotes'));
    } else {
      const res = await fetch(REST_BASE + '/artist_votes?device_id=eq.' + encodeURIComponent(state.deviceId), {
        method: 'DELETE',
        headers: fallbackHeaders(),
      });
      if (!res.ok) throw new Error('Supabase DELETE /artist_votes failed: ' + res.status);
    }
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
      const sb = getClient();
      const payload = {
        device_id: state.deviceId,
        poll_scope: pollScope,
        category_key: categoryKey,
        choice_id: choiceId,
      };
      if (sb) {
        await sb.from('poll_votes').upsert(payload, { onConflict: 'device_id,poll_scope,category_key' });
      } else {
        await fetch(REST_BASE + '/poll_votes?on_conflict=device_id,poll_scope,category_key', {
          method: 'POST',
          headers: fallbackHeaders({ 'Prefer': 'resolution=merge-duplicates,return=minimal' }),
          body: JSON.stringify(payload),
        });
      }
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
    const sb = getClient();
    let inserted;
    if (sb) {
      const { data, error } = await sb.from('album_reviews').insert(row).select();
      if (error) throw new Error(formatErr(error, 'submitAlbumReview'));
      inserted = data;
    } else {
      const res = await fetch(REST_BASE + '/album_reviews', {
        method: 'POST',
        headers: fallbackHeaders({ 'Prefer': 'return=representation' }),
        body: JSON.stringify(row),
      });
      if (!res.ok) throw new Error('Supabase POST /album_reviews failed: ' + res.status);
      inserted = await res.json();
    }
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
      const sb = getClient();
      if (sb) {
        await sb.from('poll_votes').delete().eq('device_id', state.deviceId).eq('poll_scope', pollScope).eq('category_key', categoryKey);
      } else {
        await fetch(REST_BASE + '/poll_votes?device_id=eq.' + encodeURIComponent(state.deviceId) + '&poll_scope=eq.' + encodeURIComponent(pollScope) + '&category_key=eq.' + encodeURIComponent(categoryKey), {
          method: 'DELETE',
          headers: fallbackHeaders(),
        });
      }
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
