// Malabar Haven Web Application Core Engine
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

const FRAME_COUNT = 300;
const SEQ_PATH = 'assets/sequence/';

// In-App Toast System (Eliminates abrasive window.alert)
function showToast(message, type = 'info', duration = 3800) {
  const container = $('#toastContainer');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `<span>${type === 'success' ? '✓' : type === 'error' ? '✕' : 'ℹ'}</span> <div>${message}</div>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(-10px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 320);
  }, duration);
}

// Initial State with authentic Guruvayoor hotels, homestays, packages and vehicles
const defaultState = {
  settings: {
    propertyName: 'Malabar Haven',
    whatsapp: '918921636256',
    phone: '+91 89216 36256',
    email: 'contact@malabarhaven.com',
    location: 'Guruvayoor, Kerala'
  },
  hotels: [
    {
      id: 'h1',
      name: 'Guruvayoor Temple View Hotel',
      tag: 'Premium · Near East Nada (300m)',
      type: 'hotel',
      rating: '4.8',
      desc: 'Elegant rooms directly adjacent to East Nada, designed for pilgrims who desire comfort, effortless temple access and reliable 24/7 hospitality.',
      rooms: [
        { id: 'h1r1', name: 'Deluxe AC Double', price: 3200, capacity: 2, desc: 'Well-appointed AC room with plush queen bed, tea/coffee maker and modern bathroom.', amenities: ['AC', 'Wi-Fi', '24/7 Hot Water', 'Lift Access', 'Temple View'], frame: 88 },
        { id: 'h1r2', name: 'Spacious Family AC Suite', price: 4600, capacity: 4, desc: 'Generous suite with two queen beds, seating lounge and ample luggage storage.', amenities: ['AC', '4 Guests', 'Car Parking', 'Elevator', 'Room Service'], frame: 126 }
      ]
    },
    {
      id: 'h2',
      name: 'Sree Krishna Residency',
      tag: 'Comfort & Proximity · South Nada',
      type: 'hotel',
      rating: '4.6',
      desc: 'Clean, dependable pilgrimage accommodation with direct private parking and rapid walking access to Guruvayoor temple queue counters.',
      rooms: [
        { id: 'h2r1', name: 'Standard AC Room', price: 2500, capacity: 2, desc: 'Neat and comfortable air-conditioned room for couples and solo devotees.', amenities: ['AC', 'Free Wi-Fi', 'Secure Parking', 'Hot Shower'], frame: 165 },
        { id: 'h2r2', name: 'Premium Quad Room', price: 3900, capacity: 4, desc: 'Family room featuring extra bedding, dining table and convenient elevator access.', amenities: ['AC', 'Up to 4 Guests', 'Power Backup', 'Pure Veg Restaurant'], frame: 201 }
      ]
    },
    {
      id: 'h3',
      name: 'Heritage Palace Guruvayoor',
      tag: 'Heritage Architecture · Luxury',
      type: 'hotel',
      rating: '4.9',
      desc: 'A refined stay inspired by classic Kerala Nalukettu architecture, offering serenity and warm hospitality for families seeking a quiet sanctuary.',
      rooms: [
        { id: 'h3r1', name: 'Heritage Deluxe Room', price: 4200, capacity: 2, desc: 'Warmly styled room crafted with Kerala teakwood aesthetics and modern luxury fixtures.', amenities: ['AC', 'High-speed Wi-Fi', 'Complimentary Breakfast', 'Bathrobe'], frame: 230 },
        { id: 'h3r2', name: 'Royal Maharaja Suite', price: 6400, capacity: 5, desc: 'Large heritage suite with separate living room, balcony and personalized assistance.', amenities: ['AC', '5 Guests', 'Private Lounge', 'Valet Parking'], frame: 270 }
      ]
    },
    {
      id: 'h4',
      name: 'East Nada Pilgrims Inn',
      tag: 'Value & Walkable · 150m to Sanctum',
      type: 'hotel',
      rating: '4.4',
      desc: 'Pragmatic, sparkling clean rooms for pilgrims seeking maximum proximity to early morning Nirmalyam darshan.',
      rooms: [
        { id: 'h4r1', name: 'Standard Non-AC Room', price: 1600, capacity: 2, desc: 'Budget-friendly clean room with ceiling fan, clean linen and hot water.', amenities: ['Ceiling Fan', '24/7 Hot Water', 'Wi-Fi', 'Front Desk Help'], frame: 42 },
        { id: 'h4r2', name: 'Executive AC Room', price: 2400, capacity: 2, desc: 'Cool, quiet room for peaceful rest after temple rituals.', amenities: ['AC', 'Hot Water', 'Drinking Water', 'Cloak Service'], frame: 58 }
      ]
    },
    {
      id: 'h5',
      name: 'Chavakkad Coast Retreat',
      tag: 'Beachside Calm · 10 min from Temple',
      type: 'hotel',
      rating: '4.7',
      desc: 'A coastal escape for devotees wishing to combine divine temple visits with relaxing Arabian sea breezes.',
      rooms: [
        { id: 'h5r1', name: 'Garden Deluxe Room', price: 3500, capacity: 3, desc: 'Bright, airy room overlooking coastal palm gardens.', amenities: ['AC', 'Garden View', 'Wi-Fi', 'Free Parking', 'Restaurant'], frame: 292 },
        { id: 'h5r2', name: 'Coastal Family Villa', price: 5400, capacity: 5, desc: 'Independent villa space with private patio and lawn.', amenities: ['AC', '5 Guests', 'Breakfast Included', 'Beach Access'], frame: 299 }
      ]
    }
  ],
  properties: [
    {
      id: 'p1',
      name: 'Malabar Haven Homestay',
      tag: 'Traditional Private Kerala Homestay',
      type: 'homestay',
      rating: '4.9',
      desc: 'A calm homestay nestled within a lush grove of coconut palms, offering home-cooked Kerala Sadhya on request and complete privacy.',
      rooms: [
        { id: 'r1', name: 'The Master Verandah Room', price: 3800, capacity: 3, desc: 'Spacious room opening onto a traditional wooden verandah with garden breezes.', amenities: ['AC', 'Private En-Suite', 'Wi-Fi', 'Home Breakfast on Request'], frame: 210 },
        { id: 'r2', name: 'Family Courtyard Room', price: 4800, capacity: 4, desc: 'Large bedroom ideal for families with young children or elderly parents.', amenities: ['AC', 'Family Capacity', 'Tea Station', 'Garden Courtyard'], frame: 135 }
      ]
    },
    {
      id: 'p2',
      name: 'Malabar Garden Villa Stay',
      tag: 'Eco Homestay · Quiet Residential Greenery',
      type: 'homestay',
      rating: '4.8',
      desc: 'Surrounded by organic banana groves, flowering orchids and bird song. Just 2 km from West Nada with dedicated host guidance.',
      rooms: [
        { id: 'r3', name: 'Lush Garden Room', price: 3200, capacity: 2, desc: 'Peaceful room for couples, authors or solo pilgrims wanting tranquil downtime.', amenities: ['AC', 'Garden Porch', 'Wi-Fi', 'Complimentary Herbal Tea'], frame: 250 },
        { id: 'r4', name: 'Full Family Upper Floor Suite', price: 5800, capacity: 5, desc: 'Upper private floor with two bedrooms, kitchenette and terrace view.', amenities: ['AC', 'Kitchenette Access', 'Wi-Fi', 'Spacious Terrace'], frame: 120 }
      ]
    }
  ],
  packages: [
    {
      id: 'g1',
      name: '1 Day Divine Kshethra Darshan',
      price: 2000,
      priceNote: 'from / person',
      image: 'assets/temple/guruvayoor-temple.jpg',
      desc: 'A sacred 1-day pilgrimage plan centred on Guruvayurappan, with guided morning Kshethra Darshan and nearby revered stops.',
      places: ['Guruvayur Temple Darshan', 'Mammiyoor Mahadeva Temple', 'Punnathur Kotta Elephant Camp'],
      pickup: true, drop: true, guide: true, darshan: true, duration: '1 Day'
    },
    {
      id: 'g2',
      name: '2 Day Divine Journey',
      price: 3800,
      priceNote: 'from / person',
      image: 'assets/temple/kesavan.jpg',
      desc: 'Two relaxed days allowing for Nirmalya Darshan, Athazha Seeveli, Mammiyoor Shiva blessings, elephant heritage, and authentic Kerala meals.',
      places: ['Guruvayur Temple (Nirmalyam & Evening)', 'Mammiyoor Temple', 'Punnathur Kotta Sanctuary', 'Chamundeswari Temple'],
      pickup: true, drop: true, guide: true, darshan: true, duration: '2 Days'
    },
    {
      id: 'g3',
      name: '3 Day Guruvayoor & Coast',
      price: 5600,
      priceNote: 'from / person',
      image: 'assets/temple/chavakkad.jpg',
      desc: 'Combines morning and evening temple sessions with cultural excursions and a refreshing Chavakkad beach estuary sunset.',
      places: ['Guruvayur Darshan Circuit', 'Mammiyoor & Thiruvenkitam', 'Punnathur Kotta', 'Chavakkad Beach & Azhimukham'],
      pickup: true, drop: true, guide: true, darshan: true, duration: '3 Days'
    },
    {
      id: 'g4',
      name: '4–7 Day Kerala Pilgrimage Circuit',
      price: 7500,
      priceNote: 'from / person',
      image: 'assets/temple/krishna.jpg',
      desc: 'A spiritual pilgrimage circuit covering Guruvayoor, Vadakkumnathan in Thrissur, Thirunavaya Navamukunda Temple, and Kodungallur.',
      places: ['Guruvayur Deeparadhana', 'Vadakkumnathan Temple', 'Triprayar Sree Rama', 'Thirunavaya Navamukunda'],
      pickup: true, drop: true, guide: true, darshan: true, duration: '4–7 Days'
    },
    {
      id: 'g5',
      name: '8+ Day Custom Seva Journey',
      price: 0,
      priceNote: 'custom quote',
      image: 'assets/temple/guruvayoor-temple.jpg',
      desc: 'Fully personalized pilgrimage built around your family rituals, Udayasthamana pooja dates, vehicle needs and senior citizen care.',
      places: ['Custom Temple Circuits', 'Navagraha / Chottanikkara', 'Ayurvedic Wellness', 'Private Excursions'],
      pickup: true, drop: true, guide: true, darshan: true, duration: '8+ Days / Custom'
    }
  ],
  vehicles: [
    { id: 'v1', name: 'Sedan (Dzire / Etios)', price: 1800, unit: 'day', capacity: 3, desc: 'Clean, sanitized private AC sedan ideal for couples or elderly parents with luggage.' },
    { id: 'v2', name: 'SUV (Ertiga / Carens)', price: 2400, unit: 'day', capacity: 6, desc: 'Spacious AC compact SUV with foldable seats and comfortable legroom.' },
    { id: 'v3', name: 'Toyota Innova Crysta', price: 3200, unit: 'day', capacity: 7, desc: 'Premium luxury captain seats, superior highway suspension, and trusted long-distance comfort.' },
    { id: 'v4', name: 'Tempo Traveller (12-17 Seat)', price: 4400, unit: 'day', capacity: 15, desc: 'Air-conditioned group coach with individual push-back seats and dedicated luggage boot.' },
    { id: 'v5', name: 'Mini Coach / Bus', price: 6800, unit: 'day', capacity: 24, desc: 'Large pilgrim party coach with PA system and experienced Kerala pilgrimage route driver.' }
  ],
  bookings: []
};

// Retrieve or initialize state
let state = defaultState;
try {
  const local = localStorage.getItem('mh_state_v6');
  if (local) {
    const parsed = JSON.parse(local);
    state = { ...defaultState, ...parsed };
    if (!state.hotels || !state.hotels.length) state.hotels = defaultState.hotels;
    if (!state.properties || !state.properties.length) state.properties = defaultState.properties;
    if (!state.packages || !state.packages.length) state.packages = defaultState.packages;
    if (!state.vehicles || !state.vehicles.length) state.vehicles = defaultState.vehicles;
  }
} catch (e) {
  state = defaultState;
}

// Ensure active WhatsApp configuration
state.settings = state.settings || defaultState.settings;
state.settings.whatsapp = '918921636256';

function save() {
  try {
    localStorage.setItem('mh_state_v6', JSON.stringify(state));
  } catch (e) {}
}
save();

$('#year').textContent = new Date().getFullYear();

// ==========================================
// 1. MOBILE DRAWER NAVIGATION
// ==========================================
const menuBtn = $('#menuBtn');
const mobileDrawer = $('#mobileDrawer');
const drawerBackdrop = $('#drawerBackdrop');
const drawerClose = $('#drawerClose');

function toggleDrawer(open) {
  const willOpen = open !== undefined ? open : !mobileDrawer.classList.contains('open');
  mobileDrawer.classList.toggle('open', willOpen);
  drawerBackdrop.classList.toggle('open', willOpen);
  mobileDrawer.setAttribute('aria-hidden', String(!willOpen));
}

if (menuBtn) menuBtn.addEventListener('click', () => toggleDrawer(true));
if (drawerClose) drawerClose.addEventListener('click', () => toggleDrawer(false));
if (drawerBackdrop) drawerBackdrop.addEventListener('click', () => toggleDrawer(false));
$$('.drawer-link').forEach(link => link.addEventListener('click', () => toggleDrawer(false)));

// ==========================================
// 2. LIVE GURUVAYUR TEMPLE DARSHAN STATUS
// ==========================================
function updateTempleStatusUI() {
  const now = new Date();
  const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
  const ist = new Date(utc + (330 * 60000));

  const hours = ist.getHours();
  const minutes = ist.getMinutes();
  const timeNum = hours * 60 + minutes;

  let isOpen = false;
  let statusText = '';
  let eventText = '';

  // 03:00 to 12:30 -> Morning Darshan
  // 12:30 to 16:30 -> Closed
  // 16:30 to 21:15 -> Evening Darshan
  // 21:15 to 03:00 -> Night Closed
  if (timeNum >= 180 && timeNum < 750) {
    isOpen = true;
    statusText = 'Open for Morning Darshan';
    if (timeNum < 210) eventText = 'Nirmalya Darshanam & Thailabhishekam (03:00 AM - 03:30 AM)';
    else if (timeNum < 360) eventText = 'Morning Darshan & Usha Pooja';
    else if (timeNum < 420) eventText = 'Seeveli — Elephant Procession (06:00 AM)';
    else if (timeNum < 690) eventText = 'Pantheeradi Pooja & Regular Darshan';
    else eventText = 'Ucha Pooja (Noon Offering, Closes at 12:30 PM)';
  } else if (timeNum >= 750 && timeNum < 990) {
    isOpen = false;
    statusText = 'Closed (Afternoon Break)';
    eventText = 'Sanctum closed after Ucha Pooja · Reopens at 04:30 PM';
  } else if (timeNum >= 990 && timeNum <= 1275) {
    isOpen = true;
    statusText = 'Open for Evening Darshan';
    if (timeNum < 1080) eventText = 'Evening Darshan (Reopened at 04:30 PM)';
    else if (timeNum < 1140) eventText = 'Deeparadhana — Sacred Lamp Illumination (~06:00 PM)';
    else if (timeNum < 1215) eventText = 'Athazha Pooja (Night Offering)';
    else if (timeNum < 1260) eventText = 'Athazha Seeveli — Elephant Night Procession';
    else eventText = 'Thripuka (Incense Offering, Closing at 09:15 PM)';
  } else {
    isOpen = false;
    statusText = 'Closed for the Night';
    eventText = 'Sanctum closed · Nirmalya Darshanam begins at 03:00 AM';
  }

  const istString = ist.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });

  const statusBadge = $('#templeStatusBadge');
  const statusTextEl = $('#templeStatusText');
  const clockEl = $('#istClock');
  const currentPoojaEl = $('#currentPoojaText');
  const mobileStatusEl = $('#mobileTempleStatus');

  if (statusTextEl) statusTextEl.textContent = statusText;
  if (clockEl) clockEl.textContent = `${istString} IST`;
  if (currentPoojaEl) currentPoojaEl.textContent = eventText;
  if (mobileStatusEl) mobileStatusEl.textContent = `${statusText} (${istString} IST)`;

  const dot = $('.status-dot', statusBadge);
  if (dot) dot.classList.toggle('closed', !isOpen);
}

setInterval(updateTempleStatusUI, 30000);
updateTempleStatusUI();

// Modal triggers for Timings and Dress Code
const timingsModal = $('#timingsModal');
const dressCodeModal = $('#dressCodeModal');

function openModal(m) {
  m.classList.add('open');
  m.setAttribute('aria-hidden', 'false');
}
function closeModal(m) {
  m.classList.remove('open');
  m.setAttribute('aria-hidden', 'true');
}

$('#openTimingsBtn')?.addEventListener('click', () => openModal(timingsModal));
$('#viewFullTimingsBtn')?.addEventListener('click', () => openModal(timingsModal));
$$('[data-close-timings]').forEach(b => b.addEventListener('click', () => closeModal(timingsModal)));

$('#openDressCodeBtn')?.addEventListener('click', () => openModal(dressCodeModal));
$('#viewDressCodeBtn')?.addEventListener('click', () => openModal(dressCodeModal));
$$('[data-close-dresscode]').forEach(b => b.addEventListener('click', () => closeModal(dressCodeModal)));

// ==========================================
// 3. CINEMATIC 300-FRAME SCROLL SEQUENCE
// ==========================================
const canvas = $('#sequenceCanvas');
const ctx = canvas.getContext('2d');
let frames = new Array(FRAME_COUNT);
let targetFrame = 0;
let currentFrame = 0;
let loaded = 0;

function resizeCanvas() {
  const d = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;
  canvas.width = Math.floor(w * d);
  canvas.height = Math.floor(h * d);
  canvas.style.width = w + 'px';
  canvas.style.height = h + 'px';
  ctx.setTransform(d, 0, 0, d, 0, 0);
  drawFrame(Math.round(currentFrame));
}

function drawFrame(i) {
  const im = frames[i];
  if (!im || !im.complete) return;
  const w = window.innerWidth;
  const h = window.innerHeight;
  const iw = im.naturalWidth;
  const ih = im.naturalHeight;
  const scale = Math.max(w / iw, h / ih);
  const dw = iw * scale;
  const dh = ih * scale;
  ctx.clearRect(0, 0, w, h);
  ctx.drawImage(im, (w - dw) / 2, (h - dh) / 2, dw, dh);
  const counter = $('#frameCounter');
  if (counter) counter.textContent = String(i + 1).padStart(3, '0') + ' / ' + FRAME_COUNT;
  const progress = $('.cinema-progress span');
  if (progress) progress.style.width = ((i / (FRAME_COUNT - 1)) * 100) + '%';
}

function frameURL(i) {
  return `${SEQ_PATH}${String(i + 1).padStart(3, '0')}.png`;
}

function preloadSequence() {
  const order = [];
  for (let i = 0; i < FRAME_COUNT; i++) order.push(i);
  let cursor = 0;
  const batch = () => {
    const n = 12;
    for (let j = 0; j < n && cursor < order.length; j++, cursor++) {
      const idx = order[cursor];
      const im = new Image();
      im.onload = () => {
        frames[idx] = im;
        loaded++;
        const p = Math.round((loaded / FRAME_COUNT) * 100);
        const percentEl = $('#loadPercent');
        const barEl = $('#loadBar');
        if (percentEl) percentEl.textContent = p + '%';
        if (barEl) barEl.style.width = p + '%';
        if (idx === 0) drawFrame(0);
      };
      im.onerror = () => {
        loaded++;
      };
      im.src = frameURL(idx);
    }
    if (cursor < order.length) {
      setTimeout(batch, 0);
    } else {
      setTimeout(() => $('#loader').classList.add('hide'), 300);
    }
  };
  batch();
}

function cinemaProgress() {
  const sec = $('#cinema');
  if (!sec) return;
  const r = sec.getBoundingClientRect();
  const total = Math.max(1, sec.offsetHeight - window.innerHeight);
  const p = Math.max(0, Math.min(1, -r.top / total));
  targetFrame = p * (FRAME_COUNT - 1);
}

function animateCinema() {
  currentFrame += (targetFrame - currentFrame) * 0.2;
  if (Math.abs(targetFrame - currentFrame) < 0.03) currentFrame = targetFrame;
  drawFrame(Math.round(currentFrame));
  updateCinemaCopy(Math.round(currentFrame));
  requestAnimationFrame(animateCinema);
}

function updateCinemaCopy(i) {
  $$('.cinema-copy-block').forEach(b => {
    b.classList.toggle('active', i >= +b.dataset.start && i <= +b.dataset.end);
  });
}

window.addEventListener('scroll', () => {
  cinemaProgress();
  $('#nav').classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

window.addEventListener('resize', resizeCanvas);
$('[data-scroll-cinema]')?.addEventListener('click', () => {
  $('#cinema').scrollIntoView({ behavior: 'smooth' });
});

resizeCanvas();
preloadSequence();
animateCinema();

// Timeout fallback to ensure loader disappears even on slow connection
setTimeout(() => {
  const loader = $('#loader');
  if (loader && !loader.classList.contains('hide')) {
    loader.classList.add('hide');
  }
}, 3500);

// ==========================================
// 4. ACCOMMODATIONS & FILTER SYSTEM
// ==========================================
let accommodationMode = 'hotels';
let activeFilter = 'all';
let selectedProperty = state.hotels[0]?.id || state.properties[0]?.id || '';

function allAccommodations() {
  return [...(state.hotels || []), ...(state.properties || [])];
}

function currentAccommodations() {
  return accommodationMode === 'hotels' ? (state.hotels || []) : (state.properties || []);
}

function setAccommodationMode(mode) {
  accommodationMode = mode;
  const list = currentAccommodations();
  if (!list.some(x => x.id === selectedProperty)) {
    selectedProperty = list[0]?.id || '';
  }
  $$('.stay-toggle-btn').forEach(b => {
    const active = b.dataset.mode === mode;
    b.classList.toggle('active', active);
    b.setAttribute('aria-selected', String(active));
  });
  renderPropertyTabs();
  renderRooms();
}

function renderPropertyTabs() {
  const el = $('#propertyTabs');
  if (!el) return;
  el.innerHTML = currentAccommodations().map((p, i) => `
    <button class="property-tab ${p.id === selectedProperty ? 'active' : ''}" data-property="${p.id}">
      <span>${String(i + 1).padStart(2, '0')}</span>${p.name}${p.rating ? ` · ★ ${p.rating}` : ''}
    </button>
  `).join('');

  $$('.property-tab', el).forEach(b => {
    b.onclick = () => {
      selectedProperty = b.dataset.property;
      renderPropertyTabs();
      renderRooms();
      fillBookingSelects();
      syncCalculator();
    };
  });
}

function renderRooms() {
  const p = currentAccommodations().find(x => x.id === selectedProperty) || currentAccommodations()[0];
  const g = $('#roomGrid');
  if (!g) return;
  if (!p) {
    g.innerHTML = '';
    return;
  }

  let filteredRooms = p.rooms || [];
  if (activeFilter === 'family') {
    filteredRooms = filteredRooms.filter(r => r.capacity >= 3);
  } else if (activeFilter === 'budget') {
    filteredRooms = filteredRooms.filter(r => r.price <= 3500);
  } else if (activeFilter === 'premium') {
    filteredRooms = filteredRooms.filter(r => r.price >= 4000);
  }

  const headingHtml = `
    <div class="accommodation-heading">
      <div>
        <span class="card-kicker">${p.tag || ''}</span>
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
      </div>
      ${p.rating ? `<div class="property-rating">★ ${p.rating}<small>Guest rating</small></div>` : ''}
    </div>
  `;

  const roomsHtml = filteredRooms.map(r => `
    <article class="room-card" data-room="${r.id}">
      <img src="${SEQ_PATH}${String(r.frame).padStart(3, '0')}.png" alt="${r.name}" loading="lazy">
      <div class="room-content">
        <div class="card-kicker">${p.type === 'hotel' ? 'HOTEL ROOM' : 'HOMESTAY ROOM'}</div>
        <h3>${r.name}</h3>
        <p>${r.desc}</p>
        <div class="room-meta">
          <span>Up to ${r.capacity} guests</span>
          <strong>₹${Number(r.price).toLocaleString('en-IN')} / night</strong>
        </div>
        <div class="amenity-list">
          ${r.amenities.map(a => `<span>${a}</span>`).join('')}
        </div>
        <button class="btn btn-small choose-room" data-room-id="${r.id}">Select Room & Check Dates ↗</button>
      </div>
    </article>
  `).join('');

  g.innerHTML = headingHtml + (roomsHtml || '<div style="grid-column:1/-1; padding:40px; text-align:center; color:#fff;">No rooms match this specific filter. Try "All Rooms".</div>');

  $$('.choose-room', g).forEach(b => {
    b.onclick = () => openBooking(b.dataset.roomId);
  });
}

// Filter pills
$$('.filter-chip').forEach(chip => {
  chip.addEventListener('click', () => {
    $$('.filter-chip').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    activeFilter = chip.dataset.filter;
    renderRooms();
  });
});

$$('.stay-toggle-btn').forEach(b => {
  b.addEventListener('click', () => setAccommodationMode(b.dataset.mode));
});

setAccommodationMode('hotels');

// ==========================================
// 5. PACKAGES & VEHICLES RENDERING
// ==========================================
function renderPackages() {
  const g = $('#packageGrid');
  if (!g) return;
  g.innerHTML = state.packages.map(p => `
    <article class="package-card">
      <div class="package-image">
        <img src="${p.image}" alt="${p.name}" loading="lazy">
        <span>${p.duration}</span>
      </div>
      <div class="package-number">${p.darshan ? 'KSHETHRA DARSHAN · ' : ''}PILGRIMAGE PLAN</div>
      <h3>${p.name}</h3>
      <p>${p.desc}</p>
      <div class="package-meta">
        <strong>${p.price ? `₹${Number(p.price).toLocaleString('en-IN')}` : 'Custom quote'} <small>${p.priceNote || ''}</small></strong>
        <span>${p.duration}</span>
      </div>
      <div class="package-includes">
        <span class="${p.pickup ? 'on' : ''}">Pickup</span>
        <span class="${p.drop ? 'on' : ''}">Drop</span>
        <span class="${p.guide ? 'on' : ''}">Local Guide</span>
        <span class="${p.darshan ? 'on' : ''}">Temple Darshan</span>
      </div>
      <div class="package-places">
        ${p.places.map(x => `<span>${x}</span>`).join('')}
      </div>
      <button class="btn package-btn" data-package="${p.id}">Plan this journey <span>↗</span></button>
    </article>
  `).join('');

  $$('.package-btn', g).forEach(b => {
    b.onclick = () => openBooking(null, b.dataset.package);
  });
}
renderPackages();

function renderVehicles() {
  const g = $('#vehicleGrid');
  if (!g) return;
  g.innerHTML = state.vehicles.map((v, i) => `
    <article class="vehicle-card">
      <div class="vehicle-icon">${['🚘', '🚙', '🚐', '🚌', '🚍'][i] || '🚗'}</div>
      <h3>${v.name}</h3>
      <p>${v.desc}</p>
      <div class="vehicle-meta">
        <span>Up to ${v.capacity} pax</span>
        <strong>₹${Number(v.price).toLocaleString('en-IN')} / day</strong>
      </div>
    </article>
  `).join('');
}
renderVehicles();

// ==========================================
// 6. TRIP CALCULATOR & VOUCHER GENERATOR
// ==========================================
function initCalculator() {
  const pSel = $('#calcProperty');
  const rSel = $('#calcRoom');
  const pkgSel = $('#calcPackage');
  const vehSel = $('#calcVehicle');
  const nInput = $('#calcNights');
  const gInput = $('#calcGuests');

  if (!pSel || !rSel) return;

  pSel.innerHTML = allAccommodations().map(p => `
    <option value="${p.id}" ${p.id === selectedProperty ? 'selected' : ''}>${p.type === 'hotel' ? 'Hotel' : 'Homestay'} · ${p.name}</option>
  `).join('');

  syncCalculatorRooms();

  pkgSel.innerHTML = '<option value="">No package (Room Only)</option>' + state.packages.map(p => `
    <option value="${p.id}">${p.name} — ${p.price ? '₹' + Number(p.price).toLocaleString('en-IN') : 'Custom'}</option>
  `).join('');

  vehSel.innerHTML = '<option value="">No vehicle / Own transport</option>' + state.vehicles.map(v => `
    <option value="${v.id}">${v.name} (Up to ${v.capacity}) — ₹${v.price}/day</option>
  `).join('');

  pSel.addEventListener('change', () => {
    selectedProperty = pSel.value;
    syncCalculatorRooms();
    recalcTotal();
  });

  [rSel, pkgSel, vehSel, nInput, gInput].forEach(el => {
    el.addEventListener('input', recalcTotal);
  });

  recalcTotal();
}

function syncCalculatorRooms() {
  const pSel = $('#calcProperty');
  const rSel = $('#calcRoom');
  const p = allAccommodations().find(x => x.id === pSel.value) || allAccommodations()[0];
  if (!p || !rSel) return;
  rSel.innerHTML = (p.rooms || []).map(r => `
    <option value="${r.id}">${r.name} — ₹${r.price.toLocaleString('en-IN')}/night (Up to ${r.capacity} guests)</option>
  `).join('');
}

function syncCalculator() {
  const pSel = $('#calcProperty');
  if (pSel) {
    pSel.value = selectedProperty;
    syncCalculatorRooms();
    recalcTotal();
  }
}

let calcState = { total: 0, nights: 2, guests: 2 };

function recalcTotal() {
  const pSel = $('#calcProperty');
  const rSel = $('#calcRoom');
  const pkgSel = $('#calcPackage');
  const vehSel = $('#calcVehicle');
  const nInput = $('#calcNights');
  const gInput = $('#calcGuests');
  const breakdown = $('#calcBreakdown');

  const p = allAccommodations().find(x => x.id === pSel.value);
  const r = p?.rooms.find(x => x.id === rSel.value);
  const pkg = state.packages.find(x => x.id === pkgSel.value);
  const veh = state.vehicles.find(x => x.id === vehSel.value);
  const nights = Math.max(1, parseInt(nInput.value || 1, 10));
  const guests = Math.max(1, parseInt(gInput.value || 1, 10));

  const roomCost = r ? r.price * nights : 0;
  const packageCost = pkg ? (pkg.price || 0) * guests : 0;
  const vehicleCost = veh ? (veh.price || 0) * nights : 0;
  const total = roomCost + packageCost + vehicleCost;

  calcState = { p, r, pkg, veh, nights, guests, total, roomCost, packageCost, vehicleCost };

  if (breakdown) {
    breakdown.innerHTML = `
      <div class="calc-row"><span>${p?.name || 'Stay'} — ${r?.name || 'Room'} (${nights} night${nights > 1 ? 's' : ''})</span> <strong>₹${roomCost.toLocaleString('en-IN')}</strong></div>
      ${pkg ? `<div class="calc-row"><span>${pkg.name} (${guests} guest${guests > 1 ? 's' : ''})</span> <strong>₹${packageCost.toLocaleString('en-IN')}</strong></div>` : ''}
      ${veh ? `<div class="calc-row"><span>${veh.name} (${nights} day${nights > 1 ? 's' : ''})</span> <strong>₹${vehicleCost.toLocaleString('en-IN')}</strong></div>` : ''}
      <div class="calc-row total"><span>Estimated Total (Incl. Taxes & Coordination)</span> <strong>₹${total.toLocaleString('en-IN')}</strong></div>
    `;
  }
}

$('#calcBookNowBtn')?.addEventListener('click', () => {
  openBooking(calcState.r?.id, calcState.pkg?.id);
  $('#vehicleSelect').value = calcState.veh?.id || '';
  form.elements.guests.value = calcState.guests;
  updateSummary();
});

// Voucher Generation
const voucherModal = $('#voucherModal');
$('#calcGenerateVoucherBtn')?.addEventListener('click', () => {
  generateVoucherFromCalc();
});
$('#printVoucherBtn')?.addEventListener('click', () => {
  generateVoucherFromBooking();
});
$('#printVoucherAreaBtn')?.addEventListener('click', () => {
  window.print();
});
$$('[data-close-voucher]').forEach(b => b.addEventListener('click', () => closeModal(voucherModal)));

function generateVoucherFromCalc() {
  const vId = 'MH-' + Math.random().toString(36).slice(2, 8).toUpperCase();
  $('#vId').textContent = vId;
  $('#vGuestName').textContent = 'Pilgrimage Guest';
  $('#vContact').textContent = 'Verified via WhatsApp';
  $('#vCheckin').textContent = 'Flexible Dates';
  $('#vCheckout').textContent = `${calcState.nights} Night(s) Stay`;
  $('#vProperty').textContent = calcState.p?.name || 'Malabar Haven';
  $('#vRoom').textContent = calcState.r?.name || 'Standard Room';
  $('#vPackage').textContent = calcState.pkg?.name || 'Room Only';
  $('#vVehicle').textContent = calcState.veh?.name || 'Own transport';
  $('#vTotal').textContent = `₹${calcState.total.toLocaleString('en-IN')}`;

  const places = calcState.pkg?.places || ['Guruvayur Sree Krishna Temple', 'Mammiyoor Mahadeva Temple', 'Rudratheertha Sacred Pond'];
  $('#vPlacesList').innerHTML = places.map(p => `<span>${p}</span>`).join('');

  openModal(voucherModal);
}

function generateVoucherFromBooking() {
  const last = state.bookings[0];
  if (!last) return generateVoucherFromCalc();
  $('#vId').textContent = last.id;
  $('#vGuestName').textContent = last.name;
  $('#vContact').textContent = last.phone;
  $('#vCheckin').textContent = last.checkin;
  $('#vCheckout').textContent = last.checkout;
  $('#vProperty').textContent = last.propertyName;
  $('#vRoom').textContent = last.roomName;
  $('#vPackage').textContent = last.packageName;
  $('#vVehicle').textContent = last.vehicleName;
  $('#vTotal').textContent = `₹${(last.estimate || 0).toLocaleString('en-IN')}`;

  const pkg = state.packages.find(x => x.name === last.packageName);
  const places = pkg?.places || ['Guruvayur Sree Krishna Temple', 'Mammiyoor Mahadeva Temple', 'Punnathur Kotta'];
  $('#vPlacesList').innerHTML = places.map(p => `<span>${p}</span>`).join('');

  openModal(voucherModal);
}

// ==========================================
// 7. BOOKING SYSTEM & WHATSAPP INTEGRATION
// ==========================================
const bm = $('#bookingModal');
const form = $('#bookingForm');

function fillBookingSelects(roomId = '', packageId = '') {
  const ps = $('#propertySelect');
  const rs = $('#roomSelect');
  const pkg = $('#packageSelect');
  const veh = $('#vehicleSelect');

  ps.innerHTML = allAccommodations().map(p => `
    <option value="${p.id}" ${p.id === selectedProperty ? 'selected' : ''}>${p.type === 'hotel' ? 'Hotel' : 'Homestay'} · ${p.name}</option>
  `).join('');

  const p = allAccommodations().find(x => x.id === ps.value) || allAccommodations()[0];
  rs.innerHTML = (p?.rooms || []).map(r => `
    <option value="${r.id}" ${r.id === roomId ? 'selected' : ''}>${r.name} — ₹${Number(r.price).toLocaleString('en-IN')}/night</option>
  `).join('');

  pkg.innerHTML = '<option value="">No package (Room Only)</option>' + state.packages.map(x => `
    <option value="${x.id}" ${x.id === packageId ? 'selected' : ''}>${x.name} — ${x.price ? '₹' + Number(x.price).toLocaleString('en-IN') : 'Custom quote'}</option>
  `).join('');

  veh.innerHTML = '<option value="">No vehicle / own transport</option>' + state.vehicles.map(v => `
    <option value="${v.id}">${v.name} · up to ${v.capacity} · ₹${Number(v.price).toLocaleString('en-IN')}/day</option>
  `).join('');

  if (packageId) {
    $('#planSelect').value = 'package';
  }

  updatePlanUI();
  updateSummary();
}

function updatePlanUI() {
  const plan = $('#planSelect').value;
  const p = $('#packageSelect');
  p.disabled = plan !== 'package';
  if (plan === 'room-only') p.value = '';
}

function updateSummary() {
  const pid = $('#propertySelect').value;
  const rid = $('#roomSelect').value;
  const pkgid = $('#packageSelect').value;
  const vid = $('#vehicleSelect').value;
  const p = allAccommodations().find(x => x.id === pid);
  const r = p?.rooms.find(x => x.id === rid);
  const pkg = state.packages.find(x => x.id === pkgid);
  const veh = state.vehicles.find(x => x.id === vid);
  const a = form.elements.checkin.value;
  const b = form.elements.checkout.value;
  const guests = parseInt(form.elements.guests.value || '2', 10);

  let text = r ? `<b>${p.name}</b> · ${r.name} · ₹${Number(r.price).toLocaleString('en-IN')} / night` : '';
  if ($('#planSelect').value === 'package' && pkg) {
    text += `<br>Package: ${pkg.name} (${pkg.duration})`;
  }
  if (veh) {
    text += `<br>Transport: ${veh.name} · ₹${Number(veh.price).toLocaleString('en-IN')} / day`;
  }

  if (a && b && new Date(b) > new Date(a) && r) {
    const nights = Math.ceil((new Date(b) - new Date(a)) / 86400000);
    const vehicleCost = veh ? veh.price * nights : 0;
    const pkgCost = pkg ? (pkg.price || 0) * guests : 0;
    const total = (nights * r.price) + pkgCost + vehicleCost;
    text += `<br><b>${nights} night${nights > 1 ? 's' : ''} · Estimated Total: ₹${total.toLocaleString('en-IN')}</b> (Subject to final host confirmation)`;
  }
  $('#selectionSummary').innerHTML = text || 'Select dates to view instant estimate.';
}

function openBooking(roomId = '', packageId = '') {
  bm.classList.add('open');
  bm.setAttribute('aria-hidden', 'false');
  $('#bookingFormView').hidden = false;
  $('#bookingSuccess').hidden = true;

  const today = new Date();
  const todayStr = today.toISOString().slice(0, 10);
  const tomorrow = new Date(today.getTime() + 86400000).toISOString().slice(0, 10);

  form.checkin.min = todayStr;
  form.checkout.min = todayStr;
  if (!form.checkin.value) form.checkin.value = todayStr;
  if (!form.checkout.value) form.checkout.value = tomorrow;

  fillBookingSelects(roomId, packageId);
}

function closeBooking() {
  bm.classList.remove('open');
  bm.setAttribute('aria-hidden', 'true');
}

$$('[data-open-booking]').forEach(b => b.addEventListener('click', () => openBooking()));
$$('[data-close-booking]').forEach(b => b.addEventListener('click', closeBooking));

$('#propertySelect')?.addEventListener('change', () => {
  selectedProperty = $('#propertySelect').value;
  fillBookingSelects();
});
$('#roomSelect')?.addEventListener('change', updateSummary);
$('#planSelect')?.addEventListener('change', () => {
  updatePlanUI();
  updateSummary();
});
$('#packageSelect')?.addEventListener('change', updateSummary);
$('#vehicleSelect')?.addEventListener('change', updateSummary);
['checkin', 'checkout', 'guests'].forEach(n => {
  form.elements[n]?.addEventListener('input', updateSummary);
});

let lastPreparedMessage = '';

form.addEventListener('submit', async e => {
  e.preventDefault();
  const fd = new FormData(form);
  const d = Object.fromEntries(fd.entries());

  const p = allAccommodations().find(x => x.id === d.property);
  const r = p?.rooms.find(x => x.id === d.room);
  const pkg = state.packages.find(x => x.id === d.package);

  if (!d.name || !d.name.trim()) {
    showToast('Please enter your full name.', 'error');
    form.elements.name.focus();
    return;
  }
  if (!d.phone || !d.phone.trim()) {
    showToast('Please enter your phone number.', 'error');
    form.elements.phone.focus();
    return;
  }
  if (!r) {
    showToast('Please select a room.', 'error');
    return;
  }
  if (new Date(d.checkout) <= new Date(d.checkin)) {
    showToast('Please select a check-out date after check-in.', 'error');
    return;
  }
  if (d.plan === 'package' && !pkg) {
    showToast('Please choose a package or switch Stay Plan to "Room Only".', 'error');
    return;
  }

  const nights = Math.max(1, Math.ceil((new Date(d.checkout) - new Date(d.checkin)) / 86400000));
  const guests = parseInt(d.guests || '2', 10);
  const veh = state.vehicles.find(x => x.id === d.vehicle);
  const vehicleCost = veh ? veh.price * nights : 0;
  const pkgCost = pkg ? (pkg.price || 0) * guests : 0;
  const estimate = (nights * r.price) + pkgCost + vehicleCost;
  const id = 'MH-' + Math.random().toString(36).slice(2, 8).toUpperCase();

  const booking = {
    id,
    ...d,
    propertyName: p.name,
    roomName: r.name,
    packageName: pkg?.name || 'Room Only',
    vehicleName: veh?.name || 'Own transport',
    nights,
    estimate,
    createdAt: new Date().toISOString(),
    status: 'New'
  };

  // 1. Post to Server API (Persist in data/bookings.json)
  try {
    fetch('/api/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(booking)
    }).catch(() => {});
  } catch (err) {}

  // 2. Persist in local state
  state.bookings.unshift(booking);
  save();

  // 3. Prepare WhatsApp Message
  const extras = d.message?.trim() || 'None';
  const packageDetails = pkg
    ? `Package: ${pkg.name}\nPrice: ${pkg.price ? '₹' + pkg.price : 'Custom quote'}\nDuration: ${pkg.duration}\nKshethra Darshan: ${pkg.darshan ? 'Included' : 'Not specified'}\nIncludes: ${[pkg.pickup ? 'Pickup' : '', pkg.drop ? 'Drop' : '', pkg.guide ? 'Local Guide' : ''].filter(Boolean).join(', ')}\nStops: ${pkg.places.join(', ')}`
    : 'Plan: Room Only';

  const msg = `Hare Krishna! Hello ${state.settings.propertyName}, I would like to check pilgrimage accommodation availability.\n\n`
    + `ENQUIRY REF: ${id}\n`
    + `Accommodation: ${p.type === 'hotel' ? 'Hotel' : 'Homestay'} · ${p.name}\n`
    + `Room: ${r.name}\n`
    + `Plan: ${d.plan === 'package' ? 'With Package' : 'Room Only'}\n`
    + `${packageDetails}\n`
    + `Guest Name: ${d.name}\n`
    + `Contact: ${d.phone}\n`
    + `Email: ${d.email || 'Not provided'}\n`
    + `Total Guests: ${d.guests}\n`
    + `Check-in: ${d.checkin}\n`
    + `Check-out: ${d.checkout} (${nights} night${nights > 1 ? 's' : ''})\n`
    + `Private Transport: ${veh?.name || 'Own transport'}\n`
    + `Estimated Amount: ₹${estimate.toLocaleString('en-IN')}\n\n`
    + `Additional Details / Travel Notes:\n${extras}\n\n`
    + `Please verify availability and pooja schedule arrangements. Thank you!`;

  lastPreparedMessage = msg;
  const waUrl = `https://wa.me/${(state.settings.whatsapp || '').replace(/\D/g, '')}?text=${encodeURIComponent(msg)}`;

  $('#successText').textContent = `Enquiry ${id} recorded for ${r.name} at ${p.name}${pkg ? ' with ' + pkg.name : ''}. Check-in: ${d.checkin}.`;
  const waBtn = $('#successWhatsapp');
  if (waBtn) waBtn.href = waUrl;

  $('#bookingFormView').hidden = true;
  $('#bookingSuccess').hidden = false;
  showToast('Booking enquiry created successfully!', 'success');
});

