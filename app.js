import * as pages from './pages.js';
const {rs, BY, item} = pages;
const $ = id => document.getElementById(id), all = (s, root = document) => [...root.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion: reduce)');
const memory = {};
// The cart and reviews stay in the browser. Orders hold a name and address, so they are erased when the tab closes.
const shelf = k => k === 'arkraj-orders' ? sessionStorage : localStorage;
const store = {
  get(k, fallback) { try { return JSON.parse(shelf(k).getItem(k) ?? memory[k] ?? null) ?? fallback; } catch { try { return JSON.parse(memory[k]) ?? fallback; } catch { return fallback; } } },
  set(k, v) { memory[k] = JSON.stringify(v); try { shelf(k).setItem(k, memory[k]); delete memory[k]; } catch {} },
};
try { localStorage.removeItem('arkraj-orders'); } catch {} // from earlier versions

/* Saved cart and test orders, in this browser only. Old or damaged entries are dropped. */
const clean = saved => Object.fromEntries(Object.entries(saved && typeof saved === 'object' ? saved : {}).filter(([k, n]) => item(k) && Number.isInteger(n) && n > 0 && n < 100));
let cart = clean(store.get('arkraj-cart', {}));
const isOrder = o => o && /^ARK-\d{6}$/.test(o.id) && ['name', 'phone', 'address', 'city', 'state', 'pin'].every(k => typeof o[k] === 'string') && Number.isFinite(o.at) && !isNaN(new Date(o.at)) && Object.keys(clean(o.cart)).length;
const loadOrders = () => { const l = store.get('arkraj-orders', []); return (Array.isArray(l) ? l : []).filter(isOrder).map(o => { const cart = clean(o.cart); return {...o, cart, total: pages.sum(cart)}; }); };
let orders = loadOrders();
// Orders that were just placed, or found with the right mobile number. Only these can be opened.
const opened = new Set();

/* Reviews written in this browser */
const isReview = r => r && Number.isInteger(r.stars) && r.stars > 0 && r.stars < 6 && typeof r.name === 'string' && typeof r.text === 'string' && Number.isFinite(r.at);
const reviews = {
  of(slug) { const l = store.get('arkraj-reviews', {})?.[slug]; return Array.isArray(l) ? l.filter(isReview) : []; },
  add(slug, r) { const old = store.get('arkraj-reviews', {}); store.set('arkraj-reviews', {...(old && typeof old === 'object' && !Array.isArray(old) ? old : {}), [slug]: [r, ...this.of(slug)]}); },
};

