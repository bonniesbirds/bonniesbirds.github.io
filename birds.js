/* 20 birds, drawn from one shape with each one's own markings. Order runs from winter birds to spring arrivals. */
const BIRDS = [
 {n:'Black-capped chickadee', t:'Stays all winter, no matter how cold it gets.', b:'#87919a', f:'#f4e3c8', w:'#5f6a73', h:'#fff', cap:'#1d2226', bib:'#1d2226', beak:'s', bc:'#1d2226'},
 {n:'Northern cardinal', t:'The females sing too, not just the males.', b:'#cf2a27', f:'#e23b33', w:'#a51d20', crest:'#cf2a27', mask:'#1d1a1a', beak:'c', bc:'#f28a2e'},
 {n:'Downy woodpecker', t:'The smallest woodpecker in North America.', b:'#23272b', f:'#fbf8f0', w:'#23272b', h:'#fff', cap:'#23272b', stripe:'#23272b', nape:'#d8322c', spots:'#fff', beak:'l', bc:'#4b5258'},
 {n:'Dark-eyed junco', t:'Nicknamed the snowbird.', b:'#4e5964', f:'#fbf8f2', w:'#3d4751', hood:'#46505b', beak:'c', bc:'#f0b6a4'},
 {n:'Blue jay', t:'Can carry several acorns at once.', b:'#3f7fd0', f:'#eef1f3', w:'#2d66b8', h:'#f4f6f7', cap:'#3f7fd0', crest:'#3f7fd0', collar:'#1d2530', bars:'#fff', beak:'m', bc:'#1d2530'},
 {n:'White-breasted nuthatch', t:'Walks headfirst down tree trunks.', b:'#6f8ea8', f:'#fdfaf3', w:'#54728c', h:'#fff', cap:'#1e2933', beak:'l', bc:'#333d45', stub:1},
 {n:'Cedar waxwing', t:'Known to pass berries from one bird to the next.', b:'#b08a5d', f:'#f0d982', w:'#7f7a78', h:'#c0966a', crest:'#b08a5d', mask2:'#1d1a1a', tip:'#f5c52d', dot:'#d8322c', beak:'s', bc:'#1d1a1a'},
 {n:'American robin', t:'Often raises two families in a single year.', b:'#5f5a55', f:'#dd6a2c', w:'#4a4642', h:'#35312f', beak:'m', bc:'#f0b23a', ring:'#fff'},
 {n:'Eastern bluebird', t:'Happy to move into a backyard nest box.', b:'#2f74c9', f:'#d9793f', w:'#2360ac', low:'#fff', beak:'s', bc:'#2b2f33'},
 {n:'Red-winged blackbird', t:'One of the first birds back at the marsh each spring.', b:'#22262b', f:'#2b3036', w:'#171a1e', patch:'#dc2f27', patch2:'#f5c443', beak:'m', bc:'#111417'},
 {n:'Tree swallow', t:'Lines its nest with soft feathers.', b:'#1f7f8f', f:'#fffdf8', w:'#35505c', h:'#1f7f8f', throat:'#fffdf8', beak:'s', bc:'#1d2226', fork:1},
 {n:'American goldfinch', t:'Trades its winter coat for bright yellow every spring.', b:'#f6cc1e', f:'#ffdf45', w:'#1f2226', h:'#ffd92e', brow:'#1f2226', bars:'#fff', beak:'c', bc:'#f09a4a'},
 {n:'House finch', t:'Will nest in a hanging flower basket.', b:'#8d7263', f:'#efdcc8', w:'#6b564a', h:'#d4473f', throat:'#dc5a4c', streak:'#8d7263', bars:'#e2cfbd', beak:'c', bc:'#7a6a5f'},
 {n:'Yellow warbler', t:'Its song sounds like "sweet, sweet, sweet."', b:'#d9c52c', f:'#ffe14a', w:'#a99d2b', h:'#ffe14a', streak:'#c2623a', bars:'#fff2a0', beak:'s', bc:'#3b3a2c'},
 {n:'Baltimore oriole', t:'Weaves a hanging nest and loves orange halves.', b:'#1e1e20', f:'#fb8c1e', w:'#1e1e20', hood:'#1e1e20', bars:'#fff', beak:'l', bc:'#6a7680'},
 {n:'Rose-breasted grosbeak', t:'The males take a turn sitting on the eggs.', b:'#1f2124', f:'#fffaf3', w:'#1f2124', hood:'#1f2124', rose:'#d92b4b', bars:'#fff', beak:'c', bc:'#f0e2cc'},
 {n:'Ruby-throated hummingbird', t:'Its wings beat about 50 times a second.', b:'#2f9a5b', f:'#f1f2ea', w:'#5c6a70', h:'#2f9a5b', bib:'#d4224c', beak:'h', bc:'#22272b', small:1},
 {n:'Scarlet tanager', t:'Flies here all the way from South America.', b:'#e0261d', f:'#ee3a2b', w:'#191a1c', tail:'#191a1c', beak:'m', bc:'#cfc3a0'},
 {n:'House wren', t:'A tiny bird with a very big voice.', b:'#8f6644', f:'#e2cba9', w:'#76523a', h:'#9c7250', bands:'#54392a', beak:'l', bc:'#5d4a3a', up:1},
 {n:'Indigo bunting', t:'Finds its way at night by the stars.', b:'#1f4fd0', f:'#2f74ea', w:'#1b3f9d', h:'#2b3fc4', bars:'#5f9bf5', beak:'c', bc:'#aeb6bd'}
];
let clipN = 0;
/* lighten (+) or darken (-) a hex colour */
function tone(c, a){
  let h = c.slice(1); if (h.length === 3) h = h.replace(/./g, '$&$&');
  return '#' + [0, 2, 4].map(i => { const v = parseInt(h.substr(i, 2), 16); return Math.round(a > 0 ? v + (255 - v) * a : v * (1 + a)).toString(16).padStart(2, '0'); }).join('');
}
const cache = {};
function birdSvg(i, flip){
  flip = !!flip; if (cache[i + (flip ? 'f' : '')]) return cache[i + (flip ? 'f' : '')];
  const s = BIRDS[i], id = 'b' + (++clipN);
  /* one continuous outline: round crown, soft nape, full breast, tapering to the tail */
  const B = 'M85 27C85 15 76 8 66 9C56 10 50 17 47 26C43 35 34 41 27 49C20 57 15 64 13 70C21 75 31 79 43 80C59 81 73 74 79 61C84 50 86 38 85 27Z';
  const W = 'M52 41C61 46 62 57 53 64C42 71 24 72 7 76C14 68 22 62 28 54C34 46 42 38 52 41Z';
  const p = (d, f, x) => '<path d="' + d + '" fill="' + f + '" ' + (x || '') + '/>';
  const l = (d, c, w, x) => p(d, 'none', 'stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (x || ''));
  const e = (x, y, a, b, f, k) => '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + f + '" ' + (k || '') + '/>';
  const grad = (n, c, a, b) => '<linearGradient id="' + id + n + '" x1=".35" y1="0" x2=".55" y2="1"><stop offset="0" stop-color="' + tone(c, a) + '"/><stop offset=".5" stop-color="' + c + '"/><stop offset="1" stop-color="' + tone(c, b) + '"/></linearGradient>';
  const u = n => 'url(#' + id + n + ')', soft = 'filter="' + u('s') + '"';
  const tail = s.tail || s.w, leg = '#6b5040';
  let o = '<defs>' + grad('b', s.b, .16, -.14) + grad('f', s.f, .18, -.14) + grad('w', s.w, .2, -.16) + grad('t', tail, .08, -.22) +
    '<filter id="' + id + 's" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="1.1"/></filter><clipPath id="' + id + 'c"><path d="' + B + '"/></clipPath><clipPath id="' + id + 'k"><path d="' + W + '"/></clipPath></defs>';
  /* tail feathers */
  if (s.up) o += p('M24 62C15 52 10 38 11 25C12 21 17 21 19 25C23 37 30 47 38 54Z', u('t')) + l('M15 26C18 40 23 50 30 57', tone(tail, -.3), 1) + l('M12 34l6-2M14 42l7-3M18 49l7-3', tone(tail, -.35), 1.4);
  else if (s.stub) o += p('M28 62C20 66 12 70 7 75C6 79 11 81 16 80C24 79 31 77 38 74Z', u('t'));
  else if (s.fork) o += p('M30 60C20 66 7 70-4 71C2 75 8 75 11 75C7 79 4 83 2 87C14 86 27 80 38 73Z', u('t'));
  else o += p('M30 58C19 65 6 72-3 79C-5 83-2 87 3 86C15 84 28 79 39 73Z', u('t')) + l('M1 82C12 78 22 73 31 67', tone(tail, -.28), 1.1);
  if (s.tip) o += p('M5 73C2 75-1 77-3 79C-5 83-2 87 3 86C6 85 8 85 10 84C10 79 8 76 5 73Z', s.tip);
  /* legs and toes */
  o += l('M49 77C50 81 50 84 49 88M60 76C61 80 61 84 60 88', leg, 2.1) + l('M45 89.5C47 87.5 51 87.5 54 89.5M56 89.5C58 87.5 62 87.5 65 89.5', leg, 2.1);
  /* crest feathers sweep back */
  if (s.crest) o += p('M83 18C78 8 66 1 45-5C48 2 50 9 49 16C48 21 46 25 45 30C58 36 76 30 83 18Z', s.crest) + l('M68 9C62 5 57 2 52 0M62 12C58 8 55 6 51 4', tone(s.crest, -.22), 1);
  /* curved beaks */
  const K = {s:['M83 22C88 22 92 24 95 26.5C91 28 87 29 83 29Z','M84 26C88 26 91 26.3 94 26.5'], c:['M82 18C88 18 93 22 97 27C93 29.5 89 32 82 33Z','M83 26.500C88 25.800 92 26.400 96 27'], m:['M82 21C89 20 95 22 99 26.5C94 28 88 30 82 30Z','M83 26C89 25.5 94 26 98 26.5'], l:['M83 22C89 22 95 24 100 27C95 28 89 29 83 29Z','M84 26C89 26 95 26.5 99 27'], h:['M83 23C96 22 110 22 122 24C110 24.5 96 26 83 28Z','M84 25.5C98 24 110 23.6 121 24']};
  o += p(K[s.beak][0], s.bc) + l(K[s.beak][1], tone(s.bc, s.bc < '#5' ? .35 : -.35), .9);
  /* body and markings, feather-soft edges */
  o += p(B, u('b')) + '<g clip-path="url(#' + id + 'c)"><g ' + soft + '>';
  o += p('M84 36C82 40 72 40 66 45C57 52 50 64 36 74C32 82 50 88 66 82C84 74 92 50 84 36Z', u('f'));
  if (s.low) o += e(40, 80, 27, 9, s.low);
  if (s.h) o += p('M90 2C70-2 48 8 47 27C52 36 62 40 72 41C80 41 88 38 92 34Z', s.h);
  if (s.hood) o += p('M90 2C66-2 46 10 42 32C50 42 62 47 74 47C82 46 88 42 92 36Z', s.hood);
  if (s.throat) o += p('M92 31C84 32 76 33 70 37C72 47 78 53 90 50Z', s.throat);
  if (s.cap) o += p(s.crest ? 'M92 17C82 17 72 16 64 21C58 25 54 30 46 34L42 0L92 0Z' : 'M92 20C84 20 76 19 68 21C60 24 56 32 44 38L42 0L92 0Z', s.cap);
  if (s.stripe) o += p('M90 24C80 23 68 24 54 34C56 37 58 38 60 37C70 31 82 29 90 28Z', s.stripe);
  if (s.nape) o += e(54, 17, 6, 4.5, s.nape, 'transform="rotate(-42 54 17)"');
  if (s.brow) o += p('M92 2C78 2 66 5 63 11C70 15 80 16 92 20Z', s.brow);
  if (s.bib) o += p('M92 30C85 31 79 32 75 35C76 42 82 47 92 45Z', s.bib);
  if (s.mask) o += p('M92 12C85 13 80 15 77 19C75 27 76 37 82 43L92 42Z', s.mask);
  if (s.mask2) o += p('M92 20C82 17 70 17 60 24C68 28 80 30 92 29Z', s.mask2);
  if (s.collar) o += l('M52 30C55 40 65 46 76 42C80 40 83 37 86 33', s.collar, 3.2);
  if (s.rose) o += p('M90 42C82 44 74 45 68 46C70 54 72 60 74 66C80 60 86 54 90 48Z', s.rose);
  if (s.streak) o += l('M66 52c0 3-1 5-2 7M73 50c0 3-1 5-2 7M60 62c0 3-1 5-3 7M68 62c0 3-1 5-3 7M77 52c0 2-1 4-2 6M54 70c-1 2-2 4-4 5', s.streak, 1.9);
  o += '</g>';
  /* breast feather flecks and round shading */
  o += l('M62 56q2.5 2.5 5 0M70 51q2.5 2.5 5 0M69 60q2.5 2.5 5 0M58 66q2.5 2.5 5 0M66 69q2.5 2 5 0M50 73q2.5 2 5 0', tone(s.f, -.28), 1, 'opacity=".45"');
  o += l('M54 20q2 2 4 1M58 14q2 2 4 1M51 29q2 2 4 1M57 32q2 2 4 1', '#fff', .9, 'opacity=".22"');
  o += p('M10 70C28 78 62 80 86 46L92 92L6 92Z', 'rgba(25,30,50,.12)', soft) + e(66, 13, 13, 5, '#fff', 'opacity=".16" ' + soft) + '</g>';
  /* folded wing: coverts over long flight feathers */
  const d = tone(s.w, -.34), lt = tone(s.w, .3);
  o += p(W, 'rgba(20,25,40,.2)', 'transform="translate(.8 2)" ' + soft) + p(W, u('w')) + '<g clip-path="url(#' + id + 'k)">';
  o += l('M10 76C26 71 42 68 55 58M14 72C27 67 41 63 54 53M20 66C30 62 40 58 50 49', d, 1.2, 'opacity=".75"') + l('M12 74.5C27 69.5 41 66 54.5 56M17 69.5C29 65 41 61 52 51.5', lt, .7, 'opacity=".6"');
  if (!s.bars && !s.spots) o += l('M36 49q3 4 6.500 1.500M42.500 47q3 4 6.500 1.500M38 55q3 4 6.500 1.500M45 53q3 4 6.500 1.500', d, 1, 'opacity=".55"');
  if (s.bars) o += l('M50 44C54 48 54 54 50 59', s.bars, 3, soft) + l('M41 47C45 52 44 58 39 63', s.bars, 2.4, soft);
  if (s.spots) o += [[49,48],[43,50],[47,54],[37,55],[42,59],[33,61],[36,65],[27,67],[22,71]].map(q => e(q[0], q[1], 2.1, 1.3, s.spots, 'transform="rotate(-28 ' + q + ')"')).join('');
  if (s.bands) o += l('M50 46c3 3 3 6 1 9M44 48c3 4 3 7 0 11M37 52c3 4 2 7 0 11M30 58c2 3 2 6 0 9M23 65c1 2 1 4 0 6', s.bands, 1.5, 'opacity=".8"');
  if (s.patch) o += e(51, 46, 8, 5.5, s.patch, soft) + l('M43 52C48 55 54 54 58 49', s.patch2, 3, soft);
  if (s.dot) o += e(24, 70, 3.6, 1.6, s.dot, 'transform="rotate(-18 24 70)"');
  o += '</g>';
  /* eye */
  const dark = s.cap && !s.crest || s.hood || s.mask2 || s.b === '#22262b' || i === 7;
  if (s.ring) o += e(75, 22, 4.7, 4.7, 'none', 'stroke="' + s.ring + '" stroke-width="1.3" stroke-dasharray="5 2.400"');
  o += e(75, 22, 4, 4, dark ? '#8b9096' : tone(s.h || s.b, -.3), 'opacity=".55"') + e(75, 22, 3.3, 3.3, '#15100e') + e(76.2, 20.8, 1.1, 1.1, '#fff') + e(74, 23.400, .6, .6, '#fff', 'opacity=".5"');
  const t = (flip ? 'translate(104 0) scale(-1 1) ' : '') + (s.small ? 'translate(12 20) scale(.78)' : '');
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-20 -8 144 102" width="576" height="408"><g' + (t ? ' transform="' + t + '"' : '') + '>' + o + '</g></svg>';
  return cache[i + (flip ? 'f' : '')] = '<img class="bird" alt="" draggable="false" src="data:image/svg+xml,' + encodeURIComponent(svg) + '">';
}