// Copy full enquiry text button
$('#copyEnquiryBtn')?.addEventListener('click', async () => {
  if (!lastPreparedMessage) return;
  try {
    await navigator.clipboard.writeText(lastPreparedMessage);
    showToast('Enquiry copied to clipboard! You can paste it into WhatsApp or email.', 'success');
  } catch (err) {
    showToast('Unable to copy automatically. Please use the WhatsApp button directly.', 'info');
  }
});

$('#locationWhatsapp')?.addEventListener('click', e => {
  e.preventDefault();
  const url = `https://wa.me/${(state.settings.whatsapp || '').replace(/\D/g, '')}?text=${encodeURIComponent('Hello Malabar Haven, I would like to inquire about Guruvayoor stays, temple darshan arrangements, and packages.')}`;
  window.open(url, '_blank');
});

// ==========================================
// 8. VISUAL GALLERY LIGHTBOX
// ==========================================
const galleryFrames = [1, 42, 88, 126, 165, 208, 245, 278];
const galleryIndexState = { i: 0 };

function renderGallery() {
  const g = $('#galleryGrid');
  if (!g) return;
  g.innerHTML = galleryFrames.map((f, i) => `
    <div class="gallery-item" data-gallery="${i}">
      <img loading="lazy" src="${SEQ_PATH}${String(f).padStart(3, '0')}.png" alt="Malabar Haven perspective ${i + 1}">
    </div>
  `).join('');

  $$('.gallery-item', g).forEach(x => {
    x.onclick = () => openLightbox(+x.dataset.gallery);
  });
}

