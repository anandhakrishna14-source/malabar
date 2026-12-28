const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = __dirname;
const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || '0.0.0.0';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.ico': 'image/x-icon'
};

const DATA_DIR = path.join(ROOT, 'data');
const BOOKINGS_FILE = path.join(DATA_DIR, 'bookings.json');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  try { fs.mkdirSync(DATA_DIR, { recursive: true }); } catch (e) {}
}
if (!fs.existsSync(BOOKINGS_FILE)) {
  try { fs.writeFileSync(BOOKINGS_FILE, JSON.stringify([]), 'utf-8'); } catch (e) {}
}

function loadBookings() {
  try {
    const raw = fs.readFileSync(BOOKINGS_FILE, 'utf-8');
    return JSON.parse(raw || '[]');
  } catch (e) {
    return [];
  }
}

function saveBookings(bookings) {
  try {
    fs.writeFileSync(BOOKINGS_FILE, JSON.stringify(bookings, null, 2), 'utf-8');
    return true;
  } catch (e) {
    console.error('Failed to save bookings:', e);
    return false;
  }
}

const sessions = new Map();
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@malabarhaven.com';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'MalabarGuruvayoor2026!';

function headers(type) {
  return {
    'Content-Type': type,
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Allow-Methods': 'GET, POST, PATCH, OPTIONS',
    'Cache-Control': type.startsWith('image/') ? 'public, max-age=31536000, immutable' : 'no-cache'
  };
}

function send(res, code, body, type = 'text/plain; charset=utf-8', extra = {}) {
  res.writeHead(code, { ...headers(type), ...extra });
  res.end(body);
}

function parseCookies(req) {
  return Object.fromEntries(
    (req.headers.cookie || '')
      .split(';')
      .filter(Boolean)
      .map(x => {
        const i = x.indexOf('=');
        return [x.slice(0, i).trim(), decodeURIComponent(x.slice(i + 1))];
      })
  );
}

// Compute live Guruvayur Temple Darshan status based on IST (UTC+5:30)
function getGuruvayurTempleStatus() {
  const now = new Date();
  // IST offset in minutes: 330
  const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
  const ist = new Date(utc + (330 * 60000));

  const hours = ist.getHours();
  const minutes = ist.getMinutes();
  const timeNum = hours * 60 + minutes;

  // Guruvayur Darshan timings:
  // Morning session: 03:00 to 12:30 (180 to 750 mins)
  // Afternoon break: 12:30 to 16:30 (750 to 990 mins)
  // Evening session: 16:30 to 21:15 (990 to 1275 mins)
  // Night closed: 21:15 to 03:00 (1275 to 180 mins)
  
  let isOpen = false;
  let statusText = '';
  let currentEvent = '';
  let nextPooja = '';

  if (timeNum >= 180 && timeNum < 750) {
    isOpen = true;
    statusText = 'Open for Morning Darshan';
    if (timeNum < 210) currentEvent = 'Nirmalya Darshanam & Thailabhishekam (03:00 AM - 03:30 AM)';
    else if (timeNum < 360) currentEvent = 'Morning Darshan & Usha Pooja';
    else if (timeNum < 420) currentEvent = 'Seeveli — Elephant Procession (06:00 AM)';
    else if (timeNum < 690) currentEvent = 'Pantheeradi Pooja & Regular Darshan';
    else currentEvent = 'Ucha Pooja (Noon offering until 12:30 PM)';
    nextPooja = 'Temple closes at 12:30 PM; reopens at 04:30 PM';
  } else if (timeNum >= 750 && timeNum < 990) {
    isOpen = false;
    statusText = 'Closed for Afternoon Break';
    currentEvent = 'Temple sanctum closed following Ucha Pooja';
    nextPooja = 'Reopens at 04:30 PM for Evening Darshan';
  } else if (timeNum >= 990 && timeNum <= 1275) {
    isOpen = true;
    statusText = 'Open for Evening Darshan';
    if (timeNum < 1080) currentEvent = 'Evening Darshan (Opened at 04:30 PM)';
    else if (timeNum < 1140) currentEvent = 'Deeparadhana — Sacred Lamp Illumination (~06:00 PM)';
    else if (timeNum < 1215) currentEvent = 'Athazha Pooja (Night Pooja)';
    else if (timeNum < 1260) currentEvent = 'Athazha Seeveli — Night Elephant Procession';
    else currentEvent = 'Thripuka (Final Incense Offering, closing at 09:15 PM)';
    nextPooja = 'Temple closes at 09:15 PM; reopens at 03:00 AM for Nirmalyam';
  } else {
    isOpen = false;
    statusText = 'Closed for the Night';
    currentEvent = 'Sanctum closed for rest';
    nextPooja = 'Nirmalya Darshanam begins tomorrow at 03:00 AM';
  }

  const istString = ist.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });

  return {
    isOpen,
    statusText,
    currentEvent,
    nextPooja,
    istTime: `${istString} IST`,
    morningHours: '03:00 AM – 12:30 PM',
    eveningHours: '04:30 PM – 09:15 PM',
    dressCode: {
      men: 'Traditional Mundu / Veshti (bare upper body, shirts/vests removed)',
      women: 'Saree, Set-Mundu, or modest Salwar Kameez',
      electronics: 'Strictly prohibited inside the Nalambalam (free cloakroom available at East Nada)'
    }
  };
}

