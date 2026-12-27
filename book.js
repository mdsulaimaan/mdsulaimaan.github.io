/* A comic book with turning pages, and a cartoon guide who shows you round. */
{
const $ = q => document.querySelector(q), $$ = q => [...document.querySelectorAll(q)], root = document.documentElement, calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
/* ---------- content that repeats ---------- */
const more = [
  ['Night Patrol', '#3b4fd0', 'AI agents look for security holes overnight, prepare fixes and leave a morning report.', [['Report', 'https://mdsulaimaan.github.io/night-patrol/'], ['Code', 'https://github.com/mdsulaimaan/night-patrol']], '<circle cx="232" cy="42" r="26" fill="#ffe680"/><path d="M0 130h300v40H0z" fill="#1d2a78"/><g stroke="#17121a" stroke-width="6" stroke-linejoin="round"><path d="M118 26q30 14 60-4 4 74-30 104-34-30-30-100z" fill="#7ee0c3"/><path d="M134 74l12 14 24-32" fill="none" stroke-width="11"/><path d="M40 130V92h34v38M212 130V84h48v46" fill="#ef3e5b"/></g><path d="M178 60l90 46v-64z" fill="#ffe680" opacity=".55"/>'],
  ['CLIPRIP', '#35c27a', 'Long YouTube videos go in. Short clips with captions come out. In progress.', [], '<g stroke="#17121a" stroke-width="6" stroke-linejoin="round"><path d="M20 44h150v84H20z" fill="#fff"/><path d="M20 44h150v18H20zM20 110h150v18H20z" fill="#17121a"/><path d="M80 70l34 16-34 16z" fill="#ef3e5b"/><path d="M206 24h62v112h-62z" fill="#ffcf3f"/><path d="M226 62l28 16-28 16z" fill="#ef3e5b"/><path d="M216 112h42" stroke-width="9"/><path d="M172 30l28 112" stroke-dasharray="12 9"/></g>'],
  ['LASTREP', '#19a7d8', 'A free fitness app: workouts, timers and runs. 880 exercises, and it works offline.', [['Code', 'https://github.com/mdsulaimaan/lastrep']], 'gym'],
  ['Blog robot', '#ff8f45', 'Reads the news, picks a topic, then writes and publishes an illustrated post.', [], '<g stroke="#17121a" stroke-width="6" stroke-linejoin="round"><path d="M86 48h96v80H86z" fill="#e9eef5"/><path d="M134 48V26" /><circle cx="134" cy="20" r="9" fill="#ef3e5b"/><path d="M100 66h68v28h-68z" fill="#17121a"/><circle cx="118" cy="80" r="7" fill="#7ee0c3" stroke="none"/><circle cx="150" cy="80" r="7" fill="#7ee0c3" stroke="none"/><path d="M112 112h44"/><path d="M206 40h66v88h-66z" fill="#fff"/><path d="M216 56h46v22h-46z" fill="#19a7d8"/><path d="M216 92h46M216 106h46M216 118h30M182 96l24-10"/></g>'],
  ['AgriLynx', '#8ccf4d', 'Field sensors report in, and farmers hear about trouble early. Python and MongoDB.', [], '<circle cx="246" cy="40" r="24" fill="#ffe680" stroke="#17121a" stroke-width="6"/><path d="M0 118q80-26 150-6t150-6v64H0z" fill="#7a4a2c"/><g stroke="#17121a" stroke-width="6" stroke-linejoin="round" fill="#2f9a45"><path d="M70 120V70q-34 0-36-30 34-2 36 30 2-36 38-38 0 36-38 38"/><path d="M196 116V64" fill="none"/><path d="M180 40h32v28h-32z" fill="#fff"/><path d="M168 30q28-26 56 0M178 40" fill="none"/></g>'],
  ['Club of Tech', '#ef3e5b', 'Short videos and free study tools that make tech easy for college students.', [['YouTube', 'https://www.youtube.com/@cluboftechindia'], ['Tools', 'https://github.com/mdsulaimaan/cluboftech-skills']], '<g stroke="#17121a" stroke-width="6" stroke-linejoin="round"><path d="M44 26h170v104H44z" fill="#fff" /><path d="M108 54l50 26-50 26z" fill="#19a7d8"/><path d="M236 58q22 20 0 42M254 44q36 34 0 70" fill="none"/><path d="M92 130h74v14H92z" fill="#ffcf3f"/></g>']
];
$('#rack').innerHTML = more.map(([n, c, t, l, a], i) => `<li class="in" style="--c:${c};--t:${.12 + i * .1}s"><h3>${n}</h3>${a === 'gym' ? '<img class="pic" src="art/gym.webp" alt="">' : `<svg viewBox="0 0 300 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${a}</svg>`}<p>${t}${l.map(([k, u]) => ` <a href="${u}">${k}</a>`).join('')}</p></li>`).join('');
const jobs = [
  ['Nov 2026 to now', 'Alfanar, Riyadh', 'COOP trainee. I’m building a live dashboard, 12-hour reports and a fault assistant for a production machine.', 'art/factory.webp', '52% 40%', '#5a4fa8'],
  ['Jun to Jul 2026', 'Eagle-Hitech Softclou', 'Data analyst internship. I cleaned real datasets with Python and explored them for patterns.', 'art/laptop.webp', '38% 50%', '#7ee0c3'],
  ['Dec 2025', 'Tamizhan Skills', 'Remote internship in data science and analytics, with hands-on data projects.', 'art/laptop.webp', '86% 50%', '#7ee0c3']
];
$('#cols').innerHTML = jobs.map(([d, n, t, a, o, c], i) => `<article class="in" style="--c:${c};--t:${.1 + i * .16}s"><img src="${a}" style="object-position:${o}" alt=""><div><b>${d}</b><h3>${n}</h3><p>${t}</p></div></article>`).join('');
const certs = [['cert-nptel', 'The Joy of Computing using Python', 'NPTEL and IIT Madras, Elite, 2025'], ['cert-rise', 'Data Science and Analytics', 'Tamizhan Skills RISE, Dec 2025'], ['cert-krirk', 'Exchange program', 'Krirk University, Bangkok, 2024'], ['cert-campuscrew', 'CampusCrew Ambassador', 'December 2026'], ['cert-winter-hacks', 'Winter Hacks', 'WeMakeDevs and AWS, 2026'], ['cert-night-shift', 'Night Shift', 'WeMakeDevs, Sonar, Future AGI, 2026']];
$('#pins').innerHTML = certs.map(([f, t, d], i) => `<li class="in" style="--t:${.1 + i * .1}s"><button data-big="img/${f}.jpg" style="--q:${[-2, 1.4, -1, 1.8, -1.6, 1][i]}deg"><img src="img/${f}.jpg" alt=""><span><b>${t}</b>${d}</span></button></li>`).join('');

/* ---------- the pages, and what the guide says on each ---------- */
const P = $$('.p'), N = P.length, names = ['Cover', 'About', 'Education', 'Skills', 'Experience', 'Andaaz', 'Innovation DNA', 'Machine monitor', 'Inkreel', 'More projects', 'Awards', 'Certificates', 'Resume', 'Contact'];
const says = [
  ['Welcome. I’m Mohammed Sulaimaan, and this is my portfolio. Open it and I’ll take you through it step by step.'],
  ['Let’s start with me. I’m an AI and data science student from Chennai, now training in Riyadh.', '#origin .card h2'],
  ['I study at Dhaanish Chennai College of Engineering, with a CGPA of 9.13.', '#edu .pow'],
  ['These are the tools I use. I build with AI coding tools and test the results carefully.', '#powers dl div:last-child'],
  ['I’m currently a COOP trainee at Alfanar in Riyadh. Before that, I did two data internships.', '#cols article:first-child div'],
  ['Now, my projects. Andaaz turns spoken Tamil recipes into measured recipe cards. You can try it live.', '#andaaz .go a'],
  ['Innovation DNA is a team project. It gives students a clear plan for every day.', '#dna h2'],
  ['At Alfanar, I’m building a live monitoring system for a nine-station production machine.', '#machine .zap'],
  ['Inkreel turns videos, PDFs and notes into drawings that are easier to understand.', '#inkreel h2'],
  ['I also have six smaller projects. Night Patrol prepares security fixes overnight.', '#rack li'],
  ['We won third prize at a 24-hour AI hackathon in Kochi.', '#awards .won li:nth-child(2) b'],
  ['These are my certificates. Select any one to read it.', '#pins button'],
  ['Here is my full resume on one page, along with my code on GitHub.', '#cvp .open button'],
  ['Thank you for reading. If you’d like to work together, email is the best way to reach me.', '#copy']
];
const desks = ['#ff9d4f', '#5cc8ee', '#c3b4ff', '#7ee0c3', '#ff9db5', '#8fd0f5', '#ffb867', '#ffc94a'];
P.slice(1).forEach(p => { p.style.setProperty('--pencil', `url(art/pages/${p.id}-p.webp)`); p.style.setProperty('--sketch', `url(art/phone/${p.id}.webp)`); });

/* ---------- questions he can answer. The answers are written here, so they are always true to the book ---------- */
const known = [
  ['andaaz recipe cook cooking tamil voice kitchen food', 'Andaaz turns a Tamil voice note into a recipe card with real measurements. It runs on AWS, and you can try it live.', 5, '#andaaz .go a'],
  ['innovation dna students roadmap career startup operating platform', 'Innovation DNA plans a student’s path day by day. I’m building it with a team, and I made the mentor and institution dashboards.', 6, '#dna h2'],
  ['machine monitor factory wire plc opc industrial dashboard', 'At Alfanar, I’m building live monitoring for a wire machine: a dashboard, 12-hour reports and an assistant for faults.', 7, '#machine .zap'],
  ['inkreel visual notes pdf draw drawing learn', 'Inkreel turns videos, PDFs and notes into drawings. It’s open source and still in progress.', 8, '#inkreel h2'],
  ['night patrol security sonar bugs holes', 'Night Patrol uses a group of AI agents to prepare security fixes overnight. A person approves every one.', 9, '#rack li:nth-child(1)'],
  ['cliprip clips shorts captions', 'CLIPRIP turns long YouTube videos into short clips with captions. It’s still in progress.', 9, '#rack li:nth-child(2)'],
  ['lastrep gym fitness workout exercise', 'LASTREP is a free fitness app with workouts, timers and run tracking. It works offline.', 9, '#rack li:nth-child(3)'],
  ['blog robot blogger n8n automation news', 'My blog automation reads the news, picks a topic, then writes and publishes an illustrated post.', 9, '#rack li:nth-child(4)'],
  ['agrilynx farm farmer farmers agriculture sensor sensors', 'AgriLynx collects readings from sensors in the field, so farmers hear about problems early.', 9, '#rack li:nth-child(5)'],
  ['club tech youtube channel instagram content', 'Club of Tech is where I make short videos and free study tools for college students.', 9, '#rack li:nth-child(6)'],
  ['project projects built build built make made best portfolio app apps', 'I have four main projects: Andaaz, Innovation DNA, the machine monitor and Inkreel. Let’s start with Andaaz.', 5, '#andaaz h2'],
  ['experience work worked working job jobs intern internship internships company companies alfanar riyadh saudi coop', 'I’m a COOP trainee at Alfanar in Riyadh. Before that, I did internships at Eagle-Hitech Softclou and Tamizhan Skills.', 4, '#cols article:first-child div'],
  ['eagle hitech softclou analyst dataset datasets cleaning', 'At Eagle-Hitech Softclou, I cleaned real datasets with Python and explored them for patterns.', 4, '#cols article:nth-child(2) div'],
  ['tamizhan rise remote', 'At Tamizhan Skills, I did a remote internship in data science and analytics in December 2025.', 4, '#cols article:nth-child(3) div'],
  ['krirk bangkok thailand exchange abroad', 'I joined an academic and cultural exchange at Krirk University in Bangkok in November 2024.', 2, '#edu .b2'],
  ['award awards prize won win winner hackathon hackathons trophy achievement achievements', 'Best Student of the Year 2026, Best Student Award 2024, and third prize at the AI Innovation Hackathon in Kochi.', 10, '#awards .won li b'],
  ['skill skills tools language languages stack technology python sql javascript react aws cloud code coding programming', 'Mainly Python, SQL and JavaScript, with AWS and data tools. I build with AI coding tools and test the results.', 3, '#powers dl div'],
  ['certificate certificates certification certifications certified nptel course courses iit', 'Here are six certificates. The NPTEL one, from IIT Madras, is at Elite level.', 11, '#pins button'],
  ['contact email mail hire hiring reach linkedin leetcode message connect phone call talk', 'Email is the best way to reach me: wavetotechies@gmail.com. My other links are here too.', 13, '#copy'],
  ['resume cv pdf download', 'Here is my resume, on one page.', -1],
  ['github repo repos repository repositories source', 'My code is on GitHub. These links open the main projects.', 12, '#cvp .b3'],
  ['study studying student college university degree education cgpa gpa marks graduate graduation year', 'I study AI and data science at Dhaanish Chennai College of Engineering. My CGPA is 9.13, and I graduate in 2028.', 2, '#edu .b1'],
  ['who about yourself you name introduce sulaimaan mohammed from chennai', 'I’m Mohammed Sulaimaan S, an AI and data science student from Chennai. I turn real problems into useful tools.', 1, '#origin .card'],
  ['ai real bot robot human chatgpt claude cartoon alive', 'I’m a cartoon version of Sulaimaan with saved answers, not a live AI. For anything else, please email him.', 13, '#copy'],
  ['hello hi hey salam vanakkam morning evening', 'Hello, and welcome. Ask me about my projects, my experience or my awards.', null],
  ['thanks thank great cool nice awesome love', 'Thank you. I appreciate it.', null]
];
const starters = ['Projects', 'Experience', 'Skills', 'Awards', 'Contact'];
const stop = new Set('the a an is are was were do did does have has had i me my your of in on at to for and or what where when how which can could tell show about with any some it this that'.split(' '));
function answer(q) {
  const words = q.toLowerCase().replace(/[^a-z0-9\u0b80-\u0bff ]/g, ' ').split(/\s+/).filter(Boolean); let best = null, top = 0;
  known.forEach((k, i) => { const keys = k[0].split(' '); let s = 0; words.forEach(w => { if (stop.has(w)) return; if (keys.includes(w)) s += w === 'you' ? .5 : w === 'ai' ? 1 : i < 10 ? 2.1 : 2; else if (w.length > 4 && keys.some(x => x.length > 4 && (x.startsWith(w.slice(0, 5)) && Math.abs(x.length - w.length) < 4))) s += 1.4; }); if (s > top) { top = s; best = k; } });
  return top >= 1 ? best : null;
}

/* ---------- the book ---------- */
const PW = 1080, PH = 1660, desk = $('#desk'), book = $('#book'), guide = $('#guide'), turn = $('#turn');
let one = false, phone = false, S = 1, W = 0, H = 0, at = 0, busy = false, wait = null, asking = false, G = {};
const spread = p => Math.ceil(p / 2), first = s => s === 0 ? 0 : s * 2 - 1, stopOf = p => one ? p : spread(p), last = () => one ? N - 1 : N / 2;
const sides = s => one ? [null, s] : [s ? s * 2 - 1 : null, s < N / 2 ? s * 2 : null];   // left and right page at a stop
const stopNow = () => stopOf(at), pagesAt = s => sides(s).filter(v => v !== null);
function place(s) { // where the book sits. A closed book is centred in its space
  if (phone) return { x: 0, y: 0 }; const y = NAV + (H - NAV - PH * S) * .38;
  if (one) { const w = PW * S, free = W - w - 96 * S - 14, col = Math.min(420, free); return { x: W - w - 96 * S - 14 - (free - col) / 2 - w, y }; }
  const w = PW * 2 * S, free = W - w - 96 * S - 14, col = Math.min(480, free), x = W - w - 96 * S - 14 - (free - col) / 2; return { x: s === 0 ? x - PW * S * .5 : s === last() ? x + PW * S * .5 : x, y };
}
/* three formats: an open book on laptops, one big page beside the guide in narrow windows and tablets, full-width scrolling pages on phones */
let NAV = 52, dock = 66;
function layout() {
  W = root.clientWidth; H = innerHeight; phone = W < 640; NAV = phone ? 50 : 52; const two = Math.min((H - NAV - 16) / PH, (W - Math.max(260, W * .25)) / (PW * 2 + 96)), solo = Math.min((H - NAV - 16) / PH, (W - 262) / (PW + 96));
  one = phone || W / H < 1.15 || two < .34; S = phone ? W / PW : one ? solo : two; const mode = phone ? 'ph' : one ? 'wide solo' : 'wide'; root.classList.remove('ph', 'wide', 'solo', 'duck'); root.classList.add(...mode.split(' ')); book.classList.toggle('one', one);
  dock = phone ? $('#ctl').offsetHeight : 0; root.style.setProperty('--dock', dock + 'px'); book.style.setProperty('--rh', phone ? (H - NAV - dock) / S + 'px' : PH + 'px');
  book.classList.add('still'); guide.classList.add('still'); show(); book.offsetWidth; requestAnimationFrame(() => { book.classList.remove('still'); guide.classList.remove('still'); });
}
function show() {
  const s = stopNow(), [l, r] = sides(s), b = place(s); book.style.transform = `translate(${b.x}px,${b.y}px) scale(${S})`; const shut = !one && (s === 0 || s === last());
  P.forEach((p, i) => { p.classList.toggle('l', i === l); p.classList.toggle('r', i === r); p.inert = i !== l && i !== r; }); book.style.height = phone ? P[r].offsetHeight + 'px' : ''; root.classList.toggle('ends', s === 0 || s === last()); book.classList.toggle('shut', shut); book.classList.toggle('home', s === 0);
  const thick = q => `${-6 - 22 * q}px`; book.style.setProperty('--el', l === null ? '1080px' : thick(s / last())); book.style.setProperty('--er', r === null ? '1080px' : thick(1 - s / last()));
  document.body.style.setProperty('--desk', desks[spread(at)]); document.body.style.backgroundColor = desks[spread(at)];
  $('#earn').hidden = s === last(); $$('#tabs button').forEach(t => t.classList.toggle('now', pagesAt(s).some(p => p >= +t.dataset.a && p <= +t.dataset.b)));
  $('#prev').hidden = s === 0; const n = s < last() ? sides(s + 1).find(v => v !== null) : 0; $('#next').textContent = s === 0 ? 'Open the book' : s === last() ? 'Start again' : `Next: ${n === 5 ? 'Projects' : names[n]}`; $('#next').setAttribute('aria-label', s === 0 ? 'Open the book' : s === last() ? 'Start again' : 'Next page: ' + names[n]);
  stand(s); const nx = $('#next'), full = nx.textContent; for (const v of [full, full.replace('Next: ', ''), 'Next']) { nx.textContent = v; if (nx.scrollWidth <= nx.clientWidth) break; }
}
function land() { pagesAt(stopNow()).forEach(i => { const p = P[i]; if (!p.classList.contains('seen')) { p.classList.add('seen'); setTimeout(() => p.classList.add('done'), 2200); } }); }

/* where the guide stands: on the cover, beside the book, or on the back page */
function stand(s) {
  const b = place(s), t = $('#talk').style, onCover = s === 0, onEnd = s === last(), ends = onCover || onEnd, tail = $('.tail').style; let x, y, k; const pageLeft = b.x + (one || onCover ? PW * S : 0);
  if (phone) {
    const floor = H - dock; ['left', 'width', 'top', 'bottom', '--tx', '--tw', '--ty', '--cy'].forEach(v => t.removeProperty(v)); tail.display = '';
    if (ends) { const top = NAV + (onCover ? 505 : $('.mail').offsetTop + $('.mail').offsetHeight + 14) * S, room = floor - top; k = Math.min(room / (onCover ? 1420 : 1100), W * 1.02 / 1386); x = (W - 1386 * k) / 2; y = Math.max(floor - 1831 * k, top); }
    else { k = .152; x = -178 * k; y = floor - 800 * k; }
    guide.style.transform = `translate(${x}px,${y}px) scale(${k})`; return;
  }
  if (ends) { k = PH * S * (onCover ? .635 : .5) / 1831; x = pageLeft + (PW * S - 1386 * k) / 2; y = b.y + PH * S - 1831 * k - 5 * S; }
  else { const free = pageLeft; k = Math.min((free + 40) / 1386, (H * .54) / 1440); x = Math.max(-150 * k, (free - 1500 * k) / 2 - 20); y = H - 1420 * k; }
  guide.style.transform = `translate(${x}px,${y}px) scale(${k})`;
  const w = Math.min(420, pageLeft - 36), left = ends ? Math.max(18, pageLeft - w - 40) : Math.max(18, (pageLeft - w) / 2 - 4); t.setProperty('--tw', w + 'px'); t.setProperty('--tx', left + 'px'); t.top = 'auto'; t.bottom = ends ? H * .46 + 'px' : H - y + 24 + 'px';
  t.setProperty('--cy', ends ? H * .46 - 14 - $('#ctl').offsetHeight + 'px' : '20px'); tail.display = ends ? 'none' : ''; tail.setProperty('--tail', clamp(x + 470 * k - left, 20, w - 90) + 'px');
}

/* a sheet of paper that bends: ten strips, each hinged on the one before */
const STR = 10, SW = PW / STR, tex = i => i === null || i === undefined ? '' : `url(art/pages/${P[i].id}${P[i].classList.contains('seen') || i === 0 ? '' : '-p'}.webp)`;
function leaf(front, back) {
  const el = document.createElement('div'); el.className = 'leaf'; el.style.setProperty('--w', SW + 'px'); let host = el; const strips = [];
  for (let i = 0; i < STR; i++) { const s = document.createElement('div'); s.className = 's'; s.style.width = SW + 'px'; const f = document.createElement('i'), b = document.createElement('i'); b.className = 'b'; f.style.background = `${tex(front)} ${-i * SW}px 0/${PW}px ${PH}px #fdf8ea`; b.style.background = `${tex(back)} ${-(STR - 1 - i) * SW}px 0/${PW}px ${PH}px #efe6cf`; s.append(f, b); host.append(s); strips.push(s); host = s; }
  turn.append(el); return { el, strips };
}
const io = t => t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2, clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
function bend(L, t, z) { // t: 0 lies on the right, 1 lies on the left
  const inner = -180 * io(clamp((t - .16) / .84)), outer = -180 * io(clamp(t / .84)), d = (outer - inner) / (STR - 1); L.el.style.transform = `translateZ(${z}px)`; let a = 0;
  L.strips.forEach((s, i) => { const r = i ? d * 1.0 : inner; a += r; s.style.transform = `rotateY(${r}deg)`; const e = Math.sin(clamp(-a / 180) * Math.PI); s.children[0].style.setProperty('--d', (e * .34).toFixed(3)); s.children[1].style.setProperty('--d', (e * .2).toFixed(3)); });
}
function go(p, then) {
  p = clamp(p, 0, N - 1); const from = stopNow(), to = stopOf(p); if (busy) { wait = [p, then]; return; } if (from === to) { at = p; then ? then() : speak(p); return; }
  busy = true; todo = null; clearTimeout(second); hush(); unmark(); const dir = to > from ? 1 : -1, steps = Math.abs(to - from), count = Math.min(steps, 4), a = sides(from), b = sides(to);
  const finish = () => { turn.innerHTML = ''; show(); busy = false; const fresh = !P[p].classList.contains('done'); land(); setTimeout(() => todo && mark(todo), calm ? 0 : fresh ? 1180 : 80); if (wait) { const w = wait; wait = null; go(...w); } };
  at = p; if (calm) { (then || (() => speak(p)))(); return finish(); }
  if (phone) { // the real page swings over, hinged on its left edge
    const A = P[sides(from)[1]], B = P[p], off = desk.scrollTop / S, mid = (desk.clientHeight / 2) / S; at = p; show(); A.classList.add('r'); A.style.top = -off + 'px'; desk.scrollTop = 0; root.classList.remove('duck'); book.style.height = '100%'; rustle(1); (then || (() => speak(p)))();
    const top = dir > 0 ? A : B; top.style.zIndex = 5; top.style.transformOrigin = `0 ${mid + (top === A ? off : 0)}px`; const f = [{ transform: 'perspective(3400px) rotateY(0deg)', filter: 'brightness(1)' }, { transform: 'perspective(3400px) rotateY(-55deg) skewY(-3deg)', filter: 'brightness(.86)', offset: .6 }, { transform: 'perspective(3400px) rotateY(-91deg) skewY(0deg)', filter: 'brightness(.7)' }];
    top.animate(f, { duration: 520, easing: 'cubic-bezier(.45,0,.35,1)', direction: dir > 0 ? 'normal' : 'reverse', fill: 'both' }).finished.then(a => { a.cancel(); top.style.zIndex = top.style.transformOrigin = A.style.top = ''; finish(); }); return;
  }
  // stops in between, so that a long jump riffles real pages
  const mid = [from]; for (let i = 1; i < count; i++) mid.push(from + dir * Math.round(steps * i / count)); mid.push(to); const L = [];
  for (let i = 0; i < count; i++) { const lo = sides(Math.min(mid[i], mid[i + 1])), hi = sides(Math.max(mid[i], mid[i + 1])); L.push(leaf(lo[1], one ? null : hi[0])); }
  // pages lying still under the turning ones
  const still = dir > 0 ? [a[0], b[1]] : [b[0], a[1]]; if (one) still[1] = dir > 0 ? b[1] : a[1]; show(); if (still[0] === null) book.style.setProperty('--el', '1080px'); if (still[1] === null) book.style.setProperty('--er', '1080px'); (then || (() => speak(p)))(); P.forEach((q, i) => { q.classList.toggle('l', i === still[0]); q.classList.toggle('r', i === still[1]); });
  const T = one ? 760 : 980, gap = 130, t0 = performance.now(), total = T + gap * (count - 1); rustle(count);
  L.forEach((l, i) => bend(l, dir > 0 ? 0 : 1, 2 + (dir > 0 ? count - i : count - i) * 3));
  (function tick(now) { const k = now - t0; L.forEach((l, i) => { const t = clamp((k - i * gap) / T), u = dir > 0 ? t : 1 - t; bend(l, u, 2 + (t < .5 ? count - i : i + 1) * 3); if (one) l.el.style.opacity = dir > 0 ? clamp((1 - t) * 5) : clamp(t * 5); }); if (k < total) requestAnimationFrame(tick); else finish(); })(t0);
}

/* ---------- his voice, face and hands ---------- */
let typing, second, mouth, sound = false, talkEnd = 0;
const face = n => { guide.classList.remove('m-1', 'm-2', 'm-3'); if (n) guide.classList.add('m-' + n); };
const pose = (n, ms) => { face(n); clearTimeout(mouth); mouth = setTimeout(() => face(0), ms); };
const hush = () => { clearInterval(typing); clearTimeout(mouth); face(0); try { speechSynthesis.cancel(); } catch {} };
function voice(text) { if (!sound || !('speechSynthesis' in window)) return; const u = new SpeechSynthesisUtterance(text.replace(/’/g, "'")); const v = speechSynthesis.getVoices(); u.voice = v.find(x => x.lang === 'en-IN' && /male|ravi|prabhat|rishi/i.test(x.name) && !/female/i.test(x.name)) || v.find(x => x.lang.replace('_', '-') === 'en-IN') || v.find(x => x.lang.startsWith('en')) || null; u.rate = 1.04; speechSynthesis.speak(u); }
let tuck; const away = () => { clearTimeout(tuck); if (phone) tuck = setTimeout(() => { if (phone && !asking && !busy && !root.classList.contains('ends')) root.classList.add('duck'); }, 4800); };
function say(text, done) {
  hush(); clearTimeout(tuck); if (phone && desk.scrollTop < 24) root.classList.remove('duck'); $('#live').textContent = text; voice(text); const el = $('#line'); let n = 0; const draw = () => { el.textContent = text.slice(0, n); const u = document.createElement('u'); u.textContent = text.slice(n); u.setAttribute('aria-hidden', 'true'); el.append(u); };
  if (calm) { n = text.length; draw(); face(3); away(); done && done(); return; } draw(); let k = 0;
  typing = setInterval(() => { n = Math.min(text.length, n + 2); k++; draw(); const c = text[n - 1]; if (k % 3 === 0) face(/[ ,.!?]/.test(c) ? 0 : Math.random() < .5 ? 1 : 2); if (k % 9 === 0) { guide.style.setProperty('--nod', (Math.random() * 7 - 3.5).toFixed(1) + 'deg'); guide.style.setProperty('--lift', (Math.random() * -9).toFixed(0) + 'px'); } if (n >= text.length) { clearInterval(typing); guide.style.setProperty('--nod', '0deg'); guide.style.setProperty('--lift', '0px'); pose(3, 1900); away(); done && done(); } }, 42);
}
(function blink() { setTimeout(() => { guide.classList.add('shuteye'); setTimeout(() => guide.classList.remove('shuteye'), 130); blink(); }, 1800 + Math.random() * 3200); })();
function ring(sel) { // a quick marker circle round the thing he is talking about
  $$('.ring').forEach(r => r.remove()); const el = sel && $(sel); if (!el) return; const p = el.closest('.p'); if (!p.matches('.l,.r')) return; const a = p.getBoundingClientRect(), b = el.getBoundingClientRect(), w = b.width / S, h = b.height / S, x = (b.left - a.left) / S - 11, y = (b.top - a.top) / S - 11, m = 20;
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('class', 'ring');
  if (el.tagName === 'H2') { const g = document.createRange(); g.selectNodeContents(el); const tw = g.getBoundingClientRect().width / S; s.style.cssText = `left:${x - 4}px;top:${y + h - 6}px;width:${tw + 20}px;height:20px`; s.innerHTML = `<path d="M0 0"/><path pathLength="1" d="M2 10 C${tw * .3} 0 ${tw * .5} 14 ${tw * .7} 7 S${tw * .95} 4 ${tw + 14} 9"/>`; p.append(s); return; } s.style.cssText = `left:${x - m}px;top:${y - m}px;width:${w + m * 2}px;height:${h + m * 2}px`; const X = w + m * 2, Y = h + m * 2, r = Math.min(70, Y / 2.2), d = `M${X * .3} ${8} C${X * .7} ${-12} ${X} ${-6} ${X - 4} ${Y * .5} S${X * .7} ${Y + 8} ${X * .4} ${Y} S${-8} ${Y + 4} ${4} ${Y * .46} S${X * .1} ${-10} ${X * .52} ${2}`; s.innerHTML = `<path pathLength="1" d="${d}"/><path pathLength="1" d="${d}"/>`; p.append(s);
}
let todo = null; const unmark = () => { $$('.ring').forEach(r => r.remove()); guide.classList.remove('point'); };
function mark(sel) { if (busy) { todo = sel; return; } todo = null; const s = stopNow(); ring(sel); guide.classList.toggle('point', !phone && (!one || W > 900) && !!sel && s !== 0 && s !== last()); }
function speak(p) {
  clearTimeout(second); if (asking) toggleAsk(false); const here = pagesAt(stopNow());
  if (here.length === 2 && p === here[0]) { say(says[p][0], () => { second = setTimeout(() => { if (busy || asking) return; say(says[here[1]][0]); mark(says[here[1]][1]); }, 4200); }); } else say(says[p][0]); mark(says[p][1]);
}
function toggleAsk(on) { asking = on; if (on) root.classList.remove('duck'); clearTimeout(second); $('#ask').hidden = !on; $('#talk').classList.toggle('asking', on); $('#askb').textContent = on ? 'Close' : 'Ask me'; $('#askb').setAttribute('aria-expanded', on); if (on) { unmark(); $('#chips').innerHTML = ''; starters.forEach(q => { const b = document.createElement('button'); b.type = 'button'; b.textContent = q; b.onclick = () => reply(q); $('#chips').append(b); }); say('What would you like to know?'); if (!phone) $('#q').focus({ preventScroll: true }); } }
function reply(q) {
  const k = answer(q); $('#q').value = ''; $('#q').blur(); const stay = t => { say(t); };
  if (!k) { return stay('That isn’t covered in this portfolio, so I won’t guess. Please email me and I’ll answer it myself.'); }
  const [, text, page, sel] = k; if (page === null) return stay(text); toggleAsk(false); if (page < 0) { say(text); return setTimeout(openResume, 900); }
  go(page, () => { say(text); mark(sel); });
}

/* ---------- a paper sound, made from noise ---------- */
let ac; function rustle(n) { if (!sound) return; ac ||= new (window.AudioContext || window.webkitAudioContext)(); for (let j = 0; j < n; j++) { const len = .42, b = ac.createBuffer(1, ac.sampleRate * len, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) { const t = i / d.length; d[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * t) ** 2 * (.5 + .5 * Math.random()); } const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = b; f.type = 'bandpass'; f.Q.value = .7; f.frequency.setValueAtTime(900, ac.currentTime + j * .13); f.frequency.linearRampToValueAtTime(3600, ac.currentTime + j * .13 + len); g.gain.value = .3; s.connect(f).connect(g).connect(ac.destination); s.start(ac.currentTime + j * .13); } }

/* ---------- ways to turn the page ---------- */
const forward = () => { const s = stopNow(); go(s === last() ? 0 : one ? at + 1 : first(s + 1)); }, backward = () => { const s = stopNow(); if (s) go(one ? at - 1 : first(s - 1)); };
$('#next').onclick = $('#earn').onclick = forward; $('#prev').onclick = backward; $('#logo').onclick = () => go(0); $('#askb').onclick = () => { if (asking) speak(pagesAt(stopNow())[0]); else toggleAsk(true); }; $('#ask').onsubmit = e => { e.preventDefault(); const q = $('#q').value.trim(); if (q) reply(q); };
$('#tabs').innerHTML = [['About', 1, 1, '#ffd76a'], ['Education', 2, 2, '#8fd8f3'], ['Skills', 3, 3, '#ffc65c'], ['Experience', 4, 4, '#b9a7ff'], ['Projects', 5, 9, '#7ee0c3'], ['Awards', 10, 10, '#ffa964'], ['Certificates', 11, 11, '#e3b277'], ['Resume', 12, 12, '#9fc3ff'], ['Contact', 13, 13, '#ff8297']].map(([n, a, b, c]) => `<button data-a="${a}" data-b="${b}" style="--c:${c}">${n}</button>`).join(''); $$('#tabs button').forEach(t => t.onclick = () => go(+t.dataset.a));
$('#thumbs').innerHTML = names.map((n, i) => `<li><button data-p="${i}"><img src="art/pages/${P[i].id}.webp" alt="" loading="lazy">${n}</button></li>`).join(''); $('#all').onclick = () => $('#toc').showModal(); $$('#thumbs button').forEach(b => b.onclick = () => { $('#toc').close(); go(+b.dataset.p); });
addEventListener('keydown', e => { if ($('dialog[open]') || e.target.matches('input')) return; if (e.key === ' ' && e.target.closest('a,button')) return; const d = { ArrowRight: 1, ArrowDown: 1, PageDown: 1, ' ': 1, ArrowLeft: -1, ArrowUp: -1, PageUp: -1 }[e.key]; if (d) { e.preventDefault(); d > 0 ? stopNow() < last() && forward() : backward(); } });
let roll = 0, rest = 0; addEventListener('wheel', e => { if (phone || $('dialog[open]')) return; const now = performance.now(); if (now - rest < 160 || busy) { rest = now; roll = 0; return; } roll += e.deltaY + e.deltaX; if (Math.abs(roll) > 50) { roll > 0 ? stopNow() < last() && forward() : backward(); roll = 0; rest = now; } }, { passive: true });
desk.addEventListener('scroll', () => { if (phone) root.classList.toggle('duck', (desk.scrollTop > 24 || root.classList.contains('duck') && desk.scrollTop > 0) && !asking && !busy && !root.classList.contains('ends')); }, { passive: true });
let sx = null, sy; desk.addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true }); desk.addEventListener('touchend', e => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; sx = null; if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) dx < 0 ? stopNow() < last() && forward() : backward(); }, { passive: true });
$('#snd').onclick = e => { sound = !sound; e.currentTarget.firstElementChild.textContent = sound ? 'Sound on' : 'Sound off'; e.currentTarget.setAttribute('aria-pressed', sound); if (sound) { rustle(1); voice($('#live').textContent); } else hush(); };