function openLightbox(i) {
  galleryIndexState.i = i;
  $('#lightboxImg').src = `${SEQ_PATH}${String(galleryFrames[i]).padStart(3, '0')}.png`;
  $('#lightboxCount').textContent = `${i + 1} / ${galleryFrames.length}`;
  $('#lightbox').classList.add('open');
}

function stepGallery(dir) {
  galleryIndexState.i = (galleryIndexState.i + dir + galleryFrames.length) % galleryFrames.length;
  openLightbox(galleryIndexState.i);
}

renderGallery();
$('#openGallery')?.addEventListener('click', () => openLightbox(0));
$('#lightboxClose')?.addEventListener('click', () => $('#lightbox').classList.remove('open'));
$('#lightboxPrev')?.addEventListener('click', () => stepGallery(-1));
$('#lightboxNext')?.addEventListener('click', () => stepGallery(1));

// ==========================================
// 9. HOST & ADMIN CONTROL ROOM
// ==========================================
const admin = $('#adminModal');

function openAdmin() {
  admin.classList.add('open');
  admin.setAttribute('aria-hidden', 'false');
  showAdminState();
}

$('#adminLink')?.addEventListener('click', openAdmin);
$('#adminLinkDrawer')?.addEventListener('click', () => {
  toggleDrawer(false);
  openAdmin();
});

