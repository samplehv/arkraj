// Every page except the homepage. Each function returns {title, html, ready?}.
import DATA from './data.js';
import SIZES from './sizes.js';
// Real sizes on every picture, so nothing jumps while it loads
export const sized = html => html.replace(/<img (?![^>]*\bwidth=")([^>]*?)src="img\/([\w-]+)\.(\w+)"/g, (all, before, name, type) => SIZES[name] ? `<img ${before}src="img/${name}.${type}" width="${SIZES[name][0]}" height="${SIZES[name][1]}"` : all);
export const PRODUCTS = DATA.products, BY = Object.fromEntries(PRODUCTS.map(p => [p.slug, p]));
export const rs = n => '₹' + n.toLocaleString('en-IN');
export const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
export const key = (p, i) => `${p.slug}~${i}`;
export const SHOP = {phones: ['8839555472', '8109776651'], whatsapp: '8839555472', mail: 'grbayurvedindore@gmail.com', address: '80, Gaytri Nagar, Old RTO Road, Indore, Madhya Pradesh'};
const show = n => `+91 ${n.slice(0, 5)} ${n.slice(5)}`;

export const CATS = {
  face: ['Face', 'Packs, washes, scrubs and oils for the face.', 'ph-powder'],
  hair: ['Hair', 'Oils, shampoos and mehndi.', 'ph-hair'],
  soap: ['Soap', 'Glycerine bars for a daily bath.', 'ph-soap'],
  body: ['Body and waxing', 'Lotion, creams, aloe gel and waxes.', 'ph-almond'],
  balms: ['Balms', 'For rubbing in at day’s end.', 'ph-herbs'],
};
// Ingredients that have a photograph: [name, picture, search word, one line]
const PLANTS = [
  ['Sandalwood', 'ph-sandal-sq', 'sandalwood', 'Chandan. The fragrant heart of the tree, ground to a powder.'],
  ['Neem', 'ph-neemleaf', 'neem', 'A bitter green leaf from courtyards across India.'],
  ['Wild turmeric', 'ph-turmeric', 'turmeric', 'Kasturi haldi, a fragrant yellow root.'],
  ['Amla', 'ph-amla-sq', 'amla', 'Indian gooseberry, sour and green.'],
  ['Aloe vera', 'ph-aloe-sq', 'aloe', 'A thick leaf with a clear, cool gel inside.'],
  ['Saffron', 'ph-saffron', 'saffron', 'Kesar. The red threads of a crocus flower.'],
  ['Hibiscus', 'ph-hibiscus', 'hibiscus', 'Gudhal, a garden flower used in hair washes.'],
  ['Honey', 'ph-honey', 'honey', 'Sticky and sweet, it keeps a pack moist.'],
  ['Red lentils', 'ph-lentil', 'lentil', 'Masoor dal, ground to a soft flour.'],
  ['Almond', 'ph-alm', 'almond', 'Badam, as a fine meal or a light oil.'],
  ['Coffee', 'ph-coffee', 'coffee', 'Ground beans, in washes, scrubs and mehndi.'],
  ['Clove', 'ph-clove', 'clove', 'Laung, a warm-smelling bud used in balms.'],
  ['Cinnamon', 'ph-cinnamon', 'cinnamon', 'Dalchini, a sweet and warm bark.'],
];
const NOTE = {
  'Neem bark': 'From the trunk of the neem tree', 'Neem oil': 'Pressed from neem seeds', 'Nutmeg oil': 'Jaiphal, warm and fragrant', 'Neem extract': 'Taken from neem leaves', 'Vitamin E oil': 'A light, clear oil', 'Emulsifying wax': 'Keeps the oil and water mixed', 'Coffee': 'Ground coffee beans', 'Ground walnut shell': 'Akhrot shell, finely ground', 'Aloe vera gel': 'Ghritkumari, cool and clear', 'Aloe vera': 'Ghritkumari, cool and clear',
  'Glycerine soap base': 'The clear bar itself', 'Essential oils': 'For the scent', 'Gold dust': 'A fine golden powder', 'Charcoal powder': 'Fine, black and dry', 'Red wine extract': 'Gives the bar its deep red', 'Almond oil': 'Badam oil, light on the skin', 'Jojoba oil': 'A light oil from a desert seed', 'Olive oil': 'Jaitun oil', 'Sesame seed oil': 'Til oil', 'Sesame oil': 'Til oil', 'Coconut oil': 'Nariyal oil', 'Castor oil': 'Arandi, a thick oil', 'Kalonji (nigella seeds)': 'Small black seeds',
  'Onion extract': 'Pyaaz', 'Rosemary oil': 'For the scent', 'Argan oil': 'From the nut of the argan tree', 'Rajasthani henna leaves': 'Mehndi, for the colour', 'Milk': 'Doodh', 'Sugar': 'The base of the wax', 'Chocolate': 'Cocoa', 'Eucalyptus oil': 'Nilgiri, sharp and fresh', 'Wintergreen oil': 'Sweet and minty', 'Menthol oil': 'From mint, feels cold', 'Gandhak (sulphur) powder': 'A yellow mineral powder',
  'Sandalwood': 'Chandan, the fragrant heartwood', 'Sandalwood powder': 'Chandan, finely ground', 'Sandalwood oil': 'Gives the pack its scent', 'Multani mitti': 'A fine, soft clay', 'Red lentils': 'Masoor, ground to a flour', 'Jau': 'Barley, finely milled',
  'Wild turmeric': 'Kasturi haldi, a fragrant root', 'Neem leaves': 'Dried and powdered', 'Mulethi': 'Liquorice root', 'Lodhra': 'The bark of a small tree', 'Almond': 'Badam, finely ground', 'Bentonite clay': 'A clay that swells in water', 'Manjistha': 'A red climbing root',
  'Amla': 'Indian gooseberry', 'Bhringraj': 'A small daisy-like herb', 'Brahmi': 'A creeping marsh herb', 'Fenugreek seeds': 'Methi dana', 'Methi dana': 'Fenugreek seeds', 'Mehndi leaves': 'Henna', 'Moringa leaves': 'Drumstick tree leaves', 'Moringa': 'The drumstick tree', 'Vetiver root': 'Khus, a cooling grass root', 'Vetiver': 'Khus, a cooling grass root',
  'Shikakai': 'A pod that foams in water', 'Reetha': 'Soap nut', 'Curry leaves': 'Kadi patta', 'Hibiscus flower': 'Gudhal', 'Glycerine': 'Keeps skin from drying out', 'Vegetable glycerine': 'Keeps hair from drying out', 'Saffron': 'Kesar', 'Nagkesar': 'A fragrant flower bud', 'Orange peel': 'Dried and ground', 'Vacha': 'Sweet flag root',
  'Kapoor kachri': 'A fragrant ginger root', 'Jatamansi': 'A mountain root with a deep scent', 'Ashwagandha': 'A root long used in Ayurveda', 'Carom seeds': 'Ajwain', 'Camphor': 'Kapoor', 'Anantamool': 'Indian sarsaparilla', 'Palash flower': 'Flame of the forest', 'Kamal kesar': 'Lotus stamens', 'Neelkamal flower': 'Blue water lily', 'Shea butter': 'A soft butter from a nut', 'Honey': 'Shahad', 'Rice water': 'The starchy water from soaked rice', 'Aloe vera juice': 'Ghritkumari', 'Beeswax': 'Holds the wax together', 'Clove oil': 'Laung', 'Cinnamon oil': 'Dalchini', 'Clove': 'Laung', 'Cinnamon': 'Dalchini', 'Rosary pea': 'Gunja', 'Mustard oil': 'Sarson',
};
const STEPS = {
  pack: [['Mix', '<span id="mix">Stir the powder with a little water or rose water until it is smooth.</span>'], ['Rest', 'Spread over your face and neck. Leave for 15 to 20 minutes.'], ['Rinse', 'Wash off with water and pat dry.']],
  paste: [['Spread', 'Smooth an even layer over your face and neck.'], ['Rest', 'Leave for 15 to 20 minutes.'], ['Rinse', 'Wash off with water and pat dry.']],
  wash: [['Lather', 'Work a small amount into a lather on a wet face.'], ['Massage', 'Move gently in circles for 30 seconds.'], ['Rinse', 'Wash off, pat dry, then use a moisturiser.']],
  scrub: [['Spread', 'Smooth it over your face and neck.'], ['Massage', 'Move in gentle circles for up to 5 minutes. Do not rub over pimples.'], ['Rinse', 'Wash off with cold water.']],
  bomb: [['Rub', 'Rub one piece over a wet face for 5 minutes.'], ['Lather', 'Work up a lather in circles for 5 more minutes.'], ['Rinse', 'Wash off and pat dry. Use twice a week.']],
  faceoil: [['Warm', 'Warm a few drops between your fingers at night.'], ['Massage', 'Smooth over your face and neck with gentle strokes.'], ['Leave', 'Leave it on overnight.']],
  hairoil: [['Pour', 'Take about 2 tablespoons of oil.'], ['Massage', 'Work it into your scalp, then from root to tip.'], ['Wait', 'Leave for 30 minutes or overnight, then shampoo.']],
  shampoo: [['Wet', 'Wet your hair well and smooth in the shampoo.'], ['Massage', 'Work gently into a lather.'], ['Rinse', 'Rinse thoroughly. Repeat if you need to.']],
  painoil: [['Pour', 'Take 8 to 10 ml in your palm.'], ['Massage', 'Rub in gently until it sinks into the skin.'], ['Take care', 'Keep it away from cuts and wounds.']],
  set: [['Wash', 'Massage in the Kesar Milk Face Wash, then rinse.'], ['Mix', 'Stir the Chandan Face Pack with water, rose water or raw milk.'], ['Rest', 'Leave it on for 15 to 20 minutes, then rinse.']],
};
const PLAIN = {
  soap: [['Wet', 'Wet your skin and the soap.'], ['Lather', 'Rub gently until it foams.'], ['Rinse', 'Wash off with water. Keep the bar dry.']],
  cream: [['Clean', 'Start with clean, dry skin.'], ['Smooth', 'Take a little and spread it gently.'], ['Leave', 'Let it sink in. Do not wash it off.']],
  gel: [['Clean', 'Start with clean skin or damp hair.'], ['Smooth', 'Take a little and spread it gently.'], ['Leave', 'Let it dry by itself.']],
  balm: [['Take', 'Take a little on your fingertip.'], ['Rub', 'Rub it in gently where you feel tired.'], ['Wash', 'Wash your hands. Keep it away from your eyes.']],
};
const CARE = [['Read', 'Follow the directions printed on the pack.'], ['Test', 'Try a little on your inner arm, and wait a day.'], ['Take care', 'Stop, and wash it off, if your skin stings.']];
const WHERE = {pack: 'Face and neck', paste: 'Face and neck', wash: 'Face', scrub: 'Face and neck', bomb: 'Face', faceoil: 'Face and neck', hairoil: 'Scalp and hair', shampoo: 'Scalp and hair', mehndi: 'Hair', painoil: 'Body', balm: 'Shoulders and back', ointment: 'Body, not the face', wax: 'Body hair', soap: 'Body', cream: 'Skin', gel: 'Face, body and hair', kit: 'Face', set: 'Face and neck'};
// The three quotes on the arkraj.com homepage, whole. They are about the brand; `on` marks the one about hair oil.
const VOICES = [
  {who: 'Priya Sharma', text: 'Arkraj Ayurved’s products have transformed my hair! I love their natural approach and the visible results.'},
  {who: 'Rohan Malviya', text: 'I’ve been using Arkraj Ayurved products for a few months, and I’m amazed by the results. My skin feels radiant, and my hair is healthier. The natural ingredients make all the difference. Highly recommended for anyone seeking safe and effective beauty solutions!'},
  {who: 'Anjali Tejwani', on: 'hairoil', text: 'The best Ayurvedic hair oil I’ve ever used! Highly recommended for anyone looking for pure and effective products.'},
];
// The painted lake: the product sits on a swing, and each step moves the sky from morning to evening to night
const garden = p => `<div class="air"><i class="hue"></i><i class="hue"></i><i class="hue"></i><span class="spark"></span><i class="orb"></i>
  <span class="drift" data-d="-2"><img class="" src="img/s1-far.webp" alt="" loading="lazy" style="left:27.69%;top:44.98%;width:72.31%"></span><span class="drift" data-d="0"><img class="water" src="img/s1-ripple.webp" alt="" loading="lazy" style="left:46.22%;top:65.05%;width:53.78%"></span><span class="drift" data-d="2"><img class="" src="img/s1-tree.webp" alt="" loading="lazy" style="left:21.96%;top:0.0%;width:78.04%"></span><span class="drift" data-d="2"><img class="preen" src="img/s1-peacock.webp" alt="" loading="lazy" style="left:78.12%;top:1.85%;width:9.85%"></span><span class="drift" data-d="5"><img class="floats" src="img/s1-lotus.webp" alt="" loading="lazy" style="left:33.33%;top:81.48%;width:66.67%"></span><i class="shade"></i><i class="glow" style="left:55.97%;top:31%"></i><i class="glow" style="left:52.2%;top:25%;animation-delay:-1.4s"></i>
  <button type="button" class="jhoola" aria-label="Push the swing"><img src="img/s1-swing.webp" alt="" loading="lazy" style="left:60.11%;top:15.74%;width:18.66%"><img class="hold" src="img/${p.img}.webp" alt="" loading="lazy"></button></div>`;

// Line icons, drawn on a 24 by 24 grid
const I = {
  leaf: '<path d="M5 19C4 10 9 4 20 4c0 10-5 16-13 14M5 21c1-5 4-9 9-11"/>', list: '<path d="M7 3h7l4 4v14H7zM14 3v4h4M10 12h5M10 16h5"/>', back: '<path d="M4 9h11a5 5 0 010 10H9M4 9l4-4M4 9l4 4"/>',
  pin: '<path d="M12 21c5-6 7-9 7-12a7 7 0 10-14 0c0 3 2 6 7 12z"/><circle cx="12" cy="9" r="2.5"/>', truck: '<path d="M2 6h12v10H2zM14 10h4l4 3v3h-8z"/><circle cx="6.5" cy="17.5" r="2"/><circle cx="17.5" cy="17.5" r="2"/>',
  lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>', people: '<circle cx="8.5" cy="8" r="3"/><circle cx="16.5" cy="9" r="2.5"/><path d="M3 20c0-4 2-6 5.500-6s5.5 2 5.5 6M15 14c4 0 6 2 6 5"/>',
  phone: '<path d="M6 3l3 1 1 4-2 2c1 3 3 5 6 6l2-2 4 1 1 3c-1 2-3 3-5 3C10 20 4 14 3 8c0-2 1-4 3-5z"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', drop: '<path d="M12 3c4 5 6 8 6 11a6 6 0 01-12 0c0-3 2-6 6-11z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>', snow: '<path d="M12 2v20M3.5 7l17 10M20.5 7l-17 10M9 3l3 3 3-3M9 21l3-3 3 3"/>', hair: '<path d="M5 3c4 4-2 8 2 12 2 2 1 4 0 6M12 3c4 4-2 8 2 12 2 2 1 4 0 6M19 3c3 5-1 8 0 12"/>',
  hand: '<path d="M8 12V5a1.5 1.5 0 013 0v6-8a1.5 1.5 0 013 0v8-6a1.5 1.5 0 013 0v9c0 4-2 7-6 7s-5-2-7-5l-2-4c1-1 3-1 4 1z"/>', bowl: '<path d="M3 11h18c0 5-3 9-9 9s-9-4-9-9zM14 11l5-8"/>', flask: '<path d="M9 3h6M10 3v6l-5 9c-1 2 0 3 2 3h10c2 0 3-1 2-3l-5-9V3M8 15h8"/>',
  pc: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M9 20h6M12 16v4"/>', mobile: '<rect x="7" y="2.5" width="10" height="19" rx="2.500"/><path d="M11 18.500h2"/>',
  pause: '<path d="M9 6v12M15 6v12"/>', play: '<path d="M8 5l11 7-11 7z"/>',
  chat: '<path d="M4 20l1.300-4A8.500 8.500 0 1112 20.500c-1.500 0-2.900-.4-4.100-1z"/><path d="M9 8.500c-.6 2.900 3.300 7 6.300 6.500l.7-1.700-2-1-1 .9c-1.100-.5-1.900-1.300-2.300-2.300l.9-1-.9-2z"/>', gift: '<path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7C9 7 7 6 7 4.500S10 3 12 7c2-4 5-4 5-2.500S15 7 12 7"/>', quiz: '<circle cx="12" cy="12" r="9"/><path d="M9.500 9.500c0-3.500 5.200-3 5 0-.1 2-2.500 2-2.500 4M12 16.600v.1"/>',
  insta: '<rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.6"/><path d="M16.6 7.4h.01"/>', fb: '<path d="M14 21v-8h3l.5-3.500H14V7.500c0-1 .5-1.800 2-1.800h1.500V3c-3.800-.6-6.500.7-6.500 4v2.500H8V13h3v8"/>',
  star: '<path d="M12 3l2.800 5.800 6.200.900-4.5 4.400 1.100 6.300L12 17.400l-5.600 3 1.100-6.300L3 9.700l6.200-.900z"/>', bag: '<path d="M5 8h14l1 13H4zM9 8V6a3 3 0 016 0v2"/>', search: '<circle cx="11" cy="11" r="7"/><path d="M16 16l5 5"/>', arrow: '<path d="M4 12h16M14 6l6 6-6 6"/>', mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 7 9-7"/>', face: '<circle cx="12" cy="12" r="9"/><path d="M8.5 10v.500M15.5 10v.500M8 14c2 3 6 3 8 0"/>', bolt: '<path d="M13 2L5 13h6l-1 9 9-12h-7z"/>',
};
export const icon = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;

// The order of the "popularity" sort on arkraj.com, read on 25 December 2026
export const BEST = ['kumkumadi-soap', 'kesar-milk-face-wash', 'ointment', 'aloe-vera-shampoo', 'hair-oil', 'green-balm', 'kalonji-hair-oil', 'cold-cream'];
export const CONCERNS = {
  oily: ['Oily skin', 'drop', ['neem-face-pack', 'neem-aloe-vera-face-wash', 'anti-acne-cream', 'charcoal-soap', 'charcoal-facial-bomb', 'neem-aloe-vera-soap', 'coffee-face-wash']],
  dry: ['Dry skin', 'leaf', ['aloe-vera-gel', 'kesar-milk-face-wash', 'moisturising-lotion', 'cold-cream', 'kumkumadi-face-oil', 'aloe-vera-scrub']],
  winter: ['Winter care', 'snow', ['cold-cream', 'moisturising-lotion', 'kumkumadi-face-oil', 'kalonji-hair-oil']],
  facial: ['A facial at home', 'face', ['chandan-face-pack', 'facial-kit', 'gold-facial-bomb', 'haldi-chandan-facial-bomb', 'charcoal-facial-bomb', 'kesar-milk-and-chandan-set']],
  hair: ['Dry hair', 'hair', ['hair-oil', 'kalonji-hair-oil', 'onion-hair-oil', 'aloe-vera-shampoo']],
  grey: ['Grey hair', 'bowl', ['kesh-herbal-mehndi']],
  tired: ['Tired muscles', 'hand', ['pain-relief-oil', 'red-balm', 'green-balm']],
  wax: ['Waxing at home', 'sun', ['cream-wax', 'honey-wax', 'chocolate-wax', 'aloe-vera-wax']],
};
export const concerns = (on = '') => `<div class="pills" role="group" aria-label="Shop by concern">${Object.entries(CONCERNS).map(([k, [n, i]]) => `<a href="#/shop?for=${k}"${k === on ? ' aria-current="page"' : ''}>${icon(i)}${n}</a>`).join('')}</div>`;
const PROMISES = [['palace', 'Made in Indore', 'By GRB Ayurved'], ['scroll', 'Nothing hidden', 'Every ingredient on the page'], ['parcel', '5-day returns', 'From the day it arrives'], ['elephant', 'Across India', 'Delivered to your door'], ['chest', 'Safe payment', 'Through PhonePe']];
// The same promises on a product page, said for that product
const pledge = p => `<section class="block" id="trust"><div class="wrap"><div class="pledge dark"><h2>Shop with an easy mind</h2><ul>${[
  ['palace', 'Made in Indore', 'By GRB Ayurved, Madhya Pradesh'],
  p.ing || p.set ? ['scroll', 'Nothing hidden', p.set ? 'Ingredients are on each product’s page' : 'The ingredients are on this page'] : ['scroll', 'Read the pack', 'The ingredients are printed on it'],
  ['parcel', '5-day returns', 'From the day it arrives'], ['elephant', 'Across India', 'Delivered to your door'], ['chest', 'Safe payment', 'Through PhonePe'],
].map(([k, a, b]) => `<li><i><img src="img/tr-${k}.webp" alt="" loading="lazy"></i><span><b>${a}</b><span>${b}</span></span></li>`).join('')}
  <li><i>${icon('phone')}</i><span><b>A person to ask</b><a href="tel:+91${SHOP.phones[0]}">${show(SHOP.phones[0])}</a></span></li></ul></div></div></section>`;
export const promises = () => `<span class="flies" aria-hidden="true"></span><div class="wrap"><h2 id="trust-h">What you can count on</h2></div>
  <ul class="arcade" tabindex="0" aria-labelledby="trust-h">${PROMISES.map(([k, a, b], i) => `<li><span class="bay"><img src="img/t-wall${i}.webp" alt="" loading="lazy"><i></i><img class="thing" src="img/t-${k}.webp" alt="" loading="lazy"></span><b>${a}</b><span>${b}</span></li>`).join('')}</ul>`;
// A product standing in a lamplit arch
export const niche = (p, i) => `<article class="niche${i % 2 ? ' flip' : ''}"><a class="pic" href="#/product/${p.slug}" tabindex="-1" aria-hidden="true"><i class="back"></i><img src="img/${p.img}.webp" alt="" loading="lazy"><i class="front"></i></a>
  <h3><a href="#/product/${p.slug}">${p.name}</a></h3><p>${p.line}</p><div class="act"><span class="price">${range(p)}</span>${buy(p)}</div></article>`;

const range = p => p.sizes.length > 1 ? `${rs(p.sizes[0][1])} to ${rs(p.sizes.at(-1)[1])}` : rs(p.sizes[0][1]);
const saving = ([, now, was]) => was > now ? `<s aria-label="Before ${rs(was)}">${rs(was)}</s>` : '';

const buy = p => p.sizes.length > 1 ? `<a class="mini" href="#/product/${p.slug}" aria-label="Choose size, ${p.name}">Choose size</a>` : `<button class="mini" data-add="${key(p, 0)}" aria-label="Add ${p.name} to cart">${icon('bag')}Add</button>`;
export const card = p => `<article class="card3"><a class="pic" href="#/product/${p.slug}" tabindex="-1" aria-hidden="true">${BEST.includes(p.slug) ? '<em>Best seller</em>' : ''}<img src="img/${p.img}.webp" alt="" loading="lazy"></a>
  <h3><a href="#/product/${p.slug}">${p.name}</a></h3><p>${p.line}</p><div class="act"><span class="price">${range(p)}</span>${buy(p)}</div></article>`;
const banner = (title, text, img, extra = '') => `<section class="banner dark"><img class="bg" src="img/${img}.webp" alt=""><div class="wrap"><h1>${title}</h1><p class="lede">${text}</p>${extra}</div></section>`;
// Painted page tops. The layers sit on the same grid as the other painted scenes.
const layer = (n, l, t, w, d, c = '') => `<span class="drift" data-d="${d}"><img class="${c}" src="img/${n}.webp" alt="" style="left:${l}%;top:${t}%;width:${w}%"></span>`;
const SCENES = {
  garden: `<i class="orb2"></i>${layer('s1-far', 27.69, 44.98, 72.31, -2)}${layer('s1-ripple', 46.22, 65.05, 53.78, 0, 'water')}${layer('s1-tree', 21.96, 0, 78.04, 2)}${layer('s1-peacock', 78.12, 1.85, 9.85, 2, 'preen')}`,
  sunset: `${layer('s1-far', 27.69, 34, 72.31, -2)}<i class="dusk"></i><i class="orb2"></i>`,
  lamplit: `${layer('b-e-back', 0, 0, 100, -3)}${layer('b-e-lamp', 61.33, 12.04, 16.23, -3, 'swing')}${layer('b-e-parrot', 43.4, 31.4, 5.6, -3, 'perch')}${layer('b-e-props', 56, 59, 27, -3)}<i class="glow" style="left:66%;top:34%"></i>`,
};
const FRONT = {
  garden: '<img class="pond floats" src="img/s1-lotus.webp" alt="">',
  sunset: '<svg class="road" viewBox="0 0 1440 150" preserveAspectRatio="none"><path fill="#7d4a22" d="M0 70C260 20 520 40 800 62S1260 30 1440 52V150H0Z"/><path fill="#4b2813" d="M0 104C300 70 620 92 900 100S1300 74 1440 92V150H0Z"/></svg><span class="caravan"><img src="img/s2-camel.webp" alt=""><img src="img/tr-elephant.webp" alt=""></span>',
  lamplit: '',
};
const scenic = (kind, title, text) => `<section class="scenic ${kind}${kind === 'lamplit' ? ' dark' : ''}"><div class="paint" aria-hidden="true">${SCENES[kind]}</div>${FRONT[kind]}<div class="wrap"><h1>${title}</h1><p class="lede">${text}</p></div></section>`;
const qa = (a, b) => `<details><summary>${a}</summary><p>${b}</p></details>`;

/* Ordering on WhatsApp: opens a message with the products filled in. The customer presses send. */
export const wa = c => `https://wa.me/91${SHOP.whatsapp}?text=` + encodeURIComponent(`Hello Arkraj, I would like to order:\n\n${Object.entries(c).map(([k, n]) => `${n} x ${item(k).name} (${rs(item(k).price * n)})`).join('\n')}\n\nProducts total: ${rs(sum(c))}\nPlease tell me the delivery charge.`);
const waBtn = (id, c = '', label = 'Order on WhatsApp') => `<a class="btn wa" id="${id}" href="https://wa.me/91${SHOP.whatsapp}" target="_blank" rel="noopener">${icon('chat')}${label}</a>`;
/* Find my product: every answer is a link, so the back button works. The last step is a list of products. */
const YES = 'A minute a day', WEEK = 'Twenty minutes now and then';
const QUIZ = ['What would you like to care for?', [
  ['Face', 'p-chandan', ['How does your skin usually feel?', [
    ['Oily', 's-neem-aloe-vera-face-wash', ['How much time would you like to give it?', [[YES, 's-coffee-face-wash', ['neem-aloe-vera-face-wash', 'coffee-face-wash']], [WEEK, 'p-neem-pack', ['neem-face-pack', 'neem-aloe-vera-face-wash']], ['A full facial at home', 's-charcoal-facial-bomb', ['charcoal-facial-bomb', 'neem-face-pack']]]]],
    ['Dry', 's-kesar-milk-face-wash', ['How much time would you like to give it?', [[YES, 's-kesar-milk-face-wash', ['kesar-milk-face-wash', 'aloe-vera-gel']], [WEEK, 'p-set', ['kesar-milk-and-chandan-set', 'aloe-vera-gel']], ['A little at night', 's-kumkumadi-face-oil', ['kumkumadi-face-oil', 'kesar-milk-face-wash']]]]],
    ['In between, or not sure', 's-aloe-vera-gel', ['How much time would you like to give it?', [[YES, 's-kesar-milk-face-wash', ['kesar-milk-face-wash', 'aloe-vera-gel']], [WEEK, 'p-chandan', ['chandan-face-pack', 'kesar-milk-face-wash']], ['A full facial at home', 's-facial-kit', ['facial-kit', 'haldi-chandan-facial-bomb']]]]]]]],
  ['Hair', 'p-hairoil', ['What are you looking for?', [
    ['An oil to massage in', 's-kalonji-hair-oil', ['Which oil sounds nicest?', [['Amla, bhringraj and brahmi', 'p-hairoil', ['hair-oil', 'shikakai-shampoo']], ['Black seed and castor oil', 's-kalonji-hair-oil', ['kalonji-hair-oil', 'aloe-vera-shampoo']], ['Onion with light oils', 's-onion-hair-oil', ['onion-hair-oil', 'shikakai-shampoo']]]]],
    ['A shampoo', 's-aloe-vera-shampoo', ['How does your hair usually feel?', [['Dry', 's-aloe-vera-shampoo', ['aloe-vera-shampoo', 'hair-oil']], ['Soft enough already', 's-shikakai-shampoo', ['shikakai-shampoo', 'hair-oil']], ['Not sure', 'p-hairoil', ['shikakai-shampoo', 'aloe-vera-shampoo']]]]],
    ['Colour for grey hair', 's-kesh-herbal-mehndi', ['What should go with the mehndi?', [['A shampoo', 's-aloe-vera-shampoo', ['kesh-herbal-mehndi', 'aloe-vera-shampoo']], ['An oil', 'p-hairoil', ['kesh-herbal-mehndi', 'hair-oil']], ['Both', 's-kesh-herbal-mehndi', ['kesh-herbal-mehndi', 'aloe-vera-shampoo', 'hair-oil']]]]]]]],
  ['Body', 's-moisturising-lotion', ['What do you need?', [
    ['A cream or gel', 's-cold-cream', ['When will you use it most?', [['Every day', 's-moisturising-lotion', ['moisturising-lotion', 'aloe-vera-gel']], ['In winter', 's-cold-cream', ['cold-cream', 'moisturising-lotion']], ['On hot days', 's-aloe-vera-gel', ['aloe-vera-gel', 'neem-aloe-vera-soap']]]]],
    ['A bath soap', 's-red-wine-soap', ['Which one would you reach for?', [['Fresh neem and aloe', 's-neem-aloe-vera-soap', ['neem-aloe-vera-soap', 'charcoal-soap']], ['Charcoal, for dusty days', 's-charcoal-soap', ['charcoal-soap', 'neem-aloe-vera-soap']], ['Saffron or red wine', 's-kumkumadi-soap', ['kumkumadi-soap', 'red-wine-soap']]]]],
    ['Waxing at home', 's-honey-wax', ['Which wax do you like?', [['Creamy', 's-cream-wax', ['cream-wax', 'aloe-vera-gel']], ['Honey or chocolate', 's-chocolate-wax', ['honey-wax', 'chocolate-wax', 'aloe-vera-gel']], ['Aloe vera', 's-aloe-vera-wax', ['aloe-vera-wax', 'aloe-vera-gel']]]]]]]],
  ['Tired muscles', 's-pain-relief-oil', ['How would you like to use it?', [
    ['A slow massage', 's-pain-relief-oil', ['And a small balm for your bag?', [['A warm one', 's-red-balm', ['pain-relief-oil', 'red-balm']], ['One with eucalyptus', 's-green-balm', ['pain-relief-oil', 'green-balm']], ['Just the oil', 's-pain-relief-oil', ['pain-relief-oil']]]]],
    ['A quick rub', 's-green-balm', ['Which balm sounds right?', [['Warm, with camphor', 's-red-balm', ['red-balm', 'pain-relief-oil']], ['Clove and eucalyptus', 's-green-balm', ['green-balm', 'pain-relief-oil']], ['One of each', 's-red-balm', ['red-balm', 'green-balm']]]]]]]],
]];
export const find = params => {
  const path = /^[0-3](-[0-2]){0,2}$/.test(params.get('a') || '') ? params.get('a').split('-').map(Number) : [], said = [];
  let node = QUIZ;
  for (const i of path) { const pick = node[1]?.[i]; if (!pick) return find(new URLSearchParams()); said.push(pick[0]); node = pick[2]; }
  const at = a => '#/find' + (a.length ? '?a=' + a.join('-') : ''), end = typeof node[0] === 'string' && !Array.isArray(node[1]), n = path.length;
  const lights = `<div class="lights" role="img" aria-label="${end ? 'All three questions answered' : `Question ${n + 1} of 3`}">${[0, 1, 2].map(i => `<i class="${i < n ? 'on' : i === n ? 'now' : ''}"><img src="img/f-diya.webp" alt=""></i>`).join('')}</div>`;
  const list = end ? node.map(s => BY[s]) : [];
  return {title: end ? 'Your match' : 'Find my product', html: `<section class="finder"><span class="hang l" aria-hidden="true"><img src="img/b-e-vine1.webp" alt=""></span><span class="hang r" aria-hidden="true"><img src="img/b-e-vine0.webp" alt=""></span><div class="wrap">${lights}
    <h1>${end ? list.length > 1 ? 'These should suit you' : 'This should suit you' : node[0]}</h1>
    <p class="lede">${end ? `You chose: ${said.join(', ').toLowerCase()}.` : n ? 'Tap the one that fits best.' : 'Three quick questions, then the products that match.'}</p>
    ${end ? `<ul class="match">${list.map((p, i) => `<li style="--wall:url(img/t-wall${i}.webp)"><a class="pic" href="#/product/${p.slug}" tabindex="-1" aria-hidden="true"><img src="img/${p.img}.webp" alt=""></a><div><h2><a href="#/product/${p.slug}">${p.name}</a></h2><p>${p.line}</p><p class="act"><span class="price">${range(p)}</span>${buy(p)}</p></div></li>`).join('')}</ul>
    <p class="act">${list.length > 1 ? `<button class="btn" data-all="${list.map(p => key(p, 0)).join(',')}">${icon('bag')}Add ${list.length > 2 ? 'all' : 'both'}, ${rs(list.reduce((t, p) => t + p.sizes[0][1], 0))}</button>` : ''}<a class="btn thin" href="#/find">Start again</a></p>
    <p class="hush">${icon('hand')}Prices are for the smallest packs. This is everyday care, not a treatment. Try a little on your inner arm first.</p>`
    : `<ul class="ways n${node[1].length}">${node[1].map(([t, img], i) => `<li><a href="${at([...path, i])}" style="--wall:url(img/t-wall${(i + n * 2) % 5}.webp)"><span class="pic"><img src="img/${img}.webp" alt=""></span><b>${t}</b></a></li>`).join('')}</ul>
    <p class="act">${n ? `<a class="btn thin" href="${at(path.slice(0, -1))}">${icon('back')}Previous question</a>` : `<a class="btn thin" href="#/shop">See all products instead</a>`}</p>`}</div></section>`};
};
/* Ready-made sets, at the normal price of the products in them */
const SETS = [
  ['Soft and simple face care', 'Wash, mask, then a cool gel.', 'gold', ['kesar-milk-face-wash', 'chandan-face-pack', 'aloe-vera-gel']],
  ['Oily skin set', 'A daily wash, a clay pack and a charcoal bar.', 'green', ['neem-aloe-vera-face-wash', 'neem-face-pack', 'charcoal-soap']],
  ['Hair wash day', 'Oil first, then shampoo. Mehndi when you want colour.', 'wine', ['hair-oil', 'shikakai-shampoo', 'kesh-herbal-mehndi']],
  ['Winter skin set', 'Cream, lotion and a night oil.', 'wine', ['cold-cream', 'moisturising-lotion', 'kumkumadi-face-oil']],
  ['All four soaps', 'Neem, red wine, charcoal and kumkumadi.', 'gold', ['neem-aloe-vera-soap', 'red-wine-soap', 'charcoal-soap', 'kumkumadi-soap']],
  ['Tired shoulders set', 'A massage oil and two small balms.', 'green', ['pain-relief-oil', 'red-balm', 'green-balm']],
];
export const sets = () => ({title: 'Ready-made sets', html: scenic('garden', 'Ready&#8209;made sets', 'Things that go well together, added to your cart in one tap.') + `<section class="shop"><div class="wrap">${tabs('sets')}<ul class="kits">${SETS.map(([t, d, c, l]) => `<li class="kit ${c}${c === 'gold' ? '' : ' dark'}"><div class="ledge">${l.map(s => `<a href="#/product/${s}" aria-label="${BY[s].name}"><img src="img/${BY[s].img}.webp" alt="" loading="lazy"></a>`).join('')}</div><h2>${t}</h2><p>${d}</p><ul>${l.map(s => `<li><span>${BY[s].name}, ${BY[s].sizes[0][0]}</span><span>${rs(BY[s].sizes[0][1])}</span></li>`).join('')}</ul><p class="act"><span class="price">${rs(l.reduce((n, s) => n + BY[s].sizes[0][1], 0))}</span><button class="btn gold" data-all="${l.map(s => s + '~0').join(',')}" aria-label="Add ${t} to cart">${icon('bag')}Add the set</button></p></li>`).join('')}</ul>
  <p class="after">Each set costs the same as buying its products one by one. You can change the sizes on the product pages.</p></div></section>`});
const tabs = on => `<nav class="cats" aria-label="Product groups"><a href="#/shop"${on === '' ? ' aria-current="page"' : ''}>All</a>${Object.entries(CATS).map(([k, v]) => `<a href="#/shop/${k}"${k === on ? ' aria-current="page"' : ''}>${v[0]}</a>`).join('')}<a href="#/sets"${on === 'sets' ? ' aria-current="page"' : ''}>Sets</a></nav>`;
/* Shop */
export function shop(cat, params) {
  const c = Object.hasOwn(CATS, cat || '') && CATS[cat];
  if (cat && !c) return null;
  const q = params.get('q') || '', sort = params.get('sort') || '', want = Object.hasOwn(CONCERNS, params.get('for') || '') && !cat ? params.get('for') : '', goal = CONCERNS[want];
  return {
    title: goal ? goal[0] : c ? c[0] : 'Shop',
    html: banner(goal ? goal[0] : c ? c[0] : 'All products', goal ? 'Everyday care that suits this. It is not a treatment.' : c ? c[1] : 'Thirty-six products for skin, hair and tired shoulders, made in Indore.', c ? c[2] : 'ph-herbs') + `
  <section class="shop"><div class="wrap">
    ${tabs(cat || (goal ? null : ''))}${cat ? '' : concerns(want)}
    <a class="nudge" href="#/find">${icon('quiz')}<span><b>Not sure what to pick?</b> Answer three quick questions.</span>${icon('arrow')}</a>
    <form class="tools" id="tools" role="search"><div class="field"><label for="q">Search by product or ingredient</label><input id="q" type="search" value="${esc(q)}" placeholder="Neem, hair oil, saffron" autocomplete="off"></div>
      <div class="field"><label for="sort">Sort by</label><select id="sort">${[['', 'Our order'], ['best', 'Best sellers first'], ['low', 'Price, low to high'], ['high', 'Price, high to low'], ['az', 'Name, A to Z']].map(([v, t]) => `<option value="${v}"${v === sort ? ' selected' : ''}>${t}</option>`).join('')}</select></div></form>
    <p class="found" id="found" role="status"></p><div class="grid" id="grid"></div></div></section>`,
    ready(root) {
      const input = root.querySelector('#q'), by = root.querySelector('#sort'), base = PRODUCTS.filter(p => (!cat || p.cat === cat) && (!goal || goal[2].includes(p.slug)));
      const draw = () => {
        const words = input.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
        const text = p => [p.name, p.line, p.about, CATS[p.cat][0], p.hindi || '', ...(p.ing || [])].join(' ').toLowerCase();
        const list = base.filter(p => words.every(w => text(p).includes(w)));
        const s = by.value, from = p => Math.min(...p.sizes.map(s => s[1])), most = p => Math.max(...p.sizes.map(s => s[1]));
        const rank = p => (BEST.indexOf(p.slug) + 1) || 99;
        if (s) list.sort((a, b) => s === 'best' ? rank(a) - rank(b) : s === 'az' ? a.name.localeCompare(b.name) : s === 'low' ? from(a) - from(b) : most(b) - most(a));
        root.querySelector('#grid').innerHTML = sized(list.map(card).join(''));
        root.querySelector('#found').innerHTML = list.length ? `${list.length} ${list.length === 1 ? 'product' : 'products'}` : `Nothing matches “${esc(input.value.trim())}”${cat || goal ? ' in this group' : ''}. Try a shorter word, or <a href="#/shop">see all products</a>.`;
        const u = new URLSearchParams(); if (want) u.set('for', want); if (input.value.trim()) u.set('q', input.value.trim()); if (s) u.set('sort', s);
        history.replaceState(null, '', '#/shop' + (cat ? '/' + cat : '') + (u.size ? '?' + u : ''));
      };
      input.oninput = by.onchange = draw;
      root.querySelector('#tools').onsubmit = e => { e.preventDefault(); draw(); };
      draw();
      if (params.has('focus')) input.focus();
    },
  };
}

/* One product */
const scene = p => `<div class="scene"><img class="drift" data-d="-4" src="img/hero-back.webp" alt="">
  <i class="glow" style="left:47%;top:77.4%"></i><i class="glow" style="left:53.4%;top:79%;animation-delay:-1.3s"></i><i class="glow" style="left:89.7%;top:79.6%;animation-delay:-2.1s"></i>
  <img class="flat" src="img/${p.img}.webp" alt="Arkraj ${p.name}">${p.m3d ? `<canvas tabindex="0" role="img" aria-label="Arkraj ${p.name} box in 3D. Drag, or use the left and right arrow keys, to turn it."></canvas>` : ''}
  <img class="drift" data-d="12" src="img/hero-front.webp" alt=""></div>`;
// What each kind of product shows: a photo to stand on, how often, how long, and its own questions
const KIND = {
  pack: ['ph-powder', '15 to 20 minutes', 'Powder to mix', [['Water, rose water or milk?', 'Water or rose water for oily skin. Raw milk for dry skin.'], ['How much powder do I need?', 'One or two teaspoons cover a face and neck. Mix only what you will use.']]],
  paste: ['ph-neem', '15 to 20 minutes', 'Clay pack', [['Can I use it on my neck?', 'Yes. The directions are for face and neck.']]],
  wash: ['ph-aloe-tall', '30 seconds', 'Face wash', [['What do I use after it?', 'Pat your skin dry, then use a moisturiser.']]],
  scrub: ['ph-mortar-tall', 'Up to 5 minutes', 'Scrub', [['Can I use it over pimples?', 'No. Do not rub over pimples or broken skin.']]],
  bomb: ['ph-powder', '10 minutes', 'Facial soap', [['How often should I use it?', 'Twice a week, as Arkraj directs.']]],
  faceoil: ['ph-saffron', 'Overnight', 'Night oil', [['How much should I use?', 'A few drops cover your face and neck.']]],
  hairoil: ['ph-hair', '30 minutes or overnight', 'Hair oil', [['How much oil do I need?', 'About 2 tablespoons. Long or thick hair may need a little more.'], ['How do I wash it out?', 'Shampoo as usual, comb with your fingers and let your hair dry in the air.']]],
  shampoo: ['ph-hair', '2 minutes', 'Shampoo', [['Do I need to wash twice?', 'Only if your hair still feels oily after the first wash.']]],
  mehndi: ['ph-hair', '', 'Henna powder', [['What colour does it give?', 'Henna gives a warm brown-red. The shade depends on your own hair. Test a small strand first.']]],
  painoil: ['ph-herbs', 'Daily massage', 'Massage oil', [['Where should I not use it?', 'Keep it away from cuts and wounds. See a doctor if a pain is strong or does not go away.']]],
  balm: ['ph-cinnamon', '', 'Balm', [['Where should I not use it?', 'Keep it away from your eyes and from broken skin.']]],
  ointment: ['ph-herbs', '', 'Ointment', [['Can I use it on my face?', 'No. Arkraj says not to use it on the face. See a doctor about a rash that does not clear.']]],
  wax: ['ph-almond', '', 'Hair removal wax', [['Is it ready to use?', 'Follow the heating directions on the tin, and test the warmth on a small patch first.']]],
  soap: ['ph-aloe-tall', '', 'Glycerine soap', [['How do I make it last?', 'Keep it on a dry dish, away from running water.']]],
  cream: ['ph-almond', '', 'Cream', []], gel: ['ph-aloe-tall', '', 'Gel', [['Can I use it on hair?', 'Yes. Arkraj makes it for skin and hair.']]], kit: ['ph-powder', '', 'Facial kit', []], set: ['ph-powder', 'About 20 minutes', 'Set of 2', []],
};
// Claims printed on the pack, or made for that product on arkraj.com
const FREE = {soap: 'SLES and paraben free', shampoo: 'Paraben free'};
const PAIR = {pack: 'neem-aloe-vera-face-wash', paste: 'neem-aloe-vera-face-wash', wash: 'neem-face-pack', scrub: 'aloe-vera-gel', bomb: 'aloe-vera-gel', faceoil: 'kesar-milk-face-wash', cream: 'aloe-vera-gel', kit: 'aloe-vera-gel', hairoil: 'shikakai-shampoo', shampoo: 'hair-oil', mehndi: 'aloe-vera-shampoo', soap: 'moisturising-lotion', gel: 'neem-aloe-vera-face-wash', wax: 'aloe-vera-gel', balm: 'pain-relief-oil', painoil: 'red-balm', ointment: 'neem-aloe-vera-soap'};
const stars = n => `<span class="stars" role="img" aria-label="${n} out of 5 stars">${[1, 2, 3, 4, 5].map(i => `<svg class="ic${i <= n ? ' full' : ''}" viewBox="0 0 24 24" aria-hidden="true">${I.star}</svg>`).join('')}</span>`;
const reviewList = list => list.map(r => `<li>${stars(r.stars)}<p>${esc(r.text)}</p><small>${esc(r.name)}, ${new Date(r.at).toLocaleDateString('en-IN', {day: 'numeric', month: 'long', year: 'numeric'})}. Saved in this browser only.</small></li>`).join('');
export function product(slug) {
  const p = Object.hasOwn(BY, slug || '') && BY[slug];
  if (!p) return null;
  const plants = PLANTS.filter(([, , w]) => p.ing?.some(i => i.toLowerCase().includes(w) && !/oil|bark/i.test(i))).slice(0, 5);
  const steps = STEPS[p.use] || PLAIN[p.use] || CARE, cat = CATS[p.cat], [photo, time, kind, own] = KIND[p.use];
  const same = PRODUCTS.filter(o => o.cat === p.cat), at = same.indexOf(p);
  const more = [...same.slice(at + 1), ...same.slice(0, at)].slice(0, 4);
  const goals = Object.entries(CONCERNS).filter(([, c]) => c[2].includes(slug));
  const unit = s => { const m = /^(\d+) (g|ml)$/.exec(s[0]); return m ? `₹${(s[1] / m[1]).toFixed(2)} per ${m[2]}` : ''; };
  const pack = `<img src="img/${p.img}.webp" alt="" loading="lazy">`;
  const views = [
    ['On the ledge', scene(p), `<i class="back"></i>${pack}`],
    ['With its ingredients', `<img class="bg" src="img/${plants[0]?.[1] || photo}.webp" alt=""><span class="stand">${pack}</span>`],
    ['In the arch', `<span class="arch">${pack}</span>`],
    ['Up close', `<span class="near">${pack}</span>`],
    ...(plants.length > 1 ? [['What goes in', `<span class="four n${Math.min(4, plants.length)}">${plants.slice(0, 4).map(x => `<span><img src="img/${x[1]}.webp" alt=""><b>${x[0]}</b></span>`).join('')}</span>`]] : []),
  ];
  const photoOf = i => PLANTS.find(([, , w]) => i.toLowerCase().includes(w))?.[1];
  const who = goals.map(([, [n]]) => n).filter(n => !/facial/i.test(n)).slice(0, 2);
  const brief = [
    [I[p.cat === 'hair' ? 'hair' : 'leaf'], 'What is it?', p.set ? 'A set of 2' : slug === 'moisturising-lotion' ? 'Body lotion' : kind],
    [I.people, 'Who is it for?', who.length ? who.join(', ') : 'Women and men'],
    [I.hand, 'Where does it go?', p.slug === 'anti-acne-cream' ? 'Face' : WHERE[p.use]],
    time ? [I.clock, 'How long does it take?', time] : [I.clock, 'How long does it keep?', p.shelf ? `${p.shelf} years` : 'See the date on the pack'],
  ];
  const voices = [...VOICES].sort((a, b) => (b.on === p.use) - (a.on === p.use));
  const pair = !p.set && BY[PAIR[p.use]] !== p && BY[PAIR[p.use]];
  const asks = [...own, ['Is it for women only?', 'No. It is made for women and men.'], ['Should I test it first?', 'Yes. Try a little on your inner arm and wait a day.'], ['Is it safe for children?', 'Keep it away from children under 5.'], ['How long does delivery take?', 'Orders are processed in 2 to 3 business days. Delivery within India can take 3 to 4 weeks from the day the order is confirmed.'], ['Can I return it?', 'Yes. Ask for a return within 5 days of receiving it. See the <a href="#/returns">return policy</a>.']];
  return {
    title: p.name,
    pack: p.m3d,
    html: `<section class="pdp"><div class="wrap">
    <nav class="crumb" aria-label="You are here"><a href="#/">Home</a> / <a href="#/shop">Shop</a> / <a href="#/shop/${p.cat}">${cat[0]}</a></nav>
    <div class="top"><div class="gallery"><div class="views">${views.map((v, i) => `<div class="view${i ? '' : ' on stage'}" id="v${i}"${i ? ' inert' : ''} role="group" aria-label="${v[0]}">${v[1]}</div>`).join('')}
        ${BEST.includes(slug) ? '<em class="tag">Best seller</em>' : ''}${p.m3d ? '<span class="turn">Drag to turn</span>' : ''}
        <button class="nav prev" aria-label="Previous picture">${icon('arrow')}</button><button class="nav next" aria-label="Next picture">${icon('arrow')}</button></div>
      <div class="thumbs" role="group" aria-label="Pictures">${views.map((v, i) => `<button data-view="${i}" aria-pressed="${!i}" aria-label="${v[0]}">${v[2] || v[1]}</button>`).join('')}</div></div>
    <form class="form" id="form"><h1>${p.name}</h1>${p.hindi ? `<p class="hindi" lang="hi">${p.hindi}</p>` : ''}
      <button type="button" class="rate" id="rate"></button><p class="lede">${p.about}</p>
      ${goals.length ? `<p class="goals"><span>Shop more for</span>${goals.map(([k, [n, i]]) => `<a href="#/shop?for=${k}">${icon(i)}${n}</a>`).join('')}</p>` : ''}
      <p class="cost"><span class="price" id="p-price"></span> <span id="p-was"></span></p>
      ${p.sizes.length > 1 ? `<fieldset><legend>Size</legend><span class="each" id="p-each"></span><div class="sizes">${p.sizes.map((s, i) => `<label><input type="radio" name="size" value="${i}"${i ? '' : ' checked'}><span>${s[0]}</span></label>`).join('')}</div></fieldset>` : `<p class="onesize">Size: ${p.sizes[0][0]}</p>`}
      <div class="row"><span class="qty"><button type="button" id="less" aria-label="One fewer">−</button><output id="qty">1</output><button type="button" id="more" aria-label="One more">+</button></span><button class="btn" id="p-add">${icon('bag')}Add to cart</button><button type="button" class="btn thin" id="p-now">Buy now</button></div>
      ${waBtn('p-wa')}
      <ul class="vows">${[['pin', 'Made in Indore'], ['back', '5-day returns'], ['lock', 'Pay with PhonePe'], FREE[p.use] ? ['flask', FREE[p.use]] : p.shelf ? ['clock', `Keeps for ${p.shelf} years`] : ['people', 'For women and men']].map(([i, t]) => `<li>${icon(i)}${t}</li>`).join('')}</ul>
      <div class="folds">
        <details><summary>Delivery and returns</summary><p>Processed in 2 to 3 business days, then up to 3 to 4 weeks to reach you within India. You can ask for a return within 5 days of delivery. <a href="#/shipping">Full policy</a></p></details>
        <details><summary>Product facts</summary><dl><div><dt>Type</dt><dd>${kind}</dd></div><div><dt>Pack size</dt><dd>${p.sizes.map(s => s[0]).join(', ')}</dd></div>${p.shelf ? `<div><dt>Shelf life</dt><dd>${p.shelf} years</dd></div>` : ''}<div><dt>Made by</dt><dd>GRB Ayurved, Indore</dd></div><div><dt>Licence</dt><dd class="todo">To be added by Arkraj</dd></div></dl></details>
        <details><summary>Need help choosing?</summary><p><a href="#/find">Answer three quick questions</a>, call <a href="tel:+91${SHOP.phones[0]}">${show(SHOP.phones[0])}</a> or <a href="#/contact">write to us</a>.</p></details></div>
    </form></div>
    <dl class="brief">${brief.map(([i, q, a]) => `<div><dt><svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${i}</svg>${q}</dt><dd>${a}</dd></div>`).join('')}</dl></div></section>
  <nav class="jump" aria-label="On this page"><button data-to="use">${icon('hand')}How to use</button><button data-to="inside">${icon('leaf')}${p.set ? 'In the set' : 'What’s inside'}</button><button data-to="reviews">${icon('star')}Reviews</button><button data-to="asks">${icon('list')}Questions</button></nav>
  <section class="dawn dark" id="use" data-sky="0">${garden(p)}<div class="path"><h2>How to use it</h2><p class="lede">${steps === CARE ? 'Three things to know first.' : '3 small steps.'}${STEPS[p.use] ? '' : steps === CARE ? '' : ' The full directions are on the pack.'}${time ? ` Time: ${time[0].toLowerCase() + time.slice(1)}.` : ''}</p>
    ${p.use === 'pack' ? '<div class="toggle" role="group" aria-label="Your skin"><button data-skin="oily" aria-pressed="true">Oily skin</button><button data-skin="dry" aria-pressed="false">Dry skin</button></div>' : ''}
    <ol class="how">${steps.map(([a, b]) => `<li><button type="button"><b>${a}</b><span>${b}</span></button></li>`).join('')}</ol>
    ${steps === CARE ? '' : `<p class="hush">${icon('hand')}First time? Try a little on your inner arm and wait a day.</p>`}</div></section>
  ${p.set ? `<section class="block" id="inside"><div class="wrap"><div class="head mid"><h2>What’s in the set</h2><p class="lede">Two products, made to use one after the other.</p></div><div class="grid two">${p.set.map(s => card(BY[s])).join('')}</div></div></section>` : `<section class="block" id="inside"><div class="wrap"><div class="head mid"><h2>What’s inside</h2><p class="lede">${p.ing ? `${p.ing.length > 1 ? `All ${p.ing.length} ingredients` : 'The one ingredient Arkraj lists'}, in plain words.` : 'Arkraj has not listed the ingredients here yet. You will find them printed on the pack.'}</p></div>
    ${p.ing ? `<ul class="herbs">${p.ing.map(i => { const [, n, more] = /^(.*?)(?: \((.*)\))?$/.exec(i), pic = photoOf(i); return `<li>${pic ? `<img src="img/${pic}.webp" alt="" loading="lazy">` : `<i>${icon(/oil|glycerine|extract|water|juice|cleanser|milk/i.test(i) ? 'drop' : /powder|clay|mitti|sugar|wax|base|dust/i.test(i) ? 'bowl' : 'leaf')}</i>`}<span><b>${n}</b>${NOTE[i] || (more ? more[0].toUpperCase() + more.slice(1) : '')}</span></li>`; }).join('')}</ul>` : ''}</div></section>`}
  ${pair ? `<section class="block"><div class="wrap"><div class="duo"><div class="both"><span style="--wall:url(img/t-wall0.webp)">${pack}</span><a href="#/product/${pair.slug}" aria-label="${pair.name}" style="--wall:url(img/t-wall1.webp)"><img src="img/${pair.img}.webp" alt="" loading="lazy"></a><i>+</i><img class="diya" src="img/f-diya.webp" alt="" loading="lazy"></div><div><h2>Goes well together</h2><p class="lede">${p.name} (${p.sizes[0][0]}) and ${pair.name} (${pair.sizes[0][0]}). One tap adds both to your cart.</p><div class="act"><button class="btn" id="duo">${icon('bag')}Add both</button><span class="price">${rs(p.sizes[0][1] + pair.sizes[0][1])}</span></div></div></div></div></section>` : ''}
  <section class="block voices" id="reviews"><div class="wrap"><div class="head mid"><h2>What customers say</h2><p class="lede">From arkraj.com. These are about Arkraj as a whole${p.use === 'hairoil' ? ', and the first is about its hair oil' : ''}.</p></div>
    <ul>${voices.map(v => `<li><p>“${v.text}”</p><b>${v.who}</b></li>`).join('')}</ul>
    <div class="rv"><div><h3>Have you used ${p.set ? 'this set' : `the ${p.name}`}?</h3><div id="rv-sum"></div></div><button class="btn" id="rv-open" aria-expanded="false" aria-controls="rv">${icon('star')}Write a review</button>
    <div class="mine"><form id="rv" novalidate hidden><fieldset id="stars" role="radiogroup" aria-required="true"><legend>Your rating</legend><div class="pickstars">${[1, 2, 3, 4, 5].map(i => `<label><input type="radio" name="stars" value="${i}"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${I.star}</svg><span>${i} ${i > 1 ? 'stars' : 'star'}</span></label>`).join('')}</div><span class="err" id="stars-e" role="alert"></span></fieldset>
      <div class="fields">${field('name', 'Your name', 'autocomplete="name" maxlength="60"', 1)}<div class="field wide"><label for="message">Your review</label><textarea id="message" name="message" rows="4" maxlength="1000"></textarea><span class="err" id="message-e"></span></div></div><button class="btn">Post review</button><p class="say2">In this preview, a review is saved in your browser only.</p></form><ul class="revs" id="rv-list"></ul></div></div></div></section>
  ${pledge(p)}
  <section class="block" id="asks"><div class="wrap"><div class="head mid"><h2>Questions and answers</h2><p class="lede">${asks.length} short answers. Tap a question to read one.</p></div><div class="answers">${asks.map(([q, a]) => `<details><summary>${icon(/deliver/i.test(q) ? 'truck' : /return/i.test(q) ? 'back' : /children|women/i.test(q) ? 'people' : /test|skin|rub|pimple|where/i.test(q) ? 'hand' : 'drop')}${q}</summary><p>${a}</p></details>`).join('')}</div>
    <p class="more">Still not sure? <a class="btn thin" href="tel:+91${SHOP.phones[0]}">${icon('phone')}Call us</a><a class="btn thin" href="#/contact">${icon('mail')}Write to us</a></p></div></section>
  <section class="block"><div class="wrap"><div class="head"><h2>You may also like</h2><a class="btn thin" href="#/shop/${p.cat}">See all<span class="wide"> ${cat[0].toLowerCase()}</span>${icon('arrow')}</a></div><div class="grid">${more.map(card).join('')}</div></div></section>
  <div class="bar dark" id="bar" role="region" aria-label="Add ${p.name} to cart"><img src="img/${p.img}.webp" alt=""><span class="what"><b>${p.name}</b><span class="price" id="b-price"></span></span>
    ${p.sizes.length > 1 ? `<select id="b-size" aria-label="Size">${p.sizes.map((s, i) => `<option value="${i}">${s[0]}</option>`).join('')}</select>` : `<span class="one">${p.sizes[0][0]}</span>`}<button class="btn gold" id="b-add">${icon('bag')}Add to cart</button></div>`,
    ready(root, {add, reviews, front}) {
      const $ = s => root.querySelector(s), $$ = s => [...root.querySelectorAll(s)]; let n = 1, now = 0;
      const pick = () => +($('[name=size]:checked')?.value || 0);
      const price = () => { const s = p.sizes[pick()]; $('#p-wa').href = wa({[key(p, pick())]: n}); $('#less').disabled = n === 1; $('#more').disabled = n === 20; if ($('#b-size')) { $('#b-size').value = pick(); $('#p-each').textContent = unit(s); } $('#qty').textContent = n; $('#p-price').textContent = $('#b-price').textContent = rs(s[1] * n); $('#p-was').innerHTML = s[2] > s[1] ? `${saving([0, s[1] * n, s[2] * n])} <em>Save ${Math.round((1 - s[1] / s[2]) * 100)}%</em>` : ''; };
      $$('[name=size]').forEach(i => i.onchange = price);
      $('#less').onclick = () => { n = Math.max(1, n - 1); price(); if (n === 1) $('#more').focus(); };
      $('#more').onclick = () => { n = Math.min(20, n + 1); price(); if (n === 20) $('#less').focus(); };
      $('#form').onsubmit = e => { e.preventDefault(); add(key(p, pick()), n); };
      if ($('#b-size')) $('#b-size').onchange = e => { $$('[name=size]')[e.target.value].checked = true; price(); };
      $('#b-add').onclick = () => add(key(p, pick()), n);
      $('#p-now').onclick = () => { add(key(p, pick()), n, true); location.hash = '#/checkout'; };
      if (pair) $('#duo').onclick = () => { add(key(p, 0), 1, true); add(key(pair, 0)); };
      // Picture gallery
      const go = i => { now = (i + views.length) % views.length; front(now === 0); $$('.view').forEach((v, k) => { v.classList.toggle('on', k === now); v.inert = k !== now; }); $$('[data-view]').forEach((b, k) => b.setAttribute('aria-pressed', k === now)); $('.turn')?.toggleAttribute('hidden', now > 0); };
      $$('[data-view]').forEach((b, i) => b.onclick = () => go(i));
      $('.prev').onclick = () => go(now - 1); $('.next').onclick = () => go(now + 1);
      // On a phone, a finger swipe turns the picture. The 3D pack keeps its own drag.
      let from = null; const box = $('.views');
      box.addEventListener('touchstart', e => { from = e.target.closest('canvas:not([hidden])') || e.touches.length > 1 ? null : e.touches[0]; }, {passive: true});
      box.addEventListener('touchend', e => { if (!from) return; const t = e.changedTouches[0], x = t.clientX - from.clientX, y = t.clientY - from.clientY; from = null; if (Math.abs(x) > 40 && Math.abs(x) > Math.abs(y) * 1.5) go(now + (x < 0 ? 1 : -1)); }, {passive: true});
      // On a phone, ingredients and questions are dropdowns. On wider screens they stay open.
      const phone = matchMedia('(max-width:760px)'), drops = $$(p.set ? '#asks' : '#inside,#asks');
      const drop = (s, open) => { s.classList.toggle('shut', !open); s.querySelector('h2 button')?.setAttribute('aria-expanded', open); };
      const fold = () => drops.forEach(s => {
        const h = s.querySelector('h2'), b = h.querySelector('button');
        s.classList.toggle('drop', phone.matches);
        if (phone.matches && !b) { const n = document.createElement('button'); n.type = 'button'; n.append(...h.childNodes); h.append(n); const body = [...h.closest('.head').parentElement.children].filter(e => !e.contains(h)); body.forEach((e, i) => e.id ||= `${s.id}-body${i || ''}`); n.setAttribute('aria-controls', body.map(e => e.id).join(' ')); n.onclick = () => drop(s, s.classList.contains('shut')); drop(s, false); }
        if (!phone.matches && b) { b.replaceWith(...b.childNodes); s.classList.remove('shut'); }
      });
      fold(); phone.addEventListener('change', fold);
      // Links down the page
      const to = id => { const s = $('#' + id); if (s.classList.contains('drop')) drop(s, true); s.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'}); const h = s.querySelector('h2'); h.tabIndex = -1; h.focus({preventScroll: true}); };
      $$('[data-to]').forEach(b => b.onclick = () => to(b.dataset.to));
      $('#rate').onclick = e => { e.preventDefault(); to('reviews'); };
      $$('[data-skin]').forEach(b => b.onclick = () => {
        $$('[data-skin]').forEach(o => o.setAttribute('aria-pressed', o === b));
        $('#mix').textContent = b.dataset.skin === 'dry' ? 'Stir the powder with a little raw milk until it is smooth.' : 'Stir the powder with a little water or rose water until it is smooth.';
      });
      // Each step has its own sky. It plays through once when the section comes into view, then waits for a tap.
      const use = $('#use'), taps = $$('.path .how button'), sky = i => { use.dataset.sky = i; taps.forEach((b, k) => b.toggleAttribute('aria-current', k === i)); };
      let play; const halt = () => clearInterval(play);
      taps.forEach((b, i) => b.onclick = () => { halt(); sky(i); });
      sky(0);
      const begin = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; begin.disconnect(); if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; let i = 0; play = setInterval(() => { sky(++i); if (i > 1) halt(); }, 3600); }, {threshold: .4});
      begin.observe(use);
      $('.jhoola').onclick = e => matchMedia('(prefers-reduced-motion: reduce)').matches || e.currentTarget.animate([0, 9, -7.5, 6, -4.5, 3, -1.5, 0].map(r => ({rotate: r + 'deg', easing: 'ease-in-out'})), {duration: 6200, composite: 'add'});
      // Reviews
      const drawReviews = () => {
        const list = reviews.of(slug), mean = list.reduce((t, r) => t + r.stars, 0) / (list.length || 1), text = list.length ? `${mean.toFixed(1)} from ${list.length} ${list.length > 1 ? 'reviews' : 'review'}` : 'No reviews yet';
        $('#rate').innerHTML = list.length ? stars(Math.round(mean)) + `<span>${text}</span>` : `${icon('star')}<span>No reviews yet. Be the first.</span>`;
        $('#rv-sum').innerHTML = list.length ? `<p class="mean">${stars(Math.round(mean))}</p><p>${text}</p>` : '<p>No one has reviewed it here yet. Tell others how it went.</p>';
        $('#rv-list').innerHTML = reviewList(list);
      };
      const f = $('#rv');
      const rated = ok => { const s = $('#stars'); $('#stars-e').textContent = ok ? '' : 'Choose a rating.'; if (ok) { s.removeAttribute('aria-invalid'); s.removeAttribute('aria-describedby'); } else { s.setAttribute('aria-invalid', true); s.setAttribute('aria-describedby', 'stars-e'); } };
      $$('[name=stars]').forEach(i => i.onchange = () => rated(true));
      $('#rv-open').onclick = e => { f.hidden = !f.hidden; e.currentTarget.setAttribute('aria-expanded', !f.hidden); if (!f.hidden) f.querySelector('input').focus(); };
      f.onsubmit = e => {
        e.preventDefault();
        const rating = +(f.querySelector('[name=stars]:checked')?.value || 0), v = check(f); rated(!!rating);
        if (!rating) f.querySelector('[name=stars]').focus();
        if (!v || !rating) return;
        reviews.add(slug, {stars: rating, name: v.name, text: v.message, at: Date.now()});
        f.reset(); f.hidden = true; $('#rv-open').setAttribute('aria-expanded', false); $('#rv-open').focus(); drawReviews();
      };
      // The bar shows once the main button has scrolled away, and steps aside for the footer
      const foot = document.getElementById('foot'); let past = false, end = false;
      const watch = new IntersectionObserver(list => { past = !list.at(-1).isIntersecting; $('#bar')?.classList.toggle('up', past && !end); }, {rootMargin: '0px 0px 99999px 0px'});
      const near = new IntersectionObserver(([e]) => { end = e.isIntersecting; $('#bar')?.classList.toggle('up', past && !end); });
      watch.observe($('#p-add')); near.observe(foot); price(); drawReviews();
      const spots = new IntersectionObserver(list => list.forEach(e => { if (e.isIntersecting) $$('.jump button').forEach(b => b.toggleAttribute('aria-current', b.dataset.to === e.target.id)); }), {rootMargin: '-45% 0px -50% 0px'});
      $$('#use,#inside,#reviews,#asks').forEach(x => spots.observe(x));
      return () => { phone.removeEventListener('change', fold); halt(); begin.disconnect(); watch.disconnect(); near.disconnect(); spots.disconnect(); };
    },
  };
}

/* Cart, checkout and orders */
const STATES = 'Andhra Pradesh,Arunachal Pradesh,Assam,Bihar,Chhattisgarh,Goa,Gujarat,Haryana,Himachal Pradesh,Jharkhand,Karnataka,Kerala,Madhya Pradesh,Maharashtra,Manipur,Meghalaya,Mizoram,Nagaland,Odisha,Punjab,Rajasthan,Sikkim,Tamil Nadu,Telangana,Tripura,Uttar Pradesh,Uttarakhand,West Bengal,Andaman and Nicobar Islands,Chandigarh,Dadra and Nagar Haveli and Daman and Diu,Delhi,Jammu and Kashmir,Ladakh,Lakshadweep,Puducherry'.split(',');
export const item = k => { const [slug, i] = k.split('~'), p = Object.hasOwn(BY, slug) ? BY[slug] : 0, s = /^\d+$/.test(i) && p?.sizes?.[i]; return s && {p, size: s[0], price: s[1], name: `${p.name}, ${s[0]}`}; };
export const sum = cart => Object.entries(cart).reduce((t, [k, n]) => t + item(k).price * n, 0);
export const lines = (cart, edit = true) => Object.entries(cart).map(([k, n]) => { const g = item(k); return `<div class="line"><img src="img/${g.p.img}.webp" alt=""><div><a href="#/product/${g.p.slug}">${g.p.name}</a><br><small>${g.size}${edit ? '' : ` × ${n}`}</small>${edit ? `<span class="qty"><button type="button" data-k="${k}" data-n="-1" aria-label="One fewer ${g.name}">−</button><output>${n}</output><button type="button" data-k="${k}" data-n="1"${n > 98 ? ' disabled' : ''} aria-label="One more ${g.name}">+</button></span>` : ''}</div><span class="price">${rs(g.price * n)}</span></div>`; }).join('');
const field = (id, label, attrs = '', wide) => `<div class="field${wide ? ' wide' : ''}"><label for="${id}">${label}</label><input id="${id}" name="${id}" ${attrs}><span class="err" id="${id}-e"></span></div>`;
const RULES = {
  name: [v => v.length > 1, 'Enter your name.'], phone: [v => /^(\+?91)?[6-9]\d{9}$/.test(v.replace(/[\s-]/g, '')), 'Enter a 10-digit mobile number, such as 98765 43210.'],
  email: [v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v), 'Enter an email address, such as name@example.com.'], address: [v => v.length > 7, 'Enter your house number, street and area.'],
  city: [v => v.length > 1, 'Enter your city or town.'], state: [v => STATES.includes(v), 'Choose your state.'], pin: [v => /^[1-9]\d{5}$/.test(v), 'Enter a 6-digit pincode, such as 452001.'],
  message: [v => v.length > 4, 'Write your message.'], order: [v => /^ARK-\d{6}$/i.test(v), 'Enter the order number, such as ARK-123456.'],
};
// Shows a message under each field that needs one. Returns the values, or null.
function check(form) {
  const out = {}; let first;
  for (const el of form.querySelectorAll('input[name],select[name],textarea[name]')) {
    const v = el.value.trim(), rule = RULES[el.name], bad = rule && !rule[0](v), e = form.querySelector(`#${el.id}-e`);
    if (e) e.textContent = bad ? rule[1] : '';
    if (rule) { el.setAttribute('aria-invalid', !!bad); bad ? el.setAttribute('aria-describedby', el.id + '-e') : el.removeAttribute('aria-describedby'); }
    if (bad) first ||= el;
    if (el.type !== 'radio') out[el.name] = v;
  }
  first?.focus();
  return first ? null : out;
}
const empty = `<section class="page"><div class="wrap narrow"><h1>Your cart is empty</h1><p class="lede">Start with a face pack, or look through all the products.</p><p style="margin-top:28px"><a class="btn" href="#/shop">See all products</a></p></div></section>`;
export const cart = c => ({title: 'Your cart', live: true, html: Object.keys(c).length ? `<section class="page"><div class="wrap split"><div><h1>Your cart</h1><div class="lines">${lines(c)}</div></div>
  <aside class="sum"><h2>Summary</h2><dl><div><dt>Products</dt><dd>${rs(sum(c))}</dd></div><div><dt>Delivery</dt><dd class="todo">Charge to be confirmed by Arkraj</dd></div></dl><p class="grand"><span>Total</span><span class="price">${rs(sum(c))}</span></p><a class="btn" href="#/checkout">Checkout</a>${waBtn('c-wa').replace('href="https://wa.me/91' + SHOP.whatsapp + '"', `href="${wa(c)}"`)}<p style="margin-top:14px"><a href="#/shop">Keep shopping</a></p></aside></div></section>` : empty});
