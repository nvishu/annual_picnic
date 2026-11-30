const $ = id => document.getElementById(id);
const C = CONFIG;
const fill = (id, list, ph) => $(id).innerHTML = `<option value="" disabled selected>${ph}</option>` + list.map(o => `<option>${o}</option>`).join('');
fill('gender', C.gender, 'Select gender'); fill('route', C.routes, 'Select route'); fill('pickup', C.pickups, 'Select pickup point');
fill('food', C.food, 'Select food'); fill('shift', C.extra1.options, 'Select ' + C.extra1.label.toLowerCase()); fill('days', C.extra2.options, 'Select ' + C.extra2.label.toLowerCase());
$('l1').textContent = $('h1').textContent = C.extra1.label; $('l2').textContent = $('h2').textContent = C.extra2.label;
document.title = C.event.name + ' · Registration';
$('meta').innerHTML = [C.event.date, C.event.venue].filter(Boolean).map(t => `<span>${t}</span>`).join('');

const IDS = ['empId','name','mobile','gender','route','pickup','food','shift','days'];
let data = [], filter = 'All';
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const hue = s => [...s].reduce((a, c) => a + c.charCodeAt(0) * 7, 0) % 360;

function toast(t, err) { const e = $('toast'); e.textContent = t; e.className = 'toast show' + (err ? ' err' : ''); clearTimeout(toast.t); toast.t = setTimeout(() => e.className = 'toast', 3600); }

function countUp(el, to) { const from = +el.textContent || 0, t0 = performance.now();
  (function step(t) { const p = Math.min((t - t0) / 700, 1); el.textContent = Math.round(from + (to - from) * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); })(t0); }

function stats() {
  const items = [['Total registered', data.length, '#007acd'], [C.routes[0] + ' route', data.filter(r => r.route === C.routes[0]).length, '#00aaff'],
    [C.routes[1] + ' route', data.filter(r => r.route === C.routes[1]).length, '#ffb938'], [C.food[0] + ' meals', data.filter(r => r.food === C.food[0]).length, '#23d2b5'],
    [C.food[1] + ' meals', data.filter(r => r.food === C.food[1]).length, '#e0334c']];
  if (!$('stats').children.length) $('stats').innerHTML = items.map(i => `<div class="stat" style="--c:${i[2]}"><b>0</b><span>${i[0]}</span></div>`).join('');
  [...$('stats').children].forEach((el, i) => countUp(el.firstChild, items[i][1]));
}

function render(newId) {
  const q = $('search').value.toLowerCase();
  const list = data.filter(r => (filter === 'All' || r.route === filter) && Object.values(r).join(' ').toLowerCase().includes(q));
  $('count').textContent = data.length; $('empty').style.display = list.length ? 'none' : 'block';
  $('rows').innerHTML = list.map((r, i) => `<tr class="${r.empId === newId ? 'new' : ''}"><td>${i + 1}</td>
    <td><div class="emp"><i style="background:hsl(${hue(r.name)} 60% 42%)">${esc(r.name.split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase())}</i><div><b>${esc(r.name)}</b><small>ID ${esc(r.empId)}</small></div></div></td>
    <td>${esc(r.mobile)}</td><td>${esc(r.gender)}</td><td><span class="tag r${Math.min(C.routes.indexOf(r.route), 1) < 0 ? 0 : C.routes.indexOf(r.route) % 2}">${esc(r.route)}</span></td><td>${esc(r.pickup)}</td>
    <td><span class="tag f${C.food.indexOf(r.food) % 2 < 0 ? 0 : C.food.indexOf(r.food) % 2}">${esc(r.food)}</span></td><td>${esc(r.shift)}</td><td>${esc(r.days)}</td><td>${esc(r.time)}</td></tr>`).join('');
}
async function load(newId) { try { data = await (await fetch('/api/registrations')).json(); stats(); render(newId); } catch { toast('Cannot reach the server. Run: node server.js', true); } }