$$('[data-close-admin]').forEach(b => b.addEventListener('click', () => {
  admin.classList.remove('open');
}));

function isLogged() {
  return sessionStorage.getItem('mh_admin') === '1';
}

async function showAdminState() {
  let ok = isLogged();
  try {
    const r = await fetch('/api/admin/session', { credentials: 'include' });
    if (r.ok) {
      const d = await r.json();
      ok = Boolean(d.authenticated);
      if (ok) sessionStorage.setItem('mh_admin', '1');
      else sessionStorage.removeItem('mh_admin');
    }
  } catch (e) {}

  $('#adminLogin').hidden = ok;
  $('#adminDashboard').hidden = !ok;
  if (ok) {
    await fetchBookingsFromServer();
    renderAdminOverview();
  }
}

async function fetchBookingsFromServer() {
  try {
    const r = await fetch('/api/bookings');
    if (r.ok) {
      const d = await r.json();
      if (d.ok && Array.isArray(d.bookings)) {
        // Merge bookings from server
        const ids = new Set(d.bookings.map(b => b.id));
        const merged = [...d.bookings];
        state.bookings.forEach(b => {
          if (!ids.has(b.id)) merged.push(b);
        });
        state.bookings = merged;
        save();
      }
    }
  } catch (e) {}
}