export const checkout = c => ({
  title: 'Checkout', html: Object.keys(c).length ? `<section class="page"><div class="wrap split"><form id="co" novalidate><h1>Checkout</h1><p class="notice">This is a preview. No order reaches Arkraj, and no payment is taken. What you type stays in this tab and is erased when you close it.</p>
    <h2>Your details</h2><div class="fields">${field('name', 'Full name', 'autocomplete="name"', 1)}${field('phone', 'Mobile number', 'type="tel" inputmode="tel" autocomplete="tel"')}${field('email', 'Email', 'type="email" autocomplete="email"')}</div>
    <h2>Delivery address</h2><div class="fields">${field('address', 'House number, street and area', 'autocomplete="street-address"', 1)}${field('city', 'City or town', 'autocomplete="address-level2"')}${field('pin', 'Pincode', 'inputmode="numeric" maxlength="6" autocomplete="postal-code"')}
      <div class="field wide"><label for="state">State</label><select id="state" name="state" autocomplete="address-level1"><option value="">Choose a state</option>${STATES.map(s => `<option>${s}</option>`).join('')}</select><span class="err" id="state-e"></span></div></div>
    <h2>Payment</h2><p class="pay"><b>PhonePe</b>UPI, cards and net banking, as on the current Arkraj shop. This step opens once the site is on WordPress.</p>
    <button class="btn">Place test order</button></form>
    <aside class="sum"><h2>Your order</h2><div class="lines">${lines(c, false)}</div><p class="grand"><span>Total</span><span class="price">${rs(sum(c))}</span></p><p><a href="#/cart">Change the cart</a></p></aside></div></section>` : empty,
  ready(root, {place}) { const f = root.querySelector('#co'); if (f) f.onsubmit = e => { e.preventDefault(); const v = check(f); if (v) place(v); }; },
});
export const order = (o, fresh) => ({title: 'Order ' + o.id, html: `<section class="page"><div class="wrap split"><div><h1>${fresh ? 'Thank you, ' + esc(o.name.split(' ')[0]) : 'Order ' + o.id}</h1><p class="lede">Test order ${o.id}, ${new Date(o.at).toLocaleDateString('en-IN', {day: 'numeric', month: 'long', year: 'numeric'})}. This is a preview, so nothing will be sent and nothing was paid.</p>
  <ol class="trail"><li class="on"><b>Received</b>Kept until you close this tab</li><li><b>Packed</b>In Indore</li><li><b>On its way</b>With a tracking number</li><li><b>Delivered</b>Returns open for 5 days</li></ol>
  <h2>Going to</h2><p>${esc(o.name)}<br>${esc(o.address)}<br>${esc(o.city)}, ${esc(o.state)} ${esc(o.pin)}</p></div>
  <aside class="sum"><h2>Your order</h2><div class="lines">${lines(o.cart, false)}</div><p class="grand"><span>Total</span><span class="price">${rs(o.total)}</span></p></aside></div></section>`});