/* ---------- pop-ups ---------- */
const openResume = () => { if (!$('#resume').open) $('#resume').showModal(); $('#resume').scrollTop = 0; };
$$('[data-resume]').forEach(b => b.addEventListener('click', openResume)); $$('[data-close]').forEach(b => b.onclick = () => b.closest('dialog').close()); $$('dialog').forEach(d => d.addEventListener('click', e => { if (e.target === d) d.close(); }));
document.addEventListener('click', e => { const b = e.target.closest('[data-big]'); if (b) { $('#big').src = b.dataset.big; $('#big').alt = b.querySelector('img').alt || b.textContent; $('#look').showModal(); } });
$('#copy').onclick = async e => { const b = e.currentTarget; try { await navigator.clipboard.writeText('wavetotechies@gmail.com'); b.textContent = 'Copied!'; } catch { b.textContent = 'Select it above'; } setTimeout(() => b.textContent = 'Copy email', 2000); };
fetch('resume.pdf', { method: 'HEAD' }).then(r => { if (r.ok && /pdf/.test(r.headers.get('content-type') || '')) $('#pdf').hidden = false; }).catch(() => {});

P[0].classList.add('seen', 'done'); layout(); P.forEach((p, i) => { for (const u of phone ? i ? [`phone/${p.id}`] : [] : i ? [`pages/${p.id}`, `pages/${p.id}-p`] : [`pages/${p.id}`]) { const m = new Image(); m.src = `art/${u}.webp`; } }); let size = W + 'x' + H; addEventListener('resize', () => { if (document.activeElement === $('#q') && phone) return; if (!busy) layout(); }); speak(0);
}
