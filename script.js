/* ==========================================================================
   Gift a Place — Interactive Registry, Certificate Studio & Verifier
   Pure Vanilla JavaScript (zero external dependencies)
   ========================================================================== */

(function () {
  'use strict';

  // ------------------------------------------------------------------------
  // 1. Curated Occasions & Registry Seed Data
  // ------------------------------------------------------------------------
  const CURATED_PLACES = [
    {
      id: 'birthday-party',
      name: 'Birthday Party',
      city: 'Birthday Celebration',
      category: 'Birthday',
      lat: 48.8584,
      lon: 2.2945,
      available: true
    },
    {
      id: 'baby-shower',
      name: 'Baby Shower',
      city: 'Family & Baby',
      category: 'Family',
      lat: 40.7743,
      lon: -73.9708,
      available: true
    },
    {
      id: 'wedding-day',
      name: 'Wedding Day',
      city: 'Weddings & Love',
      category: 'Wedding',
      lat: 36.4618,
      lon: 25.3753,
      available: true
    },
    {
      id: 'graduation',
      name: 'Graduation Day',
      city: 'Academic Milestone',
      category: 'Milestone',
      lat: 51.5117,
      lon: -0.1232,
      available: true
    },
    {
      id: 'newborn-welcome',
      name: 'Newborn Welcome',
      city: 'Hospital & Nursery',
      category: 'Family',
      lat: 41.9009,
      lon: 12.4833,
      available: false,
      claimedId: 'GAP-2026-3092'
    },
    {
      id: 'engagement-night',
      name: 'Engagement Night',
      city: 'Weddings & Love',
      category: 'Wedding',
      lat: 48.854,
      lon: 2.3327,
      available: true
    },
    {
      id: 'retirement-toast',
      name: 'Retirement Toast',
      city: 'Career Milestone',
      category: 'Milestone',
      lat: 35.6586,
      lon: 139.7454,
      available: false,
      claimedId: 'GAP-2026-5174'
    },
    {
      id: 'first-birthday',
      name: 'First Birthday',
      city: 'Childhood Milestone',
      category: 'Birthday',
      lat: -33.8568,
      lon: 151.2153,
      available: true
    },
    {
      id: 'housewarming',
      name: 'Housewarming',
      city: 'First Home Key',
      category: 'Milestone',
      lat: 35.0168,
      lon: 135.6713,
      available: true
    },
    {
      id: 'sweet-sixteen',
      name: 'Sweet Sixteen',
      city: 'Birthday Celebration',
      category: 'Birthday',
      lat: -22.9868,
      lon: -43.205,
      available: true
    },
    {
      id: 'anniversary-toast',
      name: 'Anniversary Toast',
      city: 'Weddings & Love',
      category: 'Wedding',
      lat: 25.1972,
      lon: 55.2796,
      available: true
    },
    {
      id: 'family-reunion',
      name: 'Family Reunion',
      city: 'Generations Gathered',
      category: 'Family',
      lat: 1.2816,
      lon: 103.8636,
      available: true
    }
  ];

  // Lookup coordinates for common searched custom human occasions
  const KNOWN_SEARCH_COORDS = {
    'birthday': { city: 'Birthday Celebration', lat: 48.8584, lon: 2.2945, category: 'Birthday' },
    'baby shower': { city: 'Family & Baby', lat: 40.7743, lon: -73.9708, category: 'Family' },
    'wedding': { city: 'Weddings & Love', lat: 36.4618, lon: 25.3753, category: 'Wedding' },
    'graduation': { city: 'Academic Milestone', lat: 51.5117, lon: -0.1232, category: 'Milestone' },
    'housewarming': { city: 'New Home Milestone', lat: 35.0168, lon: 135.6713, category: 'Milestone' },
    'retirement': { city: 'Career Milestone', lat: 35.6586, lon: 139.7454, category: 'Milestone' },
    'anniversary': { city: 'Weddings & Love', lat: 25.1972, lon: 55.2796, category: 'Wedding' },
    'family reunion': { city: 'Generations Gathered', lat: 1.2816, lon: 103.8636, category: 'Family' }
  };

  const SEED_CERTIFICATES = {
    'GAP-2026-8419': {
      id: 'GAP-2026-8419',
      placeName: 'Candlelight 25th Birthday',
      city: 'Birthday Celebration',
      lat: 48.8584,
      lon: 2.2945,
      category: 'Birthday',
      honoree: 'Sophia Alverez',
      giftedBy: 'Julian Vance',
      regFor: 'loved-one',
      occasion: 'Birthday Party',
      title: 'Twenty Five Candles Around Our Table',
      description: 'Surrounded by warm candles, joyful laughter and everyone who loves you most.',
      template: 'ivory',
      edition: 'framed',
      issuedDate: 'October 14, 2026',
      photoDataUrl: ''
    },
    'GAP-2026-3092': {
      id: 'GAP-2026-3092',
      placeName: 'Newborn Welcome',
      city: 'Hospital & Nursery',
      lat: 41.9009,
      lon: 12.4833,
      category: 'Family',
      honoree: 'Baby Noah',
      giftedBy: 'Elena & Marco Moretti',
      regFor: 'loved-one',
      occasion: 'Baby Shower',
      title: 'Welcome Home Little Noah',
      description: 'Soft blankets, afternoon wishes and our warmest welcome before you even arrive.',
      template: 'blush',
      edition: 'framed',
      issuedDate: 'September 03, 2026',
      photoDataUrl: ''
    },
    'GAP-2026-5174': {
      id: 'GAP-2026-5174',
      placeName: 'Retirement Toast',
      city: 'Career Milestone',
      lat: 35.6586,
      lon: 139.7454,
      category: 'Milestone',
      honoree: 'Nadia Laurent',
      giftedBy: 'Self-Registered',
      regFor: 'self',
      occasion: 'Retirement',
      title: 'A New Chapter Begins',
      description: 'Celebrating thirty years of dedication, mentorship and every unhurried morning ahead.',
      template: 'botanical',
      edition: 'digital',
      issuedDate: 'November 18, 2026',
      photoDataUrl: ''
    }
  };

  // Sample SVG Data-URI memory vignettes for instant preview testing
  const PRESET_PHOTOS = {
    paris: createVignetteDataUrl('#720026', '#FFB3C6', '#0D1B2A', 'Candlelight Table'),
    coast: createVignetteDataUrl('#606C38', '#FFE5EC', '#1B263B', 'Garden Gathering')
  };

  const STORAGE_KEY = 'gift_a_place_registry_v2';

  // ------------------------------------------------------------------------
  // 2. State
  // ------------------------------------------------------------------------
  const registry = loadRegistry();
  syncClaimedCuratedPlaces();

  const state = {
    activeCategory: 'all',
    selectedPlace: Object.assign({}, CURATED_PLACES[0]),
    customPinActive: false,
    photoDataUrl: '',
    issuedCertId: null
  };

  // ------------------------------------------------------------------------
  // 3. DOM References
  // ------------------------------------------------------------------------
  const dom = {
    stickyHeader: document.getElementById('sticky-header'),
    haloHero: document.getElementById('halo-hero'),
    siteDrawer: document.getElementById('site-drawer'),
    drawerBackdrop: document.getElementById('drawer-backdrop'),
    drawerCloseBtn: document.getElementById('drawer-close-btn'),
    openDrawerBtns: document.querySelectorAll('.js-open-drawer'),

    searchForm: document.getElementById('location-search-form'),
    searchInput: document.getElementById('location-search-input'),
    categoryPills: document.querySelectorAll('.pill[data-category]'),

    mapStage: document.getElementById('map-stage'),
    surveyTerrainCanvas: document.getElementById('survey-terrain-canvas'),
    mapSvg: document.getElementById('world-map-svg'),
    mapPinsLayer: document.getElementById('map-pins-layer'),
    customPinLayer: document.getElementById('custom-pin-layer'),
    customPinPulse: document.getElementById('custom-pin-pulse'),
    customPinDot: document.getElementById('custom-pin-dot'),
    liveCoordReadout: document.getElementById('live-coord-readout'),

    availabilityBanner: document.getElementById('availability-banner'),
    statusPill: document.getElementById('status-pill'),
    selectedCategoryTag: document.getElementById('selected-category-tag'),
    selectedPlaceTitle: document.getElementById('selected-place-title'),
    selectedPlaceMeta: document.getElementById('selected-place-meta'),
    selectedPlaceNote: document.getElementById('selected-place-note'),

    customRenameBox: document.getElementById('custom-place-rename'),
    customRenameInput: document.getElementById('custom-place-name-input'),
    applyCustomNameBtn: document.getElementById('apply-custom-name-btn'),

    placesList: document.getElementById('places-list'),
    placesCount: document.getElementById('places-count'),

    regForm: document.getElementById('registration-form'),
    formFeedback: document.getElementById('form-feedback'),
    regForInputs: document.querySelectorAll('input[name="regFor"]'),
    honoreeLabel: document.getElementById('honoree-label'),
    honoreeInput: document.getElementById('honoree-name'),
    gifterWrap: document.getElementById('gifter-field-wrap'),
    gifterInput: document.getElementById('gifter-name'),
    occasionSelect: document.getElementById('occasion-select'),
    memoryTitleInput: document.getElementById('memory-title'),
    memoryDescInput: document.getElementById('memory-description'),
    charCount: document.getElementById('char-count'),

    photoUploadInput: document.getElementById('photo-upload'),
    presetPhotoBtns: document.querySelectorAll('[data-preset]'),
    clearPhotoBtn: document.getElementById('clear-photo-btn'),

    templateInputs: document.querySelectorAll('input[name="template"]'),
    editionInputs: document.querySelectorAll('input[name="edition"]'),
    submitPrice: document.getElementById('submit-price'),

    previewTemplateLabel: document.getElementById('preview-template-label'),
    certPreview: document.getElementById('certificate-preview'),
    certOccasionOut: document.getElementById('cert-occasion-pill'),
    certTitleOut: document.getElementById('cert-title-out'),
    certPhotoFrame: document.getElementById('cert-photo-frame'),
    certHonoreeOut: document.getElementById('cert-honoree-out'),
    certPlaceOut: document.getElementById('cert-place-out'),
    certCoordsOut: document.getElementById('cert-coords-out'),
    certDescOut: document.getElementById('cert-desc-out'),
    certByLabel: document.getElementById('cert-by-label'),
    certByOut: document.getElementById('cert-by-out'),
    certIdOut: document.getElementById('cert-id-out'),

    issuedPanel: document.getElementById('issued-panel'),
    issuedIdText: document.getElementById('issued-id-text'),
    downloadCertBtn: document.getElementById('download-cert-btn'),
    jumpVerifyBtn: document.getElementById('jump-verify-btn'),

    occasionCards: document.querySelectorAll('.occasion-card'),
    editionLinks: document.querySelectorAll('.select-edition-link'),

    verifyForm: document.getElementById('verify-form'),
    verifyInput: document.getElementById('verify-id-input'),
    verifyResult: document.getElementById('verify-result'),
    sampleChips: document.querySelectorAll('.sample-chip[data-verify-id]'),

    faqTriggers: document.querySelectorAll('.faq-trigger')
  };

  // ------------------------------------------------------------------------
  // 4. Utility Helpers
  // ------------------------------------------------------------------------
  function loadRegistry() {
    const merged = Object.assign({}, SEED_CERTIFICATES);
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          Object.assign(merged, parsed);
        }
      }
    } catch (_err) {
      // Storage may be unavailable on strict origins; fall back to in-memory registry.
    }
    return merged;
  }

  function saveRegistry(entry) {
    registry[entry.id] = entry;
    try {
      const customOnly = {};
      Object.keys(registry).forEach(function (key) {
        if (!SEED_CERTIFICATES[key]) {
          customOnly[key] = registry[key];
        }
      });
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(customOnly));
    } catch (_err) {
      // Graceful in-memory persistence if storage is blocked.
    }
  }

  function syncClaimedCuratedPlaces() {
    const claimedNames = {};
    Object.keys(registry).forEach(function (id) {
      const rec = registry[id];
      claimedNames[rec.placeName.toLowerCase()] = id;
    });
    CURATED_PLACES.forEach(function (place) {
      const matchId = claimedNames[place.name.toLowerCase()];
      if (matchId) {
        place.available = false;
        place.claimedId = matchId;
      }
    });
  }

  function latLonToSvg(lat, lon) {
    return {
      x: ((lon + 180) / 360) * 1000,
      y: ((90 - lat) / 180) * 500
    };
  }

  function svgToLatLon(x, y) {
    const lon = (x / 1000) * 360 - 180;
    const lat = 90 - (y / 500) * 180;
    return {
      lat: Number(Math.max(-85, Math.min(85, lat)).toFixed(4)),
      lon: Number(Math.max(-180, Math.min(180, lon)).toFixed(4))
    };
  }

  function formatCoords(lat, lon) {
    const latDir = lat >= 0 ? 'N' : 'S';
    const lonDir = lon >= 0 ? 'E' : 'W';
    return Math.abs(lat).toFixed(4) + '\u00B0 ' + latDir + ', ' + Math.abs(lon).toFixed(4) + '\u00B0 ' + lonDir;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function createVignetteDataUrl(topColor, midColor, botColor, caption) {
    const svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 260">' +
      '<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0%" stop-color="' + topColor + '"/>' +
      '<stop offset="55%" stop-color="' + midColor + '"/>' +
      '<stop offset="100%" stop-color="' + botColor + '"/>' +
      '</linearGradient></defs>' +
      '<rect width="400" height="260" fill="url(#g)"/>' +
      '<circle cx="295" cy="78" r="32" fill="#FFF9F5" fill-opacity="0.82"/>' +
      '<path d="M0 190 Q100 150 200 182 T400 172 L400 260 L0 260 Z" fill="' + botColor + '" fill-opacity="0.85"/>' +
      '<text x="24" y="234" font-family="Georgia,serif" font-size="18" fill="#FFF9F5" opacity="0.9">' + caption + '</text>' +
      '</svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  function generateVerificationId() {
    let candidate = '';
    do {
      const rand = Math.floor(1000 + Math.random() * 9000);
      candidate = 'GAP-2026-' + rand;
    } while (registry[candidate]);
    return candidate;
  }

  function findClaimedRecordByName(placeName) {
    const target = placeName.trim().toLowerCase();
    const keys = Object.keys(registry);
    for (let i = 0; i < keys.length; i++) {
      const rec = registry[keys[i]];
      if (rec.placeName.toLowerCase() === target) {
        return rec;
      }
    }
    return null;
  }

  // ------------------------------------------------------------------------
  // 5. Furrow Procedural Survey Terrain Canvas & Geometric Pins
  // ------------------------------------------------------------------------
  function renderSurveyTerrain() {
    const cvs = dom.surveyTerrainCanvas;
    const stage = dom.mapStage;
    if (!cvs || !stage) return;

    const rect = stage.getBoundingClientRect();
    const W = Math.max(400, Math.round(rect.width || 720));
    const H = Math.max(200, Math.round(rect.height || 360));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    cvs.width = Math.round(W * dpr);
    cvs.height = Math.round(H * dpr);
    const ctx = cvs.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Warm Ivory base
    ctx.fillStyle = '#FFF9F5';
    ctx.fillRect(0, 0, W, H);

    // Subtle paper grain fibres (drawn strictly on the map canvas)
    ctx.fillStyle = 'rgba(13, 27, 42, 0.03)';
    for (let i = 0; i < 650; i++) {
      const gx = ((i * 739) % 1000) / 1000 * W;
      const gy = ((i * 491 + 17) % 1000) / 1000 * H;
      ctx.fillRect(gx, gy, 1.2, 1.2);
    }

    // Smooth elevation scalar field for marching-squares topographic contours
    const cols = 88;
    const rows = 44;
    const dx = W / cols;
    const dy = H / rows;
    const field = new Float32Array((cols + 1) * (rows + 1));

    function elev(nx, ny) {
      const ridge1 = Math.sin(nx * 5.2 + 0.4) * Math.cos(ny * 4.1 - 0.3) * 0.45;
      const ridge2 = Math.sin(nx * 9.7 - ny * 6.3 + 1.1) * 0.24;
      const hill = Math.exp(-((nx - 0.56) * (nx - 0.56) * 14 + (ny - 0.32) * (ny - 0.32) * 22)) * 0.55;
      const basin = Math.exp(-((nx - 0.25) * (nx - 0.25) * 12 + (ny - 0.65) * (ny - 0.65) * 18)) * -0.4;
      return ridge1 + ridge2 + hill + basin;
    }

    for (let j = 0; j <= rows; j++) {
      for (let i = 0; i <= cols; i++) {
        field[j * (cols + 1) + i] = elev(i / cols, j / rows);
      }
    }

    // Trace contours at 12 levels via marching squares
    const levels = [-0.45, -0.35, -0.25, -0.15, -0.05, 0.05, 0.15, 0.25, 0.35, 0.45, 0.55, 0.65];
    levels.forEach(function (lvl, li) {
      const isWater = li < 3;
      const isMajor = !isWater && li % 4 === 1;
      ctx.beginPath();
      ctx.strokeStyle = isWater ? 'rgba(27, 38, 59, 0.22)' : (isMajor ? 'rgba(96, 108, 56, 0.42)' : 'rgba(96, 108, 56, 0.2)');
      ctx.lineWidth = isMajor ? 1.25 : 0.75;

      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const v0 = field[j * (cols + 1) + i];
          const v1 = field[j * (cols + 1) + (i + 1)];
          const v2 = field[(j + 1) * (cols + 1) + (i + 1)];
          const v3 = field[(j + 1) * (cols + 1) + i];
          const idx = (v0 > lvl ? 8 : 0) | (v1 > lvl ? 4 : 0) | (v2 > lvl ? 2 : 0) | (v3 > lvl ? 1 : 0);
          if (idx === 0 || idx === 15) continue;

          const interp = function (va, vb) {
            const d = vb - va;
            return Math.abs(d) < 1e-6 ? 0.5 : (lvl - va) / d;
          };

          const top = { x: (i + interp(v0, v1)) * dx, y: j * dy };
          const right = { x: (i + 1) * dx, y: (j + interp(v1, v2)) * dy };
          const bot = { x: (i + interp(v3, v2)) * dx, y: (j + 1) * dy };
          const left = { x: i * dx, y: (j + interp(v0, v3)) * dy };

          const segs = {
            1: [[left, bot]], 2: [[bot, right]], 3: [[left, right]],
            4: [[top, right]], 5: [[left, top], [bot, right]], 6: [[top, bot]],
            7: [[left, top]], 8: [[left, top]], 9: [[top, bot]],
            10: [[left, bot], [top, right]], 11: [[top, right]], 12: [[left, right]],
            13: [[bot, right]], 14: [[left, bot]]
          }[idx];

          if (segs) {
            for (let s = 0; s < segs.length; s++) {
              ctx.moveTo(segs[s][0].x, segs[s][0].y);
              ctx.lineTo(segs[s][1].x, segs[s][1].y);
            }
          }
        }
      }
      ctx.stroke();
    });

    // Subtle elevation labels along index contours
    ctx.fillStyle = 'rgba(27, 38, 59, 0.68)';
    ctx.font = '500 10px "Red Hat Mono", monospace';
    ctx.fillText('240', W * 0.54, H * 0.24);
    ctx.fillText('180', W * 0.21, H * 0.48);
    ctx.fillText('310', W * 0.76, H * 0.62);

    // Subtle dotted boundary line along prime survey boundary
    ctx.save();
    ctx.setLineDash([2, 4]);
    ctx.strokeStyle = 'rgba(114, 0, 38, 0.36)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(W * 0.46, H * 0.21);
    ctx.lineTo(W * 0.60, H * 0.27);
    ctx.lineTo(W * 0.58, H * 0.44);
    ctx.stroke();
    ctx.restore();

    // Two delicate survey fold creases strictly inside the map canvas
    const drawFold = function (isVert, pos) {
      ctx.save();
      ctx.beginPath();
      if (isVert) {
        ctx.moveTo(pos, 0);
        ctx.lineTo(pos, H);
      } else {
        ctx.moveTo(0, pos);
        ctx.lineTo(W, pos);
      }
      ctx.strokeStyle = 'rgba(13, 27, 42, 0.08)';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.beginPath();
      if (isVert) {
        ctx.moveTo(pos + 1, 0);
        ctx.lineTo(pos + 1, H);
      } else {
        ctx.moveTo(0, pos + 1);
        ctx.lineTo(W, pos + 1);
      }
      ctx.strokeStyle = 'rgba(255, 253, 251, 0.65)';
      ctx.stroke();
      ctx.restore();
    };
    drawFold(true, Math.round(W * 0.5));
    drawFold(false, Math.round(H * 0.5));
  }

  function getFilteredPlaces() {
    if (state.activeCategory === 'all') {
      return CURATED_PLACES;
    }
    return CURATED_PLACES.filter(function (p) {
      return p.category === state.activeCategory;
    });
  }

  function renderMapPins() {
    const places = getFilteredPlaces();
    const ns = 'http://www.w3.org/2000/svg';
    dom.mapPinsLayer.innerHTML = '';

    // Dashed survey route linking the active spot to nearest curated neighbours
    if (places.length >= 2) {
      const anchor = !state.customPinActive && state.selectedPlace ? state.selectedPlace : places[0];
      const pA = latLonToSvg(anchor.lat, anchor.lon);
      const nearest = places
        .filter(function (p) { return p.id !== anchor.id; })
        .map(function (p) {
          const pt = latLonToSvg(p.lat, p.lon);
          return { pt: pt, dist: Math.hypot(pt.x - pA.x, pt.y - pA.y) };
        })
        .sort(function (a, b) { return a.dist - b.dist; })
        .slice(0, 2);

      nearest.forEach(function (nbr) {
        const route = document.createElementNS(ns, 'line');
        route.setAttribute('x1', pA.x);
        route.setAttribute('y1', pA.y);
        route.setAttribute('x2', nbr.pt.x);
        route.setAttribute('y2', nbr.pt.y);
        route.setAttribute('stroke', '#0D1B2A');
        route.setAttribute('stroke-opacity', '0.35');
        route.setAttribute('stroke-width', '1.1');
        route.setAttribute('stroke-dasharray', '4 4');
        dom.mapPinsLayer.appendChild(route);
      });
    }

    places.forEach(function (place) {
      const pt = latLonToSvg(place.lat, place.lon);
      const isSelected = !state.customPinActive && state.selectedPlace && state.selectedPlace.id === place.id;

      const group = document.createElementNS(ns, 'g');
      group.setAttribute('class', 'map-pin');
      group.setAttribute('tabindex', '0');
      group.setAttribute('role', 'button');
      group.setAttribute('aria-label', place.name + ' (' + (place.available ? 'Available' : 'Already Registered') + ')');

      const fill = isSelected ? '#720026' : (place.available ? '#606C38' : '#A4161A');
      const stroke = isSelected ? '#0D1B2A' : '#FFF9F5';

      if (isSelected) {
        const halo = document.createElementNS(ns, 'circle');
        halo.setAttribute('cx', pt.x);
        halo.setAttribute('cy', pt.y);
        halo.setAttribute('r', '14');
        halo.setAttribute('fill', '#720026');
        halo.setAttribute('fill-opacity', '0.24');
        group.appendChild(halo);
      }

      // Furrow 3 geometric pin markers: disc (Birthday), diamond (Family), triangle (Wedding/Milestone)
      let marker;
      const sz = isSelected ? 7.5 : 5.5;
      if (place.category === 'Family') {
        marker = document.createElementNS(ns, 'polygon');
        marker.setAttribute('points', [
          pt.x + ',' + (pt.y - sz),
          (pt.x + sz) + ',' + pt.y,
          pt.x + ',' + (pt.y + sz),
          (pt.x - sz) + ',' + pt.y
        ].join(' '));
      } else if (place.category === 'Wedding' || place.category === 'Milestone') {
        marker = document.createElementNS(ns, 'polygon');
        marker.setAttribute('points', [
          pt.x + ',' + (pt.y - sz),
          (pt.x + sz) + ',' + (pt.y + sz * 0.85),
          (pt.x - sz) + ',' + (pt.y + sz * 0.85)
        ].join(' '));
      } else {
        marker = document.createElementNS(ns, 'circle');
        marker.setAttribute('cx', pt.x);
        marker.setAttribute('cy', pt.y);
        marker.setAttribute('r', sz);
      }
      marker.setAttribute('fill', fill);
      marker.setAttribute('stroke', stroke);
      marker.setAttribute('stroke-width', '1.8');
      group.appendChild(marker);

      if (isSelected) {
        const tagTextStr = place.name;
        const tagW = Math.min(210, tagTextStr.length * 6.4 + 18);
        const tagX = pt.x + 12 + tagW > 988 ? pt.x - 12 - tagW : pt.x + 12;
        const tagY = Math.max(10, Math.min(468, pt.y - 11));

        const tagBg = document.createElementNS(ns, 'rect');
        tagBg.setAttribute('x', tagX);
        tagBg.setAttribute('y', tagY);
        tagBg.setAttribute('width', tagW);
        tagBg.setAttribute('height', '22');
        tagBg.setAttribute('rx', '4');
        tagBg.setAttribute('class', 'map-pin-tag-bg');
        group.appendChild(tagBg);

        const label = document.createElementNS(ns, 'text');
        label.setAttribute('x', tagX + 9);
        label.setAttribute('y', tagY + 14.5);
        label.setAttribute('class', 'map-pin-tag-text');
        label.textContent = tagTextStr;
        group.appendChild(label);
      }

      function onPick(e) {
        e.stopPropagation();
        selectCuratedPlace(place);
      }

      group.addEventListener('click', onPick);
      group.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onPick(e);
        }
      });

      dom.mapPinsLayer.appendChild(group);
    });

    if (state.customPinActive) {
      const pt = latLonToSvg(state.selectedPlace.lat, state.selectedPlace.lon);
      dom.customPinPulse.setAttribute('cx', pt.x);
      dom.customPinPulse.setAttribute('cy', pt.y);
      dom.customPinDot.setAttribute('cx', pt.x);
      dom.customPinDot.setAttribute('cy', pt.y);
      dom.customPinLayer.removeAttribute('hidden');
      dom.customPinLayer.setAttribute('display', 'inline');
    } else {
      dom.customPinLayer.setAttribute('hidden', '');
      dom.customPinLayer.setAttribute('display', 'none');
    }
  }

  function renderPlacesDirectory() {
    const places = getFilteredPlaces();
    dom.placesCount.textContent = places.length + (places.length === 1 ? ' occasion' : ' occasions');
    dom.placesList.innerHTML = '';

    places.forEach(function (place) {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      const isSelected = !state.customPinActive && state.selectedPlace && state.selectedPlace.id === place.id;
      btn.className = 'place-item-btn' + (isSelected ? ' is-selected' : '');

      const main = document.createElement('span');
      main.className = 'place-item-main';
      main.innerHTML = '<strong>' + escapeHtml(place.name) + '</strong><span>' + escapeHtml(place.city) + '</span>';

      const badge = document.createElement('span');
      badge.className = 'place-state ' + (place.available ? 'is-open' : 'is-taken');
      badge.textContent = place.available ? 'Available' : 'Claimed';

      btn.appendChild(main);
      btn.appendChild(badge);
      btn.addEventListener('click', function () {
        selectCuratedPlace(place);
      });

      li.appendChild(btn);
      dom.placesList.appendChild(li);
    });
  }

  function renderAvailabilityBanner() {
    const place = state.selectedPlace;
    const coordStr = formatCoords(place.lat, place.lon);
    dom.liveCoordReadout.textContent = coordStr;
    dom.selectedCategoryTag.textContent = place.category || 'Custom occasion';
    dom.selectedPlaceTitle.textContent = place.name;
    dom.selectedPlaceMeta.textContent = place.city + ', ' + coordStr;

    if (place.available) {
      dom.availabilityBanner.className = 'entry status-banner status-success';
      dom.statusPill.className = 'status-tag is-green';
      dom.statusPill.textContent = 'Available';
      dom.selectedPlaceNote.textContent =
        'This occasion entry is open for symbolic registration in your name or a loved one\u2019s name.';
    } else {
      dom.availabilityBanner.className = 'entry status-banner status-error';
      dom.statusPill.className = 'status-tag is-error';
      dom.statusPill.textContent = 'Claimed';
      const rec = place.claimedId ? registry[place.claimedId] : findClaimedRecordByName(place.name);
      if (rec) {
        dom.selectedPlaceNote.textContent =
          'Registered in honour of ' + rec.honoree + ' (' + rec.id + '). Pick an open occasion or add a custom pin.';
      } else {
        dom.selectedPlaceNote.textContent =
          'This occasion has already been symbolically claimed. Please select another occasion.';
      }
    }

    if (state.customPinActive) {
      dom.customRenameBox.removeAttribute('hidden');
      dom.customRenameInput.value = place.name;
    } else {
      dom.customRenameBox.setAttribute('hidden', '');
    }
  }

  function selectCuratedPlace(place) {
    state.customPinActive = false;
    state.selectedPlace = Object.assign({}, place);
    clearFormFeedback();
    renderMapPins();
    renderPlacesDirectory();
    renderAvailabilityBanner();
    updateCertificatePreview();
  }

  function selectCustomLocation(name, city, category, lat, lon) {
    const existingClaim = findClaimedRecordByName(name);
    state.customPinActive = true;
    state.selectedPlace = {
      id: 'custom-' + Date.now(),
      name: name,
      city: city,
      category: category || 'Custom Occasion',
      lat: lat,
      lon: lon,
      available: !existingClaim,
      claimedId: existingClaim ? existingClaim.id : null
    };
    clearFormFeedback();
    renderMapPins();
    renderPlacesDirectory();
    renderAvailabilityBanner();
    updateCertificatePreview();
  }

  // ------------------------------------------------------------------------
  // 6. Search & Map Click Handlers
  // ------------------------------------------------------------------------
  function handleLocationSearch(e) {
    e.preventDefault();
    const query = dom.searchInput.value.trim();
    if (!query) {
      showFormFeedback('Please enter an occasion such as birthday party, baby shower, wedding, or graduation.', 'error');
      dom.searchInput.focus();
      return;
    }

    const qLower = query.toLowerCase();

    // 1. Exact or partial match in curated places
    const curatedMatch = CURATED_PLACES.find(function (p) {
      return p.name.toLowerCase().includes(qLower) || p.city.toLowerCase().includes(qLower);
    });
    if (curatedMatch) {
      state.activeCategory = 'all';
      updateCategoryButtons();
      selectCuratedPlace(curatedMatch);
      return;
    }

    // 2. Match against existing registry records
    const claimedMatch = findClaimedRecordByName(query);
    if (claimedMatch) {
      selectCustomLocation(claimedMatch.placeName, claimedMatch.city, claimedMatch.category, claimedMatch.lat, claimedMatch.lon);
      return;
    }

    // 3. Match against known human occasions dictionary or assign clean deterministic coords
    const knownKey = Object.keys(KNOWN_SEARCH_COORDS).find(function (k) {
      return qLower.includes(k);
    });
    if (knownKey) {
      const meta = KNOWN_SEARCH_COORDS[knownKey];
      selectCustomLocation(query, meta.city, meta.category, meta.lat, meta.lon);
      return;
    }

    // Deterministic plausible coordinates from query string
    let hash = 0;
    for (let i = 0; i < query.length; i++) {
      hash = (hash * 31 + query.charCodeAt(i)) % 100000;
    }
    const lat = Number((((hash % 9000) / 100) - 35).toFixed(4));
    const lon = Number(((((hash * 7) % 30000) / 100) - 150).toFixed(4));
    selectCustomLocation(query, 'Personal Milestone', 'Custom Occasion', lat, lon);
  }

  function handleMapClick(e) {
    const rect = dom.mapSvg.getBoundingClientRect();
    const relX = ((e.clientX - rect.left) / rect.width) * 1000;
    const relY = ((e.clientY - rect.top) / rect.height) * 500;
    const coords = svgToLatLon(relX, relY);

    const searchDraft = dom.searchInput.value.trim();
    const label = searchDraft || 'Pinned Special Occasion';
    selectCustomLocation(label, 'Custom Celebration Chapter', 'Custom Occasion', coords.lat, coords.lon);
  }

  function updateCategoryButtons() {
    dom.categoryPills.forEach(function (btn) {
      btn.classList.toggle('is-active', btn.dataset.category === state.activeCategory);
    });
  }

  // ------------------------------------------------------------------------
  // 7. Studio Form & Live Certificate Preview
  // ------------------------------------------------------------------------
  function getSelectedRadioValue(name, fallback) {
    const checked = document.querySelector('input[name="' + name + '"]:checked');
    return checked ? checked.value : fallback;
  }

  function updateRegForUI() {
    const mode = getSelectedRadioValue('regFor', 'loved-one');
    if (mode === 'self') {
      dom.honoreeLabel.innerHTML = 'Your Full Name <span class="req">*</span>';
      dom.honoreeInput.placeholder = 'e.g., Alex Morgan';
      dom.gifterWrap.setAttribute('hidden', '');
    } else {
      dom.honoreeLabel.innerHTML = 'Recipient\u2019s Full Name <span class="req">*</span>';
      dom.honoreeInput.placeholder = 'e.g., Sophia Alverez';
      dom.gifterWrap.removeAttribute('hidden');
    }
    updateCertificatePreview();
  }

  function updateCertificatePreview() {
    const regFor = getSelectedRadioValue('regFor', 'loved-one');
    const honoree = dom.honoreeInput.value.trim() || 'Sophia Alverez';
    const gifter = dom.gifterInput.value.trim() || 'Someone Who Loves You';
    const occasion = dom.occasionSelect.value;
    const title = dom.memoryTitleInput.value.trim() || 'Wishes Around the Birthday Table';
    const desc = dom.memoryDescInput.value.trim() || 'A special human occasion preserved forever in our symbolic registry.';
    const tpl = getSelectedRadioValue('template', 'ivory');
    const edition = getSelectedRadioValue('edition', 'digital');

    // Update character counter
    dom.charCount.textContent = dom.memoryDescInput.value.length + ' / 180';

    // Update price text
    dom.submitPrice.textContent = edition === 'framed' ? '$59' : '$19';

    // Update template class & label
    dom.certPreview.className = 'sheet certificate tpl-' + tpl;
    const tplNames = {
      ivory: 'Manila record',
      blush: 'Warm field',
      botanical: 'Survey ledger'
    };
    dom.previewTemplateLabel.textContent = tplNames[tpl] || 'Manila record';

    // Populate live certificate fields
    dom.certOccasionOut.textContent = occasion;
    dom.certTitleOut.textContent = title;
    dom.certHonoreeOut.textContent = honoree;
    dom.certPlaceOut.textContent = state.selectedPlace.name;
    dom.certCoordsOut.textContent = state.selectedPlace.city + ', ' + formatCoords(state.selectedPlace.lat, state.selectedPlace.lon);
    dom.certDescOut.textContent = '\u201C' + desc + '\u201D';

    if (regFor === 'self') {
      dom.certByLabel.textContent = 'Registration type';
      dom.certByOut.textContent = 'Self-registered';
    } else {
      dom.certByLabel.textContent = 'Gifted by';
      dom.certByOut.textContent = gifter;
    }

    dom.certIdOut.textContent = state.issuedCertId || 'Pending ID';

    if (state.photoDataUrl) {
      dom.certPhotoFrame.innerHTML = '';
      const imgEl = document.createElement('img');
      imgEl.id = 'cert-photo-img';
      imgEl.src = state.photoDataUrl;
      imgEl.alt = 'Uploaded memory photograph preview';
      dom.certPhotoFrame.appendChild(imgEl);
      dom.certPhotoFrame.removeAttribute('hidden');
      dom.clearPhotoBtn.removeAttribute('hidden');
    } else {
      dom.certPhotoFrame.innerHTML = '';
      dom.certPhotoFrame.setAttribute('hidden', '');
      dom.clearPhotoBtn.setAttribute('hidden', '');
    }
  }

  function showFormFeedback(msg, type) {
    dom.formFeedback.textContent = msg;
    dom.formFeedback.className = 'form-feedback ' + (type === 'error' ? 'is-error' : 'is-success');
    dom.formFeedback.removeAttribute('hidden');
  }

  function clearFormFeedback() {
    dom.formFeedback.setAttribute('hidden', '');
    dom.formFeedback.textContent = '';
  }

  function handlePhotoUpload(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      showFormFeedback('Please upload a valid image file (PNG, JPG, or WEBP).', 'error');
      dom.photoUploadInput.value = '';
      return;
    }

    if (file.size > 4 * 1024 * 1024) {
      showFormFeedback('Please choose an image smaller than 4 MB.', 'error');
      dom.photoUploadInput.value = '';
      return;
    }

    clearFormFeedback();
    const reader = new FileReader();
    reader.onload = function (ev) {
      state.photoDataUrl = String(ev.target.result || '');
      updateCertificatePreview();
    };
    reader.readAsDataURL(file);
  }

  function handleRegistrationSubmit(e) {
    e.preventDefault();
    clearFormFeedback();

    if (!state.selectedPlace.available) {
      showFormFeedback(
        'The selected occasion ("' + state.selectedPlace.name + '") is already registered. Please select an open occasion or click a point on the survey.',
        'error'
      );
      return;
    }

    const honoree = dom.honoreeInput.value.trim();
    const title = dom.memoryTitleInput.value.trim();
    const desc = dom.memoryDescInput.value.trim();

    if (!honoree) {
      showFormFeedback('Please enter the recipient or honoree\u2019s full name.', 'error');
      dom.honoreeInput.focus();
      return;
    }

    if (!title) {
      showFormFeedback('Please enter a personalized certificate title.', 'error');
      dom.memoryTitleInput.focus();
      return;
    }

    if (!desc) {
      showFormFeedback('Please write a short personal dedication or memory.', 'error');
      dom.memoryDescInput.focus();
      return;
    }

    const regFor = getSelectedRadioValue('regFor', 'loved-one');
    const gifter = regFor === 'self' ? 'Self-Registered' : (dom.gifterInput.value.trim() || 'Someone Special');
    const occasion = dom.occasionSelect.value;
    const template = getSelectedRadioValue('template', 'ivory');
    const edition = getSelectedRadioValue('edition', 'digital');

    const newId = generateVerificationId();
    const today = new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

    const record = {
      id: newId,
      placeName: state.selectedPlace.name,
      city: state.selectedPlace.city,
      lat: state.selectedPlace.lat,
      lon: state.selectedPlace.lon,
      category: state.selectedPlace.category,
      honoree: honoree,
      giftedBy: gifter,
      regFor: regFor,
      occasion: occasion,
      title: title,
      description: desc,
      template: template,
      edition: edition,
      issuedDate: today,
      photoDataUrl: state.photoDataUrl
    };

    saveRegistry(record);
    state.issuedCertId = newId;

    // Mark place as claimed in curated list and active state
    state.selectedPlace.available = false;
    state.selectedPlace.claimedId = newId;
    const curatedMatch = CURATED_PLACES.find(function (p) {
      return p.name.toLowerCase() === record.placeName.toLowerCase();
    });
    if (curatedMatch) {
      curatedMatch.available = false;
      curatedMatch.claimedId = newId;
    }

    renderMapPins();
    renderPlacesDirectory();
    renderAvailabilityBanner();
    updateCertificatePreview();

    dom.issuedIdText.textContent = newId;
    dom.issuedPanel.removeAttribute('hidden');

    const editionMsg = edition === 'framed'
      ? 'Your digital certificate is ready and your Printed & Framed keepsake order is logged under ' + newId + '.'
      : 'Your personalized digital certificate has been registered under ' + newId + '.';
    showFormFeedback(editionMsg, 'success');
  }

  // ------------------------------------------------------------------------
  // 8. Pure HTML5 Canvas Digital Certificate PNG Export
  // ------------------------------------------------------------------------
  function downloadCertificatePng() {
    const id = state.issuedCertId || 'GAP-PREVIEW';
    const record = registry[id] || {
      id: id,
      placeName: state.selectedPlace.name,
      city: state.selectedPlace.city,
      lat: state.selectedPlace.lat,
      lon: state.selectedPlace.lon,
      honoree: dom.honoreeInput.value.trim() || 'Sophia Alverez',
      giftedBy: getSelectedRadioValue('regFor', 'loved-one') === 'self'
        ? 'Self-Registered'
        : (dom.gifterInput.value.trim() || 'Someone Special'),
      occasion: dom.occasionSelect.value,
      title: dom.memoryTitleInput.value.trim() || 'Wishes Around the Birthday Table',
      description: dom.memoryDescInput.value.trim() || '',
      template: getSelectedRadioValue('template', 'ivory'),
      issuedDate: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
      photoDataUrl: state.photoDataUrl
    };

    const canvas = document.createElement('canvas');
    canvas.width = 1400;
    canvas.height = 980;
    const ctx = canvas.getContext('2d');

    const palettes = {
      ivory: { bg: '#FFF9F5', outer: '#0D1B2A', inner: '#FFE5EC', accent: '#720026', pillBg: '#EDF1E8' },
      blush: { bg: '#FFF9F5', outer: '#720026', inner: '#FFB3C6', accent: '#720026', pillBg: '#FFE5EC' },
      botanical: { bg: '#FFFDFB', outer: '#283618', inner: '#0D1B2A', accent: '#606C38', pillBg: '#EDF1E8' }
    };
    const pal = palettes[record.template] || palettes.ivory;

    // Background & Borders
    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = pal.outer;
    ctx.lineWidth = 10;
    ctx.strokeRect(36, 36, canvas.width - 72, canvas.height - 72);

    ctx.fillStyle = '#FFF9F5';
    ctx.fillRect(58, 58, canvas.width - 116, canvas.height - 116);

    ctx.strokeStyle = pal.inner;
    ctx.lineWidth = 3;
    ctx.strokeRect(64, 64, canvas.width - 128, canvas.height - 128);

    // Header
    ctx.fillStyle = pal.accent;
    ctx.font = 'bold 28px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText('GIFT A PLACE', 110, 128);

    ctx.fillStyle = pal.pillBg;
    ctx.fillRect(1080, 96, 210, 42);
    ctx.fillStyle = '#0D1B2A';
    ctx.font = 'bold 18px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(record.occasion.toUpperCase(), 1185, 124);

    // Title
    ctx.fillStyle = '#606C38';
    ctx.font = 'bold 18px sans-serif';
    ctx.fillText('OFFICIAL CERTIFICATE OF SYMBOLIC REGISTRATION', 700, 198);

    ctx.fillStyle = '#0D1B2A';
    ctx.font = 'bold 48px Georgia, serif';
    ctx.fillText(record.title, 700, 260);

    function finishDraw(photoImg) {
      let yCursor = 305;

      if (photoImg) {
        const imgW = 240;
        const imgH = 155;
        const imgX = (canvas.width - imgW) / 2;
        ctx.save();
        ctx.drawImage(photoImg, imgX, yCursor, imgW, imgH);
        ctx.strokeStyle = '#FFB3C6';
        ctx.lineWidth = 4;
        ctx.strokeRect(imgX, yCursor, imgW, imgH);
        ctx.restore();
        yCursor += 195;
      } else {
        yCursor += 25;
      }

      ctx.fillStyle = '#1B263B';
      ctx.font = '22px sans-serif';
      ctx.fillText('Symbolically dedicated in honour of', 700, yCursor);

      yCursor += 58;
      ctx.fillStyle = '#0D1B2A';
      ctx.font = 'bold 54px Georgia, serif';
      ctx.fillText(record.honoree, 700, yCursor);

      yCursor += 46;
      ctx.fillStyle = '#FFE5EC';
      ctx.fillRect(220, yCursor, 960, 102);

      ctx.fillStyle = pal.accent;
      ctx.font = 'bold 34px Georgia, serif';
      ctx.fillText(record.placeName, 700, yCursor + 44);

      ctx.fillStyle = '#1B263B';
      ctx.font = '20px sans-serif';
      ctx.fillText(record.city + '  \u00B7  ' + formatCoords(record.lat, record.lon), 700, yCursor + 80);

      yCursor += 155;
      ctx.fillStyle = '#1B263B';
      ctx.font = 'italic 27px Georgia, serif';
      wrapCanvasText(ctx, '\u201C' + record.description + '\u201D', 700, yCursor, 940, 36);

      // Footer
      ctx.strokeStyle = '#FFE5EC';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(110, 815);
      ctx.lineTo(1290, 815);
      ctx.stroke();

      ctx.textAlign = 'left';
      ctx.fillStyle = '#606C38';
      ctx.font = 'bold 16px sans-serif';
      ctx.fillText('GIFTED / REGISTERED BY', 110, 855);
      ctx.fillStyle = '#0D1B2A';
      ctx.font = 'bold 24px sans-serif';
      ctx.fillText(record.giftedBy, 110, 888);

      // Seal
      ctx.beginPath();
      ctx.arc(700, 868, 46, 0, Math.PI * 2);
      ctx.fillStyle = '#FFE5EC';
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = pal.accent;
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.fillStyle = pal.accent;
      ctx.font = 'bold 24px Georgia, serif';
      ctx.fillText('GAP', 700, 868);
      ctx.font = 'bold 11px sans-serif';
      ctx.fillText('VERIFIED', 700, 886);

      ctx.textAlign = 'right';
      ctx.fillStyle = '#606C38';
      ctx.font = 'bold 16px sans-serif';
      ctx.fillText('VERIFICATION ID \u00B7 ' + record.issuedDate.toUpperCase(), 1290, 855);
      ctx.fillStyle = '#0D1B2A';
      ctx.font = 'bold 24px monospace';
      ctx.fillText(record.id, 1290, 888);

      const link = document.createElement('a');
      link.download = 'gift-a-place-' + record.id.toLowerCase() + '.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
    }

    if (record.photoDataUrl) {
      const img = new Image();
      img.onload = function () {
        finishDraw(img);
      };
      img.onerror = function () {
        finishDraw(null);
      };
      img.src = record.photoDataUrl;
    } else {
      finishDraw(null);
    }
  }

  function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight) {
    const words = text.split(/\s+/);
    let line = '';
    let currY = y;
    for (let i = 0; i < words.length; i++) {
      const testLine = line ? line + ' ' + words[i] : words[i];
      if (ctx.measureText(testLine).width > maxWidth && line) {
        ctx.fillText(line, x, currY);
        line = words[i];
        currY += lineHeight;
      } else {
        line = testLine;
      }
    }
    if (line) {
      ctx.fillText(line, x, currY);
    }
  }

  // ------------------------------------------------------------------------
  // 9. Verification Portal
  // ------------------------------------------------------------------------
  function verifyCertificateById(rawId) {
    const cleanId = rawId.trim().toUpperCase();
    dom.verifyInput.value = cleanId;

    if (!cleanId) {
      dom.verifyResult.innerHTML =
        '<div class="verify-error-box">' +
        '<h3>Verification ID required</h3>' +
        '<p>Enter a Gift a Place reference code (for example, GAP-2026-8419) to inspect its record.</p>' +
        '</div>';
      return;
    }

    const record = registry[cleanId];
    if (!record) {
      dom.verifyResult.innerHTML =
        '<div class="verify-error-box">' +
        '<div class="verify-status-header">' +
        '<span class="status-tag is-error">Not found</span>' +
        '<span class="num">' + escapeHtml(cleanId) + '</span>' +
        '</div>' +
        '<h3 class="verify-place-title">No matching registration found</h3>' +
        '<p>The ID <strong>' + escapeHtml(cleanId) + '</strong> does not match an active entry in the Gift a Place ledger.</p>' +
        '</div>';
      return;
    }

    const editionLabel = record.edition === 'framed' ? 'Printed and framed' : 'Digital record sheet';
    const photoHtml = record.photoDataUrl
      ? '<div class="verify-photo-wrap"><img src="' + record.photoDataUrl + '" alt="Verified memory photo" class="verify-photo-img"></div>'
      : '';

    dom.verifyResult.innerHTML =
      '<div class="verify-record">' +
      '<div class="verify-status-header">' +
      '<span class="status-tag is-green">Verified authentic</span>' +
      '<span class="num">' + escapeHtml(record.id) + '</span>' +
      '</div>' +
      '<h3 class="verify-place-title">' + escapeHtml(record.placeName) + '</h3>' +
      '<p class="verify-coords-line num">' + escapeHtml(record.city) + ', ' + escapeHtml(formatCoords(record.lat, record.lon)) + '</p>' +
      '<div class="verify-dossier">' +
      '<div class="dossier-item"><span>Registered honoree</span><strong>' + escapeHtml(record.honoree) + '</strong></div>' +
      '<div class="dossier-item"><span>Gifted by</span><strong>' + escapeHtml(record.giftedBy) + '</strong></div>' +
      '<div class="dossier-item"><span>Occasion</span><strong>' + escapeHtml(record.occasion) + '</strong></div>' +
      '<div class="dossier-item"><span>Entry title</span><strong>' + escapeHtml(record.title) + '</strong></div>' +
      '<div class="dossier-item"><span>Edition</span><strong>' + escapeHtml(editionLabel) + '</strong></div>' +
      '<div class="dossier-item"><span>Issue date</span><strong class="num">' + escapeHtml(record.issuedDate) + '</strong></div>' +
      '</div>' +
      photoHtml +
      '</div>';
  }

  // ------------------------------------------------------------------------
  // 10. Event Binding & Initialization
  // ------------------------------------------------------------------------
  function initNavigationDrawer() {
    const drawer = dom.siteDrawer;
    const backdrop = dom.drawerBackdrop;
    if (!drawer || !backdrop) return;

    function openDrawer() {
      backdrop.removeAttribute('hidden');
      drawer.removeAttribute('hidden');
      drawer.setAttribute('aria-hidden', 'false');
      dom.openDrawerBtns.forEach(function (btn) {
        btn.setAttribute('aria-expanded', 'true');
      });
      requestAnimationFrame(function () {
        backdrop.classList.add('is-open');
        drawer.classList.add('is-open');
      });
    }

    function closeDrawer() {
      backdrop.classList.remove('is-open');
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      dom.openDrawerBtns.forEach(function (btn) {
        btn.setAttribute('aria-expanded', 'false');
      });
      setTimeout(function () {
        if (!drawer.classList.contains('is-open')) {
          backdrop.setAttribute('hidden', '');
          drawer.setAttribute('hidden', '');
        }
      }, 280);
    }

    dom.openDrawerBtns.forEach(function (btn) {
      btn.addEventListener('click', openDrawer);
    });

    if (dom.drawerCloseBtn) {
      dom.drawerCloseBtn.addEventListener('click', closeDrawer);
    }

    backdrop.addEventListener('click', closeDrawer);

    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeDrawer);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        closeDrawer();
      }
    });

    if (dom.stickyHeader && dom.haloHero) {
      function updateStickyBar() {
        const rect = dom.haloHero.getBoundingClientRect();
        const pastHero = rect.bottom <= 80;
        dom.stickyHeader.classList.toggle('is-visible', pastHero);
      }
      window.addEventListener('scroll', updateStickyBar, { passive: true });
      updateStickyBar();
    }
  }

  function init() {
    initNavigationDrawer();

    // Search & Categories
    dom.searchForm.addEventListener('submit', handleLocationSearch);

    dom.categoryPills.forEach(function (pill) {
      pill.addEventListener('click', function () {
        state.activeCategory = pill.dataset.category;
        updateCategoryButtons();
        renderMapPins();
        renderPlacesDirectory();
      });
    });

    // Map click to drop custom pin
    dom.mapStage.addEventListener('click', handleMapClick);

    // Rename custom map pin
    dom.applyCustomNameBtn.addEventListener('click', function () {
      const customName = dom.customRenameInput.value.trim();
      if (!customName) {
        showFormFeedback('Please enter a name for your custom occasion.', 'error');
        return;
      }
      selectCustomLocation(
        customName,
        state.selectedPlace.city,
        state.selectedPlace.category,
        state.selectedPlace.lat,
        state.selectedPlace.lon
      );
    });

    // Studio form bindings
    dom.regForInputs.forEach(function (radio) {
      radio.addEventListener('change', updateRegForUI);
    });

    [dom.honoreeInput, dom.gifterInput, dom.memoryTitleInput, dom.memoryDescInput].forEach(function (el) {
      el.addEventListener('input', updateCertificatePreview);
    });

    dom.occasionSelect.addEventListener('change', updateCertificatePreview);

    dom.templateInputs.forEach(function (radio) {
      radio.addEventListener('change', updateCertificatePreview);
    });

    dom.editionInputs.forEach(function (radio) {
      radio.addEventListener('change', updateCertificatePreview);
    });

    dom.photoUploadInput.addEventListener('change', handlePhotoUpload);

    dom.presetPhotoBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const key = btn.dataset.preset;
        state.photoDataUrl = PRESET_PHOTOS[key] || '';
        clearFormFeedback();
        updateCertificatePreview();
      });
    });

    dom.clearPhotoBtn.addEventListener('click', function () {
      state.photoDataUrl = '';
      dom.photoUploadInput.value = '';
      updateCertificatePreview();
    });

    dom.regForm.addEventListener('submit', handleRegistrationSubmit);

    // Post-registration actions
    dom.downloadCertBtn.addEventListener('click', downloadCertificatePng);
    dom.jumpVerifyBtn.addEventListener('click', function () {
      if (state.issuedCertId) {
        verifyCertificateById(state.issuedCertId);
        document.getElementById('verify').scrollIntoView({ behavior: 'smooth' });
      }
    });

    // Occasion inspiration cards
    dom.occasionCards.forEach(function (card) {
      card.addEventListener('click', function () {
        const placeId = card.dataset.presetPlace;
        const occ = card.dataset.presetOccasion;
        const title = card.dataset.presetTitle;
        const match = CURATED_PLACES.find(function (p) { return p.id === placeId; });
        if (match) {
          state.activeCategory = 'all';
          updateCategoryButtons();
          selectCuratedPlace(match);
        }
        if (occ) dom.occasionSelect.value = occ;
        if (title) dom.memoryTitleInput.value = title;
        updateCertificatePreview();
        document.getElementById('register').scrollIntoView({ behavior: 'smooth' });
      });
    });

    // Edition quick links
    dom.editionLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        const ed = link.dataset.edition;
        const radio = document.querySelector('input[name="edition"][value="' + ed + '"]');
        if (radio) {
          radio.checked = true;
          updateCertificatePreview();
        }
      });
    });

    // Verification portal
    dom.verifyForm.addEventListener('submit', function (e) {
      e.preventDefault();
      verifyCertificateById(dom.verifyInput.value);
    });

    dom.sampleChips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        verifyCertificateById(chip.dataset.verifyId);
      });
    });

    // FAQ accordion
    dom.faqTriggers.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const expanded = btn.getAttribute('aria-expanded') === 'true';
        const panel = btn.nextElementSibling;
        btn.setAttribute('aria-expanded', String(!expanded));
        if (expanded) {
          panel.setAttribute('hidden', '');
        } else {
          panel.removeAttribute('hidden');
        }
      });
    });

    // Initial render
    initHaloRingHero();
    renderSurveyTerrain();
    if (window.ResizeObserver && dom.mapStage) {
      const mapRo = new ResizeObserver(renderSurveyTerrain);
      mapRo.observe(dom.mapStage);
    }
    renderMapPins();
    renderPlacesDirectory();
    renderAvailabilityBanner();
    updateRegForUI();
  }

  // ------------------------------------------------------------------------
  // 11. Halo Ring 3D Hero (Pure JS + WebGL + Unsplash Human Celebration Assets)
  // ------------------------------------------------------------------------
  function initHaloRingHero() {
    const root = document.getElementById('halo-hero');
    const sceneEl = document.getElementById('hrh-scene');
    const canvas = document.getElementById('hrh-canvas');
    const skyEl = document.getElementById('hrh-sky');
    const coverEl = document.getElementById('hrh-cover');
    const markEl = document.getElementById('hrh-mark');
    const countEl = document.getElementById('hrh-count');
    const navEl = document.getElementById('hrh-nav');
    const barEl = document.getElementById('hrh-bar');
    const replayBtn = document.getElementById('hrh-replay-btn');

    if (!root || !sceneEl || !canvas) return;

    const TRAVEL_SKY =
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1920&q=80';

    const TRAVEL_CARDS = [
      { title: 'Birthday Party', sub: 'Warm Wishes', url: 'https://images.unsplash.com/photo-1558636508-e0db3814bd1d?auto=format&fit=crop&w=450&h=800&q=75' },
      { title: 'Baby Shower', sub: 'Welcome Little One', url: 'https://images.unsplash.com/photo-1632433794889-1e7c5850c245?auto=format&fit=crop&w=450&h=800&q=75' },
      { title: 'Wedding Day', sub: 'Two Lives United', url: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=450&h=800&q=75' },
      { title: 'Graduation Day', sub: 'Class Honors', url: 'https://images.unsplash.com/photo-1750032467505-4fe00a442b0b?auto=format&fit=crop&w=450&h=800&q=75' },
      { title: 'First Birthday', sub: 'Year One Milestone', url: 'https://images.unsplash.com/photo-1545696563-af8f6ec2295a?auto=format&fit=crop&w=450&h=800&q=75' },
      { title: 'Newborn Welcome', sub: 'First Days Home', url: 'https://images.unsplash.com/photo-1610122748290-38e6bd090901?auto=format&fit=crop&w=450&h=800&q=75' },
      { title: 'Engagement', sub: 'The Proposal Night', url: 'https://images.unsplash.com/photo-1768932080519-3ebd5a81d090?auto=format&fit=crop&w=450&h=800&q=75' },
      { title: 'Anniversary Toast', sub: 'Years Together', url: 'https://images.unsplash.com/photo-1566325645218-73b67fd824a2?auto=format&fit=crop&w=450&h=800&q=75' },
      { title: 'Sweet Sixteen', sub: 'Milestone Birthday', url: 'https://images.unsplash.com/photo-1727877033523-7cd49318bb6e?auto=format&fit=crop&w=450&h=800&q=75' },
      { title: 'Naming Ceremony', sub: 'A Name Given', url: 'https://images.unsplash.com/photo-1643391104062-4996ede18992?auto=format&fit=crop&w=450&h=800&q=75' },
      { title: 'Bridal Shower', sub: 'Before the Vows', url: 'https://images.unsplash.com/photo-1773370812326-0ccc681834bf?auto=format&fit=crop&w=450&h=800&q=75' },
      { title: 'Housewarming', sub: 'First Front Door', url: 'https://images.unsplash.com/photo-1783125127105-80b331b6d031?auto=format&fit=crop&w=450&h=800&q=75' },
      { title: 'Surprise Party', sub: 'Friends Gathered', url: 'https://images.unsplash.com/photo-1531956531700-dc0ee0f1f9a5?auto=format&fit=crop&w=450&h=800&q=75' },
      { title: 'Hospital Arrival', sub: 'Day One Memory', url: 'https://images.unsplash.com/photo-1773947667417-0b85d630b1f1?auto=format&fit=crop&w=450&h=800&q=75' },
      { title: 'Wedding Reception', sub: 'First Dance', url: 'https://images.unsplash.com/photo-1756871235266-7fcf9384f957?auto=format&fit=crop&w=450&h=800&q=75' },
      { title: 'Retirement Toast', sub: 'Work Well Done', url: 'https://images.unsplash.com/photo-1770135005669-0094609c733e?auto=format&fit=crop&w=450&h=800&q=75' },
      { title: 'Gift Exchange', sub: 'Shared Keepsakes', url: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=450&h=800&q=75' },
      { title: 'Silver Jubilee', sub: 'Twenty Five Years', url: 'https://images.unsplash.com/photo-1755677173625-0d54dba6a20b?auto=format&fit=crop&w=450&h=800&q=75' },
      { title: 'College Honors', sub: 'Cap and Gown', url: 'https://images.unsplash.com/photo-1782824347258-ad1ed0a893d7?auto=format&fit=crop&w=450&h=800&q=75' },
      { title: 'Family Reunion', sub: 'All Generations', url: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=450&h=800&q=75' },
      { title: 'Mother\u2019s Day', sub: 'Gratitude & Blooms', url: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=450&h=800&q=75' },
      { title: 'Kids Party', sub: 'Laughter & Cake', url: 'https://images.unsplash.com/photo-1519869491916-8ca6f615d6bd?auto=format&fit=crop&w=450&h=800&q=75' },
      { title: 'Evening Sparklers', sub: 'New Year Toast', url: 'https://images.unsplash.com/photo-1516799946559-464579a81a7a?auto=format&fit=crop&w=450&h=800&q=75' },
      { title: 'Golden Jubilee', sub: 'Fifty Years', url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=450&h=800&q=75' }
    ];

    const HERO_STATS = [
      { value: 48, decimals: 0, suffix: '+' },
      { value: 24.8, decimals: 1, suffix: 'K' },
      { value: 100, decimals: 0, suffix: '%' }
    ];

    const T = {
      markIn: [0, 0.65],
      countRise: [0, 0.25],
      count: [0.05, 0.8],
      build: [0.1, 1.87],
      pop: 0.3,
      sky: [2.02, 2.45],
      countOut: [2.15, 2.5],
      dive: [2.0, 2.85],
      shrink: [2.2, 2.95],
      suffix: [3.1, 3.4],
      frame: [3.15, 3.55],
      links: [3.2, 3.45],
      line1: [3.2, 3.55],
      line2: [3.38, 3.73],
      stats: [3.55, 4.6],
      underline: [3.7, 4.2],
      idle: 3.0,
      end: 4.7
    };

    const clamp01 = function (x) { return x < 0 ? 0 : x > 1 ? 1 : x; };
    const span = function (t, ab) { return clamp01((t - ab[0]) / (ab[1] - ab[0])); };
    const lerp = function (a, b, k) { return a + (b - a) * k; };
    const easeOut3 = function (x) { return 1 - Math.pow(1 - x, 3); };
    const easeInOut3 = function (x) { return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
    const easeOutBack = function (x) {
      const c1 = 1.4;
      const c3 = c1 + 1;
      return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
    };

    const BUILD_KNOTS = [
      [0, 0.1],
      [0.4, 0.6],
      [0.8, 1.5],
      [1, 1.87 - 0.3]
    ];

    function cardStart(k, total) {
      const f = total <= 1 ? 0 : k / (total - 1);
      for (let i = 1; i < BUILD_KNOTS.length; i++) {
        const f0 = BUILD_KNOTS[i - 1][0];
        const t0 = BUILD_KNOTS[i - 1][1];
        const f1 = BUILD_KNOTS[i][0];
        const t1 = BUILD_KNOTS[i][1];
        if (f <= f1) return lerp(t0, t1, (f - f0) / (f1 - f0));
      }
      return BUILD_KNOTS[BUILD_KNOTS.length - 1][1];
    }

    function cardShown(t, k, total) {
      return clamp01((t - cardStart(k, total)) / T.pop);
    }

    function countAt(t) {
      return 100 * easeOut3(span(t, T.count));
    }

    function odometer(c, place) {
      const unit = Math.pow(10, place);
      const whole = Math.floor(c / unit);
      const carry = Math.max(0, (c % unit) - (unit - 1));
      const v = (whole % 10) + carry;
      return c >= 100 && place === 2 ? 1 : v;
    }

    const YAW_BUILD = 0.08;
    const YAW_RAMP = [T.dive[0], T.idle + 0.45];

    function yawSpeed(t, slot) {
      if (t <= T.build[0]) return 0;
      const start = easeOut3(clamp01((t - T.build[0]) / 0.5));
      const k = easeInOut3(span(t, YAW_RAMP));
      return start * lerp(YAW_BUILD, slot / 2.8, k);
    }

    function ringYaw(t, slot) {
      const end = Math.min(t, YAW_RAMP[1]);
      let yaw = 0;
      if (end > T.build[0]) {
        const steps = 48;
        const a = T.build[0];
        const h = (end - a) / steps;
        let acc = yawSpeed(a, slot) + yawSpeed(end, slot);
        for (let i = 1; i < steps; i++) acc += yawSpeed(a + i * h, slot) * (i % 2 ? 4 : 2);
        yaw = (acc * h) / 3;
      }
      if (t > YAW_RAMP[1]) yaw += (slot / 2.8) * (t - YAW_RAMP[1]);
      return yaw;
    }

    function cameraAt(t, outside, inside) {
      const pq = span(t, [T.build[0], T.dive[1]]);
      const pull = lerp(0.86, 1, pq * (2 - pq));
      const s = easeInOut3(span(t, T.dive));
      const drop = Math.pow(s, 1.6);
      return {
        px: lerp(outside.px * pull, inside.px, s),
        py: lerp(outside.py * pull, inside.py, drop),
        pz: lerp(outside.pz * pull, inside.pz, s),
        tx: lerp(outside.tx, inside.tx, s),
        ty: lerp(outside.ty, inside.ty, s),
        tz: lerp(outside.tz, inside.tz, s),
        vfov: lerp(outside.vfov, inside.vfov, easeInOut3(clamp01((s - 0.5) / 0.5))),
        roll: lerp(outside.roll, inside.roll, s)
      };
    }

    // ---- 4x4 Column-Major Matrix Helpers ----
    function mat4Mul(out, a, b) {
      for (let c = 0; c < 4; c++) {
        const b0 = b[c * 4];
        const b1 = b[c * 4 + 1];
        const b2 = b[c * 4 + 2];
        const b3 = b[c * 4 + 3];
        out[c * 4] = a[0] * b0 + a[4] * b1 + a[8] * b2 + a[12] * b3;
        out[c * 4 + 1] = a[1] * b0 + a[5] * b1 + a[9] * b2 + a[13] * b3;
        out[c * 4 + 2] = a[2] * b0 + a[6] * b1 + a[10] * b2 + a[14] * b3;
        out[c * 4 + 3] = a[3] * b0 + a[7] * b1 + a[11] * b2 + a[15] * b3;
      }
      return out;
    }

    function mat4FrustumOffset(vfovDeg, aspect, near, far, fullW, fullH, centreY) {
      const top0 = near * Math.tan((Math.PI / 180) * 0.5 * vfovDeg);
      const height = 2 * top0;
      const width = aspect * height;
      const left0 = -0.5 * width;
      const offY = fullH / 2 - centreY;
      const left = left0;
      const right = left + width;
      const top = top0 - (offY / fullH) * height;
      const bottom = top - height;

      const x = (2 * near) / (right - left);
      const y = (2 * near) / (top - bottom);
      const a = (right + left) / (right - left);
      const b = (top + bottom) / (top - bottom);
      const c = -(far + near) / (far - near);
      const d = (-2 * far * near) / (far - near);
      return new Float32Array([
        x, 0, 0, 0,
        0, y, 0, 0,
        a, b, c, -1,
        0, 0, d, 0
      ]);
    }

    function mat4LookAt(px, py, pz, tx, ty, tz) {
      let zx = px - tx;
      let zy = py - ty;
      let zz = pz - tz;
      const zLen = Math.hypot(zx, zy, zz) || 1;
      zx /= zLen; zy /= zLen; zz /= zLen;

      // up = (0, 1, 0), x = cross(up, z)
      let xx = zz;
      let xy = 0;
      let xz = -zx;
      const xLen = Math.hypot(xx, xy, xz) || 1;
      xx /= xLen; xz /= xLen;

      // y = cross(z, x)
      const yx = zy * xz - zz * xy;
      const yy = zz * xx - zx * xz;
      const yz = zx * xy - zy * xx;

      return new Float32Array([
        xx, yx, zx, 0,
        xy, yy, zy, 0,
        xz, yz, zz, 0,
        -(xx * px + xy * py + xz * pz),
        -(yx * px + yy * py + yz * pz),
        -(zx * px + zy * py + zz * pz),
        1
      ]);
    }

    function mat4RingModel(yaw, roll) {
      const cy = Math.cos(yaw);
      const sy = Math.sin(yaw);
      const cz = Math.cos(roll);
      const sz = Math.sin(roll);
      const ry = new Float32Array([
        cy, 0, -sy, 0,
        0, 1, 0, 0,
        sy, 0, cy, 0,
        0, 0, 0, 1
      ]);
      const rz = new Float32Array([
        cz, sz, 0, 0,
        -sz, cz, 0, 0,
        0, 0, 1, 0,
        0, 0, 0, 1
      ]);
      return mat4Mul(new Float32Array(16), ry, rz);
    }

    function mat4CardModel(px, py, pz, ryAngle, rzAngle, scale) {
      const cy = Math.cos(ryAngle);
      const sy = Math.sin(ryAngle);
      const cz = Math.cos(rzAngle);
      const sz = Math.sin(rzAngle);
      const t = new Float32Array([
        1, 0, 0, 0,
        0, 1, 0, 0,
        0, 0, 1, 0,
        px, py, pz, 1
      ]);
      const ry = new Float32Array([
        cy, 0, -sy, 0,
        0, 1, 0, 0,
        sy, 0, cy, 0,
        0, 0, 0, 1
      ]);
      const rz = new Float32Array([
        cz * scale, sz * scale, 0, 0,
        -sz * scale, cz * scale, 0, 0,
        0, 0, scale, 0,
        0, 0, 0, 1
      ]);
      const tmp = mat4Mul(new Float32Array(16), t, ry);
      return mat4Mul(new Float32Array(16), tmp, rz);
    }

    // ---- Card Texture Canvas (9:16 Rounded Travel Postcard) ----
    function drawCardCanvas(img, meta, index) {
      const cw = 432;
      const ch = 768;
      const c = document.createElement('canvas');
      c.width = cw;
      c.height = ch;
      const ctx = c.getContext('2d');
      if (!ctx) return c;

      const rad = 30;
      ctx.beginPath();
      ctx.moveTo(rad, 0);
      ctx.arcTo(cw, 0, cw, ch, rad);
      ctx.arcTo(cw, ch, 0, ch, rad);
      ctx.arcTo(0, ch, 0, 0, rad);
      ctx.arcTo(0, 0, cw, 0, rad);
      ctx.closePath();
      ctx.clip();

      const fallbacks = ['#720026', '#606C38', '#0D1B2A', '#1B263B'];
      const grad = ctx.createLinearGradient(0, 0, 0, ch);
      grad.addColorStop(0, fallbacks[index % fallbacks.length]);
      grad.addColorStop(1, '#0D1B2A');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, cw, ch);

      if (img && img.naturalWidth) {
        const s = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
        const dw = img.naturalWidth * s;
        const dh = img.naturalHeight * s;
        ctx.drawImage(img, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
      }

      // Subtle bottom gradient & location stamp
      const shade = ctx.createLinearGradient(0, ch * 0.62, 0, ch);
      shade.addColorStop(0, 'rgba(13, 27, 42, 0)');
      shade.addColorStop(1, 'rgba(13, 27, 42, 0.78)');
      ctx.fillStyle = shade;
      ctx.fillRect(0, ch * 0.62, cw, ch * 0.38);

      ctx.fillStyle = '#FFF9F5';
      ctx.font = '600 28px Georgia, serif';
      ctx.fillText(meta.title, 28, ch - 62);
      ctx.fillStyle = '#FFE5EC';
      ctx.font = '600 18px sans-serif';
      ctx.fillText(meta.sub.toUpperCase(), 28, ch - 32);
      return c;
    }

    function loadTravelImage(src) {
      return new Promise(function (resolve) {
        const im = new Image();
        im.crossOrigin = 'anonymous';
        im.decoding = 'async';
        im.onload = function () { resolve(im); };
        im.onerror = function () { resolve(null); };
        im.src = src;
      });
    }

    // ---- Pure WebGL Renderer Setup ----
    const R = 1;
    const n = TRAVEL_CARDS.length;
    const slot = (Math.PI * 2) / n;
    const cardW = ((2 * Math.PI * R) / n) * 0.9;
    const cardH = (cardW * 16) / 9;

    function createWebGLRing() {
      const gl = canvas.getContext('webgl', { alpha: true, antialias: true, powerPreference: 'high-performance' })
        || canvas.getContext('experimental-webgl', { alpha: true, antialias: true });
      if (!gl) return null;

      const vsSrc =
        'attribute vec3 aPos;\n' +
        'attribute vec2 aUv;\n' +
        'uniform mat4 uMvp;\n' +
        'varying vec2 vUv;\n' +
        'void main(){\n' +
        '  vUv = aUv;\n' +
        '  gl_Position = uMvp * vec4(aPos, 1.0);\n' +
        '}';
      const fsSrc =
        'precision mediump float;\n' +
        'uniform sampler2D uTex;\n' +
        'uniform float uAlpha;\n' +
        'varying vec2 vUv;\n' +
        'void main(){\n' +
        '  vec4 c = texture2D(uTex, vUv);\n' +
        '  if (c.a < 0.05) discard;\n' +
        '  gl_FragColor = vec4(c.rgb, c.a * uAlpha);\n' +
        '}';

      function compile(type, src) {
        const sh = gl.createShader(type);
        gl.shaderSource(sh, src);
        gl.compileShader(sh);
        return sh;
      }

      const prog = gl.createProgram();
      gl.attachShader(prog, compile(gl.VERTEX_SHADER, vsSrc));
      gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fsSrc));
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;

      const seg = 18;
      const verts = [];
      const uvs = [];
      const idx = [];
      for (let j = 0; j <= 1; j++) {
        for (let i = 0; i <= seg; i++) {
          const u = i / seg - 0.5;
          const phi = (-u * cardW) / R;
          verts.push(R * Math.sin(phi), (j - 0.5) * cardH, R * Math.cos(phi) - R);
          uvs.push(u + 0.5, j);
        }
      }
      for (let i = 0; i < seg; i++) {
        const a = i;
        const b = i + 1;
        const c = i + seg + 1;
        const d = i + seg + 2;
        idx.push(a, c, b, b, c, d);
      }

      const vbo = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts), gl.STATIC_DRAW);

      const uvo = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, uvo);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(uvs), gl.STATIC_DRAW);

      const ibo = gl.createBuffer();
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW);

      const aPos = gl.getAttribLocation(prog, 'aPos');
      const aUv = gl.getAttribLocation(prog, 'aUv');
      const uMvp = gl.getUniformLocation(prog, 'uMvp');
      const uTex = gl.getUniformLocation(prog, 'uTex');
      const uAlpha = gl.getUniformLocation(prog, 'uAlpha');

      const anisoExt = gl.getExtension('EXT_texture_filter_anisotropic');
      const maxAniso = anisoExt ? Math.min(8, gl.getParameter(anisoExt.MAX_TEXTURE_MAX_ANISOTROPY_EXT)) : 1;

      const textures = [];
      for (let k = 0; k < n; k++) {
        const tex = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        if (anisoExt && maxAniso > 1) {
          gl.texParameterf(gl.TEXTURE_2D, anisoExt.TEXTURE_MAX_ANISOTROPY_EXT, maxAniso);
        }
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, drawCardCanvas(null, TRAVEL_CARDS[k], k));
        textures.push(tex);
      }

      return {
        setTexture: function (k, cardCanvasEl) {
          gl.bindTexture(gl.TEXTURE_2D, textures[k]);
          gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, cardCanvasEl);
        },
        resize: function (w, h, dpr) {
          canvas.width = Math.max(1, Math.round(w * dpr));
          canvas.height = Math.max(1, Math.round(h * dpr));
          gl.viewport(0, 0, canvas.width, canvas.height);
        },
        render: function (proj, view, ringM, cardStates) {
          gl.clearColor(0, 0, 0, 0);
          gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
          gl.enable(gl.DEPTH_TEST);
          gl.enable(gl.BLEND);
          gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

          gl.useProgram(prog);
          gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
          gl.enableVertexAttribArray(aPos);
          gl.vertexAttribPointer(aPos, 3, gl.FLOAT, false, 0, 0);

          gl.bindBuffer(gl.ARRAY_BUFFER, uvo);
          gl.enableVertexAttribArray(aUv);
          gl.vertexAttribPointer(aUv, 2, gl.FLOAT, false, 0, 0);

          gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
          gl.uniform1i(uTex, 0);

          const pv = mat4Mul(new Float32Array(16), proj, view);
          const pvr = mat4Mul(new Float32Array(16), pv, ringM);
          const vr = mat4Mul(new Float32Array(16), view, ringM);

          // Sort visible cards farthest-to-nearest in camera view-space
          const order = [];
          for (let k = 0; k < cardStates.length; k++) {
            const st = cardStates[k];
            if (!st.visible) continue;
            const vz = vr[2] * st.px + vr[6] * st.py + vr[10] * st.pz + vr[14];
            order.push({ idx: k, vz: vz + (st.sortBoost || 0), st: st });
          }
          order.sort(function (a, b) { return a.vz - b.vz; });

          for (let i = 0; i < order.length; i++) {
            const item = order[i];
            const st = item.st;
            const cardM = mat4CardModel(st.px, st.py, st.pz, st.ry, st.rz, st.scale);
            const mvp = mat4Mul(new Float32Array(16), pvr, cardM);
            gl.uniformMatrix4fv(uMvp, false, mvp);
            gl.uniform1f(uAlpha, st.alpha);
            gl.activeTexture(gl.TEXTURE0);
            gl.bindTexture(gl.TEXTURE_2D, textures[item.idx]);
            gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_SHORT, 0);
          }
        }
      };
    }

    // ---- 2D Canvas Fallback if WebGL Unavailable ----
    function createFallback2DRing() {
      const ctx2 = canvas.getContext('2d');
      if (!ctx2) return null;
      const imgs = TRAVEL_CARDS.map(function (m, idx) { return drawCardCanvas(null, m, idx); });
      return {
        setTexture: function (k, cardCanvasEl) { imgs[k] = cardCanvasEl; },
        resize: function (w, h, dpr) {
          canvas.width = Math.max(1, Math.round(w * dpr));
          canvas.height = Math.max(1, Math.round(h * dpr));
          ctx2.setTransform(dpr, 0, 0, dpr, 0, 0);
        },
        render: function (proj, view, ringM, cardStates, W, H) {
          ctx2.clearRect(0, 0, W, H);
          const pv = mat4Mul(new Float32Array(16), proj, view);
          const pvr = mat4Mul(new Float32Array(16), pv, ringM);
          const vr = mat4Mul(new Float32Array(16), view, ringM);

          const order = [];
          for (let k = 0; k < cardStates.length; k++) {
            const st = cardStates[k];
            if (!st.visible) continue;
            const vz = vr[2] * st.px + vr[6] * st.py + vr[10] * st.pz + vr[14];
            if (vz >= -0.05) continue;
            order.push({ idx: k, vz: vz + (st.sortBoost || 0), realVz: vz, st: st });
          }
          order.sort(function (a, b) { return a.vz - b.vz; });

          order.forEach(function (item) {
            const st = item.st;
            const cardM = mat4CardModel(st.px, st.py, st.pz, st.ry, st.rz, st.scale);
            const mvp = mat4Mul(new Float32Array(16), pvr, cardM);
            const wClip = mvp[3] * 0 + mvp[7] * 0 + mvp[11] * 0 + mvp[15];
            if (wClip <= 0.05) return;
            const xNdc = mvp[12] / wClip;
            const yNdc = mvp[13] / wClip;
            const sx = (xNdc * 0.5 + 0.5) * W;
            const sy = (-yNdc * 0.5 + 0.5) * H;
            const approxH = Math.min(H * 0.72, (cardH * st.scale * H) / Math.max(0.25, -item.realVz));
            const approxW = (approxH * 9) / 16;
            ctx2.save();
            ctx2.globalAlpha = st.alpha;
            ctx2.translate(sx, sy);
            ctx2.rotate(-st.rz);
            ctx2.drawImage(imgs[item.idx], -approxW / 2, -approxH / 2, approxW, approxH);
            ctx2.restore();
          });
        }
      };
    }

    const renderer = createWebGLRing() || createFallback2DRing();

    // ---- Layout & Responsive Camera Framing ----
    let W = 1;
    let H = 1;
    let navH = 56;
    let barH = 120;

    function measure() {
      const r = root.getBoundingClientRect();
      W = Math.max(1, r.width);
      H = Math.max(1, r.height);
      navH = Math.round(Math.min(64, Math.max(46, H * 0.07)));
      const narrow = W <= 760;
      barH = Math.round(narrow ? Math.min(220, Math.max(160, H * 0.24)) : Math.min(170, Math.max(104, H * 0.178)));
      root.style.setProperty('--hrh-nav', navH + 'px');
      root.style.setProperty('--hrh-bar', barH + 'px');
      if (renderer) renderer.resize(W, H, Math.min(window.devicePixelRatio || 1, 2));
    }
    measure();

    function framings() {
      const aspect = W / H;
      const frac = aspect > 1.2 ? 0.5 : aspect > 0.8 ? 0.66 : 0.8;
      const vfovOut = 30;
      const tv = Math.tan(((vfovOut / 2) * Math.PI) / 180);
      const halfW = (2 * R) / frac / 2;
      let D = halfW / (aspect * tv);
      D = Math.max(D, (R * 1.35) / tv);
      const el = (37 * Math.PI) / 180;
      const outside = {
        px: 0,
        py: D * Math.sin(el),
        pz: D * Math.cos(el),
        tx: aspect > 1.2 ? 0.1 : 0,
        ty: -0.04,
        tz: 0,
        vfov: vfovOut,
        roll: 0.13
      };

      const insetH = Math.max(1, H - navH - barH);
      const insetAspect = W / insetH;
      const hfov = 128;
      const th = Math.tan(((hfov / 2) * Math.PI) / 180);
      const tvIn = Math.min(th / Math.max(0.3, insetAspect), 0.85);
      const vInFull = (2 * Math.atan(tvIn * (H / insetH)) * 180) / Math.PI;
      const inside = {
        px: 0,
        py: 0,
        pz: 0.12 * R,
        tx: 0,
        ty: 0,
        tz: -R,
        vfov: Math.min(160, vInFull),
        roll: 0
      };
      return { outside: outside, inside: inside };
    }
    let frame = framings();

    // ---- Preload Unsplash Travel Assets (non-blocking past 1.8s cap) ----
    let ready = false;
    let startMs = performance.now();
    const skyPromise = loadTravelImage(TRAVEL_SKY).then(function (img) {
      if (img && skyEl) skyEl.style.backgroundImage = 'url(' + JSON.stringify(img.src) + ')';
      return img;
    });

    const cardPromises = TRAVEL_CARDS.map(function (meta, idx) {
      return loadTravelImage(meta.url).then(function (img) {
        if (img && renderer) {
          renderer.setTexture(idx, drawCardCanvas(img, meta, idx));
        }
        return img;
      });
    });

    const cap = new Promise(function (resolve) { setTimeout(resolve, 1800); });
    Promise.race([Promise.all([skyPromise].concat(cardPromises)), cap]).then(function () {
      ready = true;
      startMs = performance.now();
    });

    // ---- Clock, Hover-to-Front & Drag-to-Spin (stops auto-spin while dragging or hovering) ----
    let drag = 0;
    let vel = 0;
    let dragging = false;
    let lastX = 0;
    let lastT = 0;
    let autoYaw = 0;
    let lastAutoT = 0;
    let resumeAt = 0;
    let pointerActive = false;
    let pointerX = -9999;
    let pointerY = -9999;
    let hoveredIdx = -1;
    const hoverAmts = new Array(n).fill(0);
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const markIconEl = document.getElementById('hrh-mark-icon');

    function clock() {
      if (!ready) return 0;
      if (reduced) return T.end + 2;
      return (performance.now() - startMs) / 1000;
    }

    function projectCorner(mvp, lx, ly, lz) {
      const cx = mvp[0] * lx + mvp[4] * ly + mvp[8] * lz + mvp[12];
      const cy = mvp[1] * lx + mvp[5] * ly + mvp[9] * lz + mvp[13];
      const cw = mvp[3] * lx + mvp[7] * ly + mvp[11] * lz + mvp[15];
      if (cw <= 0.05) return null;
      return {
        x: ((cx / cw) * 0.5 + 0.5) * W,
        y: ((-cy / cw) * 0.5 + 0.5) * H
      };
    }

    function sign2D(px, py, ax, ay, bx, by) {
      return (px - bx) * (ay - by) - (ax - bx) * (py - by);
    }

    function pointInTri(px, py, a, b, c) {
      const d1 = sign2D(px, py, a.x, a.y, b.x, b.y);
      const d2 = sign2D(px, py, b.x, b.y, c.x, c.y);
      const d3 = sign2D(px, py, c.x, c.y, a.x, a.y);
      const hasNeg = (d1 < 0) || (d2 < 0) || (d3 < 0);
      const hasPos = (d1 > 0) || (d2 > 0) || (d3 > 0);
      return !(hasNeg && hasPos);
    }

    function pickHoveredCard(proj, view, ringM, cardStates) {
      if (!pointerActive || dragging || pointerY < navH || pointerY > H - barH) return -1;
      const pv = mat4Mul(new Float32Array(16), proj, view);
      const pvr = mat4Mul(new Float32Array(16), pv, ringM);
      const vr = mat4Mul(new Float32Array(16), view, ringM);

      const halfPhi = (0.5 * cardW) / R;
      const lxL = R * Math.sin(halfPhi);
      const lzL = R * Math.cos(halfPhi) - R;
      const lxR = -lxL;
      const lzR = lzL;
      const lyB = -0.5 * cardH;
      const lyT = 0.5 * cardH;

      let bestIdx = -1;
      let bestVz = -Infinity;

      for (let k = 0; k < cardStates.length; k++) {
        const st = cardStates[k];
        if (!st.visible) continue;
        const vz = vr[2] * st.px + vr[6] * st.py + vr[10] * st.pz + vr[14];
        if (vz >= -0.25) continue;

        const cardM = mat4CardModel(st.px, st.py, st.pz, st.ry, st.rz, st.scale);
        const mvp = mat4Mul(new Float32Array(16), pvr, cardM);

        const bl = projectCorner(mvp, lxL, lyB, lzL);
        const br = projectCorner(mvp, lxR, lyB, lzR);
        const tr = projectCorner(mvp, lxR, lyT, lzR);
        const tl = projectCorner(mvp, lxL, lyT, lzL);
        if (!bl || !br || !tr || !tl) continue;

        if (pointInTri(pointerX, pointerY, tl, tr, br) || pointInTri(pointerX, pointerY, tl, br, bl)) {
          if (vz > bestVz) {
            bestVz = vz;
            bestIdx = k;
          }
        }
      }
      return bestIdx;
    }

    sceneEl.addEventListener('pointerdown', function (e) {
      if (reduced || clock() < T.idle) return;
      dragging = true;
      hoveredIdx = -1;
      sceneEl.removeAttribute('data-hover');
      lastX = e.clientX;
      lastT = performance.now();
      vel = 0;
      if (sceneEl.setPointerCapture) sceneEl.setPointerCapture(e.pointerId);
      sceneEl.setAttribute('data-drag', '');
    });

    sceneEl.addEventListener('pointermove', function (e) {
      const rect = sceneEl.getBoundingClientRect();
      pointerX = e.clientX - rect.left;
      pointerY = e.clientY - rect.top;
      pointerActive = true;

      if (!dragging) return;
      const now = performance.now();
      const dx = e.clientX - lastX;
      const d = (dx / Math.max(320, W)) * 2.4;
      drag += d;
      vel = d / Math.max(8, now - lastT);
      lastX = e.clientX;
      lastT = now;
    });

    sceneEl.addEventListener('pointerleave', function () {
      pointerActive = false;
      hoveredIdx = -1;
      sceneEl.removeAttribute('data-hover');
    });

    function stopDrag(e) {
      if (!dragging) return;
      dragging = false;
      if (performance.now() - lastT > 70) vel = 0;
      resumeAt = performance.now() + 500;
      sceneEl.removeAttribute('data-drag');
      if (sceneEl.hasPointerCapture && sceneEl.hasPointerCapture(e.pointerId)) {
        sceneEl.releasePointerCapture(e.pointerId);
      }
    }
    sceneEl.addEventListener('pointerup', stopDrag);
    sceneEl.addEventListener('pointercancel', stopDrag);

    // ---- DOM Animation Handles ----
    const letters = markEl ? Array.prototype.slice.call(markEl.querySelectorAll('[data-l]')) : [];
    const extras = markEl ? Array.prototype.slice.call(markEl.querySelectorAll('[data-x]')) : [];
    const cols = countEl ? Array.prototype.slice.call(countEl.querySelectorAll('[data-c]')) : [];
    const navItems = navEl ? Array.prototype.slice.call(navEl.querySelectorAll('[data-n]')) : [];
    const lines = barEl ? Array.prototype.slice.call(barEl.querySelectorAll('[data-line]')) : [];
    const unders = barEl ? Array.prototype.slice.call(barEl.querySelectorAll('[data-u]')) : [];
    const statEls = barEl ? Array.prototype.slice.call(barEl.querySelectorAll('[data-s]')) : [];

    let raf = 0;
    let visible = true;
    let lastFrame = performance.now();

    function draw() {
      raf = 0;
      const now = performance.now();
      const dt = Math.min(0.05, (now - lastFrame) / 1000);
      lastFrame = now;
      const t = clock();

      if (markEl) {
        const big = Math.min(58, Math.max(30, W * 0.036));
        const small = W < 480 ? 17 : 20;
        const k = easeInOut3(span(t, T.shrink));
        const fs = lerp(big, small, k);
        markEl.style.fontSize = fs.toFixed(2) + 'px';
        const topBig = Math.round(H * 0.045);
        const topNav = (navH - small) / 2 - small * 0.08;
        markEl.style.top = lerp(topBig, topNav, k).toFixed(2) + 'px';
        if (markIconEl) {
          markIconEl.classList.toggle('is-visible', t >= T.shrink[1]);
        }
        letters.forEach(function (el, i) {
          const p = easeOut3(clamp01((t - T.markIn[0] - i * 0.09) / 0.4));
          el.style.transform = 'translateY(' + ((1 - p) * 110).toFixed(1) + '%)';
        });
        extras.forEach(function (el, i) {
          const p = easeOut3(clamp01((t - T.suffix[0] - i * 0.035) / 0.28));
          el.style.transform = 'translateY(' + ((1 - p) * 110).toFixed(1) + '%)';
          const box = el.parentElement;
          if (box) box.style.maxWidth = p >= 1 ? 'none' : (p * 1.1).toFixed(3) + 'em';
        });
      }

      if (countEl) {
        const c = countAt(t);
        const rise = easeOut3(span(t, T.countRise));
        const out = span(t, T.countOut);
        countEl.style.opacity = (rise * (1 - out)).toFixed(3);
        countEl.style.transform = 'translateY(' + ((1 - rise) * 40 + out * -12).toFixed(1) + 'px)';
        countEl.style.visibility = out >= 1 || t <= 0 ? 'hidden' : 'visible';
        cols.forEach(function (el, i) {
          el.style.transform = 'translateY(' + (-odometer(c, 2 - i) * (100 / 11)).toFixed(3) + '%)';
        });
      }

      const skyK = easeOut3(span(t, T.sky));
      if (skyEl) skyEl.style.opacity = skyK.toFixed(3);
      if (coverEl) coverEl.style.opacity = (1 - skyK).toFixed(3);

      const fk = easeOut3(span(t, T.frame));
      const side = Math.round(lerp(0, W <= 760 ? 8 : 12, fk));
      sceneEl.style.clipPath =
        'inset(' + lerp(0, navH, fk).toFixed(1) + 'px ' + side + 'px ' + lerp(0, barH, fk).toFixed(1) + 'px ' + side + 'px round ' + lerp(0, 14, fk).toFixed(1) + 'px)';
      if (t >= T.idle && !reduced) sceneEl.setAttribute('data-live', '');
      else sceneEl.removeAttribute('data-live');

      navItems.forEach(function (el, i) {
        const p = easeOut3(clamp01((t - T.links[0] - i * 0.05) / 0.3));
        if (p >= 1) {
          el.style.opacity = '';
          el.style.transform = '';
          el.style.visibility = '';
          el.setAttribute('data-done', '');
          return;
        }
        el.removeAttribute('data-done');
        el.style.opacity = (p * 0.72).toFixed(3);
        el.style.transform = 'translateY(' + ((1 - p) * 8).toFixed(1) + 'px)';
        el.style.visibility = p > 0 ? 'visible' : 'hidden';
      });

      lines.forEach(function (el, i) {
        const p = easeOut3(span(t, i === 0 ? T.line1 : T.line2));
        el.style.transform = 'translateY(' + ((1 - p) * 105).toFixed(1) + '%)';
      });

      unders.forEach(function (el, i) {
        const p = easeInOut3(clamp01((t - T.underline[0] - i * 0.08) / 0.4));
        el.style.backgroundSize = (p * 100).toFixed(1) + '% 1px';
        const sup = el.firstElementChild;
        if (sup) sup.style.opacity = (p * 0.7).toFixed(3);
      });

      statEls.forEach(function (el, i) {
        const st = HERO_STATS[i];
        if (!st) return;
        const p = easeOut3(span(t, T.stats));
        const shown = span(t, [T.stats[0] - 0.12, T.stats[0] + 0.1]);
        const num = el.querySelector('b');
        if (num) num.textContent = (st.value * p).toFixed(st.decimals || 0) + (st.suffix || '');
        el.style.opacity = shown.toFixed(3);
        el.style.transform = 'translateY(' + ((1 - shown) * 8).toFixed(1) + 'px)';
      });

      if (renderer) {
        if (!reduced) {
          if (t < T.idle) {
            autoYaw = ringYaw(t, slot);
            lastAutoT = t;
          } else if (dragging || hoveredIdx >= 0) {
            // Pause automatic rotation while dragging or hovering a card
            lastAutoT = t;
            if (dragging) resumeAt = now + 500;
          } else {
            drag += vel * dt * 1000;
            vel *= Math.pow(0.0025, dt);
            const resumeScale = now < resumeAt ? 0 : easeInOut3(clamp01((now - resumeAt) / 900));
            const dtAuto = Math.max(0, t - lastAutoT);
            autoYaw += yawSpeed(t, slot) * dtAuto * resumeScale;
            lastAutoT = t;
          }
        }
        const yaw = (reduced ? 0 : autoYaw) + drag;
        const cam = cameraAt(t, frame.outside, frame.inside);
        const centre = lerp(H / 2, (navH + (H - barH)) / 2, fk);
        const proj = mat4FrustumOffset(cam.vfov, W / H, 0.02, 60, W, H, centre);
        const view = mat4LookAt(cam.px, cam.py, cam.pz, cam.tx, cam.ty, cam.tz);
        const ringM = mat4RingModel(yaw, cam.roll);

        const hoverRate = Math.min(1, dt * 11);
        const cardStates = [];
        for (let k = 0; k < n; k++) {
          const p = cardShown(t, k, n);
          const targetHover = (!dragging && hoveredIdx === k) ? 1 : 0;
          hoverAmts[k] += (targetHover - hoverAmts[k]) * hoverRate;
          if (Math.abs(targetHover - hoverAmts[k]) < 0.002) hoverAmts[k] = targetHover;
          const hAmt = easeOut3(hoverAmts[k]);

          const theta = (k / n) * Math.PI * 2;
          const bx = R * Math.sin(theta);
          const by = (1 - easeOut3(p)) * -0.08;
          const bz = R * Math.cos(theta);

          // Pull hovered card forward toward the viewer/ring center and scale up slightly
          const pullK = 0.34 * hAmt;
          cardStates.push({
            visible: p > 0,
            px: lerp(bx, 0, pullK),
            py: by + 0.015 * hAmt,
            pz: lerp(bz, 0.08 * R, pullK),
            ry: theta,
            rz: (1 - easeOut3(p)) * -0.32,
            scale: lerp(0.55, 1, easeOutBack(p)) * (1 + 0.14 * hAmt),
            alpha: Math.min(1, p * 3),
            sortBoost: hAmt * 0.45
          });
        }

        if (t >= T.idle && !dragging && !reduced) {
          hoveredIdx = pickHoveredCard(proj, view, ringM, cardStates);
          if (hoveredIdx >= 0) sceneEl.setAttribute('data-hover', '');
          else sceneEl.removeAttribute('data-hover');
        } else {
          hoveredIdx = -1;
          sceneEl.removeAttribute('data-hover');
        }

        renderer.render(proj, view, ringM, cardStates, W, H);
      }

      const hoverAnimating = hoverAmts.some(function (a) { return a > 0.002 && a < 0.998; });
      const moving = !reduced && (t < T.end + 1 || dragging || hoverAnimating || Math.abs(vel) > 1e-5 || t >= T.idle);
      if (visible && (moving || !ready)) {
        raf = requestAnimationFrame(draw);
      }
    }

    function kick() {
      if (!raf && visible) {
        lastFrame = performance.now();
        raf = requestAnimationFrame(draw);
      }
    }
    kick();

    if (window.ResizeObserver) {
      const ro = new ResizeObserver(function () {
        measure();
        frame = framings();
        if (!raf) draw();
      });
      ro.observe(root);
    }

    if (window.IntersectionObserver) {
      const io = new IntersectionObserver(function (entries) {
        visible = entries.some(function (entry) { return entry.isIntersecting; });
        if (visible) kick();
      });
      io.observe(root);
    }

    if (replayBtn) {
      replayBtn.addEventListener('click', function () {
        drag = 0;
        vel = 0;
        dragging = false;
        hoveredIdx = -1;
        for (let i = 0; i < hoverAmts.length; i++) hoverAmts[i] = 0;
        autoYaw = 0;
        lastAutoT = 0;
        resumeAt = 0;
        ready = true;
        startMs = performance.now();
        kick();
      });
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
