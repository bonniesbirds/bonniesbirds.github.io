{
const TOTAL = 20, SB = 'https://vkwqmnwdzqfmgeelomek.supabase.co', APIKEY = 'sb_publishable_Q6eMyyhmaQdL9vuozoLlUg_Buc5UAEx';
const VAPID = 'BLdE3fenjYphtBid7J_ST54w1Te9tYxC3o7CCUe0qiK6auUYd2dO-RTigPhL6luTgXTT3P6zc5UfMoGAtzDbNaQ';
const H = {apikey: APIKEY, 'Content-Type': 'application/json'};
const $ = id => document.getElementById(id);
const lget = k => { try { return JSON.parse(localStorage.getItem(k)); } catch(e) { return null; } };
const lset = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch(e) {} };
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const DEMO = !!window.BIRDS_DEMO;
const KEY = DEMO ? 'demo' : (new URLSearchParams(location.search).get('k') || lget('birds.key') || '');
let EDIT = false, VIEWKEY = '', st = {done: 0, dates: {}}, notes = [], busy = false, saving = false, loaded = false;
const SEENK = 'birds.seen.' + KEY, NOTEK = 'birds.note.' + KEY;

/* server, or a stand-in for the practice copy */
const demo = {done: 0, dates: {}, edit: true, notes: [{id: 1, name: 'Sample', note: 'This is what a family note looks like.', at: new Date().toISOString()}]};
async function rpc(fn, body){
  if (DEMO){
    await sleep(120);
    if (fn === 'bird_set'){ demo.done = body.p_done; demo.dates = body.p_dates; }
    if (fn === 'bird_note_add') demo.notes.unshift({id: Date.now(), name: body.p_name, note: body.p_note, at: new Date().toISOString()});
    return JSON.parse(JSON.stringify({edit: demo.edit, view_key: 'demo', done: demo.done, dates: demo.dates, notes: demo.notes}));
  }
  const r = await fetch(SB + '/rest/v1/rpc/' + fn, {method: 'POST', headers: H, body: JSON.stringify({p_key: KEY, ...body})});
  if (!r.ok) throw new Error('http ' + r.status);
  return r.json();
}

const DAYS = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'], MON = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const nice = d => DAYS[d.getDay()] + ', ' + MON[d.getMonth()] + ' ' + d.getDate();
const fmtDay = s => { const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(s || ''); return m ? nice(new Date(+m[1], m[2] - 1, +m[3])) : ''; };
const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const birds = n => n === 1 ? '1 bird' : n + ' birds';