export const track = (orders, id = '') => ({
  title: 'Track an order', html: `<section class="page"><div class="wrap narrow"><h1>Track an order</h1><p class="lede">Use the order number and the mobile number you ordered with.</p><form id="tr" class="fields" novalidate>${field('order', 'Order number', `placeholder="ARK-123456" autocomplete="off" value="${esc(id)}"`)}${field('phone', 'Mobile number', 'type="tel" autocomplete="tel"')}<div class="wide"><button class="btn">Find my order</button><p class="err" id="tr-m" role="status"></p></div></form>
    ${orders.length ? `<h2 style="margin-top:60px">Orders from this visit</h2><ul class="orders">${orders.map(o => `<li><button type="button" data-order="${o.id}" aria-label="Use order number ${o.id}">${o.id}</button><span>${new Date(o.at).toLocaleDateString('en-IN', {day: 'numeric', month: 'short', year: 'numeric'})}</span><span class="price">${rs(o.total)}</span></li>`).join('')}</ul>` : ''}</div></section>`,
  ready(root, {open, orders}) { root.querySelectorAll('[data-order]').forEach(b => b.onclick = () => { root.querySelector('#order').value = b.dataset.order; root.querySelector('#phone').focus(); }); const f = root.querySelector('#tr'), tail = s => s.replace(/\D/g, '').slice(-10); f.onsubmit = e => { e.preventDefault(); const v = check(f); if (!v) return; const o = orders().find(o => o.id === v.order.toUpperCase() && tail(o.phone) === tail(v.phone)); if (o) open(o.id); else root.querySelector('#tr-m').textContent = `No order matches those details in this browser. For an order placed on arkraj.com, call ${show(SHOP.phones[0])}.`; }; },
});

