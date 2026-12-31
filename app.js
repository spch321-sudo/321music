/* 321音樂靈修 —— ES5 */
(function () {
  'use strict';
  var APPVER = '2026.1129.5-st1205-eco1230-up1230-hub1230-td1230-gp1230-tp1230-srch1231';
  var SER = (window.M321 && window.M321.series) || [];
  var ORDER = ['example', 'standard', 'spirit', 'king', 'glory', 'system', 'heal', 'peace', 'thanks', 'praise', 'shepherd', 'sleep', 'home', 'child', 'kingdom', 'shine', 'love', 'faith', 'hope'];
  SER.sort(function (a, b) { return ORDER.indexOf(a.id) - ORDER.indexOf(b.id); });
  var SVC = { xz: 'https://xiaozhi-proxy.spch321.workers.dev', model: 'claude-sonnet-4-6' };
  var $ = function (id) { return document.getElementById(id); };
  var LS = window.localStorage;
  function lget(k, d) { try { var v = LS.getItem('m321.' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }
  function lset(k, v) { try { LS.setItem('m321.' + k, JSON.stringify(v)); } catch (e) { } }

  /* ---------- 語言：tc 繁體 / sc 简体 / en English ---------- */
  var LANG = lget('lang', '');
  (function () {
    var q = (location.search || '').match(/[?&]lang321=([A-Za-z-]+)/), m = { zh: 'tc', zs: 'sc', 'zh-hans': 'sc', en: 'en' };
    if (q && m[q[1].toLowerCase()]) { LANG = m[q[1].toLowerCase()]; lset('lang', LANG); }
    if (LANG !== 'tc' && LANG !== 'sc' && LANG !== 'en') { var nl = (navigator.language || '').toLowerCase(); LANG = (nl.indexOf('zh-cn') === 0 || nl.indexOf('zh-sg') === 0 || nl.indexOf('hans') > 0) ? 'sc' : 'tc'; }
  })();
  var SCM = window.M321_SC || {};
  function sc(s) { s = String(s); var o = '', i, c; for (i = 0; i < s.length; i++) { c = s.charAt(i); o += SCM[c] || c; } return o; }
  function X(s) { return LANG === 'sc' ? sc(s) : s; }
  function isEN() { return LANG === 'en' && !!window.M321_EN; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function ex(s) { return esc(X(s)); }

  var UI = {
    app: ['321音樂靈修', '321 Music Devotion'],
    heroSub: ['安靜的默想音樂，配上一篇短短的靈修文章。<br>聽、讀、默想，讓耶穌作王。', 'Quiet meditation music with a short devotional for every piece.<br>Listen, read, reflect, and let Jesus reign.'],
    today: ['今日默想', 'Today’s meditation'],
    secSeries: ['默想音樂系列', 'Meditation music series'],
    nPieces: ['共 {0} 首', '{0} pieces'],
    nDone: ['已默想 {0}／{1}', 'Meditated {0}/{1}'],
    foot: ['國度321空中團契<br>耶穌是我的榜樣・聖經是我的準則・聖靈是我的引導', 'Kingdom 321 Air Fellowship<br>Jesus is my example · the Bible is my standard · the Holy Spirit is my guide'],
    back: ['‹ 返回', '‹ Back'],
    design: ['音樂設計', 'Music design'],
    playAll: ['▶ 從第 1 首開始連續聆聽', '▶ Play all from piece 1'],
    trackHead: ['第 {0} 首／共 {1} 首・{2}', 'Piece {0} of {1} · {2}'],
    prev: ['⏮ 上一首', '⏮ Previous'], next: ['下一首 ⏭', 'Next ⏭'], play: ['▶ 播放', '▶ Play'], pause: ['⏸ 暫停', '⏸ Pause'],
    autoOn: ['連續播放：開', 'Auto-next: on'], autoOff: ['連續播放：關', 'Auto-next: off'],
    timer: ['🌙 睡眠定時', '🌙 Sleep timer'], timerOn: ['🌙 定時', '🌙 Timer'], minLeft: ['{0} 分', '{0} min'],
    noVideo: ['這一首的 YouTube 影片連結還沒有加入。你可以先閱讀下面的靈修文章。', 'The YouTube link for this piece has not been added yet. You can read the devotional below.'],
    enNote: ['', 'The devotional text below is in Chinese (CUV). Tap “Ask Xiaozhi” for an English devotional on this piece.'],
    srcAu: ['音源：內建音檔（點此改用 YouTube）', 'Source: built-in audio (tap for YouTube)'], srcYt: ['音源：YouTube（點此改用內建音檔）', 'Source: YouTube (tap for built-in audio)'], auErr: ['音檔載入失敗，請稍後再試', 'Audio failed to load. Please try again.'],
    cite: ['（和合本）', ' (CUV)'],
    hThink: ['默想', 'Reflect'], h321: ['321 的光', 'The 321 light'], hPractice: ['操練', 'Practice'], hPray: ['禱告', 'Prayer'],
    doneBtn: ['我已默想這一首', 'I have meditated on this piece'], undoBtn: ['✓ 已默想（再按取消）', '✓ Meditated (tap to undo)'],
    share: ['分享這一首', 'Share this piece'], askXz: ['✨ 問小智這一首', '✨ Ask Xiaozhi about this piece'],
    shareLink: ['連結已複製', 'Link copied'],
    tAuto: ['主題：跟隨系統', 'Theme: system'], tLight: ['主題：明亮', 'Theme: light'], tSepia: ['主題：護眼', 'Theme: sepia'], tDark: ['主題：夜間', 'Theme: night'],
    cancelled: ['已取消', 'Undone'], remembered: ['願主記念你的默想', 'May the Lord remember your meditation'],
    noVideoToast: ['這一首的影片連結尚未加入', 'No video link for this piece yet'],
    lastTrack: ['已是本系列最後一首', 'This is the last piece'], firstTrack: ['已是本系列第一首', 'This is the first piece'],
    seriesDone: ['本系列已播完，願平安與你同在', 'Series finished. Peace be with you.'],
    ytFail: ['無法連線到 YouTube，請檢查網路。', 'Cannot reach YouTube. Please check your connection.'],
    ytBad: ['這部影片目前無法播放，請確認 videos.js 的連結是否正確、影片是否公開。', 'This video cannot be played. Check the link in videos.js and that the video is public.'],
    ytNotReady: ['播放器尚未就緒，請再按一次播放。', 'The player is not ready. Please tap play again.'],
    sleepTitle: ['睡眠定時', 'Sleep timer'], sleepDesc: ['時間到，音量會在約 20 秒內慢慢淡出，然後停止。', 'When time is up the volume fades out over about 20 seconds, then stops.'],
    minutes: ['{0} 分鐘', '{0} min'], cancelTimer: ['取消定時', 'Cancel timer'], close: ['關閉', 'Close'],
    timerOff: ['已取消定時', 'Timer cancelled'], timerSet: ['將在 {0} 分鐘後柔和停止', 'Will fade out in {0} minutes'],
    miniNo: ['第{0}首', 'Piece {0}'], miniPP: ['播放或暫停', 'Play or pause'], miniNext: ['下一首', 'Next'],
    newVer: ['有新版本，播放結束後重新開啟即可更新', 'New version available. Reopen after playback to update.'],
    fMinus: ['縮小字體', 'Smaller text'], fPlus: ['放大字體', 'Larger text'], tTheme: ['切換主題', 'Switch theme'], tXz: ['問小智', 'Ask Xiaozhi'],
    xzName: ['小智', 'Xiaozhi'], xzSub: ['陪你默想音樂與經文的屬靈同伴', 'Your companion for music and Scripture'],
    xzHi: ['平安！我是小智，陪你一起默想音樂與經文。可以問我經文的意思、怎麼活出來，或請我引導你禱告。', 'Peace! I am Xiaozhi. I can help you reflect on the music and Scripture, how to live it out, or guide you in prayer.'],
    xzPh: ['想問小智什麼？', 'What would you like to ask Xiaozhi?'], xzSend: ['送出', 'Send'], xzClear: ['清空', 'Clear'],
    xzNote: ['小智是陪讀的小幫手，不是聖靈，也不取代教會的牧養；重要的事請和屬靈長輩一起禱告尋求。', 'Xiaozhi is a reading helper, not the Holy Spirit, and does not replace pastoral care. For important matters, pray with a spiritual elder.'],
    xzThink: ['小智思考中……', 'Xiaozhi is thinking…'], xzFail: ['小智暫時連不上，請稍後再試。', 'Xiaozhi cannot connect right now. Please try again later.'],
    xzOffline: ['目前沒有網路，小智暫時無法回答。', 'You are offline, so Xiaozhi cannot answer right now.'],
    xzCtxChip: ['正在聽：{0}', 'Now on: {0}'], xzClearAsk: ['要清空這段對話嗎？', 'Clear this conversation?'],
    xzCrisis: ['你的平安與安全最重要。請現在就聯絡身邊可信任的人，或當地的緊急電話。在台灣可撥「安心專線 1925」（24 小時）或「生命線 1995」。', 'Your safety matters most. Please reach out to someone you trust or your local emergency number right now. In Taiwan: 1925 (24h) or 1995. In the US: call or text 988.'],
    q1: ['這段經文用最簡單的話，是在說什麼？', 'In the simplest words, what does this passage say?'],
    q2: ['我舊人有己的地方，會怎樣反應這段經文？', 'How does my old self-centred nature react to this passage?'],
    q3: ['如果我讓耶穌作王，今天可以怎麼做？', 'If I let Jesus reign, what can I do today?'],
    q4: ['請用一個比喻說出這首的核心', 'Please give one picture or metaphor for the heart of this piece'],
    q5: ['請引導我用這段經文禱告', 'Please guide me to pray with this passage'],
    q6: ['這首音樂的情緒，怎樣幫助我默想？', 'How does the mood of this music help me meditate?'],
    qEn: ['請為這一首寫一篇英文靈修小品（經文、默想、321 的光、操練、引導禱告）', 'Please write an English devotional for this piece (verse, reflection, 321 light, practice, guided prayer)'],
    qGen1: ['神是怎樣的神？', 'What kind of God is He?'], qGen2: ['我今天可以先從哪一小步默想？', 'Where can I start meditating today, in one small step?'],
    qGen3: ['請推薦一個適合現在心情的系列', 'Please recommend a series that suits how I feel now'], qGen4: ['什麼是「無己」？', 'What does “selflessness” (無己) mean here?']
  };
  function T(k, a, b, c) {
    var u = UI[k]; if (!u) return k;
    var s = LANG === 'en' ? u[1] : u[0];
    s = s.replace('{0}', a === undefined ? '' : a).replace('{1}', b === undefined ? '' : b).replace('{2}', c === undefined ? '' : c);
    return LANG === 'sc' ? sc(s) : s;
  }

  function E() { return isEN() ? window.M321_EN : null; }
  function eS(s) { var e = E(); return e && e.series[s.id] ? e.series[s.id] : null; }
  function sName(s) { var e = eS(s); return e ? e.name : X(s.name); }
  function sInst(s) { var e = eS(s); return e ? e.inst : X(s.inst); }
  function sSim(s) { var e = eS(s); return e ? e.sim : X(s.sim); }
  function sIntro(s) { var e = eS(s); return e ? e.intro : X(s.intro); }
  function sScene(s) { var e = eS(s); return e ? e.scene : X(s.scene); }
  function sLen(s) { if (isEN()) return s.len.replace('每首約', 'About') + ' per piece'; return X(s.len); }
  function tTitle(s, i) { var e = eS(s); return e && e.titles[i] ? e.titles[i] : X(s.tracks[i].title); }
  function tMood(s, i) { var e = eS(s); return e && e.moods[i] ? e.moods[i] : X(s.tracks[i].mood); }
  function tRef(r) {
    if (!isEN()) return X(r);
    var m = String(r).match(/^(\S+)\s+(.+)$/), b = m && window.M321_EN.books[m[1]];
    return b ? b + ' ' + m[2] : r;
  }
  function tKey(k) { if (!isEN()) return X(k); return k.replace(/ 大調/g, ' major').replace(/ 小調/g, ' minor').replace(/轉/g, ' to '); }

  var S = { font: lget('font', 19), theme: lget('theme', 'auto'), auto: lget('auto', true), src: lget('src', 'au'), done: lget('done', {}), skipHash: false };
  var CUR = null;
  var yt = null, ytReady = false, ytLoading = false, pending = null, playing = false;
  var timer = { end: 0, tick: null, vol: null };

  function ser(id) { for (var i = 0; i < SER.length; i++) if (SER[i].id === id) return SER[i]; return null; }
  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function vinfo(sid, i) {
    var v = (window.V321 && window.V321[sid]) || {};
    var id = v.ids && v.ids[i] ? String(v.ids[i]).replace(/^\s+|\s+$/g, '') : '';
    return { id: id, list: v.list || '' };
  }
  function hasVideo(sid, i) { var v = vinfo(sid, i); return !!(v.id || v.list); }
  function hasAudio(sid, i) { var a = window.A321 && window.A321[sid]; return !!(a && a.have && a.have.indexOf(i + 1) >= 0); }
  function audioUrl(sid, i) { return 'audio/' + sid + '-' + pad(i + 1) + '.mp3'; }
  function hasMedia(sid, i) { return hasVideo(sid, i) || hasAudio(sid, i); }
  function useAu(sid, i) { return hasAudio(sid, i) && (S.src !== 'yt' || !hasVideo(sid, i)); }
  function curAu() { return CUR && useAu(CUR.sid, CUR.i); }
  function doneCount(sid) { return (S.done[sid] || []).length; }
  function isDone(sid, i) { return (S.done[sid] || []).indexOf(i) >= 0; }

  function applyLook() {
    var h = document.documentElement;
    if (S.theme === 'auto') h.removeAttribute('data-theme'); else h.setAttribute('data-theme', S.theme);
    h.style.setProperty('--fs', S.font + 'px');
    h.setAttribute('lang', LANG === 'en' ? 'en' : (LANG === 'sc' ? 'zh-Hans' : 'zh-Hant'));
    var dark = S.theme === 'dark' || (S.theme === 'auto' && window.matchMedia && window.matchMedia('(prefers-color-scheme:dark)').matches);
    var m = document.querySelector('meta[name=theme-color]'); if (m) m.setAttribute('content', dark ? '#12161D' : '#0D3988');
    var lb = $('tLang'); if (lb) lb.textContent = LANG === 'tc' ? '繁' : (LANG === 'sc' ? '简' : 'EN');
    var tt = $('ttl'); if (tt) tt.textContent = T('app');
    var bs = { fMinus: 'fMinus', fPlus: 'fPlus', tTheme: 'tTheme', tXz: 'tXz' }, k;
    for (k in bs) { var be = $(k); if (be) be.setAttribute('aria-label', T(bs[k])); }
  }
  function setFont(d) { S.font = Math.max(16, Math.min(28, S.font + d)); lset('font', S.font); applyLook(); place(); }
  function cycleTheme() { var o = ['auto', 'light', 'sepia', 'dark']; S.theme = o[(o.indexOf(S.theme) + 1) % o.length]; lset('theme', S.theme); applyLook(); toast(T({ auto: 'tAuto', light: 'tLight', sepia: 'tSepia', dark: 'tDark' }[S.theme])); }
  function cycleLang() {
    var o = ['tc', 'sc', 'en']; LANG = o[(o.indexOf(LANG) + 1) % 3]; lset('lang', LANG);
    applyLook(); render(); xzRepaint();
    toast({ tc: '語言：繁體中文', sc: '语言：简体中文', en: 'Language: English' }[LANG]);
  }
  function toast(t) { var e = $('toast'); e.textContent = t; e.className = 'toast on'; clearTimeout(toast.t); toast.t = setTimeout(function () { e.className = 'toast'; }, 1800); }

  function loadApi() {
    if (ytLoading || window.YT && window.YT.Player) return;
    ytLoading = true;
    window.onYouTubeIframeAPIReady = function () { makePlayer(); };
    var s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; s.onerror = function () { ytLoading = false; setPwMsg(T('ytFail')); };
    document.head.appendChild(s);
  }
  function makePlayer() {
    if (yt || !(window.YT && window.YT.Player)) return;
    var host = document.createElement('div'); host.id = 'ytp'; $('pw').appendChild(host);
    yt = new window.YT.Player('ytp', {
      width: '100%', height: '100%', host: 'https://www.youtube-nocookie.com',
      playerVars: { playsinline: 1, rel: 0, modestbranding: 1, controls: 1 },
      events: { onReady: function () { ytReady = true; if (pending) { var p = pending; pending = null; loadTrack(p.sid, p.i, p.auto); } }, onStateChange: onYtState, onError: function () { setPwMsg(T('ytBad')); } }
    });
  }
  function onYtState(e) {
    var st = e.data;
    playing = (st === 1 || st === 3);
    if (st === 1) { clearPwMsg(); mediaSession(); }
    if (st === 1 && CUR) {
      var v = vinfo(CUR.sid, CUR.i);
      if (!v.id && v.list) { try { var ix = yt.getPlaylistIndex(); if (ix >= 0 && ix !== CUR.i) { CUR.i = ix; syncRoute(); } } catch (x) { } }
    }
    if (st === 0 && CUR) {
      var v2 = vinfo(CUR.sid, CUR.i);
      markDone(CUR.sid, CUR.i);
      if (v2.id || !v2.list) { if (S.auto) { var s = ser(CUR.sid); if (CUR.i + 1 < s.tracks.length) { loadTrack(CUR.sid, CUR.i + 1, true); syncRoute(); } else toast(T('seriesDone')); } }
    }
    updateTransport();
  }
  function syncRoute() { var h = '#/s/' + CUR.sid + '/' + (CUR.i + 1); if (location.hash !== h) { S.skipHash = true; location.hash = h; } render(); }
  function loadTrack(sid, i, auto) {
    CUR = { sid: sid, i: i };
    var au = $('au');
    if (useAu(sid, i)) {
      if (yt && ytReady) { try { yt.pauseVideo(); } catch (e) { } }
      pending = null;
      if (au.getAttribute('data-k') !== sid + i) { au.setAttribute('data-k', sid + i); au.src = audioUrl(sid, i); }
      if (auto) { var pp = au.play(); if (pp && pp['catch']) pp['catch'](function () { }); }
      updateTransport(); return;
    }
    try { au.pause(); } catch (e) { }
    var v = vinfo(sid, i);
    if (!v.id && !v.list) { if (yt && ytReady) { try { yt.stopVideo(); } catch (e) { } } playing = false; updateTransport(); return; }
    if (!yt) { pending = { sid: sid, i: i, auto: auto }; loadApi(); if (window.YT && window.YT.Player) makePlayer(); return; }
    if (!ytReady) { pending = { sid: sid, i: i, auto: auto }; return; }
    clearPwMsg();
    try {
      if (v.id) { if (auto) yt.loadVideoById(v.id); else yt.cueVideoById(v.id); }
      else { var o = { listType: 'playlist', list: v.list, index: i }; if (auto) yt.loadPlaylist(o); else yt.cuePlaylist(o); }
    } catch (e) { setPwMsg(T('ytNotReady')); }
  }
  function togglePlay() {
    if (!CUR) return;
    if (!hasMedia(CUR.sid, CUR.i)) { toast(T('noVideoToast')); return; }
    if (curAu()) { var a = $('au'); if (a.paused) { var pp = a.play(); if (pp && pp['catch']) pp['catch'](function () { }); } else a.pause(); return; }
    if (!yt || !ytReady) { loadTrack(CUR.sid, CUR.i, true); return; }
    try { var st = yt.getPlayerState(); if (st === 1 || st === 3) yt.pauseVideo(); else yt.playVideo(); } catch (e) { }
  }
  function step(d) {
    if (!CUR) return; var s = ser(CUR.sid), n = CUR.i + d;
    if (n < 0 || n >= s.tracks.length) { toast(T(d > 0 ? 'lastTrack' : 'firstTrack')); return; }
    loadTrack(CUR.sid, n, true); syncRoute();
  }
  function setPwMsg(t) { var e = $('pwmsg'); if (!e) return; e.textContent = t; e.style.display = 'flex'; }
  function clearPwMsg() { var e = $('pwmsg'); if (e) e.style.display = 'none'; }
  function mediaSession() {
    if (!('mediaSession' in navigator) || !CUR) return;
    try {
      var s = ser(CUR.sid);
      navigator.mediaSession.metadata = new window.MediaMetadata({ title: tTitle(s, CUR.i), artist: T('app') + '・' + sName(s), album: sName(s) });
      navigator.mediaSession.setActionHandler('previoustrack', function () { step(-1); });
      navigator.mediaSession.setActionHandler('nexttrack', function () { step(1); });
    } catch (e) { }
  }
  function fmt(t) { t = Math.floor(t || 0); return Math.floor(t / 60) + ':' + pad(t % 60); }
  function initAudio() {
    var a = $('au');
    a.onplay = function () { playing = true; mediaSession(); updateTransport(); };
    a.onpause = function () { playing = false; updateTransport(); };
    a.onerror = function () { if (a.getAttribute('data-k')) toast(T('auErr')); };
    a.ontimeupdate = function () {
      var sk = $('aSeek'); if (!sk || !a.duration) return;
      if (!sk.getAttribute('data-d')) sk.value = Math.round(a.currentTime / a.duration * 1000);
      $('aCur').textContent = fmt(a.currentTime); $('aDur').textContent = fmt(a.duration);
    };
    a.onended = function () {
      playing = false; if (!CUR) return; markDone(CUR.sid, CUR.i);
      if (S.auto) { var s = ser(CUR.sid); if (CUR.i + 1 < s.tracks.length) { loadTrack(CUR.sid, CUR.i + 1, true); syncRoute(); } else toast(T('seriesDone')); }
      updateTransport();
    };
    document.addEventListener('input', function (e) { if (e.target.id === 'aSeek' && a.duration) { a.currentTime = e.target.value / 1000 * a.duration; } }, false);
  }
  function markDone(sid, i) {
    var a = S.done[sid] || []; if (a.indexOf(i) < 0) { a.push(i); S.done[sid] = a; lset('done', S.done); }
  }

  function setTimer(min) {
    clearTimeout(timer.tick); clearInterval(timer.vol);
    if (!min) { timer.end = 0; toast(T('timerOff')); updateTransport(); return; }
    timer.end = Date.now() + min * 60000; toast(T('timerSet', min));
    var loop = function () {
      var left = timer.end - Date.now();
      if (left <= 0) { fadeOut(); return; }
      var el = $('tleft'); if (el) el.textContent = T('minLeft', Math.ceil(left / 60000));
      timer.tick = setTimeout(loop, 15000);
    };
    loop(); updateTransport();
  }
  function fadeOut() {
    timer.end = 0; var A = curAu(), a = $('au'), v = 100;
    if (A) v = a.volume * 100; else { try { v = yt.getVolume(); } catch (e) { } }
    var start = v;
    timer.vol = setInterval(function () {
      v -= start / 20;
      if (v <= 1) { clearInterval(timer.vol); if (A) { a.pause(); a.volume = start / 100; } else { try { yt.pauseVideo(); yt.setVolume(start); } catch (e) { } } updateTransport(); return; }
      if (A) a.volume = Math.max(0, v / 100); else { try { yt.setVolume(v); } catch (e) { } }
    }, 1000);
  }
  function timerMenu() {
    var h = '<div class="sheet" id="tsheet"><div class="sheetbox"><h3>' + esc(T('sleepTitle')) + '</h3><p class="mute">' + esc(T('sleepDesc')) + '</p><div class="chips">';
    var opts = [15, 30, 45, 60, 90]; for (var i = 0; i < opts.length; i++) h += '<button class="chip" data-t="' + opts[i] + '">' + esc(T('minutes', opts[i])) + '</button>';
    h += '<button class="chip off" data-t="0">' + esc(T('cancelTimer')) + '</button></div><button class="btn ghost" id="tclose">' + esc(T('close')) + '</button></div></div>';
    var d = document.createElement('div'); d.innerHTML = h; document.body.appendChild(d.firstChild);
    var sh = $('tsheet');
    sh.onclick = function (e) {
      var t = e.target; if (t === sh || t.id === 'tclose') { document.body.removeChild(sh); return; }
      var m = t.getAttribute && t.getAttribute('data-t'); if (m !== null && m !== undefined) { setTimer(+m); document.body.removeChild(sh); }
    };
  }

  function updateTransport() {
    var b = $('bPlay'); if (b) { b.innerHTML = esc(T(playing ? 'pause' : 'play')); }
    var a = $('bAuto'); if (a) { a.className = 'chip' + (S.auto ? ' on' : ''); a.innerHTML = esc(T(S.auto ? 'autoOn' : 'autoOff')); }
    var t = $('bTimer'); if (t) { t.innerHTML = timer.end ? esc(T('timerOn')) + ' <span id="tleft"></span>' : esc(T('timer')); if (timer.end) { var e = $('tleft'); if (e) e.textContent = T('minLeft', Math.max(1, Math.ceil((timer.end - Date.now()) / 60000))); } }
    renderMini();
  }
  function renderMini() {
    var m = $('mini'), r = route();
    var onTrack = r.v === 'track' && CUR && r.sid === CUR.sid && r.i === CUR.i;
    if (!CUR || !hasMedia(CUR.sid, CUR.i) || onTrack || (!playing && !yt)) { m.className = 'mini'; return; }
    var s = ser(CUR.sid);
    m.className = 'mini on';
    m.innerHTML = '<div class="mi" data-go="#/s/' + CUR.sid + '/' + (CUR.i + 1) + '"><b>' + esc(tTitle(s, CUR.i)) + '</b><span>' + esc(sName(s)) + '・' + esc(T('miniNo', CUR.i + 1)) + '</span></div><button id="mP" aria-label="' + esc(T('miniPP')) + '">' + (playing ? '⏸' : '▶') + '</button><button id="mN" aria-label="' + esc(T('miniNext')) + '">⏭</button>';
  }
  function route() {
    var h = (location.hash || '#/').replace(/^#\/?/, '').split('/');
    if (h[0] === 's' && ser(h[1])) {
      var n = parseInt(h[2], 10);
      if (n >= 1 && n <= ser(h[1]).tracks.length) return { v: 'track', sid: h[1], i: n - 1 };
      return { v: 'series', sid: h[1] };
    }
    return { v: 'home' };
  }
  function today() {
    var all = [], i, j; for (i = 0; i < SER.length; i++) for (j = 0; j < SER[i].tracks.length; j++) all.push({ sid: SER[i].id, i: j });
    var d = new Date(), doy = Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 86400000);
    return all[doy % all.length];
  }
  function viewHome() {
    var t = today(), ts = ser(t.sid), tt = ts.tracks[t.i];
    var h = '<section class="cover"><img src="cover.jpg" alt="' + esc(T('app')) + '" width="900" height="900"><p>' + T('heroSub') + '</p></section>';
    h += '<a class="today" href="#/s/' + t.sid + '/' + (t.i + 1) + '"><small>' + esc(T('today')) + '</small><b>' + esc(tTitle(ts, t.i)) + '</b><span>' + esc(tRef(tt.ref)) + '・' + esc(sName(ts)) + '</span></a>';
    h += '<h2 class="sec">' + esc(T('secSeries')) + '</h2><div class="grid">';
    for (var i = 0; i < SER.length; i++) {
      var s = SER[i];
      h += '<a class="scard" style="--c:' + s.color + '" href="#/s/' + s.id + '"><div class="sc-top"><span class="sc-inst">' + esc(sInst(s)) + '</span><span class="sc-sim">' + esc(sSim(s)) + '</span></div><h3>' + esc(sName(s)) + '</h3><p>' + esc(sIntro(s)) + '</p><div class="sc-bot"><span>' + esc(T('nPieces', s.tracks.length)) + '</span><span>' + esc(T('nDone', doneCount(s.id), s.tracks.length)) + '</span></div></a>';
    }
    h += '</div><p class="foot">' + T('foot') + '</p>';
    return h;
  }
  function viewSeries(r) {
    var s = ser(r.sid), h = '<a class="back" href="#/">' + esc(T('back')) + '</a>';
    h += '<section class="shead" style="--c:' + s.color + '"><small>' + esc(sInst(s)) + '・' + esc(sSim(s)) + '</small><h1>' + esc(sName(s)) + '</h1><p>' + esc(sIntro(s)) + '</p></section>';
    h += '<div class="note"><b>' + esc(T('design')) + '</b>' + (isEN() ? '' : '<p>' + ex(s.motif) + '</p>') + '<p class="mute">' + esc(sScene(s)) + ' ' + esc(sLen(s)) + (isEN() ? '.' : '。') + '</p></div>';
    h += '<button class="btn" id="startAll">' + esc(T('playAll')) + '</button><ol class="tl">';
    for (var i = 0; i < s.tracks.length; i++) {
      var t = s.tracks[i];
      h += '<li><a href="#/s/' + s.id + '/' + (i + 1) + '" data-play="' + i + '"><span class="no">' + (isDone(s.id, i) ? '✓' : pad(i + 1)) + '</span><span class="tt"><b>' + esc(tTitle(s, i)) + '</b><em>' + esc(tRef(t.ref)) + '</em></span><span class="mo">' + esc(tMood(s, i)) + '</span></a></li>';
    }
    return h + '</ol>';
  }
  function viewTrack(r) {
    var s = ser(r.sid), t = s.tracks[r.i], n = s.tracks.length;
    var h = '<a class="back" href="#/s/' + s.id + '">‹ ' + esc(sName(s)) + '</a>';
    h += '<div class="thead" style="--c:' + s.color + '"><small>' + esc(T('trackHead', r.i + 1, n, tKey(t.key))) + '</small><h1>' + esc(tTitle(s, r.i)) + '</h1><span class="mood">' + esc(tMood(s, r.i)) + '</span></div>';
    h += '<div id="slot"></div>';
    h += '<div class="trans"><button class="btn sm ghost" id="bPrev">' + esc(T('prev')) + '</button><button class="btn sm" id="bPlay"></button><button class="btn sm ghost" id="bNext">' + esc(T('next')) + '</button></div>';
    h += '<div class="chips"><button class="chip" id="bAuto"></button><button class="chip" id="bTimer"></button>' + (hasAudio(s.id, r.i) && hasVideo(s.id, r.i) ? '<button class="chip" id="bSrc">' + esc(T(useAu(s.id, r.i) ? 'srcAu' : 'srcYt')) + '</button>' : '') + '</div>';
    if (useAu(s.id, r.i)) h += '<div class="seek"><span id="aCur">0:00</span><input type="range" id="aSeek" min="0" max="1000" value="0" aria-label="seek"><span id="aDur">0:00</span></div>';
    if (!hasMedia(s.id, r.i)) h += '<div class="warn">' + esc(T('noVideo')) + '</div>';
    if (isEN()) h += '<div class="warn">' + esc(T('enNote')) + '</div>';
    h += '<article class="art"><div class="verse"><p>「' + ex(t.verse) + '」</p><cite>' + esc(tRef(t.ref)) + esc(T('cite')) + '</cite></div>';
    h += '<h2>' + esc(T('hThink')) + '</h2><p>' + ex(t.think) + '</p><h2>' + esc(T('h321')) + '</h2><p>' + ex(t.c321) + '</p><h2>' + esc(T('hPractice')) + '</h2><p>' + ex(t.practice) + '</p><h2>' + esc(T('hPray')) + '</h2><p class="pray">' + ex(t.pray) + '</p></article>';
    h += '<div class="acts"><button class="btn" id="bDone">' + esc(T(isDone(s.id, r.i) ? 'undoBtn' : 'doneBtn')) + '</button><button class="btn ghost" id="bAsk">' + esc(T('askXz')) + '</button><button class="btn ghost" id="bShare">' + esc(T('share')) + '</button></div>';
    return h;
  }
  function render() {
    var r = route(), v = $('view'), html;
    if (r.v === 'home') html = viewHome(); else if (r.v === 'series') html = viewSeries(r); else html = viewTrack(r);
    v.innerHTML = html;
    window.scrollTo(0, 0);
    place();
    updateTransport();
    document.title = r.v === 'home' ? T('app') : (r.v === 'series' ? sName(ser(r.sid)) + '・' + T('app') : tTitle(ser(r.sid), r.i) + '・' + T('app'));
  }

  function place() {
    var r = route(), pw = $('pw'), slot = $('slot');
    if (r.v === 'track') {
      if (!CUR || CUR.sid !== r.sid || CUR.i !== r.i) loadTrack(r.sid, r.i, false);
      var has = hasVideo(r.sid, r.i) && !useAu(r.sid, r.i);
      if (has && slot) {
        slot.style.display = 'block';
        var b = slot.getBoundingClientRect();
        pw.className = 'pw big';
        pw.style.left = (b.left + window.pageXOffset) + 'px'; pw.style.top = (b.top + window.pageYOffset) + 'px';
        pw.style.width = b.width + 'px'; pw.style.height = b.height + 'px';
        if (!yt) { loadApi(); if (window.YT && window.YT.Player) makePlayer(); }
        return;
      }
      if (slot) slot.style.display = 'none';
    }
    pw.className = 'pw off'; pw.style.left = pw.style.top = pw.style.width = pw.style.height = '';
  }
  window.addEventListener('resize', place);
  window.addEventListener('load', place);

  /* ---------- 小智 ---------- */
  var XZ = { open: false, busy: false, log: lget('xz', []) };
  function xzSave() { if (XZ.log.length > 24) XZ.log = XZ.log.slice(-24); lset('xz', XZ.log); }
  function xzCtx() {
    var r = route(), s, t;
    if (r.v === 'track') {
      s = ser(r.sid); t = s.tracks[r.i];
      return { chip: tTitle(s, r.i), line: '【讀者正在聽】321音樂靈修「' + s.name + '」第 ' + (r.i + 1) + ' 首〈' + t.title + '〉，經文：' + t.ref + '「' + t.verse + '」（和合本）。調性與情緒：' + t.key + '，' + t.mood + '。靈修短文摘要：' + t.think };
    }
    if (r.v === 'series') { s = ser(r.sid); return { chip: sName(s), line: '【讀者正在看】321音樂靈修「' + s.name + '」系列：' + s.intro }; }
    return null;
  }
  var XZ_TC = '你是「小智」，國度321空中團契的屬靈同伴與聖經陪讀，在「321音樂靈修」App 裡陪讀者默想音樂與經文。以321理念回應：三個基礎（耶穌是我的榜樣、聖經是我的準則、聖靈是我的引導）、兩個核心（讓耶穌作王、讓耶穌得著一切的榮耀）、一個目的（建立屬神的體系）；幫助讀者看見舊人有己、以自己為中心的驕傲，經歷福音使人無己、讓耶穌在裡面活；焦點在耶穌，不在自己、別人或環境。深入淺出、善用比喻、條理清晰、溫暖真誠；引用聖經一律用和合本，不確定的經文不要編造，寧可不引；回答簡明，約 300 字內，除非讀者要求詳細。你是陪讀的小幫手，不是聖靈，也不取代教會的牧養；遇到憂鬱、自傷、受虐或危急的處境，先溫柔關心，鼓勵立刻聯絡身邊可信任的人與當地專業協助。回答格式：用簡短小標題與條列，不用程式碼區塊。\n【禱告的寫法】不要替讀者禱告，也不要寫一篇現成的禱告文讓他背誦；請改寫一小段「引導禱告」，邀請讀者用自己的話向神禱告：直接對讀者說話（用「你」），給 3～4 個溫柔的引導，每一項都以「用你自己的話告訴祂……」這樣的開放邀請作結；只有讀者明確要求寫禱告文時才可以寫。一律用繁體中文回答。';
  var XZ_EN = 'You are “Xiaozhi”, a spiritual companion and Bible reading helper of Kingdom 321 Air Fellowship, accompanying readers in the “321 Music Devotion” app as they meditate on music and Scripture. Respond with the 321 vision: three foundations (Jesus is my example, the Bible is my standard, the Holy Spirit is my guide), two cores (let Jesus reign as King, give Jesus all the glory), one purpose (build a God-centred system). Help readers see the pride of the old self-centred nature and experience how the gospel brings selflessness (無己) so that Jesus lives in them; keep the focus on Jesus, not on self, others or circumstances. Be simple yet deep, warm and sincere, use pictures and metaphors, and stay clear and organised. Quote Scripture from the World English Bible (WEB) with the reference; if you are not sure of the exact wording, paraphrase and say so, and never invent verses. Keep answers concise (about 250 words) unless the reader asks for more. You are a reading helper, not the Holy Spirit, and you do not replace pastoral care; if someone mentions depression, self-harm, abuse or crisis, first respond gently and encourage them to contact someone they trust and local professional help right away. Format: short headings and bullets, no code blocks.\n[How to pray] Do not pray for the reader or write a ready-made prayer to recite. Instead write a short guided prayer inviting the reader to pray in his or her own words: speak directly to the reader (“you”), give 3 to 4 gentle prompts, each ending with an open invitation such as “tell Him in your own words…”. Write a full prayer only if the reader explicitly asks for one. The devotional texts inside the app are in Chinese; when asked, write a short English devotional (verse, reflection, the 321 light, a practice, a guided prayer). Always answer in English.';
  function xzSystem() {
    var s = LANG === 'en' ? XZ_EN : (LANG === 'sc' ? sc(XZ_TC).replace('一律用繁体中文回答', '一律用简体中文回答') : XZ_TC);
    var c = xzCtx(); if (c) s += '\n' + c.line;
    return s;
  }
  function xzMd(s) {
    var t = esc(s).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').split(/\n/), out = '', i, ln, inUl = false;
    for (i = 0; i < t.length; i++) {
      ln = t[i];
      if (/^\s*[-•*]\s+/.test(ln)) { if (!inUl) { out += '<ul>'; inUl = true; } out += '<li>' + ln.replace(/^\s*[-•*]\s+/, '') + '</li>'; continue; }
      if (inUl) { out += '</ul>'; inUl = false; }
      if (/^#{1,6}\s+/.test(ln)) out += '<h4>' + ln.replace(/^#{1,6}\s+/, '') + '</h4>';
      else if (/^&gt;\s?/.test(ln)) out += '<blockquote>' + ln.replace(/^&gt;\s?/, '') + '</blockquote>';
      else if (/^\s*$/.test(ln)) out += '';
      else out += '<p>' + ln + '</p>';
    }
    if (inUl) out += '</ul>';
    return out.replace(/\*([^*\n]+)\*/g, '<i>$1</i>').replace(/\*+/g, '');
  }
  function xzQuick() {
    var r = route(), a = [], i;
    if (r.v === 'track') { if (LANG === 'en') a.push(T('qEn')); for (i = 1; i <= 6; i++) a.push(T('q' + i)); }
    else for (i = 1; i <= 4; i++) a.push(T('qGen' + i));
    return a;
  }
  function xzHtml() {
    var c = xzCtx(), q = xzQuick(), i, m, h = '';
    h += '<div class="xzh"><button class="xzx" id="xzClose" aria-label="' + esc(T('close')) + '">✕</button><div class="xzt"><b>✨ ' + esc(T('xzName')) + '</b><span>' + esc(T('xzSub')) + '</span></div><button class="chip" id="xzClr">' + esc(T('xzClear')) + '</button></div>';
    h += '<div class="xzb" id="xzb">' + (c ? '<div class="xzc">' + esc(T('xzCtxChip', c.chip)) + '</div>' : '');
    h += '<div class="xzm ai"><div class="xzbub">' + esc(T('xzHi')) + '</div></div>';
    for (i = 0; i < XZ.log.length; i++) {
      m = XZ.log[i];
      if (m.r === 'user') h += '<div class="xzm me"><div class="xzbub">' + esc(m.t) + '</div></div>';
      else if (m.wait) h += '<div class="xzm ai"><div class="xzbub mute">' + esc(T('xzThink')) + '</div></div>';
      else h += '<div class="xzm ai"><div class="xzbub' + (m.crisis ? ' crisis' : '') + '">' + (m.crisis ? esc(m.t) : xzMd(m.t)) + '</div></div>';
    }
    h += '<div class="xzq">';
    for (i = 0; i < q.length; i++) h += '<button class="chip" data-xq="' + i + '">' + esc(q[i]) + '</button>';
    h += '</div><p class="xzn">' + esc(T('xzNote')) + '</p></div>';
    h += '<div class="xzf"><textarea id="xzIn" rows="1" placeholder="' + esc(T('xzPh')) + '"></textarea><button class="btn" id="xzSend">' + esc(T('xzSend')) + '</button></div>';
    return h;
  }
  function xzRepaint() {
    var p = $('xzp'); if (!p || !XZ.open) return;
    var keep = $('xzIn') ? $('xzIn').value : '';
    p.innerHTML = xzHtml(); var inp = $('xzIn'); if (inp) { inp.value = keep; bindXzInput(inp); }
    var b = $('xzb'); if (b) b.scrollTop = b.scrollHeight;
  }
  function bindXzInput(inp) { inp.onkeydown = function (e) { if (e.keyCode === 13 && !e.shiftKey) { e.preventDefault(); xzSend(inp.value); } }; }
  function xzOpen(q) {
    var p = $('xzp');
    if (!p) { p = document.createElement('div'); p.id = 'xzp'; p.className = 'xzp'; document.body.appendChild(p); }
    p.style.display = 'flex'; XZ.open = true; xzRepaint();
    if (q) xzSend(q);
  }
  function xzClose() { var p = $('xzp'); if (p) p.style.display = 'none'; XZ.open = false; }
  var CRISIS = /自殺|自杀|想死|不想活|輕生|轻生|自殘|自残|結束生命|结束生命|kill myself|suicid|end my life|self-harm|hurt myself/i;
  function extractReply(d) {
    if (!d) return ''; if (typeof d === 'string') return d; var t = '', i;
    if (d.content && d.content.length) { for (i = 0; i < d.content.length; i++) t += d.content[i].text || ''; if (t) return t; }
    return d.reply || d.text || d.answer || (d.choices && d.choices[0] && d.choices[0].message && d.choices[0].message.content) || '';
  }
  /* st1205：小智回答邊寫邊顯示。Worker 回 text/event-stream 就邊收邊畫；回 JSON（舊 Worker、自備金鑰）就照舊一次顯示 */
  var STREAM_OK = typeof ReadableStream === 'function' && typeof TextDecoder === 'function' && typeof Response !== 'undefined' && 'body' in Response.prototype && typeof AbortController === 'function' && typeof fetch === 'function';
  var XZAC = null;
  try { window.addEventListener('pagehide', function () { try { if (XZAC) XZAC.abort(); } catch (e) { } }); } catch (e) { }
  function xzReadSSE(res, onDelta, idleMs, ac, cb) {
    var rd = res.body.getReader(), dec = new TextDecoder('utf-8'), buf = '', out = '', stop = '', err = '', cut = false, idle = 0;
    function arm() { clearTimeout(idle); idle = setTimeout(function () { try { ac.abort(); } catch (e) { } }, idleMs); }
    function eat(blk) {
      var ls = blk.split(/\r?\n/), i, j;
      for (i = 0; i < ls.length; i++) {
        if (ls[i].indexOf('data:') !== 0) continue;
        try { j = JSON.parse(ls[i].slice(5).replace(/^\s+|\s+$/g, '')); } catch (e) { continue; } if (!j) continue;
        if (j.type === 'content_block_delta' && j.delta && j.delta.type === 'text_delta' && j.delta.text) { out += j.delta.text; if (onDelta) onDelta(out); }
        else if (j.type === 'message_delta' && j.delta && j.delta.stop_reason) stop = j.delta.stop_reason;
        else if (j.type === 'error') err = (j.error && j.error.message) || 'stream error';
      }
    }
    function pump() {
      return rd.read().then(function (x) {
        if (x.done) return; arm(); buf += dec.decode(x.value, { stream: true });
        var k; while ((k = buf.search(/\r?\n\r?\n/)) >= 0) { var blk = buf.slice(0, k); buf = buf.slice(k).replace(/^\r?\n\r?\n/, ''); eat(blk); }
        return pump();
      });
    }
    arm();
    pump().then(function () { if (buf.replace(/\s/g, '')) eat(buf); }, function () { cut = true; }).then(function () { clearTimeout(idle); cb({ out: out, stop: stop, err: err, cut: cut }); });
  }
  function xzPlain(payload, cb) {
    var x = new XMLHttpRequest();
    try { x.open('POST', SVC.xz, true); } catch (e) { cb(0, null); return; }
    x.setRequestHeader('Content-Type', 'application/json'); x.timeout = 75000;
    x.onload = function () { cb(x.status, x.responseText); }; x.onerror = function () { cb(0, null); }; x.ontimeout = function () { cb(-1, null); };
    x.send(JSON.stringify(payload));
  }
  /* 與原本相同的回呼 (status, text)；串流收完後組成一份 JSON 文字，下游流程不變 */
  function xzPost(payload, cb, onDelta) {
    if (!STREAM_OK || !onDelta) { xzPlain(payload, cb); return; }
    var sp = {}, k; for (k in payload) if (payload.hasOwnProperty(k)) sp[k] = payload[k]; sp.stream = true;
    var ac = new AbortController(), tm = setTimeout(function () { try { ac.abort(); } catch (e) { } }, 75000), fin = false;
    XZAC = ac;
    function plain() { if (fin) return; fin = true; clearTimeout(tm); xzPlain(payload, cb); }
    function end(st, t) { if (fin) return; fin = true; clearTimeout(tm); cb(st, t); }
    fetch(SVC.xz, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(sp), signal: ac.signal }).then(function (res) {
      if (!res.ok) { end(res.status, null); return; }
      var ct = (res.headers && res.headers.get && res.headers.get('content-type')) || '';
      if (/text\/event-stream/i.test(ct) && res.body && res.body.getReader) {
        clearTimeout(tm);
        xzReadSSE(res, onDelta, 30000, ac, function (g) {
          if (!g.out) { plain(); return; }
          end(200, JSON.stringify({ content: [{ type: 'text', text: g.out }], stop_reason: (g.cut || g.err) ? 'max_tokens' : (g.stop || 'end_turn') }));
        });
      } else res.text().then(function (t) { end(200, t); }, function () { end(0, null); });
    }, function (e) { if (e && e.name === 'AbortError') end(-1, null); else plain(); });
  }
  var XS = { shown: false, timer: 0, txt: '' };
  /* 第一個字到才整頁重畫一次，之後只更新這一則的內文（約每 100 毫秒一次） */
  function xzStreamPaint(wait, txt) {
    if (XZ.log.indexOf(wait) !== XZ.log.length - 1) return; XS.txt = txt; wait.t = txt;
    if (!XS.shown) {
      XS.shown = true; wait.wait = false; wait.stream = true; xzRepaint();
      setTimeout(function () { var bs = document.querySelectorAll('#xzb .xzm.ai .xzbub'), el = bs[bs.length - 1]; if (el && el.scrollIntoView) try { el.scrollIntoView({ block: 'start' }); } catch (e) { } }, 80);
      return;
    }
    if (XS.timer) return;
    XS.timer = setTimeout(function () { XS.timer = 0; var bs = document.querySelectorAll('#xzb .xzm.ai .xzbub'), el = bs[bs.length - 1]; if (el) el.innerHTML = xzMd(XS.txt); }, 100);
  }
  function xzSend(text) {
    text = String(text || '').replace(/^\s+|\s+$/g, ''); if (!text || XZ.busy) return;
    var inp = $('xzIn'); if (inp) inp.value = '';
    XZ.log.push({ r: 'user', t: text });
    if (CRISIS.test(text)) XZ.log.push({ r: 'ai', t: T('xzCrisis'), crisis: true });
    if (navigator.onLine === false) { XZ.log.push({ r: 'ai', t: T('xzOffline') }); xzSave(); xzRepaint(); return; }
    var wait = { r: 'ai', t: '', wait: true }; XZ.log.push(wait); XZ.busy = true; clearTimeout(XS.timer); XS.shown = false; XS.timer = 0; xzRepaint();
    var msgs = [], i, m;
    for (i = 0; i < XZ.log.length; i++) { m = XZ.log[i]; if (m.wait || m.crisis || !m.t) continue; msgs.push({ role: m.r === 'user' ? 'user' : 'assistant', content: m.t }); }
    msgs = msgs.slice(-10); while (msgs.length && msgs[0].role !== 'user') msgs.shift();
    var payload = { model: SVC.model, max_tokens: 1400, system: xzSystem(), messages: msgs };
    function fin(r, st) {
      clearTimeout(XS.timer); XS.timer = 0; wait.stream = false; wait.wait = false; wait.t = r || (st === -1 ? T('xzFail') : T('xzFail') + (st ? ' (http ' + st + ')' : ''));
      XZ.busy = false; xzSave(); xzRepaint();
    }
    (function attempt(n) {
      xzPost(payload, function (st, txt) {
        var r = '';
        if (st === 200) { try { r = extractReply(JSON.parse(txt)); } catch (e) { r = txt; } }
        if (!r && n < 1) { setTimeout(function () { attempt(n + 1); }, 900); return; }
        fin(r, st);
      }, function (t) { xzStreamPaint(wait, t); });
    })(0);
  }

  document.addEventListener('click', function (e) {
    var el = e.target, id;
    while (el && el !== document) {
      id = el.id;
      if (id === 'bPlay') { togglePlay(); return; }
      if (id === 'bPrev') { step(-1); return; }
      if (id === 'bNext' || id === 'mN') { step(1); return; }
      if (id === 'mP') { togglePlay(); return; }
      if (id === 'bSrc') { var wasP = playing, c0 = CUR; S.src = useAu(c0.sid, c0.i) ? 'yt' : 'au'; lset('src', S.src); try { $('au').pause(); } catch (x) { } $('au').removeAttribute('data-k'); render(); loadTrack(c0.sid, c0.i, wasP); return; }
      if (id === 'bAuto') { S.auto = !S.auto; lset('auto', S.auto); updateTransport(); return; }
      if (id === 'bTimer') { timerMenu(); return; }
      if (id === 'bDone') { var r = route(), a = S.done[r.sid] || [], k = a.indexOf(r.i); if (k >= 0) a.splice(k, 1); else a.push(r.i); S.done[r.sid] = a; lset('done', S.done); render(); toast(T(k >= 0 ? 'cancelled' : 'remembered')); return; }
      if (id === 'bShare') { var u = location.href.split('#')[0] + location.hash, tt = tTitle(ser(route().sid), route().i); if (navigator.share) navigator.share({ title: tt + '・' + T('app'), url: u })['catch'](function () { }); else { try { navigator.clipboard.writeText(u); toast(T('shareLink')); } catch (x) { toast(u); } } return; }
      if (id === 'bAsk' || id === 'tXz') { xzOpen(); return; }
      if (id === 'xzClose') { xzClose(); return; }
      if (id === 'xzClr') { if (window.confirm(T('xzClearAsk'))) { XZ.log = []; xzSave(); xzRepaint(); } return; }
      if (id === 'xzSend') { xzSend($('xzIn') ? $('xzIn').value : ''); return; }
      if (el.getAttribute && el.getAttribute('data-xq') !== null) { var qs = xzQuick(); xzSend(qs[+el.getAttribute('data-xq')]); return; }
      if (id === 'startAll') { var rr = route(); S.auto = true; lset('auto', true); loadTrack(rr.sid, 0, true); location.hash = '#/s/' + rr.sid + '/1'; return; }
      if (id === 'fMinus') { setFont(-1); return; }
      if (id === 'fPlus') { setFont(1); return; }
      if (id === 'tTheme') { cycleTheme(); return; }
      if (id === 'tLang') { cycleLang(); return; }
      if (el.getAttribute && el.getAttribute('data-go')) { location.hash = el.getAttribute('data-go'); return; }
      if (el.getAttribute && el.getAttribute('data-play') !== null && el.tagName === 'A') {
        var rs = route(); var i = +el.getAttribute('data-play'); loadTrack(rs.sid, i, true); return;
      }
      el = el.parentNode;
    }
  }, false);
  window.addEventListener('hashchange', function () { if (S.skipHash) { S.skipHash = false; return; } render(); if (XZ.open) xzRepaint(); });

  function checkUpdate() {
    if (!window.fetch) return;
    fetch('version.json?t=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (j) {
      if (j && j.v && j.v !== APPVER) {
        if (navigator.serviceWorker) navigator.serviceWorker.getRegistration().then(function (g) { if (g) g.update(); });
        if (!playing && !XZ.open && !XZ.busy) { if (!sessionStorage.getItem('m321.reloaded.' + j.v)) { sessionStorage.setItem('m321.reloaded.' + j.v, '1'); location.reload(); } }
        else toast(T('newVer'));
      }
    })['catch'](function () { });
  }
  if ('serviceWorker' in navigator) { navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' })['catch'](function () { }); }
  document.addEventListener('visibilitychange', function () { if (!document.hidden) checkUpdate(); });

  initAudio(); applyLook(); render(); setTimeout(checkUpdate, 3000);
  window.M321APP = { route: route, render: render, S: S, loadTrack: loadTrack, hasVideo: hasVideo, lang: function () { return LANG; }, setLang: function (l) { LANG = l; lset('lang', l); applyLook(); render(); }, xzOpen: xzOpen };
})();