/* tree: four branches, five birds each, filled from the bottom up; number 20 takes the very top */
const ROWS = [424, 314, 204, 104], X = [37, 112, 195, 278, 353];
const qy = (x, y) => { const d = Math.abs(x - 195) / 187, a = 30, t = d; return y + a * (1 - t) * (1 - t) + 2 * 8 * t * (1 - t) - 8 * t * t; };
const POS = [];
ROWS.forEach((y, r) => { const xs = r === 3 ? [37, 112, 278, 353] : X; xs.forEach(x => POS.push([x, x === 195 ? y + 24 : qy(x, y)])); });
POS.push([195, 62]);
function blossom(x, y, k){
  const c = k % 2 ? '#f7a8c0' : '#fff', leaf = k % 3 ? '#5da845' : '#7fc056';
  let o = '';
  [[-30,6,-30],[-20,12,20],[24,10,-20],[32,4,35],[6,14,0]].forEach(q => { o += '<ellipse cx="' + (x + q[0]) + '" cy="' + (y + q[1]) + '" rx="10" ry="5" fill="' + leaf + '" transform="rotate(' + q[2] + ' ' + (x + q[0]) + ' ' + (y + q[1]) + ')"/>'; });
  [[-26,10],[28,10]].forEach(q => { for (let a = 0; a < 5; a++) o += '<circle cx="' + (x + q[0] + 4 * Math.cos(a * 1.257)) + '" cy="' + (y + q[1] + 4 * Math.sin(a * 1.257)) + '" r="3.4" fill="' + c + '"/>'; o += '<circle cx="' + (x + q[0]) + '" cy="' + (y + q[1]) + '" r="2.2" fill="#f2b632"/>'; });
  return o;
}
function drawTree(){
  const bark = '#6e4f3a', dark = '#543a2a';
  let o = '<path d="M-3000 490H-400C-200 470 60 476 195 484C330 476 600 470 800 490H3400V532H-3000Z" fill="#6fae4e"/><path id="snowg" class="fade" d="M-3000 490H-400C-200 470 60 476 195 484C330 476 600 470 800 490H3400V532H-3000Z" fill="#f7fbfd"/>';
  let snow = '', br = '';
  ROWS.forEach((y, r) => { [-1, 1].forEach(s => {
    const a = 195, b = 195 + s * 187, w = 15 - r * 2;
    const c = (off) => 'M' + a + ' ' + (y + 30 + off) + ' Q' + (195 + s * 93) + ' ' + (y + 8 + off) + ' ' + b + ' ' + (y - 8 + off);
    br += '<path d="' + c(w / 2) + ' L' + b + ' ' + (y - 5) + ' Q' + (195 + s * 93) + ' ' + (y + 8 + w + 2) + ' ' + a + ' ' + (y + 30 + w + 12) + 'Z" fill="' + bark + '"/><path d="' + c(3) + '" stroke="' + bark + '" stroke-width="6" fill="none" stroke-linecap="round"/>';
    br += '<path d="M' + (195 + s * 125) + ' ' + (y + 6) + 'q' + s * 16 + ' 14 ' + s * 34 + ' 14" stroke="' + bark + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
    snow += '<path d="' + c(-1) + '" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>';
  }); });
  o += '<path d="M160 496C178 460 176 380 180 300C183 220 188 130 192 62H198C202 130 209 220 212 300C216 380 214 460 234 496C214 488 182 488 160 496Z" fill="' + bark + '"/><path d="M204 62C206 130 205 300 206 380C207 450 212 480 234 496C216 380 214 250 198 62Z" fill="' + dark + '" opacity=".6"/>' + br;
  o += '<g id="snowb" class="fade">' + snow + '</g>';
  o += POS.map((p, i) => '<g class="fade" id="bl' + (i + 1) + '" opacity="0">' + blossom(p[0], p[1], i) + '</g>').join('');
  $('art').innerHTML = o;
}
function render(pop){
  const n = st.done, left = TOTAL - n, fin = left <= 0;
  $('count').textContent = fin ? 'All 20 birds are home!' : n ? n + ' of 20 birds have landed' : '20 birds are on their way';
  $('note').textContent = fin ? 'The whole tree is singing.' : !n ? 'The first one is close.' : left === 1 ? 'One more to go!' : left + ' to go' + (n < 5 ? '' : n < 10 ? '. First branch is full.' : n < 15 ? '. Half the tree is full.' : '. Top branch now.');
  $('warm').style.opacity = n / TOTAL;
  $('snowg').style.opacity = Math.max(0, 1 - n / 9); $('snowb').style.opacity = Math.max(0, 1 - n / 7);
  document.body.style.background = $('below').style.background = 'color-mix(in srgb, #6fae4e ' + Math.min(100, Math.round(n / 9 * 100)) + '%, #f7fbfd)';
  for (let k = 1; k <= TOTAL; k++) $('bl' + k).style.opacity = k <= n ? 1 : 0;
  $('spots').innerHTML = POS.map((p, i) => {
    const k = i + 1, done = k <= n, next = EDIT && k === n + 1;
    const pos = ' style="left:' + (p[0] / 3.9) + '%;top:' + (p[1] / 5.3) + '%"';
    if (done) return '<button class="spot' + (pop && k === n ? ' land' : '') + '" data-k="' + k + '" aria-label="Number ' + k + ', ' + BIRDS[i].n + '"' + pos + '>' + birdSvg(i, p[0] > 200) + '</button>';
    if (next) return '<button class="spot next" data-k="' + k + '" aria-label="Number ' + k + ' is done"' + pos + '><span class="egg">' + k + '</span><em>TAP</em></button>';
    return '<span class="spot todo"' + pos + '><span class="egg">' + k + '</span></span>';
  }).join('');
  $('hint').textContent = fin ? 'Tap any bird to see its day.' : EDIT ? 'Done for the day? Tap the glowing circle and see who lands.' : 'A new bird lands each time Bonnie finishes one.';
  $('share').hidden = !EDIT; $('form').hidden = EDIT;
  paintBell();
}
const noteLi = x => '<li><b>' + esc(x.name) + ', ' + esc(nice(new Date(x.at))) + '</b>' + esc(x.note) + '</li>';
function renderNotes(){
  $('notes').innerHTML = notes.map(noteLi).join('');
  $('none').textContent = notes.length ? '' : EDIT ? 'Notes from your family will show up here.' : 'Be the first to leave one.';
}