$('#adminLoginForm')?.addEventListener('submit', async e => {
  e.preventDefault();
  $('#loginError').textContent = 'Authenticating…';
  const email = $('#adminEmail').value.trim();
  const password = $('#adminPassword').value;

  try {
    const r = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ email, password })
    });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) {
      // Local fallback check
      if (email === 'admin@malabarhaven.com' && password === 'MalabarGuruvayoor2026!') {
        sessionStorage.setItem('mh_admin', '1');
        $('#loginError').textContent = '';
        showAdminState();
        return;
      }
      $('#loginError').textContent = d.error || 'Invalid credentials.';
      return;
    }
    sessionStorage.setItem('mh_admin', '1');
    $('#loginError').textContent = '';
    showAdminState();
    showToast('Signed in to Host Control Room', 'success');
  } catch (err) {
    if (email === 'admin@malabarhaven.com' && password === 'MalabarGuruvayoor2026!') {
      sessionStorage.setItem('mh_admin', '1');
      $('#loginError').textContent = '';
      showAdminState();
      return;
    }
    $('#loginError').textContent = 'Server authentication error.';
  }
});

$('#adminLogout')?.addEventListener('click', async () => {
  try {
    await fetch('/api/admin/logout', { method: 'POST', credentials: 'include' });
  } catch (e) {}
  sessionStorage.removeItem('mh_admin');
  showAdminState();
  showToast('Logged out of Control Room', 'info');
});