/* Pages. The homepage stays in the document; every other page is drawn into #view. */
const home = $('view-home'), view = $('view');
let leave = [], fresh = '', first = true;
function page(path, params) {
  const [a, b, ...rest] = path.split('/');
  if (rest.length) return pages.missing();
  switch (a) {
    case 'shop': return pages.shop(b, params) || pages.missing();
    case 'product': return pages.product(b) || pages.missing();
    case 'journal': return pages.journal(b) || pages.missing();
    case 'order': { orders = loadOrders(); const o = orders.find(o => o.id === b), thanks = fresh === b; fresh = ''; return !/^ARK-\d{6}$/.test(b) ? pages.missing() : o && opened.has(b) ? pages.order(o, thanks) : pages.track(orders, b); }
  }
  if (b) return pages.missing();
  if (pages.isPolicy(a)) return pages.policy(a);
  switch (a) {
    case 'find': return pages.find(params);
    case 'sets': return pages.sets();
    case 'cart': return pages.cart(cart);
    case 'checkout': return pages.checkout(cart);
    case 'track': orders = loadOrders(); return pages.track(orders);
    case 'ingredients': return pages.ingredients();
    case 'our-story': return pages.story();
    case 'questions': return pages.faq();
    case 'contact': return pages.contact();
  }
  return pages.missing();
}
let live = false;
// Pages melt into each other where the browser can do it. A product picture travels from its card to its page.
let carried;
addEventListener('click', e => {
  const link = e.target.closest?.('a[href^="#/product/"]'), box = link?.closest('.niche,.card3,.packs li');
  const pic = box?.querySelector('img[src]'), at = pic?.getBoundingClientRect();
  carried = at && at.bottom > 0 && at.top < innerHeight ? pic : null;
}, true);
function route() {
  if (/^#main$/.test(location.hash)) return;
  if (first || still.matches || !document.startViewTransition) return draw();
  const from = carried; carried = null;
  if (from) from.style.viewTransitionName = 'pack';
  let to;
  const change = document.startViewTransition(() => {
    if (from) from.style.viewTransitionName = '';
    draw();
    to = from && view.querySelector('.views .flat');
    if (to) to.style.viewTransitionName = 'pack';
  });
  change.ready.catch(() => {});
  change.finished.finally(() => { if (to) to.style.viewTransitionName = ''; });
}
function draw() {
  let hash = location.hash.replace(/^#\/?/, '');
  if (hash === 'main') return;
  if (hash === 'chandan-face-pack') hash = 'product/chandan-face-pack';
  const [path, query = ''] = hash.split('?');
  leave.forEach(f => f()); leave = [];
  $('cart').open && $('cart').close();
  $('menu').classList.remove('open'); $('menubtn').setAttribute('aria-expanded', 'false');
  const isHome = !path || path === 'home';
  home.hidden = !isHome; view.hidden = isHome;
  if (isHome) { view.replaceChildren(); document.title = 'Arkraj website'; document.body.className = ''; live = false; startHome(); }
  else {
    const p = page(path, new URLSearchParams(query));
    view.innerHTML = pages.sized(p.html); live = p.live;
    document.title = p.title + ' | Arkraj';
    document.body.className = view.querySelector('.banner') ? '' : 'inner';
    const done = p.ready?.(view, {add, place, reviews, orders: () => orders, open: id => { opened.add(id); const to = '#/order/' + id; if (location.hash === to) route(); else location.hash = to; }, front}); if (done) leave.push(done);
    if (p.pack) startProduct(p.pack);
  }
  const section = path.split('/')[0];
  $('fab').hidden = section === 'cart' || section === 'checkout';
  all('#menu a').forEach(a => a.getAttribute('href') === '#/' + section ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  all('.drift', isHome ? home : view).length && drift(isHome ? $('hero') : view.querySelector('.stage,.scenic'));
  motion(isHome ? home : view);
  scrollTo({top: 0, behavior: 'instant'});
  // Move keyboard and screen reader focus to the new page, unless the page already placed it
  if (!first && !view.contains(document.activeElement)) { const h = (isHome ? home : view).querySelector('h1'); h.tabIndex = -1; h.focus({preventScroll: true}); }
  first = false;
}

/* 3D packs. If 3D is not available, the flat picture stays. */
async function stage(box, keys, options) {
  const canvas = box.querySelector('canvas');
  try {
    const {mount} = await import('./pack3d.js');
    if (!canvas.isConnected) return;
    const packs = await mount(canvas, keys, options);
    canvas.classList.add('on'); box.querySelector('.flat').classList.add('off');
    return packs;
  } catch (e) { canvas.hidden = true; box.closest('.views')?.querySelector('.turn')?.remove(); console.warn('3D is not available, showing the picture', e); }
}
let homePacks, homeStarted;
async function startHome() {
  if (homeStarted) return; homeStarted = true;
  homePacks = await stage($('hero'), BANNERS.map(b => b.pack), {ledge: true, day: BANNERS[turn].day});
  $('hint').hidden = !homePacks;
  homePacks?.select(BANNERS[turn].pack); homePacks?.mood(BANNERS[turn].day);
}
// The 3D pack on a product page rests while another picture is in front of it
let productPack, inFront = true;
function front(on) { inFront = on; productPack?.[on ? 'resume' : 'pause'](); }
function startProduct(key) {
  let gone = false;
  inFront = true;
  leave.push(() => { gone = true; productPack?.dispose(); productPack = null; });
  stage(view.querySelector('.stage'), [key]).then(p => { if (gone) p?.dispose(); else { productPack = p; front(inFront); } });
}

/* Homepage hero: two moving banners that take turns, each with its own pack */
const BANNERS = [
  {pack: 'hairoil', day: 1, title: 'Hair oil, for slow mornings.', text: 'Amla, bhringraj, brahmi and five more herbs, to massage in before a wash.', price: '₹150', slug: 'hair-oil', button: 'See the oil'},
  {pack: 'chandan', day: 0, title: 'Chandan, for quiet evenings.', text: 'A sandalwood face pack with ten listed ingredients, made in Indore.', price: '₹35 to ₹80', slug: 'chandan-face-pack', button: 'See the pack'},
];
const hero = $('hero');
let turn = 0, held = false;
function showBanner(i) {
  if (i === turn) return;
  turn = i;
  const b = BANNERS[i], p = BY[b.slug], flat = hero.querySelector('.flat');
  all('[data-set]', hero).forEach(s => s.classList.toggle('on', +s.dataset.set === i));
  all('[data-turn]', hero).forEach(t => t.setAttribute('aria-pressed', +t.dataset.turn === i));
  hero.classList.toggle('day', !!b.day);
  $('h-title').textContent = b.title; $('h-text').textContent = b.text; $('h-price').textContent = b.price;
  $('h-btn').href = '#/product/' + b.slug; $('h-btn').textContent = b.button;
  flat.src = `img/${p.img}.webp`; flat.alt = 'Arkraj ' + p.name;
  hero.querySelector('canvas').setAttribute('aria-label', `Arkraj ${p.name} box in 3D. Drag, or use the left and right arrow keys, to turn it.`);
  if (!still.matches) hero.querySelector('.say').animate([{opacity: 0, translate: '0 10px'}, {opacity: 1, translate: '0 0'}], {duration: 700, easing: 'ease-out', composite: 'add'});
  homePacks?.select(b.pack); homePacks?.mood(b.day);
}
all('[data-turn]', hero).forEach(t => {
  t.onclick = () => showBanner(+t.dataset.turn);
  // The line under the name fills up, then the next banner comes
  t.querySelector('i').onanimationend = () => showBanner((turn + 1) % BANNERS.length);
});
const pause = () => { hero.classList.toggle('held', held); $('hold').innerHTML = pages.icon(held ? 'play' : 'pause'); $('hold').setAttribute('aria-label', held ? 'Play the moving banners' : 'Pause the moving banners'); };
pause();
$('hold').onclick = () => { held = !held; pause(); };
hero.querySelector('canvas').addEventListener('pointerdown', () => { if (!held) { held = true; pause(); } });
// Moving parts rest while their section is off the screen
const rest = new IntersectionObserver(list => list.forEach(e => e.target.classList.toggle('away', !e.isIntersecting)));
[hero, ...all('.trust,.needsec,.deck,.story,.reels,.court,footer')].forEach(s => rest.observe(s));
all('.fall').forEach(box => {
  for (let i = 0; i < 9; i++) {
    const f = document.createElement('i'), r = (a, b) => a + Math.random() * (b - a);
    f.style.cssText = `left:${r(box.closest('.hero') ? 46 : 2, 99)}%;--t:${r(9, 16)}s;--w:${-r(0, 16)}s;--x:${r(-130, 20)}px`;
    box.append(f);
  }
});

/* Motion: layers follow the pointer, lights drift, sections rise in once, wide photographs move slowly */
function drift(box) {
  if (!box || box.dataset.moves) return;
  box.dataset.moves = 1;
  box.addEventListener('pointermove', e => {
    if (still.matches || e.pointerType === 'touch') return;
    const x = e.clientX / innerWidth - .5;
    all('.drift', box).forEach(l => l.style.translate = x * l.dataset.d * 2 + 'px 0');
  });
}
$('promises').innerHTML = pages.promises();
all('.flies').forEach(box => {
  for (let i = 0; i < 16; i++) {
    const f = document.createElement('i'), r = (a, b) => a + Math.random() * (b - a);
    f.style.cssText = `left:${r(4, 96)}%;top:${r(8, 90)}%;--t:${r(5, 11)}s;--w:${-r(0, 9)}s;--x:${r(-60, 60)}px;--y:${r(-90, 10)}px`;
    box.append(f);
  }
});
const seen = new IntersectionObserver(list => list.forEach(e => {
  if (!e.isIntersecting) return;
  seen.unobserve(e.target); e.target.classList.replace('wait', 'rise');
}), {rootMargin: '0px 0px -6% 0px'});
const RISE = '.head,.niche,.pills,.arcade li,.decktop,.deckrow,.story .wrap>*,.voices li,.reelrow a,.door,.asks>*,.how li,.grid .card3,.path>*,.herbs li,.brief>div,.answers details,.duo>*,.pledge li,.thali li,.letters>div,.triad li,.tally li,.grind>*,.folio,.lesson li,.kit,.block .card3';
let slow = [];
const sparks = root => all('.spark', root).forEach(box => { box.innerHTML = Array.from({length: 26}, () => `<i style="left:${Math.random() * 100}%;top:${Math.random() * 46}%;animation-delay:-${Math.random() * 5}s;scale:${.5 + Math.random()}"></i>`).join(''); });
sparks(document);
function motion(root) {
  if (root !== document) sparks(root);
  all('.dawn', root).forEach(s => { rest.observe(s); drift(s); });
  all('.scenic', root).forEach(s => rest.observe(s));
  if (still.matches) return;
  for (const el of all(RISE, root)) {
    if (el.classList.contains('wait') || el.classList.contains('rise')) continue;
    el.style.setProperty('--w', [...el.parentElement.children].indexOf(el) % 5 * .08 + 's');
    el.classList.add('wait'); seen.observe(el);
  }
  slow = all('.story .bg,.banner .bg', root);
  slow.forEach(i => i.style.scale = '1.16');
  glide();
}
let due = 0;
function glide() {
  due = 0;
  for (const i of slow) {
    const r = i.parentElement.getBoundingClientRect();
    if (r.bottom > 0 && r.top < innerHeight) i.style.translate = `0 ${((r.top + r.height / 2) / innerHeight - .5) * -7}%`;
  }
}
addEventListener('scroll', () => { due ||= requestAnimationFrame(glide); }, {passive: true});

/* Homepage ingredients */
const PLANTS = [
  ['Sandalwood. The fragrant heart of the tree, ground to a fine powder.', ['chandan-face-pack', 'haldi-chandan-facial-bomb', 'kumkumadi-face-oil']],
  ['A bitter green leaf found in gardens and courtyards across India.', ['neem-face-pack', 'neem-aloe-vera-face-wash', 'hair-oil', 'shikakai-shampoo']],
  ['Indian gooseberry. A sour green fruit, long used in hair care.', ['hair-oil', 'shikakai-shampoo', 'kesh-herbal-mehndi']],
  ['A thick-leaved plant with a clear, cool gel inside.', ['aloe-vera-gel', 'neem-aloe-vera-face-wash', 'aloe-vera-shampoo', 'aloe-vera-wax']],
];
const tabs = all('.tabs [role=tab]'), plates = all('.gcard:first-child .plates img');
function plant(i, focus) {
  tabs.forEach((t, n) => { t.setAttribute('aria-selected', n === i); t.tabIndex = n === i ? 0 : -1; plates[n].classList.toggle('on', n === i); });
  $('plant').setAttribute('aria-labelledby', 't' + i);
  $('plant-text').textContent = PLANTS[i][0];
  $('plant-used').innerHTML = PLANTS[i][1].map(s => `<li><a href="#/product/${s}"><span><img src="img/${BY[s].img}.webp" alt=""></span>${BY[s].name}</a></li>`).join('');
  if (focus) tabs[i].focus();
}
tabs.forEach((t, i) => {
  t.onclick = () => plant(i);
  t.onkeydown = e => { const d = {ArrowRight: 1, ArrowLeft: -1}[e.key]; if (d) { e.preventDefault(); plant((i + d + tabs.length) % tabs.length, true); } };
});

/* Cart */
function drawCart() {
  const has = Object.keys(cart).length > 0;
  const n = Object.values(cart).reduce((a, b) => a + b, 0), fab = $('fab');
  if (+$('count').textContent !== n && !still.matches) $('fabn').animate([{scale: 1}, {scale: 1.6}, {scale: 1}], {duration: 520, easing: 'cubic-bezier(.3,1.6,.5,1)'});
  $('count').textContent = $('fabn').textContent = n; fab.classList.toggle('full', n > 0);
  fab.setAttribute('aria-label', `Open cart, ${n} ${n === 1 ? 'item' : 'items'}`);
  $('total').textContent = rs(pages.sum(cart));
  $('go').hidden = !has; $('go-wa').href = pages.wa(cart);
  $('lines').innerHTML = has ? pages.sized(pages.lines(cart)) : '<p>Your cart is empty.</p>';
  store.set('arkraj-cart', cart);
}
function add(k, n = 1, quiet) {
  if (!item(k)) return;
  cart[k] = Math.min(99, (cart[k] || 0) + n); drawCart();
  if (!quiet && !$('cart').open) $('cart').showModal();
}
document.addEventListener('click', e => {
  if (e.target.closest('.allaz')) { const az = $('az'), next = az.children[4].querySelector('a'); az.classList.remove('few'); next.focus({preventScroll: true}); return; }
  const many = e.target.closest('[data-all]');
  if (many) { const l = many.dataset.all.split(','); return l.forEach((k, i) => add(k, 1, i < l.length - 1)); }
  const plus = e.target.closest('[data-add]');
  if (plus) return add(plus.dataset.add);
  const b = e.target.closest('[data-k]');
  if (b) {
    const {k, n} = b.dataset, box = b.closest('dialog') || view;
    if (!item(k)) return;
    cart[k] = Math.min(99, (cart[k] || 0) + +n); if (cart[k] < 1) delete cart[k];
    drawCart(); if (live) view.innerHTML = pages.sized(pages.cart(cart).html);
    const same = all('[data-k]:enabled', box).filter(o => o.dataset.k === k);
    (same.find(o => o.dataset.n === n) || same[0] || box.querySelector('#close,h1 ~ p a,a.btn'))?.focus();
    return;
  }
  // A link to the page you are already on still closes the cart and the menu
  const a = e.target.closest('a[href^="#/"]');
  if (a && a.getAttribute('href') === location.hash) route();
});
function place(v) {
  orders = loadOrders();
  let id; do id = 'ARK-' + (100000 + Math.floor(Math.random() * 900000)); while (orders.some(o => o.id === id));
  orders.unshift({...v, id, at: Date.now(), cart, total: pages.sum(cart)});
  store.set('arkraj-orders', orders);
  cart = {}; drawCart(); fresh = id; opened.add(id); location.hash = '#/order/' + id;
}
// Footer: stars above the city, lamps drifting on the river
document.querySelector('.night').innerHTML = Array.from({length: 34}, () => `<i style="left:${Math.random() * 100}%;top:${Math.random() * 62}%;animation-delay:-${Math.random() * 5}s;scale:${.5 + Math.random()}"></i>`).join('');
document.querySelector('.lamps').innerHTML = [0, 1, 2, 3, 4, 5, 6].map(i => `<i style="--t:${70 + i % 3 * 16}s;--w:-${i * 13}s;top:${[6, 38, 14, 52, 2, 30, 46][i]}%;--s:${[1, .7, .85, 1.1, .6, .9, .75][i]}"><img src="img/f-diya.webp" alt="" loading="lazy"></i>`).join('');
$('up').onclick = () => { scrollTo({top: 0, behavior: still.matches ? 'instant' : 'smooth'}); };
$('cartbtn').onclick = $('fab').onclick = () => $('cart').showModal();
$('close').onclick = () => $('cart').close();
$('cart').onclick = e => { if (e.target === $('cart')) $('cart').close(); };
$('menubtn').onclick = () => $('menubtn').setAttribute('aria-expanded', $('menu').classList.toggle('open'));
document.querySelector('.skip').onclick = e => { e.preventDefault(); $('main').focus(); };
addEventListener('storage', e => {
  if (e.key === 'arkraj-orders') orders = loadOrders();
  if (e.key === 'arkraj-cart') { cart = clean(store.get('arkraj-cart', {})); drawCart(); if (live) view.innerHTML = pages.sized(pages.cart(cart).html); } });

/* Homepage parts that come from the product list */
$('best-row').innerHTML = pages.sized(pages.BEST.map((k, i) => pages.niche(BY[k], i)).join(''));
$('concerns').innerHTML = pages.concerns();
all('[data-ic]').forEach(e => e.insertAdjacentHTML(e.dataset.at || 'afterbegin', pages.icon(e.dataset.ic)));
// Rows that slide left and right: best sellers, and the two cards
const slideTo = (r, left) => r.scrollTo({left, behavior: still.matches ? 'instant' : 'smooth'});
all('[data-slide]').forEach(b => b.onclick = () => { const r = $(b.dataset.row); slideTo(r, r.scrollLeft + b.dataset.slide * r.clientWidth * .8); });
const cards = all('#deck-row .gcard'), labels = all('[data-card]');
labels.forEach((b, i) => b.onclick = () => slideTo($('deck-row'), cards[i].offsetLeft - cards[0].offsetLeft));
const edges = () => {
  all('[data-slide]').forEach(b => { const r = $(b.dataset.row); b.disabled = b.dataset.slide < 0 ? r.scrollLeft < 8 : r.scrollLeft > r.scrollWidth - r.clientWidth - 8; });
  const d = $('deck-row'), now = d.scrollLeft > (d.scrollWidth - d.clientWidth) / 2 ? 1 : 0;
  labels.forEach((b, i) => b.setAttribute('aria-pressed', i === now));
};
$('deck-row').addEventListener('scroll', edges, {passive: true});
const rows = new ResizeObserver(edges);
['best-row', 'reel-row'].forEach(id => { $(id).addEventListener('scroll', edges, {passive: true}); rows.observe($(id)); });

plant(0); drawCart();
addEventListener('hashchange', route);
route();