async function load(){
  if (busy || saving || document.hidden) return;
  let d;
  try { d = await rpc('bird_get', {}); }
  catch(e) {
    if (!loaded){ $('gate').hidden = false; $('gatemsg').textContent = /http 4/.test(e.message) ? 'That link did not work. Please open the full link you were sent.' : 'Could not connect. Check your internet and open the page again.'; }
    return;
  }
  if (busy || saving) return;
  const first = !loaded; loaded = true;
  $('gate').hidden = true; $('app').hidden = false;
  if (!DEMO) lset('birds.key', KEY);
  EDIT = d.edit; VIEWKEY = d.view_key || '';
  const isNew = JSON.stringify(d.notes) !== JSON.stringify(notes); notes = d.notes;
  if (isNew || first) renderNotes();
  const open = $('veil').classList.contains('on');
  if (EDIT){
    if (first || d.done !== st.done){ st = {done: d.done, dates: d.dates || {}}; render(); }
    if (first) initBell();
    const was = lget(NOTEK) || 0, fresh = notes.filter(x => x.id > was);
    if (fresh.length && !open && !DEMO){
      show('<h2>' + (fresh.length === 1 ? 'A note for you' : fresh.length + ' notes for you') + '</h2><ul class="notes">' + fresh.map(noteLi).join('') + '</ul><button class="btn" data-a="ok">Close</button>');
      lset(NOTEK, notes[0].id);
    }
    return;
  }
  const seen = lget(SEENK);
  if (first){
    st = {done: Number.isInteger(seen) && seen < d.done ? seen : d.done, dates: d.dates || {}}; render(); initBell();
    if (!Number.isInteger(seen)){
      lset(SEENK, d.done);
      if (d.done >= TOTAL) return viewerFinale();
      show('<div class="pic">' + birdSvg(Math.max(0, d.done - 1)) + '</div><h2>Welcome to Bonnie\'s tree</h2><p>' + (d.done ? birds(d.done) + ' landed, ' + (TOTAL - d.done) + ' to go.' : 'It will fill with 20 birds, one for each time she finishes.') + ' You can leave her a note below.' + (bellUseful() ? ' Tap the bell to hear when a new bird lands.' : '') + '</p><button class="btn" data-a="ok">See the tree</button>');
      return;
    }
  }
  if (d.done > st.done) return catchUp(st.done, d);
  if (d.done !== st.done){ st = {done: d.done, dates: d.dates || {}}; render(); }
  lset(SEENK, d.done);
}
async function catchUp(from, d){
  busy = true; hide(); st.dates = d.dates || {};
  await sleep(600);
  for (let k = from + 1; k <= d.done; k++){ st.done = k; render(true); burst(k % 5 ? 40 : 120); await sleep(d.done - from > 6 ? 350 : 950); }
  lset(SEENK, d.done); busy = false;
  if (d.done >= TOTAL) return viewerFinale();
  const n = d.done - from, b = BIRDS[d.done - 1];
  show('<div class="pic">' + birdSvg(d.done - 1) + '</div><h2>' + (n === 1 ? b.n + ' landed!' : n + ' new birds since your last visit!') + '</h2><p>Bonnie has finished ' + d.done + '. ' + (TOTAL - d.done) + ' to go.</p><button class="btn" data-a="write">Send her a note</button><button class="btn alt" data-a="ok">Close</button>');
}
const flock = () => '<div class="flock">' + BIRDS.map((b, i) => birdSvg(i)).join('') + '</div>';
function viewerFinale(){ show(flock() + '<h2>Bonnie did it!</h2><p>All 20 birds are home.</p><button class="btn" data-a="write">Send her a note</button><button class="btn alt" data-a="sing">Hear the tree sing</button><button class="btn alt" data-a="ok">Close</button>'); burst(260); }