function serve(req, res) {
  if (req.method === 'OPTIONS') {
    res.writeHead(204, headers('text/plain'));
    res.end();
    return;
  }

  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);

  // Health check
  if (url.pathname === '/health' || url.pathname === '/api/health') {
    return send(res, 200, JSON.stringify({
      ok: true,
      service: 'Malabar Haven Web Application',
      version: '2.0.0',
      port: PORT,
      timestamp: new Date().toISOString()
    }), 'application/json; charset=utf-8');
  }

  // Live Temple Darshan API
  if (req.method === 'GET' && url.pathname === '/api/temple-status') {
    const status = getGuruvayurTempleStatus();
    return send(res, 200, JSON.stringify(status), 'application/json; charset=utf-8');
  }

  // Bookings API - GET
  if (req.method === 'GET' && url.pathname === '/api/bookings') {
    const list = loadBookings();
    return send(res, 200, JSON.stringify({ ok: true, bookings: list }), 'application/json; charset=utf-8');
  }

  // Bookings API - POST (Create new booking enquiry)
  if (req.method === 'POST' && url.pathname === '/api/bookings') {
    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', () => {
      try {
        const data = JSON.parse(body || '{}');
        if (!data.name || !data.phone) {
          return send(res, 400, JSON.stringify({ ok: false, error: 'Name and phone are required.' }), 'application/json; charset=utf-8');
        }

        const id = 'MH-' + (Date.now().toString(36).slice(-4) + Math.random().toString(36).slice(2, 4)).toUpperCase();
        const newBooking = {
          id,
          ...data,
          status: data.status || 'New',
          createdAt: new Date().toISOString()
        };

        const current = loadBookings();
        current.unshift(newBooking);
        saveBookings(current);

        return send(res, 201, JSON.stringify({
          ok: true,
          booking: newBooking,
          message: 'Booking enquiry recorded successfully.'
        }), 'application/json; charset=utf-8');
      } catch (err) {
        return send(res, 400, JSON.stringify({ ok: false, error: 'Invalid JSON body' }), 'application/json; charset=utf-8');
      }
    });
    return;
  }

  // Bookings API - PATCH (Update status)
  if (req.method === 'PATCH' && url.pathname.startsWith('/api/bookings/')) {
    const id = url.pathname.replace('/api/bookings/', '');
    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', () => {
      try {
        const data = JSON.parse(body || '{}');
        const current = loadBookings();
        const target = current.find(b => b.id === id);
        if (!target) {
          return send(res, 404, JSON.stringify({ ok: false, error: 'Booking not found' }), 'application/json; charset=utf-8');
        }
        if (data.status) target.status = data.status;
        saveBookings(current);
        return send(res, 200, JSON.stringify({ ok: true, booking: target }), 'application/json; charset=utf-8');
      } catch (e) {
        return send(res, 400, JSON.stringify({ ok: false, error: 'Failed to update' }), 'application/json; charset=utf-8');
      }
    });
    return;
  }

  // Admin login
  if (req.method === 'POST' && url.pathname === '/api/admin/login') {
    let body = '';
    req.on('data', c => { body += c; });
    req.on('end', () => {
      try {
        const d = JSON.parse(body || '{}');
        if (d.email !== ADMIN_EMAIL || d.password !== ADMIN_PASSWORD) {
          return send(res, 401, JSON.stringify({ ok: false, error: 'Invalid credentials. Default is admin@malabarhaven.com' }), 'application/json; charset=utf-8');
        }
        const token = crypto.randomBytes(32).toString('hex');
        sessions.set(token, { created: Date.now() });
        setTimeout(() => sessions.delete(token), 8 * 60 * 60 * 1000);
        send(res, 200, JSON.stringify({ ok: true, token }), 'application/json; charset=utf-8', {
          'Set-Cookie': `mh_session=${token}; SameSite=Lax; Path=/; Max-Age=28800`
        });
      } catch (e) {
        send(res, 400, JSON.stringify({ ok: false, error: 'Invalid request' }), 'application/json; charset=utf-8');
      }
    });
    return;
  }

  // Admin logout
  if (req.method === 'POST' && url.pathname === '/api/admin/logout') {
    const c = parseCookies(req);
    if (c.mh_session) sessions.delete(c.mh_session);
    return send(res, 200, JSON.stringify({ ok: true }), 'application/json; charset=utf-8', {
      'Set-Cookie': 'mh_session=; SameSite=Lax; Path=/; Max-Age=0'
    });
  }

  // Admin session check
  if (req.method === 'GET' && url.pathname === '/api/admin/session') {
    const c = parseCookies(req);
    const authHeader = req.headers.authorization || '';
    const bearerToken = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : null;
    const isAuthed = Boolean((c.mh_session && sessions.has(c.mh_session)) || (bearerToken && sessions.has(bearerToken)));
    return send(res, 200, JSON.stringify({ authenticated: isAuthed }), 'application/json; charset=utf-8');
  }

  // Static File Serving
  let pathname = decodeURIComponent(url.pathname);
  if (pathname === '/' || pathname === '') pathname = '/index.html';

  const file = path.normalize(path.join(ROOT, pathname));
  if (!file.startsWith(ROOT)) return send(res, 403, 'Forbidden');

  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) {
      // Return index.html for client-side navigation if not an asset
      if (!path.extname(pathname)) {
        const fallback = path.join(ROOT, 'index.html');
        return fs.stat(fallback, (fErr, fSt) => {
          if (!fErr && fSt.isFile()) {
            res.writeHead(200, headers('text/html; charset=utf-8'));
            fs.createReadStream(fallback).pipe(res);
          } else {
            send(res, 404, 'Not found');
          }
        });
      }
      return send(res, 404, 'Not found');
    }

    const ext = path.extname(file).toLowerCase();
    const type = MIME[ext] || 'application/octet-stream';
    res.writeHead(200, headers(type));
    fs.createReadStream(file).pipe(res);
  });
}

const server = http.createServer(serve);
server.listen(PORT, HOST, () => {
  console.log(`[Malabar Haven Web App] running at http://${HOST}:${PORT}`);
});