/* Information pages */
const SHELVES = [
  ['green', 'From the garden', 'Leaves, flowers and fruit', ['Neem', 'Aloe vera', 'Amla', 'Hibiscus', 'Saffron']],
  ['wine', 'Barks, roots and buds', 'Warm, woody and fragrant', ['Sandalwood', 'Wild turmeric', 'Cinnamon', 'Clove']],
  ['gold', 'From the kitchen', 'Things most homes already have', ['Honey', 'Red lentils', 'Almond', 'Coffee']],
];
const bowl = img => `<i class="katori"><img src="img/${img}.webp" alt="" loading="lazy"></i>`;
export function ingredients() {
  const all = {};
  PRODUCTS.forEach(p => p.ing?.forEach(i => { const n = i.replace(/ \(.*/, ''); (all[n] ||= new Set()).add(p.slug); }));
  const letters = {};
  Object.keys(all).sort((a, b) => a.localeCompare(b)).forEach(n => (letters[n[0]] ||= []).push(n));
  return {title: 'Ingredients', html: scenic('garden', 'What goes in', 'Leaves, roots, clays and oils, and which products they are in.') + `
  <section class="thalis"><div class="wrap">${SHELVES.map(([c, h, t, names]) => `<div class="thali ${c}${c === 'gold' ? '' : ' dark'}"><div class="top2"><h2>${h}</h2><p>${t}</p></div><ul>${names.map(x => { const [n, img, w, text] = PLANTS.find(p => p[0] === x); return `<li><a href="#/shop?q=${w}">${bowl(img)}<b>${n}</b><span>${text}</span></a></li>`; }).join('')}</ul></div>`).join('')}</div></section>
  <section class="block"><div class="wrap"><div class="head mid"><h2>Every ingredient, A to Z</h2><p class="lede">Choose one to see the products that contain it. The small number is how many.</p></div>
    <div class="letters few" id="az">${Object.entries(letters).map(([l, names]) => `<div><b aria-hidden="true">${l}</b><p>${names.map(n => `<a href="#/shop?q=${encodeURIComponent(n.toLowerCase())}">${n}<small>${all[n].size}</small></a>`).join('')}</p></div>`).join('')}</div><button type="button" class="btn thin allaz" aria-controls="az">Show all letters</button></div></section>`};
}
const HOME = [['Neem', 'from the courtyard', 'ph-neemleaf', 1], ['Haldi', 'from the kitchen', 'ph-turmeric', 0], ['Chandan', 'from the prayer shelf', 'ph-sandal-sq', 2]];
const SHELF = [['face', 'p-neem-pack'], ['hair', 'p-hairoil'], ['body', 's-cream-wax'], ['soap', 's-red-wine-soap'], ['balms', 's-red-balm']];
export const story = () => ({title: 'Our story', html: scenic('sunset', 'From Indore, in the heart of Malwa', 'Arkraj is made by GRB Ayurved, a skin and hair care maker in Indore, Madhya Pradesh.') + `
  <section class="block triad"><div class="wrap"><div class="head mid"><h2>Herbs you already know</h2><p class="lede">Most of what goes into an Arkraj pack is already part of life in an Indian home.</p></div>
    <ul>${HOME.map(([n, t, img, w]) => `<li style="--wall:url(img/t-wall${w}.webp)">${bowl(img)}<p><b>${n}</b>${t}</p></li>`).join('')}</ul>
    <p class="after">Our recipes follow Ayurvedic tradition, and we make them for skin and hair care today: face packs, washes, hair oils, soaps, waxes and balms.</p></div></section>
  <section class="block"><div class="wrap"><div class="grind dark"><span class="arch2"><img src="img/ph-mortar.webp" alt="Hands grinding herbs in a stone mortar" loading="lazy"></span><div><h2>Say what is in it</h2><p class="lede">Each product page gives the ingredients, the way to use it and the shelf life. If something is missing, we say so.</p><a class="btn gold" href="#/ingredients">See the ingredients${icon('arrow')}</a></div></div></div></section>
  <section class="block"><div class="wrap"><div class="head mid"><h2>Thirty-six products, one kitchen shelf</h2><p class="lede">Prices start at ${rs(Math.min(...PRODUCTS.map(p => p.sizes[0][1])))}, so good care can be an everyday habit.</p></div>
    <ul class="tally">${SHELF.map(([k, img]) => `<li><a href="#/shop/${k}"><img src="img/${img}.webp" alt="" loading="lazy"><b>${PRODUCTS.filter(p => p.cat === k).length}</b><span>${CATS[k][0]}</span></a></li>`).join('')}</ul>
    <p class="after"><a class="btn" href="#/shop">See all products${icon('arrow')}</a></p></div></section>`});
const ASK = {
  Products: [['Where are the products made?', 'In Indore, Madhya Pradesh, by GRB Ayurved.'], ['Where can I see the ingredients?', 'On each product page, under “What’s inside”. You can also start from the <a href="#/ingredients">ingredients page</a>.'], ['Should I test a product first?', 'Yes. Try a little on your inner arm and wait a day before you use it on your face or scalp.'], ['Are they for women only?', 'No. They are made for women and men.'], ['Can children use them?', 'No. Keep all products away from children under 5.'], ['How long do they last?', 'Most have a shelf life of 2 years. Kalonji Hair Oil and Pain Relief Oil have 3 years. The expiry date is printed on the pack.']],
  'Orders and delivery': [['How long does delivery take?', 'Orders are processed in 2 to 3 business days. Delivery within India can take 3 to 4 weeks from the day the order is confirmed.'], ['Do you deliver outside India?', 'No. Products are sold within India only.'], ['How can I follow my order?', 'Use the <a href="#/track">order tracking page</a> with your order number and mobile number.']],
  'Returns and refunds': [['Can I return something?', 'Yes. Ask for a return within 5 days of receiving your order. See the <a href="#/returns">return policy</a>.'], ['When will I get my refund?', 'Once a return is approved, the refund goes to your original payment method within 10 business days.']],
};
export const faq = () => ({title: 'Questions', html: `<section class="page ask"><div class="wrap"><div><h1>Common questions</h1><p class="lede">Not here? <a href="#/contact">Ask us</a>.</p></div><div>${Object.entries(ASK).map(([h, l]) => `<h2 class="group">${h}</h2>${l.map(x => qa(...x)).join('')}`).join('')}</div></div></section>`});
export const contact = () => ({title: 'Contact', html: `<section class="page"><div class="wrap split"><div><h1>Talk to us</h1><p class="lede">Ask about a product, an order or a return.</p><form id="ct" novalidate><div class="fields" style="margin-top:36px">${field('name', 'Your name', 'autocomplete="name"')}${field('email', 'Email', 'type="email" autocomplete="email"')}<div class="field wide"><label for="message">Message</label><textarea id="message" name="message" rows="5"></textarea><span class="err" id="message-e"></span></div></div><button class="btn">Write the email</button><p class="say2" id="ct-m" role="status"></p></form></div>
  <aside class="sum"><h2>Arkraj Ayurved</h2><p><b>Call</b>${SHOP.phones.map(n => `<a href="tel:+91${n}">${show(n)}</a>`).join('')}</p><p><b>Email</b><a href="mailto:${SHOP.mail}">${SHOP.mail}</a></p><p><b>Visit</b>${SHOP.address}<a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SHOP.address)}" target="_blank" rel="noopener">Open in Maps</a></p><p><b>Follow</b><a href="https://www.instagram.com/arkrajayurved/" target="_blank" rel="noopener">Instagram</a><a href="https://www.facebook.com/ArkrajAyurved/" target="_blank" rel="noopener">Facebook</a></p></aside></div></section>`,
  ready(root) { const f = root.querySelector('#ct'); f.onsubmit = e => { e.preventDefault(); const v = check(f); if (!v) return; const link = `mailto:${SHOP.mail}?subject=${encodeURIComponent('Question from ' + v.name)}&body=${encodeURIComponent(v.message + '\n\n' + v.name + '\n' + v.email)}`; root.querySelector('#ct-m').innerHTML = `Your message is ready. <a href="${esc(link)}">Open it in your email app</a> and press send.`; root.querySelector('#ct-m a').focus(); }; }});

const POSTS = {
  'mix-a-face-pack': ['How to mix a face pack', 'Water, rose water or milk, and how thick it should be.', 'ph-clay', [['Start dry', 'Put one or two teaspoons of powder in a small bowl. Steel, glass and clay all work.'], ['Add liquid slowly', 'Use water or rose water if your skin is oily, and raw milk if it is dry. Add a few drops at a time and stir until it is as thick as curd.'], ['Spread, then rest', 'Smooth an even layer over your face and neck. Keep it away from your eyes and lips. Leave it for 15 to 20 minutes.'], ['Rinse with water', 'Wet the pack first so that it softens, then wash it off and pat dry. Mix only what you need, because a wet pack does not keep.']], 'chandan-face-pack'],
  'an-evening-for-your-hair': ['An evening for your hair', 'A slow oil massage, from scalp to tip.', 'ph-oil', [['Take two tablespoons', 'Pour the oil into a small bowl. Long or thick hair may need a little more.'], ['Begin at the scalp', 'Part your hair and work the oil in with your fingertips, not your nails. Move in small circles from the front to the back of your head.'], ['Then the lengths', 'Smooth what is left on your hands from root to tip.'], ['Wait, then wash', 'Leave it for at least 30 minutes, or overnight with a towel on your pillow. Wash with shampoo, comb with your fingers and let it dry in the air.']], 'hair-oil'],
  'test-before-you-use': ['Test it before you use it', 'One small patch, one day of waiting.', 'ph-neem', [['Why it matters', 'Any product can upset some skin, and plants and essential oils are no exception.'], ['Where to put it', 'Put a little on the inside of your arm, just below the elbow. Mix a powder with water first.'], ['Wait a day', 'Rinse it off after the usual time, then leave the skin alone for 24 hours.'], ['If it itches or turns red', 'Wash the area with water and do not use the product. See a doctor if it does not settle.']], 'neem-face-pack'],
};
const leafs = skip => Object.entries(POSTS).filter(([s]) => s !== skip).map(([s, [t, d, img, steps]]) => `<a class="folio" href="#/journal/${s}"><span class="arch2"><img src="img/${img}.webp" alt="" loading="lazy"></span><div><small>${steps.length} short steps</small><h2>${t}</h2><p>${d}</p><em>Read it${icon('arrow')}</em></div></a>`).join('');
export const journal = slug => {
  if (!slug) return {title: 'Journal', html: scenic('lamplit', 'Journal', 'Small habits for skin and hair, explained simply.') + `<section class="block folios"><div class="wrap">${leafs()}</div></section>`};
  const x = Object.hasOwn(POSTS, slug) && POSTS[slug]; if (!x) return null;
  return {title: x[0], html: banner(x[0], x[1], x[2]) + `<section class="page"><div class="wrap article"><ol class="lesson">${x[3].map(([h, t]) => `<li><h2>${h}</h2><p>${t}</p></li>`).join('')}</ol><aside><p class="find2">Goes with this</p>${card(BY[x[4]])}</aside></div></section>
  <section class="block folios more2"><div class="wrap"><div class="head"><h2>Read next</h2><a class="btn thin" href="#/journal">All articles</a></div>${leafs(slug)}</div></section>`};
};

const callUs = `<p>Call <a href="tel:+91${SHOP.phones[1]}">${show(SHOP.phones[1])}</a> or write to <a href="mailto:${SHOP.mail}">${SHOP.mail}</a>.</p>`;
const text = l => l.map(s => s.startsWith('## ') ? `<h2>${esc(s.slice(3))}</h2>` : `<p>${esc(s)}</p>`).join('');
const POLICY = {
  shipping: ['Shipping policy', '<h2>Processing time</h2><p>Orders are processed within 2 to 3 business days. We do not ship or deliver on weekends or holidays. In busy periods it can take a few days longer. If there will be a long delay, we will call or email you.</p><h2>Delivery time</h2><p>Within India, orders arrive within 3 to 4 weeks from the day the order is confirmed. Weather and other events outside our control can affect this.</p><h2>Where we deliver</h2><p>We deliver within India only.</p>'],
  returns: ['Return policy', `<p>You have 5 days after you receive your item to ask for a return.</p><p>When the item reaches us, we inspect it. The return is approved within 2 days.</p><h2>Start a return</h2>${callUs}`],
  refunds: ['Refund policy', `<p>We will tell you when we have received and inspected your return, and whether the refund is approved.</p><p>If it is approved, the money goes back to your original payment method within 10 business days. Your bank or card company may take longer to show it.</p><h2>If it does not arrive</h2><p>If more than 15 business days have passed since we approved your return, please get in touch.</p>${callUs}`],
  privacy: ['Privacy policy', text(DATA.privacy)],
  terms: ['Terms and conditions', text(DATA.terms)],
};
export const policy = k => ({title: POLICY[k][0], html: `<section class="page"><div class="wrap doc"><nav aria-label="Policies">${Object.entries(POLICY).map(([s, [t]]) => `<a href="#/${s}"${s === k ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav><article class="prose"><h1>${POLICY[k][0]}</h1>${POLICY[k][1]}</article></div></section>`});
export const isPolicy = k => Object.hasOwn(POLICY, k);
export const missing = () => ({title: 'Page not found', html: `<section class="page"><div class="wrap narrow"><h1>This page does not exist</h1><p class="lede">The link may be old. Try the shop, or go back to the homepage.</p><p class="act" style="margin-top:28px"><a class="btn" href="#/shop">See all products</a><a href="#/">Homepage</a></p></div></section>`});