$$('.admin-tabs button').forEach(btn => {
  btn.onclick = () => {
    if (!isLogged()) return;
    $$('.admin-tabs button').forEach(x => x.classList.remove('active'));
    btn.classList.add('active');
    ['overview', 'bookings', 'stays', 'packages', 'settings'].forEach(t => {
      const panel = $('#adminTab' + t[0].toUpperCase() + t.slice(1));
      if (panel) panel.hidden = t !== btn.dataset.tab;
    });
    ({
      overview: renderAdminOverview,
      bookings: renderAdminBookings,
      stays: renderAdminStays,
      packages: renderAdminPackages,
      settings: renderAdminSettings
    }[btn.dataset.tab])();
  };
});

function renderAdminOverview() {
  const b = state.bookings;
  const totalVal = b.reduce((s, x) => s + (x.estimate || 0), 0);
  $('#adminTabOverview').innerHTML = `
    <div class="admin-stat-grid">
      <div class="stat"><span>Total Enquiries</span><strong>${b.length}</strong></div>
      <div class="stat"><span>New Enquiries</span><strong>${b.filter(x => x.status === 'New').length}</strong></div>
      <div class="stat"><span>Confirmed Stays</span><strong>${b.filter(x => x.status === 'Confirmed').length}</strong></div>
      <div class="stat"><span>Estimated Value</span><strong>₹${totalVal.toLocaleString('en-IN')}</strong></div>
    </div>
    <div class="admin-card">
      <h3>Active Pilgrim Operations</h3>
      <p>All pilgrimage inquiries from the web app are synchronized with this console. You can confirm rooms, arrange morning darshan guides, and reach guests directly on WhatsApp.</p>
    </div>
  `;
}