$('chips').innerHTML = ['All', ...C.routes].map(n => `<button type="button" class="chip${n === 'All' ? ' on' : ''}">${n}</button>`).join('');
$('chips').onclick = e => { if (!e.target.classList.contains('chip')) return; filter = e.target.textContent;
  [...$('chips').children].forEach(c => c.classList.toggle('on', c === e.target)); render(); };
$('search').oninput = () => render();
$('mobile').oninput = e => e.target.value = e.target.value.replace(/\D/g, '');
IDS.forEach(i => $(i).addEventListener('input', () => $(i).classList.remove('bad')));

$('export').onclick = () => { const q = s => '"' + String(s).replace(/"/g, '""') + '"';
  const rows = [['Registered at','Emp ID','Name','Mobile','Gender','Route','Pickup','Food',C.extra1.label,C.extra2.label], ...data.map(r => [r.time, r.empId, r.name, r.mobile, r.gender, r.route, r.pickup, r.food, r.shift, r.days])];
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([rows.map(r => r.map(q).join(',')).join('\n')], { type: 'text/csv' }));
  a.download = 'engie-picnic-registrations.csv'; a.click(); toast('CSV downloaded.'); };

// ripple on every button
document.addEventListener('click', e => { const b = e.target.closest('.btn'); if (!b) return; const r = b.getBoundingClientRect(), s = document.createElement('span'), d = Math.max(r.width, r.height);
  s.className = 'ripple'; s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`; b.appendChild(s); setTimeout(() => s.remove(), 600); });

// confetti
function confetti(x, y) { const cv = $('fx'), g = cv.getContext('2d'); cv.width = innerWidth; cv.height = innerHeight;
  const cols = ['#007acd','#00aaff','#23d2b5','#ffb938','#ff6b81'];
  const ps = Array.from({ length: 110 }, () => ({ x, y, vx: (Math.random() - .5) * 16, vy: Math.random() * -15 - 3, s: Math.random() * 7 + 4, r: Math.random() * 6, c: cols[Math.random() * 5 | 0] }));
  (function tick() { g.clearRect(0, 0, cv.width, cv.height); let alive = 0;
    ps.forEach(p => { p.vy += .45; p.x += p.vx; p.y += p.vy; p.r += .2; if (p.y < cv.height) alive++; g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.fillStyle = p.c; g.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); g.restore(); });
    if (alive) requestAnimationFrame(tick); else g.clearRect(0, 0, cv.width, cv.height); })(); }

const btn = $('submit');
$('form').addEventListener('submit', async e => {
  e.preventDefault(); const msg = $('msg'); msg.textContent = '';
  const v = {}; const bad = IDS.filter(i => { v[i] = $(i).value.trim(); return !v[i]; });
  if (bad.length) { bad.forEach(i => $(i).classList.add('bad')); msg.textContent = 'Please fill in every field.'; return; }
  if (!/^[6-9]\d{9}$/.test(v.mobile)) { $('mobile').classList.add('bad'); msg.textContent = 'Enter a valid 10-digit mobile number.'; return; }
  if (data.some(r => r.empId.toLowerCase() === v.empId.toLowerCase())) { $('empId').classList.add('bad'); msg.textContent = `Employee ID ${v.empId} is already registered.`; return; }
  btn.disabled = true; btn.classList.add('loading');
  try {
    const res = await fetch('/api/register', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(v) });
    const j = await res.json(); btn.classList.remove('loading');
    if (!res.ok) { msg.textContent = j.error; btn.disabled = false; return; }
    const r = btn.getBoundingClientRect(); btn.classList.add('done'); confetti(r.left + r.width / 2, r.top); toast("You're in! Your seat is confirmed.");
    await load(v.empId); $('form').reset();
    setTimeout(() => { btn.classList.remove('done'); btn.disabled = false; }, 2200);
  } catch { btn.classList.remove('loading'); btn.disabled = false; msg.textContent = 'Server not reachable. Start it with: node server.js'; }
});
load();