/* Bonnie's taps */
const cheers = ['One more behind you.', 'Nicely done, Bonnie.', 'The tree looks better already.', 'You showed up again today.', 'Steady as she goes.', 'Another good day\'s work.'];
const btns = ['Lovely', 'Welcome, little one', 'On to the next', 'See the tree'];
function card(k){
  const b = BIRDS[k - 1], left = TOTAL - k, pic = '<div class="pic">' + birdSvg(k - 1) + '</div>';
  if (!left) return flock() + '<h2>You did it, Bonnie!</h2><p>An indigo bunting took the very top. All 20 birds are home, and the whole tree is in bloom.</p><button class="btn" data-a="sing">Hear the tree sing</button><button class="btn alt" data-a="ok">See my tree</button>';
  const head = k === 5 ? 'Your first branch is full!' : k === 10 ? 'Halfway! Two branches full.' : k === 15 ? 'Three branches full!' : b.n;
  const body = k % 5 === 0 ? 'Say hello to the ' + b.n.replace(/^(.)/, c => c.toLowerCase()) + '. ' + (k === 15 ? 'Only the top is left.' : left + ' to go.') : b.t + '</p><p>' + cheers[k % cheers.length] + ' ' + left + ' to go.';
  return pic + '<h2>' + head + '</h2><p>' + body + '</p><button class="btn" data-a="ok">' + btns[k % btns.length] + '</button>';
}
async function save(prev){
  saving = true;
  try {
    await rpc('bird_set', {p_done: st.done, p_dates: st.dates});
    if (!DEMO && st.done > prev.done) fetch(SB + '/functions/v1/bird-notify', {method: 'POST', headers: H, body: JSON.stringify({key: KEY})}).catch(() => {});
  } catch(e) {
    st = prev; render();
    show('<h2>That did not save</h2><p>Check your internet connection, then tap the circle again.</p><button class="btn" data-a="ok">OK</button>');
  }
  saving = false;
}
const copy = () => JSON.parse(JSON.stringify(st));
$('spots').addEventListener('click', async e => {
  const b = e.target.closest('button'); if (!b || busy || saving) return;
  const k = +b.dataset.k;
  if (k === st.done + 1 && EDIT){
    const prev = copy(); busy = true;
    st.done = k; st.dates[k] = today(); render(true);
    const ok = save(prev); await sleep(calm ? 0 : 1000); await ok; busy = false;
    if (st.done !== k) return;
    show(card(k)); burst(k === TOTAL ? 320 : k % 5 ? 90 : 200);
    return;
  }
  const d = fmtDay(st.dates[k]), x = BIRDS[k - 1];
  show('<div class="pic">' + birdSvg(k - 1) + '</div><h2>' + x.n + '</h2><p>' + x.t + '</p><p>Number ' + k + (d ? ' landed ' + d + '.' : '.') + '</p><button class="btn" data-a="ok">Close</button>' + (EDIT && k === st.done ? '<button class="btn alt" data-a="undo">Tapped by mistake? Undo number ' + k + '</button>' : ''));
});
function show(h){ $('card').innerHTML = h; $('veil').classList.add('on'); $('veil').scrollTop = 0; const b = $('card').querySelector('.btn'); if (b) b.focus({preventScroll: true}); }
function hide(){ $('veil').classList.remove('on'); }
$('veil').addEventListener('click', e => {
  const a = e.target.closest('[data-a]'), w = a && a.dataset.a;
  if (!a){ if (e.target === $('veil')) hide(); return; }
  if (w === 'sing'){ sing(); return; }
  if (w === 'copy'){ navigator.clipboard.writeText(viewUrl()).then(() => { a.textContent = 'Copied!'; }, () => { a.textContent = 'Press and hold the link to copy it'; }); return; }
  hide();
  if (w === 'undo' && !saving){ const prev = copy(); delete st.dates[st.done]; st.done--; render(); save(prev); }
  if (w === 'write'){ $('form').scrollIntoView({behavior: calm ? 'auto' : 'smooth'}); $('who').value ? $('txt').focus({preventScroll: true}) : $('who').focus({preventScroll: true}); }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') hide(); });
const viewUrl = () => location.origin + location.pathname + '?k=' + VIEWKEY;
$('share').addEventListener('click', async () => {
  if (DEMO){ show('<h2>Share with family</h2><p>In the real app, this sends the family link. They can watch and leave notes, but only Bonnie can add birds.</p><button class="btn" data-a="ok">OK</button>'); return; }
  try { if (navigator.share){ await navigator.share({title: "Bonnie's Birds", text: 'Follow along as my tree fills up:', url: viewUrl()}); return; } } catch(e) { if (e.name === 'AbortError') return; }
  show('<h2>Share with family</h2><p>Send this link. They can watch and leave notes, but only you can add birds.</p><p style="overflow-wrap:anywhere">' + esc(viewUrl()) + '</p><button class="btn" data-a="copy">Copy link</button><button class="btn alt" data-a="ok">Close</button>');
});

/* family notes */
$('who').value = lget('birds.name') || '';
$('chips').addEventListener('click', e => { if (e.target.tagName === 'BUTTON') $('txt').value = ($('txt').value.trim() + ' ' + e.target.textContent).trim().slice(0, 280); });
$('form').addEventListener('submit', async e => {
  e.preventDefault();
  const name = $('who').value.trim(), note = $('txt').value.trim(); if (!name || !note) return;
  $('send').disabled = true;
  try {
    const d = await rpc('bird_note_add', {p_name: name, p_note: note});
    lset('birds.name', name); notes = d.notes; renderNotes(); $('txt').value = '';
    show('<h2>Note sent!</h2><p>Bonnie will see it next time she opens her tree.</p><button class="btn" data-a="ok">Close</button>'); burst(50);
  } catch(err) { show('<h2>That did not send</h2><p>Your note is still there. Check your connection and try again.</p><button class="btn" data-a="ok">OK</button>'); }
  $('send').disabled = false;
});

/* alerts */
const IOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const STANDALONE = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const PUSH_OK = 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
let reg = null, bellOn = false;
function bellUseful(){ return !EDIT && !DEMO && st.done < TOTAL && (PUSH_OK || IOS); }
function paintBell(){
  const b = $('bell'); b.hidden = !bellUseful(); b.classList.toggle('on', bellOn);
  b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="#22303c" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 16V11a6 6 0 0 1 12 0v5l1.6 2H4.4z"/><path d="M10 20.5a2.2 2.2 0 0 0 4 0"/></svg>';
  b.setAttribute('aria-label', bellOn ? 'Alerts are on. Tap to turn off' : 'Turn on alerts');
}
async function initBell(){
  if (EDIT || DEMO || !PUSH_OK) return;
  try { await navigator.serviceWorker.register('sw.js'); reg = await navigator.serviceWorker.ready; bellOn = !!(await reg.pushManager.getSubscription()) && Notification.permission === 'granted'; } catch(e) {}
  paintBell();
}
const bytes = b => Uint8Array.from(atob((b + '='.repeat((4 - b.length % 4) % 4)).replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const ok = (h, p) => show('<h2>' + h + '</h2><p>' + p + '</p><button class="btn" data-a="ok">OK</button>');
$('bell').addEventListener('click', async () => {
  if (bellOn){
    try { const s = await reg.pushManager.getSubscription(); if (s){ rpc('bird_unsubscribe', {p_endpoint: s.endpoint}).catch(() => {}); await s.unsubscribe(); } } catch(e) {}
    bellOn = false; paintBell(); return ok('Alerts are off', 'Tap the bell to turn them back on.');
  }
  if (IOS && !STANDALONE) return show('<h2>Alerts on iPhone</h2><p>iPhone only sends alerts to pages saved on your Home Screen.</p><ol class="steps"><li>In Safari, tap the Share button.</li><li>Tap <b>Add to Home Screen</b>, then <b>Add</b>.</li><li>Open <b>Bonnie\'s Birds</b> from your Home Screen and tap the bell.</li></ol><button class="btn" data-a="ok">Got it</button>');
  if (!PUSH_OK || !reg) return ok('No alerts in this browser', 'You can still check the tree anytime with this link.');
  let perm = Notification.permission;
  if (perm === 'default') perm = await Notification.requestPermission();
  if (perm !== 'granted') return ok('Alerts are blocked', 'Turn on notifications for this site in your phone\'s settings, then tap the bell again.');
  try {
    const s = (await reg.pushManager.getSubscription()) || await reg.pushManager.subscribe({userVisibleOnly: true, applicationServerKey: bytes(VAPID)}), j = s.toJSON();
    await rpc('bird_subscribe', {p_endpoint: j.endpoint, p_p256dh: j.keys.p256dh, p_auth: j.keys.auth});
    bellOn = true; paintBell(); ok('Alerts are on!', 'You\'ll hear each time a new bird lands.');
  } catch(e) { ok('Could not turn on alerts', 'Check your connection and tap the bell again.'); }
});

/* birdsong, made in the browser; plays only when asked */
let ac = null;
function sing(){
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume();
    for (let i = 0; i < 26; i++){
      let t = ac.currentTime + .1 + Math.random() * 6; const f = 2000 + Math.random() * 2600, reps = 2 + Math.floor(Math.random() * 4), up = Math.random() > .5 ? 1.35 : .72, len = .07 + Math.random() * .1;
      for (let r = 0; r < reps; r++){
        const o = ac.createOscillator(), g = ac.createGain();
        o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * up, t + len);
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.05, t + .015); g.gain.linearRampToValueAtTime(0, t + len);
        o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len + .02); t += len + .06;
      }
    }
  } catch(e) {}
}

