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
function birdSvg(i, flip, ghost){
  const s = BIRDS[i], id = 'c' + (++clipN), B = 'M18 62 C22 42 38 32 54 27 C57 11 72 5 83 13 C92 20 91 32 85 42 C83 64 66 78 46 78 C32 78 21 73 18 62Z';
  const p = (d, f, x) => '<path d="' + d + '" fill="' + f + '" ' + (x || '') + '/>', e = (x, y, a, b, f, k) => '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + f + '" ' + (k || '') + '/>';
  const tail = s.tail || s.w;
  let o = '';
  o += p('M50 74V90M60 73V90', 'none', 'stroke="#5b4637" stroke-width="2.6" stroke-linecap="round"');
  o += s.up ? p('M28 62L8 28L18 24L40 54Z', tail) : s.stub ? p('M26 60L10 70L14 77L34 74Z', tail) : s.fork ? p('M28 60L-2 70L10 74L2 84L36 74Z', tail) : p('M28 58L-2 76L5 85L36 75Z', tail);
  if (s.tip) o += p('M5 72L-2 76L5 85L11 82Z', s.tip);
  if (s.crest) o += p('M56 26C56 14 52 6 46 1C60 0 74 3 82 12Z', s.crest);
  const K = {s:'M86 21L96 25L86 29Z', c:'M85 17C92 18 97 22 98 26C93 30 89 32 84 33Z', m:'M86 19L100 25L86 30Z', l:'M86 20L106 25L86 28Z', h:'M87 21L122 23L122 24.5L87 27Z'};
  o += p(K[s.beak], s.bc);
  if (s.beak === 'c') o += p('M85 26L97 26', 'none', 'stroke="rgba(0,0,0,.3)" stroke-width="1.3"');
  o += '<clipPath id="' + id + '"><path d="' + B + '"/></clipPath>' + p(B, s.b) + '<g clip-path="url(#' + id + ')">';
  o += e(66, 62, 27, 30, s.f);
  if (s.low) o += e(46, 80, 30, 13, s.low);
  if (s.h) o += e(74, 21, 21, 17, s.h);
  if (s.hood) o += e(74, 22, 24, 23, s.hood);
  if (s.throat) o += e(83, 40, 13, 10, s.throat);
  if (s.cap) o += p('M50 32C54 24 70 21 94 19L94 0L50 0Z', s.cap);
  if (s.nape) o += e(60, 17, 6, 5, s.nape);
  if (s.stripe) o += p('M58 28L90 23L90 27L60 35Z', s.stripe);
  if (s.brow) o += e(85, 11, 9, 7, s.brow);
  if (s.bib) o += e(84, 37, 11, 8, s.bib);
  if (s.mask) o += e(88, 27, 9, 11, s.mask);
  if (s.mask2) o += p('M64 20L92 20L92 29L70 27Z', s.mask2);
  if (s.collar) o += p('M58 28C64 42 76 46 88 38', 'none', 'stroke="' + s.collar + '" stroke-width="4"');
  if (s.rose) o += p('M70 42L92 42L74 64Z', s.rose);
  if (s.streak) o += p('M66 52l-2 8M74 50l-2 9M62 64l-2 7M71 62l-3 8M79 52l-2 7', 'none', 'stroke="' + s.streak + '" stroke-width="2.4" stroke-linecap="round"');
  o += e(44, 84, 40, 10, 'rgba(20,30,50,.13)') + '</g>';
  o += p('M12 70C20 48 40 38 57 45C60 58 46 71 12 70Z', s.w);
  if (s.bars) o += p('M47 45C50 52 48 59 43 64M38 48C41 54 39 61 35 66', 'none', 'stroke="' + s.bars + '" stroke-width="3" stroke-linecap="round"');
  if (s.spots) o += [[46,50],[38,54],[44,58],[30,59],[36,64],[24,66]].map(q => e(q[0], q[1], 2.3, 1.8, s.spots)).join('');
  if (s.bands) o += p('M46 46l4 12M36 50l4 14M26 57l3 11', 'none', 'stroke="' + s.bands + '" stroke-width="2"');
  if (s.patch) o += e(48, 49, 8, 5.5, s.patch) + p('M42 56C47 57 52 56 55 53', 'none', 'stroke="' + s.patch2 + '" stroke-width="3.4" stroke-linecap="round"');
  if (s.dot) o += e(25, 67, 4, 2, s.dot);
  if (s.ring) o += e(76, 21, 5.2, 5.2, s.ring);
  o += e(76, 21, 4.1, 4.1, '#fff', 'opacity="' + (s.cap || s.hood || s.mask2 || s.b === '#22262b' ? .55 : 0) + '"') + e(76, 21, 3.5, 3.5, '#0e1114') + e(77.3, 19.7, 1.2, 1.2, '#fff');
  const sc = s.small ? 'translate(10 18) scale(.8)' : '';
  return '<svg viewBox="0 0 104 92" aria-hidden="true"><g transform="' + (flip ? 'translate(104 0) scale(-1 1) ' : '') + sc + '">' + o + '</g></svg>';
}
