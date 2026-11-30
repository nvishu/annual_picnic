// Zero-dependency Node server: serves the site + saves entries to data/registrations.csv
const http = require('http'), fs = require('fs'), path = require('path');
const PORT = process.env.PORT || 3000;
const CSV = path.join(__dirname, 'data', 'registrations.csv');
const HEAD = 'Timestamp,EmpID,Name,Mobile,Gender,Route,PickupLocation,Food,Shift,TravelDays';
const FIELDS = ['empId','name','mobile','gender','route','pickup','food','shift','days'];
const MIME = { '.html':'text/html', '.css':'text/css', '.js':'text/javascript', '.svg':'image/svg+xml' };

const esc = v => /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v;
function parseCSV(t) { // handles quoted fields
  const rows = []; let r = [], c = '', q = false;
  for (let i = 0; i < t.length; i++) { const ch = t[i];
    if (q) { if (ch === '"') { if (t[i+1] === '"') { c += '"'; i++; } else q = false; } else c += ch; }
    else if (ch === '"') q = true;
    else if (ch === ',') { r.push(c); c = ''; }
    else if (ch === '\n' || ch === '\r') { if (ch === '\r' && t[i+1] === '\n') i++; r.push(c); c = ''; if (r.length > 1 || r[0]) rows.push(r); r = []; }
    else c += ch; }
  if (c || r.length) { r.push(c); rows.push(r); }
  return rows;
}
function readAll() {
  if (!fs.existsSync(CSV)) fs.writeFileSync(CSV, HEAD + '\n');
  return parseCSV(fs.readFileSync(CSV, 'utf8')).slice(1).map(r => ({
    time: r[0], empId: r[1], name: r[2], mobile: r[3], gender: r[4], route: r[5], pickup: r[6], food: r[7], shift: r[8], days: r[9] }));
}
const send = (res, code, obj) => { res.writeHead(code, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(obj)); };

http.createServer((req, res) => {
  if (req.url === '/api/registrations' && req.method === 'GET') return send(res, 200, readAll());
  if (req.url === '/api/register' && req.method === 'POST') {
    let body = ''; req.on('data', d => { body += d; if (body.length > 1e5) req.destroy(); });
    req.on('end', () => {
      let d; try { d = JSON.parse(body); } catch { return send(res, 400, { error: 'Invalid data.' }); }
      for (const f of FIELDS) d[f] = String(d[f] || '').trim().replace(/[\r\n]+/g, ' ');
      if (FIELDS.some(f => !d[f])) return send(res, 400, { error: 'Please fill in every field.' });
      if (!/^[6-9]\d{9}$/.test(d.mobile)) return send(res, 400, { error: 'Enter a valid 10-digit mobile number.' });
      if (readAll().some(r => r.empId.toLowerCase() === d.empId.toLowerCase()))
        return send(res, 409, { error: `Employee ID ${d.empId} is already registered.` });
      const line = [new Date().toLocaleString('en-IN', { hour12: false }), d.empId, d.name, d.mobile, d.gender, d.route, d.pickup, d.food, d.shift, d.days].map(esc).join(',');
      fs.appendFileSync(CSV, line + '\n');
      return send(res, 201, { ok: true });
    });
    return;
  }
  let p = req.url.split('?')[0]; if (p === '/') p = '/index.html';
  const file = path.join(__dirname, path.normalize(p));
  if (!file.startsWith(__dirname) || file.startsWith(path.join(__dirname, 'data')) || file.endsWith('server.js'))
    { res.writeHead(403); return res.end('Forbidden'); }
  fs.readFile(file, (e, buf) => { if (e) { res.writeHead(404); return res.end('Not found'); }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' }); res.end(buf); });
}).listen(PORT, () => console.log(`Commute Portal running → http://localhost:${PORT}`));