/* petals */
const cv = $('fx'), cx = cv.getContext('2d'), cols = ['#f7a8c0','#ffffff','#ffd154','#7fc056','#2f74ea']; let parts = [];
function burst(n){
  if (calm) return;
  const s = devicePixelRatio; cv.width = innerWidth * s; cv.height = innerHeight * s; const go = !parts.length;
  for (let i = 0; i < n; i++) parts.push({x: Math.random() * cv.width, y: -Math.random() * cv.height * .5, vx: (Math.random() - .5) * 2 * s, vy: (2 + Math.random() * 3) * s, r: (4 + Math.random() * 5) * s, a: Math.random() * 6, c: cols[i % 5]});
  if (go) requestAnimationFrame(tick);
}
function tick(){
  cx.clearRect(0, 0, cv.width, cv.height); parts = parts.filter(p => p.y < cv.height + 30);
  for (const p of parts){ p.x += p.vx + Math.sin(p.a) * 1.2; p.y += p.vy; p.a += .05; cx.fillStyle = p.c; cx.beginPath(); cx.ellipse(p.x, p.y, p.r, p.r * .55, p.a, 0, 7); cx.fill(); }
  if (parts.length) requestAnimationFrame(tick);
}

drawTree();
if (DEMO){
  $('demo').hidden = false;
  $('dview').onclick = () => { if (busy || saving) return; demo.edit = !demo.edit; EDIT = demo.edit; $('dview').textContent = EDIT ? 'See family view' : "See Bonnie's view"; hide(); render(); renderNotes(); };
  $('dreset').onclick = () => { if (busy || saving) return; demo.done = 0; demo.dates = {}; st = {done: 0, dates: {}}; hide(); render(); };
}
if (KEY) load(); else $('gate').hidden = false;
if (!DEMO) setInterval(load, 60000);
document.addEventListener('visibilitychange', () => { if (!document.hidden && KEY && !DEMO) load(); });
}