function renderAdminBookings() {
  const el = $('#adminTabBookings');
  if (!state.bookings.length) {
    el.innerHTML = `
      <div class="admin-card">
        <h3>No Enquiries Yet</h3>
        <p>Guest availability submissions will appear here with complete room, vehicle, and date selections.</p>
      </div>
    `;
    return;
  }

  el.innerHTML = `
    <div class="admin-card">
      <table class="admin-table">
        <thead>
          <tr>
            <th>Ref</th>
            <th>Guest</th>
            <th>Accommodation & Room</th>
            <th>Plan & Vehicle</th>
            <th>Check-in / Out</th>
            <th>Estimate</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          ${state.bookings.map(x => `
            <tr>
              <td><strong>${x.id}</strong></td>
              <td>${x.name}<br><small>${x.phone}</small></td>
              <td>${x.propertyName}<br><small>${x.roomName}</small></td>
              <td>${x.packageName}<br><small>${x.vehicleName}</small></td>
              <td>${x.checkin}<br><small>${x.checkout}</small></td>
              <td><strong>₹${(x.estimate || 0).toLocaleString('en-IN')}</strong></td>
              <td>
                <select data-book-status="${x.id}">
                  <option ${x.status === 'New' ? 'selected' : ''}>New</option>
                  <option ${x.status === 'Confirmed' ? 'selected' : ''}>Confirmed</option>
                  <option ${x.status === 'Completed' ? 'selected' : ''}>Completed</option>
                  <option ${x.status === 'Cancelled' ? 'selected' : ''}>Cancelled</option>
                </select>
              </td>
              <td>
                <a href="https://wa.me/${(x.phone || '').replace(/\D/g, '')}" target="_blank" class="line-btn" style="font-size:11px;">Chat ↗</a>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;

  $$('[data-book-status]', el).forEach(s => {
    s.onchange = async () => {
      const b = state.bookings.find(x => x.id === s.dataset.bookStatus);
      if (b) {
        b.status = s.value;
        save();
        // Sync to server API
        try {
          await fetch(`/api/bookings/${b.id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status: b.status })
          });
        } catch (e) {}
        showToast(`Enquiry ${b.id} updated to ${b.status}`, 'success');
      }
    };
  });
}

function renderAdminStays() {
  const el = $('#adminTabStays');
  el.innerHTML = allAccommodations().map(p => `
    <div class="admin-card">
      <h3>${p.name}</h3>
      <p><b>${p.type === 'hotel' ? 'Hotel' : 'Homestay'}</b> · Rating: ★ ${p.rating || '4.8'} · ${p.tag}</p>
      <div class="admin-room-list">
        ${p.rooms.map(r => `
          <div>
            <strong>${r.name}</strong>
            <span>₹${r.price.toLocaleString('en-IN')} / night · Up to ${r.capacity} guests</span>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');
}

function renderAdminPackages() {
  const el = $('#adminTabPackages');
  el.innerHTML = state.packages.map(p => `
    <div class="admin-card">
      <h3>${p.name} (${p.duration})</h3>
      <p>${p.desc}</p>
      <div class="admin-room-list">
        <div><strong>Base Price</strong><span>₹${p.price.toLocaleString('en-IN')}</span></div>
        <div><strong>Pickup / Drop</strong><span>${p.pickup ? 'Included' : 'Not included'} / ${p.drop ? 'Included' : 'Not included'}</span></div>
        <div><strong>Guide</strong><span>${p.guide ? 'Full-time guide' : 'Not included'}</span></div>
        <div><strong>Places</strong><span>${p.places.join(', ')}</span></div>
      </div>
    </div>
  `).join('');
}

function renderAdminSettings() {
  const el = $('#adminTabSettings');
  el.innerHTML = `
    <div class="admin-content-grid">
      <div class="admin-card">
        <h3>Contact & WhatsApp Configuration</h3>
        <label>Property / Brand Name
          <input id="aName" value="${state.settings.propertyName}">
        </label>
        <label>WhatsApp Number (with country code)
          <input id="aWa" value="${state.settings.whatsapp}">
        </label>
        <label>Contact Phone
          <input id="aPhone" value="${state.settings.phone || ''}">
        </label>
        <label>Host Email
          <input id="aEmail" value="${state.settings.email || ''}">
        </label>
        <button class="btn" id="saveAdminSettings">Save Host Settings</button>
      </div>
      <div class="admin-card">
        <h3>How Enquiries Work</h3>
        <p>When a guest requests a stay on this web application, the system formats their preferred hotel, room, package, dates, transport, and calculated estimate directly into WhatsApp.</p>
        <p>All enquiries are also permanently stored on your server and can be downloaded as a CSV for bookkeeping.</p>
      </div>
    </div>
  `;

  $('#saveAdminSettings').onclick = () => {
    state.settings.propertyName = $('#aName').value.trim() || 'Malabar Haven';
    state.settings.whatsapp = $('#aWa').value.replace(/\D/g, '');
    state.settings.phone = $('#aPhone').value.trim();
    state.settings.email = $('#aEmail').value.trim();
    save();
    showToast('Host settings updated successfully!', 'success');
  };
}

// Export CSV
$('#exportBookingsBtn')?.addEventListener('click', () => {
  if (!state.bookings.length) {
    showToast('No enquiries to export.', 'info');
    return;
  }
  const headers = ['ID', 'Name', 'Phone', 'Email', 'Property', 'Room', 'Plan', 'Package', 'Vehicle', 'Checkin', 'Checkout', 'Guests', 'Estimate', 'Status', 'CreatedAt'];
  const rows = state.bookings.map(b => [
    b.id,
    `"${(b.name || '').replace(/"/g, '""')}"`,
    `"${b.phone || ''}"`,
    `"${b.email || ''}"`,
    `"${b.propertyName || ''}"`,
    `"${b.roomName || ''}"`,
    `"${b.plan || ''}"`,
    `"${b.packageName || ''}"`,
    `"${b.vehicleName || ''}"`,
    b.checkin,
    b.checkout,
    b.guests,
    b.estimate,
    b.status,
    b.createdAt
  ]);

  const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute('download', `malabar_haven_enquiries_${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  link.remove();
  showToast('Enquiries exported to CSV.', 'success');
});

// Escape key to close open modals
window.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeBooking();
    closeModal(timingsModal);
    closeModal(dressCodeModal);
    closeModal(voucherModal);
    $('#lightbox').classList.remove('open');
    admin.classList.remove('open');
    toggleDrawer(false);
  }
});

// ==========================================
// 10. PROGRESSIVE WEB APP (PWA) INSTALLATION
// ==========================================
let deferredInstallPrompt = null;
const installButton = document.getElementById('installBtn');
const ctaInstallBtn = document.getElementById('ctaPwaInstall');

window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault();
  deferredInstallPrompt = event;
  if (installButton) {
    installButton.textContent = 'Install App ↓';
    installButton.style.display = 'inline-flex';
  }
  if (ctaInstallBtn) {
    ctaInstallBtn.style.display = 'inline-flex';
  }
});

window.addEventListener('appinstalled', () => {
  deferredInstallPrompt = null;
  if (installButton) {
    installButton.textContent = 'Installed ✓';
    installButton.disabled = true;
  }
  if (ctaInstallBtn) {
    ctaInstallBtn.textContent = 'Installed ✓';
    ctaInstallBtn.disabled = true;
  }
  showToast('Malabar Haven web app installed successfully!', 'success');
});

async function triggerInstall() {
  if (deferredInstallPrompt) {
    deferredInstallPrompt.prompt();
    const choice = await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    if (choice && choice.outcome === 'accepted') {
      showToast('Installing Malabar Haven to your device…', 'info');
    }
    return;
  }

  const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone;
  if (isStandalone) {
    showToast('Malabar Haven is already running in app mode.', 'success');
    return;
  }

  // Guide user for iOS or Chrome Desktop
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
  if (isIOS) {
    showToast('To install on iPhone/iPad: Tap the Share button below, then tap "Add to Home Screen" 📲', 'info', 6000);
  } else {
    showToast('To install, tap your browser menu (⋮) and select "Install app" or "Add to Home screen".', 'info', 5000);
  }
}

if (installButton) installButton.addEventListener('click', triggerInstall);
if (ctaInstallBtn) ctaInstallBtn.addEventListener('click', triggerInstall);

// Register Service Worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js')
      .then(() => console.log('[PWA] Service Worker registered.'))
      .catch(err => console.log('[PWA] Service Worker registration failed:', err));
  });
}

// Initialize Trip Calculator
initCalculator();
