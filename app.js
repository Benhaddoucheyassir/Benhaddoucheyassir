/* ==========================================================================
   SPECIMEN NO. 001 — CONFIGURATION BLOCK
   Edit ONLY this object to customize your 3 live projects, case-file notes,
   operator portrait, contact links, and GitHub archive repositories.
   ========================================================================== */
const PORTFOLIO_CONFIG = {
  assets: {
    front: 'assets/specimen-front.png',
    xray: 'assets/specimen-xray.webp',
    macro: 'assets/archive-specimen-macro.webp',
    operatorPhoto: 'assets/operator-photo.webp',
    operatorFallback: 'assets/operator-portrait.jpg',
  },

  contact: {
    email: 'mailto:bnhadouchyassir@gmail.com',
    emailDisplay: 'bnhadouchyassir@gmail.com',
    github: 'https://github.com/Benhaddoucheyassir',
    linkedin: 'https://www.linkedin.com/in/yassir-benhaddouche/', // <-- Verify your exact LinkedIn slug
  },

  /* 3 LIVE PROJECTS ("Internal Findings")
     - pin.x / pin.y are exact % coordinates on the 1024x1024 specimen-xray image.
     - previewImage is optional; missing files render an intentional clinical plate frame. */
  findings: [
    {
      id: 'finding-01',
      code: '01',
      year: '2025',
      title: 'DXC-TechHub',
      pinLabel: 'DXC-TECHHUB',
      filmCode: '35MM // EXHIBIT A · PLATE 01A',
      origin: 'THORACIC CORE // NODE [01]',
      pin: { x: 53.6, y: 41.4, align: 'right' },
      description:
        'Centralized engineering showcase and technical knowledge platform built to index internal prototypes, architectures, and team deliverables under one searchable interface.',
      problem:
        'Engineering prototypes, architectural notes, and internal demos were fragmented across isolated repositories and slide decks, making discovery and technical reuse slow across teams.',
      architecture:
        'Typed React/TypeScript frontend backed by a modular Node.js REST API, structured indexing schema, role-aware submission workflows, and containerized Docker deployment.',
      outcome:
        'Unified internal technical artifacts into a fast, filterable catalog—cutting discovery friction and establishing a repeatable blueprint for showcasing engineering work.',
      stack: 'TYPESCRIPT · REACT · NODE.JS · REST API · DOCKER',
      liveUrl: 'https://github.com/Benhaddoucheyassir', // <-- Paste live DXC-TechHub deployment URL
      sourceUrl: 'https://github.com/Benhaddoucheyassir', // <-- Paste DXC-TechHub GitHub repo URL
      previewImage: 'assets/finding-01-preview.png',
    },
    {
      id: 'finding-02',
      code: '02',
      year: '2026',
      title: 'FINDING 02 — [LIVE PROJECT TITLE]',
      pinLabel: 'FINDING 02',
      filmCode: '35MM // EXHIBIT B · PLATE 02B',
      origin: 'LATERAL PROCESSOR // NODE [02]',
      pin: { x: 57.5, y: 48.5, align: 'right' },
      description:
        'Placeholder case file for live deployment 02. Replace with a concise 1–2 sentence deadpan summary of your AI/MCP or backend system.',
      problem:
        'Document the concrete technical bottleneck or failure mode this system was engineered to resolve.',
      architecture:
        'Outline the core pipeline: ingestion, model/tool orchestration, storage schema, API boundaries, and observability.',
      outcome:
        'Record measurable results: latency reduction, reliability gains, active usage, or benchmarked evaluation scores.',
      stack: 'PYTHON · FASTAPI · MCP · LLM ORCHESTRATION · POSTGRESQL',
      liveUrl: '', // <-- Paste live deployment URL (leave empty to mark URL PENDING)
      sourceUrl: 'https://github.com/Benhaddoucheyassir', // <-- Paste GitHub repo URL
      previewImage: 'assets/AI-MCP.webp',
    },
    {
      id: 'finding-03',
      code: '03',
      year: '2026',
      title: 'FINDING 03 — [LIVE PROJECT TITLE]',
      pinLabel: 'FINDING 03',
      filmCode: '35MM // EXHIBIT C · PLATE 03C',
      origin: 'FEMORAL ACTUATOR // NODE [03]',
      pin: { x: 47.0, y: 57.9, align: 'left' },
      description:
        'Placeholder case file for live deployment 03. Replace with your third shipped product, full-stack application, or interactive engineering tool.',
      problem:
        'Specify the user or developer friction point observed prior to constructing this system.',
      architecture:
        'Describe the frontend/backend contract, state synchronization strategy, authentication model, and hosting setup.',
      outcome:
        'Summarize observed runtime stability, deployment speed, or concrete user feedback once released.',
      stack: 'NEXT.JS · TYPESCRIPT · POSTGRESQL · SUPABASE · VERCEL',
      liveUrl: '', // <-- Paste live deployment URL
      sourceUrl: 'https://github.com/Benhaddoucheyassir', // <-- Paste GitHub repo URL
      previewImage: 'assets/finding-03-preview.png',
    },
  ],

  /* FULL REPOSITORY LOG ("The Archive Ledger")
     Allowed categories: 'AI / MCP' | 'FULL-STACK' | 'EXPERIMENTS'
     previewImage is optional (e.g. 'assets/archive-01.png'); if omitted, a live telemetry card renders in the hover tooltip. */
  archive: [
    {
      year: '2026',
      name: 'specimen-001-portfolio',
      note: 'Deadpan forensic X-ray portfolio microsite with pixel-locked lens scanner, Web Audio synth, and CLI drawer.',
      category: 'EXPERIMENTS',
      stack: 'HTML5 · CSS3 · VANILLA JS · WEB AUDIO',
      url: 'https://github.com/Benhaddoucheyassir',
      previewImage: 'assets/archive-specimen-macro.webp',
    },
    {
      year: '2026',
      name: 'mcp-agent-tooling',
      note: 'Model Context Protocol server and deterministic tool-execution harness for structured AI workflows.',
      category: 'AI / MCP',
      stack: 'PYTHON · MCP · ASYNCIO · JSON-RPC',
      url: 'https://github.com/Benhaddoucheyassir',
      previewImage: 'assets/AI-MCP.webp',
    },
    {
      year: '2025',
      name: 'DXC-TechHub',
      note: 'Centralized technical showcase platform indexing internal architectures, prototypes, and team documentation.',
      category: 'FULL-STACK',
      stack: 'TYPESCRIPT · REACT · NODE.JS · DOCKER',
      url: 'https://github.com/Benhaddoucheyassir',
      previewImage: 'assets/finding-01-preview.png',
    },
    {
      year: '2025',
      name: 'rag-clinical-indexer',
      note: 'Document chunking, hybrid vector retrieval, and strict inline citation grounding pipeline.',
      category: 'AI / MCP',
      stack: 'PYTHON · FASTAPI · PGVECTOR',
      url: 'https://github.com/Benhaddoucheyassir',
      previewImage: '',
    },
    {
      year: '2025',
      name: 'distributed-task-ledger',
      note: 'Lightweight deterministic job queue with retry invariants and minimal worker telemetry.',
      category: 'FULL-STACK',
      stack: 'GO · POSTGRESQL · DOCKER',
      url: 'https://github.com/Benhaddoucheyassir',
      previewImage: '',
    },
    {
      year: '2024',
      name: 'insa-systems-lab',
      note: 'Low-level POSIX sockets, concurrency primitives, and Linux systems engineering lab artifacts.',
      category: 'EXPERIMENTS',
      stack: 'C · LINUX · POSIX SOCKETS',
      url: 'https://github.com/Benhaddoucheyassir',
      previewImage: '',
    },
    {
      year: '2024',
      name: 'neural-eval-bench',
      note: 'Reproducible prompt evaluation matrix tracking structured accuracy and p95 latency across models.',
      category: 'AI / MCP',
      stack: 'PYTHON · PYTEST · JSONL',
      url: 'https://github.com/Benhaddoucheyassir',
      previewImage: '',
    },
    {
      year: '2024',
      name: 'realtime-telemetry-board',
      note: 'WebSocket event ingestion server paired with a stark zero-bloat tabular live stream viewer.',
      category: 'FULL-STACK',
      stack: 'TYPESCRIPT · WEBSOCKETS · EXPRESS',
      url: 'https://github.com/Benhaddoucheyassir',
      previewImage: '',
    },
  ],
};

/* ==========================================================================
   APPLICATION RUNTIME
   ========================================================================== */
(function initSpecimenMicrosite() {
  'use strict';

  const body = document.body;
  const stage = document.getElementById('stage');
  const frontImg = document.getElementById('specimen-front-img');
  const xrayImg = document.getElementById('specimen-xray-img');
  const dissectionXrayImg = document.getElementById('dissection-xray-img');
  const macroImg = document.getElementById('specimen-macro-img');
  const operatorImg = document.getElementById('operator-photo-img');
  const pinLayer = document.getElementById('pin-layer');

  // Header & Stage controls
  const audioToggleBtn = document.getElementById('audio-toggle-btn');
  const navScanToggle = document.getElementById('nav-scan-toggle');
  const scanModeButtons = document.querySelectorAll('.scan-mode-btn');
  const apertureButtons = document.querySelectorAll('.aperture-btn');
  const splitHandle = document.getElementById('split-handle');
  const splitRange = document.getElementById('split-range');
  const splitPct = document.getElementById('split-pct');
  const hudInstruction = document.getElementById('hud-instruction');
  const lensTag = document.querySelector('.lens-reticle__tag');

  // Telemetry nodes
  const telX = document.getElementById('tel-x');
  const telY = document.getElementById('tel-y');
  const telDepth = document.getElementById('tel-depth');
  const telPulse = document.getElementById('tel-pulse');
  const telStatus = document.getElementById('tel-status');

  // Dissection nodes
  const dissectionChamber = document.getElementById('dissection-chamber');
  const dissectionZoneReadout = document.getElementById('dissection-zone-readout');
  const chamberCoords = document.getElementById('chamber-coords');
  const zoneCaliperLabel = document.getElementById('zone-caliper-label');
  const zoneButtons = document.querySelectorAll('.zone-btn');
  const anatomyBeats = document.querySelectorAll('.anatomy-beat');

  // Findings & Modal nodes
  const findingsList = document.getElementById('findings-list');
  const findingsCount = document.getElementById('findings-count');
  const caseModal = document.getElementById('case-modal');
  const modalBackdrop = document.getElementById('modal-backdrop');
  const modalFileCode = document.getElementById('modal-file-code');
  const modalPrevBtn = document.getElementById('modal-prev-btn');
  const modalNextBtn = document.getElementById('modal-next-btn');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalPlate = document.getElementById('modal-plate');
  const modalOrigin = document.getElementById('modal-origin');
  const modalYear = document.getElementById('modal-year');
  const modalStackTags = document.getElementById('modal-stack-tags');
  const modalActions = document.getElementById('modal-actions');
  const modalKicker = document.getElementById('modal-kicker');
  const modalTitle = document.getElementById('modal-title');
  const modalSummary = document.getElementById('modal-summary');
  const modalProblem = document.getElementById('modal-problem');
  const modalArchitecture = document.getElementById('modal-architecture');
  const modalOutcome = document.getElementById('modal-outcome');

  // Archive & Tooltip nodes
  const archiveTbody = document.getElementById('archive-tbody');
  const archiveCount = document.getElementById('archive-count');
  const filterTabs = document.querySelectorAll('.filter-tab');
  const archiveTooltip = document.getElementById('archive-tooltip');
  const tooltipCat = document.getElementById('tooltip-cat');
  const tooltipYear = document.getElementById('tooltip-year');
  const tooltipMedia = document.getElementById('tooltip-media');
  const tooltipName = document.getElementById('tooltip-name');
  const tooltipNote = document.getElementById('tooltip-note');
  const tooltipStack = document.getElementById('tooltip-stack');

  // Console Drawer nodes
  const consoleToggleBtn = document.getElementById('console-toggle-btn');
  const consoleCloseBtn = document.getElementById('console-close-btn');
  const consoleDrawer = document.getElementById('console-drawer');
  const consoleOutput = document.getElementById('console-output');
  const consoleForm = document.getElementById('console-form');
  const consoleInput = document.getElementById('console-input');

  // Contact footer links
  const contactLinks = document.getElementById('contact-links');

  /* ------------------------------------------------------------------------
     0. HYDRATE CONFIGURED ASSETS & CONTACT LINKS
     ------------------------------------------------------------------------ */
  if (frontImg && PORTFOLIO_CONFIG.assets.front) frontImg.src = PORTFOLIO_CONFIG.assets.front;
  if (xrayImg && PORTFOLIO_CONFIG.assets.xray) xrayImg.src = PORTFOLIO_CONFIG.assets.xray;
  if (dissectionXrayImg && PORTFOLIO_CONFIG.assets.xray) dissectionXrayImg.src = PORTFOLIO_CONFIG.assets.xray;
  if (macroImg && PORTFOLIO_CONFIG.assets.macro) macroImg.src = PORTFOLIO_CONFIG.assets.macro;

  if (operatorImg) {
    operatorImg.src = PORTFOLIO_CONFIG.assets.operatorPhoto;
    operatorImg.addEventListener('error', () => {
      if (PORTFOLIO_CONFIG.assets.operatorFallback && !operatorImg.dataset.fallbackTried) {
        operatorImg.dataset.fallbackTried = '1';
        operatorImg.src = PORTFOLIO_CONFIG.assets.operatorFallback;
      }
    });
  }

  if (contactLinks && PORTFOLIO_CONFIG.contact) {
    const links = contactLinks.querySelectorAll('a');
    if (links[0] && PORTFOLIO_CONFIG.contact.email) links[0].href = PORTFOLIO_CONFIG.contact.email;
    if (links[1] && PORTFOLIO_CONFIG.contact.github) links[1].href = PORTFOLIO_CONFIG.contact.github;
    if (links[2] && PORTFOLIO_CONFIG.contact.linkedin) links[2].href = PORTFOLIO_CONFIG.contact.linkedin;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ------------------------------------------------------------------------
     1. SUBTLE WEB AUDIO SYNTHESIZER (PURE OSCILLATORS, OFF BY DEFAULT)
     ------------------------------------------------------------------------ */
  const AudioEngine = (function createAudioEngine() {
    let enabled = false;
    let ctx = null;
    let humOscA = null;
    let humOscB = null;
    let humGain = null;
    let lastHoverTs = 0;

    function ensureContext() {
      if (ctx) return ctx;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();

      // Continuous subtle low-frequency diagnostic scan hum (gain defaults to 0)
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 130;
      filter.Q.value = 2.4;

      humGain = ctx.createGain();
      humGain.gain.value = 0.0001;

      humOscA = ctx.createOscillator();
      humOscA.type = 'sine';
      humOscA.frequency.value = 88;

      humOscB = ctx.createOscillator();
      humOscB.type = 'triangle';
      humOscB.frequency.value = 132;

      humOscA.connect(filter);
      humOscB.connect(filter);
      filter.connect(humGain);
      humGain.connect(ctx.destination);

      humOscA.start();
      humOscB.start();
      return ctx;
    }

    function setEnabled(next) {
      enabled = Boolean(next);
      body.dataset.audio = enabled ? 'on' : 'off';
      if (audioToggleBtn) {
        audioToggleBtn.textContent = enabled ? '[ AUDIO: ON ]' : '[ AUDIO: OFF ]';
        audioToggleBtn.setAttribute('aria-pressed', String(enabled));
      }

      if (enabled) {
        const c = ensureContext();
        if (c && c.state === 'suspended') c.resume();
        playClick(880);
      } else if (ctx && humGain) {
        humGain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.05);
      }
    }

    function playClick(freq = 1040) {
      if (!enabled) return;
      const c = ensureContext();
      if (!c) return;
      const now = c.currentTime;
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.52, now + 0.024);

      gain.gain.setValueAtTime(0.026, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.028);

      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(now);
      osc.stop(now + 0.03);
    }

    function playHover() {
      if (!enabled) return;
      const nowMs = performance.now();
      if (nowMs - lastHoverTs < 85) return;
      lastHoverTs = nowMs;

      const c = ensureContext();
      if (!c) return;
      const now = c.currentTime;
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1650, now);

      gain.gain.setValueAtTime(0.009, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.014);

      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(now);
      osc.stop(now + 0.016);
    }

    function playModal(opening) {
      if (!enabled) return;
      const c = ensureContext();
      if (!c) return;
      const now = c.currentTime;
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(opening ? 480 : 680, now);
      osc.frequency.exponentialRampToValueAtTime(opening ? 760 : 410, now + 0.08);

      gain.gain.setValueAtTime(0.02, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);

      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(now);
      osc.stop(now + 0.095);
    }

    function updateScanHum(intensity) {
      if (!enabled || !ctx || !humGain) return;
      const clamped = Math.max(0, Math.min(1, intensity));
      const target = clamped > 0.02 ? 0.004 + clamped * 0.018 : 0.0001;
      humGain.gain.setTargetAtTime(target, ctx.currentTime, 0.07);
    }

    return {
      isEnabled: () => enabled,
      toggle: () => setEnabled(!enabled),
      setEnabled,
      playClick,
      playHover,
      playModal,
      updateScanHum,
    };
  })();

  if (audioToggleBtn) {
    audioToggleBtn.addEventListener('click', () => AudioEngine.toggle());
  }

  /* ------------------------------------------------------------------------
     2. RENDER X-RAY PINS & ASYMMETRIC FINDINGS SPREAD
     ------------------------------------------------------------------------ */
  function buildPlatePlaceholderHtml(item) {
    return `
      <div class="evidence-plate__placeholder">
        <div class="evidence-plate__placeholder-top">
          <span>PLATE ${escapeHtml(item.code)}</span>
          <span>16:10 // 1200&times;750</span>
        </div>
        <div class="evidence-plate__placeholder-center">
          <strong>EVIDENCE CAPTURE PENDING</strong>
          <span>${escapeHtml(item.previewImage || `assets/finding-${item.code}-preview.png`)}</span>
        </div>
      </div>
    `;
  }

  function renderPins() {
    if (!pinLayer) return;
    pinLayer.innerHTML = '';

    PORTFOLIO_CONFIG.findings.forEach((item, index) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'xray-pin' + (item.pin.align === 'left' ? ' xray-pin--left' : '');
      btn.style.left = `${item.pin.x}%`;
      btn.style.top = `${item.pin.y}%`;
      btn.dataset.index = String(index);
      btn.dataset.code = item.code;
      btn.setAttribute('aria-label', `Open Case File ${item.code}: ${item.title}`);

      const shortTitle = item.pinLabel || item.title.replace(/^FINDING \d+\s*[—-]\s*/i, '').slice(0, 14);
      btn.innerHTML = `
        <span class="xray-pin__node" aria-hidden="true"></span>
        <span class="xray-pin__line" aria-hidden="true"></span>
        <span class="xray-pin__tag"><span class="xray-pin__id">[${escapeHtml(item.code)}]</span>${escapeHtml(shortTitle)}</span>
      `;

      btn.addEventListener('mouseenter', () => {
        state.lockedPin = item.code;
        AudioEngine.playHover();
        updateStatusReadout();
      });

      btn.addEventListener('mouseleave', () => {
        state.lockedPin = null;
        updateStatusReadout();
      });

      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        AudioEngine.playClick(920);
        openCaseModal(index, btn);
      });

      pinLayer.appendChild(btn);
    });
  }

  function renderFindings() {
    if (!findingsList) return;
    findingsList.innerHTML = '';

    if (findingsCount) {
      const n = String(PORTFOLIO_CONFIG.findings.length).padStart(2, '0');
      findingsCount.textContent = `${n} LIVE EXHIBITS`;
    }

    const layoutVariants = ['finding-card--lead', 'finding-card--wide', 'finding-card--narrow'];

    PORTFOLIO_CONFIG.findings.forEach((item, index) => {
      const article = document.createElement('article');
      const variant = layoutVariants[index] || 'finding-card--wide';
      article.className = `finding-card ${variant}`;
      article.id = item.id;
      article.tabIndex = 0;
      article.setAttribute('aria-label', `Open case file for ${item.title}`);

      const hasLive = Boolean(item.liveUrl && item.liveUrl.trim() && item.liveUrl !== '#');
      const hasSource = Boolean(item.sourceUrl && item.sourceUrl.trim() && item.sourceUrl !== '#');

      const liveLinkHtml = hasLive
        ? `<a href="${escapeHtml(item.liveUrl)}" target="_blank" rel="noopener noreferrer" class="dossier-link">LIVE &#8599;</a>`
        : `<span class="dossier-link dossier-link--disabled" aria-disabled="true">LIVE [PENDING]</span>`;

      const sourceLinkHtml = hasSource
        ? `<a href="${escapeHtml(item.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="dossier-link">SOURCE &#8599;</a>`
        : `<span class="dossier-link dossier-link--disabled" aria-disabled="true">SOURCE [PRIVATE]</span>`;

      article.innerHTML = `
        <div class="finding-card__visual">
          <div class="finding-meta-row">
            <span>FINDING ${escapeHtml(item.code)} &middot; ${escapeHtml(item.year)}</span>
            <span class="finding-origin">${escapeHtml(item.origin)}</span>
          </div>
          <div class="evidence-plate">
            <span class="plate-cross plate-cross--tl" aria-hidden="true">+</span>
            <span class="plate-cross plate-cross--tr" aria-hidden="true">+</span>
            <span class="plate-cross plate-cross--bl" aria-hidden="true">+</span>
            <span class="plate-cross plate-cross--br" aria-hidden="true">+</span>
            <div class="evidence-plate__inner" data-plate-inner="${escapeHtml(item.code)}">
              ${buildPlatePlaceholderHtml(item)}
              <div class="evidence-plate__strip">
                <span>${escapeHtml(item.filmCode || `35MM // PLATE ${item.code}`)}</span>
                <span class="evidence-plate__strip-cta">INSPECT CASE FILE &rarr;</span>
              </div>
            </div>
          </div>
        </div>

        <div class="finding-card__body">
          <div>
            <p class="finding-kicker">ARTIFACT NO. ${escapeHtml(item.code)} // EXTRACTED CASE FILE</p>
            <h3 class="finding-title">${escapeHtml(item.title)}</h3>
            <p class="finding-desc">${escapeHtml(item.description)}</p>
            <div class="finding-spec">
              <strong>STACK:</strong>
              <span>${escapeHtml(item.stack)}</span>
            </div>
          </div>

          <div class="finding-actions">
            <button type="button" class="dossier-link dossier-link--primary js-open-case" data-index="${index}">
              OPEN CASE FILE [${escapeHtml(item.code)}]
            </button>
            ${liveLinkHtml}
            ${sourceLinkHtml}
          </div>
        </div>
      `;

      // Clicking card opens modal (ignoring clicks on direct external links)
      article.addEventListener('click', (e) => {
        if (e.target.closest('a')) return;
        AudioEngine.playClick(920);
        openCaseModal(index, article);
      });

      article.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          if (e.target.closest('a')) return;
          e.preventDefault();
          openCaseModal(index, article);
        }
      });

      article.addEventListener('mouseenter', () => AudioEngine.playHover());

      findingsList.appendChild(article);

      // Progressively hydrate preview image if present on disk
      if (item.previewImage) {
        const innerEl = article.querySelector(`[data-plate-inner="${item.code}"]`);
        const img = new Image();
        img.className = 'evidence-plate__img';
        img.alt = `${item.title} clinical evidence capture`;
        img.loading = 'lazy';
        img.onload = () => {
          if (!innerEl) return;
          const placeholder = innerEl.querySelector('.evidence-plate__placeholder');
          if (placeholder) placeholder.remove();
          innerEl.insertBefore(img, innerEl.firstChild);
        };
        img.src = item.previewImage;
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. FULL-SCREEN CASE FILE MODAL OVERLAY
     ------------------------------------------------------------------------ */
  let activeModalIndex = -1;
  let lastFocusedBeforeModal = null;

  function populateCaseModal(index) {
    const items = PORTFOLIO_CONFIG.findings;
    if (!items.length) return;
    const safeIdx = ((index % items.length) + items.length) % items.length;
    activeModalIndex = safeIdx;
    const item = items[safeIdx];

    if (modalFileCode) modalFileCode.textContent = `CASE FILE // FINDING ${item.code} OF 0${items.length}`;
    if (modalOrigin) modalOrigin.textContent = `ORIGIN: ${item.origin}`;
    if (modalYear) modalYear.textContent = `YEAR: ${item.year}`;
    if (modalKicker) modalKicker.textContent = `ARTIFACT NO. ${item.code} // EXTRACTED LIVE DEPLOYMENT`;
    if (modalTitle) modalTitle.textContent = item.title;
    if (modalSummary) modalSummary.textContent = item.description;
    if (modalProblem) modalProblem.textContent = item.problem || item.description;
    if (modalArchitecture) modalArchitecture.textContent = item.architecture || item.stack;
    if (modalOutcome) modalOutcome.textContent = item.outcome || 'Operational and archived.';

    if (modalStackTags) {
      const tokens = item.stack
        .split('·')
        .map((s) => s.trim())
        .filter(Boolean);
      modalStackTags.innerHTML = tokens
        .map((t) => `<span class="modal-stack-tag">${escapeHtml(t)}</span>`)
        .join('');
    }

    if (modalActions) {
      const hasLive = Boolean(item.liveUrl && item.liveUrl.trim() && item.liveUrl !== '#');
      const hasSource = Boolean(item.sourceUrl && item.sourceUrl.trim() && item.sourceUrl !== '#');

      const liveBtn = hasLive
        ? `<a href="${escapeHtml(item.liveUrl)}" target="_blank" rel="noopener noreferrer" class="dossier-link dossier-link--primary">LIVE &#8599;</a>`
        : `<span class="dossier-link dossier-link--disabled">LIVE [URL PENDING]</span>`;

      const sourceBtn = hasSource
        ? `<a href="${escapeHtml(item.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="dossier-link">SOURCE &#8599;</a>`
        : `<span class="dossier-link dossier-link--disabled">SOURCE [PRIVATE]</span>`;

      modalActions.innerHTML = `${liveBtn}${sourceBtn}`;
    }

    if (modalPlate) {
      modalPlate.innerHTML = buildPlatePlaceholderHtml(item);
      if (item.previewImage) {
        const img = new Image();
        img.alt = `${item.title} full-resolution evidence plate`;
        img.onload = () => {
          if (activeModalIndex === safeIdx && modalPlate) {
            modalPlate.innerHTML = '';
            modalPlate.appendChild(img);
          }
        };
        img.src = item.previewImage;
      }
    }
  }

  function openCaseModal(index, triggerEl = null) {
    if (!caseModal) return;
    lastFocusedBeforeModal = triggerEl || document.activeElement;
    populateCaseModal(index);
    caseModal.hidden = false;
    body.classList.add('modal-open');
    AudioEngine.playModal(true);
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeCaseModal() {
    if (!caseModal || caseModal.hidden) return;
    caseModal.hidden = true;
    body.classList.remove('modal-open');
    AudioEngine.playModal(false);
    if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') {
      lastFocusedBeforeModal.focus();
    }
  }

  if (modalBackdrop) modalBackdrop.addEventListener('click', closeCaseModal);
  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeCaseModal);
  if (modalPrevBtn) {
    modalPrevBtn.addEventListener('click', () => {
      AudioEngine.playClick(780);
      populateCaseModal(activeModalIndex - 1);
    });
  }
  if (modalNextBtn) {
    modalNextBtn.addEventListener('click', () => {
      AudioEngine.playClick(980);
      populateCaseModal(activeModalIndex + 1);
    });
  }

  /* ------------------------------------------------------------------------
     4. SECTION 01 — SCROLL-DRIVEN DISSECTION + ZONE CONTROLS
     ------------------------------------------------------------------------ */
  const ZONE_META = {
    head: {
      readout: 'ACTIVE ZONE: 01 / CRANIUM',
      coords: 'Y: 27%–37% · CRANIUM',
      label: 'ZONE 01 // AI & SYSTEMS',
    },
    core: {
      readout: 'ACTIVE ZONE: 02 / THORACIC CORE',
      coords: 'Y: 38%–54% · THORACIC CORE',
      label: 'ZONE 02 // FULL-STACK',
    },
    base: {
      readout: 'ACTIVE ZONE: 03 / BASE ACTUATORS',
      coords: 'Y: 55%–73% · LOWER BASE',
      label: 'ZONE 03 // EXPERIMENTS',
    },
  };

  function setActiveZone(zone, withSound = false) {
    if (!ZONE_META[zone]) return;
    if (dissectionChamber && dissectionChamber.dataset.activeZone === zone) return;

    if (dissectionChamber) dissectionChamber.dataset.activeZone = zone;
    if (dissectionZoneReadout) dissectionZoneReadout.textContent = ZONE_META[zone].readout;
    if (chamberCoords) chamberCoords.textContent = ZONE_META[zone].coords;
    if (zoneCaliperLabel) zoneCaliperLabel.textContent = ZONE_META[zone].label;

    zoneButtons.forEach((btn) => {
      const isMatch = btn.dataset.zone === zone;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-selected', String(isMatch));
    });

    anatomyBeats.forEach((beat) => {
      beat.classList.toggle('is-active', beat.dataset.zone === zone);
    });

    if (withSound) AudioEngine.playHover();
  }

  if ('IntersectionObserver' in window && anatomyBeats.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const zone = entry.target.dataset.zone;
            if (zone) setActiveZone(zone, true);
          }
        });
      },
      {
        rootMargin: '-38% 0px -42% 0px',
        threshold: 0.05,
      }
    );

    anatomyBeats.forEach((beat) => observer.observe(beat));
  }

  zoneButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const zone = btn.dataset.zone;
      AudioEngine.playClick(860);
      setActiveZone(zone, false);
      const targetBeat = document.getElementById(`beat-${zone}`);
      if (targetBeat) {
        targetBeat.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  });

  // Action jump links inside Dissection beats
  document.querySelectorAll('.action-jump').forEach((btn) => {
    btn.addEventListener('click', () => {
      AudioEngine.playClick(960);
      const jump = btn.dataset.jump;
      if (jump === 'archive') {
        const filter = btn.dataset.filter || 'ALL';
        activateArchiveFilter(filter);
        const archiveEl = document.getElementById('archive');
        if (archiveEl) archiveEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else if (jump === 'modal') {
        const targetId = btn.dataset.finding;
        const idx = PORTFOLIO_CONFIG.findings.findIndex((f) => f.id === targetId);
        openCaseModal(idx >= 0 ? idx : 0, btn);
      } else if (jump === 'console') {
        setConsoleOpen(true);
      }
    });
  });

  /* ------------------------------------------------------------------------
     5. SECTION 03 — ARCHIVE LEDGER + FLOATING TOOLTIP + EXPANDING DRAWER
     ------------------------------------------------------------------------ */
  const tooltipState = {
    visible: false,
    targetX: 0,
    targetY: 0,
    currX: 0,
    currY: 0,
    activeRepoName: '',
  };

  function showArchiveTooltip(repo, clientX, clientY) {
    if (!archiveTooltip || window.innerWidth <= 900) return;

    if (tooltipState.activeRepoName !== repo.name) {
      tooltipState.activeRepoName = repo.name;
      if (tooltipCat) tooltipCat.textContent = repo.category;
      if (tooltipYear) tooltipYear.textContent = repo.year;
      if (tooltipName) tooltipName.textContent = repo.name;
      if (tooltipNote) tooltipNote.textContent = repo.note || 'Public technical artifact.';
      if (tooltipStack) tooltipStack.textContent = repo.stack;

      if (tooltipMedia) {
        const fallbackHtml = `
          <div class="archive-tooltip__grid-fallback">
            <span>RECORD // ${escapeHtml(repo.year)}</span>
            <span>SECTOR: ${escapeHtml(repo.category)}</span>
            <span>STATUS: PUBLIC REPO</span>
          </div>
        `;
        tooltipMedia.innerHTML = fallbackHtml;

        if (repo.previewImage) {
          const img = new Image();
          img.alt = `${repo.name} preview`;
          img.onload = () => {
            if (tooltipState.activeRepoName === repo.name && tooltipMedia) {
              tooltipMedia.innerHTML = '';
              tooltipMedia.appendChild(img);
            }
          };
          img.src = repo.previewImage;
        }
      }
    }

    positionTooltipTarget(clientX, clientY);
    if (!tooltipState.visible) {
      tooltipState.currX = tooltipState.targetX;
      tooltipState.currY = tooltipState.targetY;
      tooltipState.visible = true;
      archiveTooltip.classList.add('is-visible');
    }
  }

  function positionTooltipTarget(clientX, clientY) {
    const pad = 18;
    const tipW = 286;
    const tipH = 228;
    let x = clientX + pad;
    let y = clientY + pad;

    if (x + tipW > window.innerWidth - 12) x = clientX - tipW - pad;
    if (y + tipH > window.innerHeight - 12) y = clientY - tipH - pad;

    tooltipState.targetX = Math.max(12, x);
    tooltipState.targetY = Math.max(54, y);
  }

  function hideArchiveTooltip() {
    if (!archiveTooltip) return;
    tooltipState.visible = false;
    archiveTooltip.classList.remove('is-visible');
  }

  function activateArchiveFilter(filter) {
    filterTabs.forEach((btn) => {
      const isCurrent = btn.dataset.filter === filter;
      btn.classList.toggle('is-active', isCurrent);
      btn.setAttribute('aria-selected', String(isCurrent));
    });
    renderArchive(filter);
  }

  function renderArchive(filter = 'ALL') {
    if (!archiveTbody) return;
    hideArchiveTooltip();

    const total = PORTFOLIO_CONFIG.archive.length;
    const rows =
      filter === 'ALL'
        ? PORTFOLIO_CONFIG.archive
        : PORTFOLIO_CONFIG.archive.filter((repo) => repo.category === filter);

    if (archiveCount) {
      const shownStr = String(rows.length).padStart(2, '0');
      const totalStr = String(total).padStart(2, '0');
      archiveCount.textContent = `SHOWING ${shownStr} OF ${totalStr} RECORDS`;
    }

    archiveTbody.innerHTML = '';

    if (rows.length === 0) {
      archiveTbody.innerHTML = `
        <tr>
          <td colspan="4" class="ledger-empty">NO REPOSITORY RECORDS MATCHING FILTER [${escapeHtml(filter)}].</td>
        </tr>
      `;
      return;
    }

    rows.forEach((repo, i) => {
      const tr = document.createElement('tr');
      tr.className = 'ledger-row';
      tr.tabIndex = 0;
      tr.setAttribute('aria-expanded', 'false');

      tr.innerHTML = `
        <td class="col-year">${escapeHtml(repo.year)}</td>
        <td class="col-repo">
          <span class="ledger-repo-wrap">
            <span class="ledger-expand-mark" aria-hidden="true">[+]</span>
            <span class="ledger-repo-name">${escapeHtml(repo.name)}</span>
          </span>
        </td>
        <td class="col-stack">${escapeHtml(repo.category)} // ${escapeHtml(repo.stack)}</td>
        <td class="col-link">
          <a href="${escapeHtml(repo.url)}" target="_blank" rel="noopener noreferrer" class="ledger-ext">
            INSPECT &#8599;
          </a>
        </td>
      `;

      const drawerTr = document.createElement('tr');
      drawerTr.className = 'ledger-drawer-row';
      drawerTr.hidden = true;
      drawerTr.innerHTML = `
        <td colspan="4" class="ledger-drawer-cell">
          <div class="ledger-drawer-inner">
            <div>
              <span class="ledger-drawer-tag">ABSTRACT // REC-0${i + 1}</span>
              <span>${escapeHtml(repo.note || 'No additional field notes archived.')}</span>
            </div>
            <a href="${escapeHtml(repo.url)}" target="_blank" rel="noopener noreferrer" class="mono-link">
              OPEN REPOSITORY &#8599;
            </a>
          </div>
        </td>
      `;

      function toggleDrawer() {
        const willOpen = drawerTr.hidden;
        drawerTr.hidden = !willOpen;
        tr.classList.toggle('is-expanded', willOpen);
        tr.setAttribute('aria-expanded', String(willOpen));
        const mark = tr.querySelector('.ledger-expand-mark');
        if (mark) mark.textContent = willOpen ? '[-]' : '[+]';
        AudioEngine.playClick(willOpen ? 920 : 720);
      }

      tr.addEventListener('click', (e) => {
        if (e.target.closest('a')) return;
        toggleDrawer();
      });

      tr.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          if (e.target.closest('a')) return;
          e.preventDefault();
          toggleDrawer();
        }
      });

      tr.addEventListener('pointerenter', (e) => {
        if (e.pointerType === 'mouse') {
          AudioEngine.playHover();
          showArchiveTooltip(repo, e.clientX, e.clientY);
        }
      });

      tr.addEventListener('pointermove', (e) => {
        if (e.pointerType === 'mouse' && tooltipState.visible) {
          positionTooltipTarget(e.clientX, e.clientY);
        }
      });

      tr.addEventListener('pointerleave', hideArchiveTooltip);

      archiveTbody.appendChild(tr);
      archiveTbody.appendChild(drawerTr);
    });
  }

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      AudioEngine.playClick(960);
      activateArchiveFilter(tab.dataset.filter || 'ALL');
    });
  });

  /* ------------------------------------------------------------------------
     6. INTERACTIVE DIAGNOSTIC CONSOLE (BOTTOM-RIGHT DRAWER)
     ------------------------------------------------------------------------ */
  const cmdHistory = [];
  let historyPtr = -1;
  let consoleBooted = false;

  function appendConsoleLine(text, variant = '') {
    if (!consoleOutput) return;
    const p = document.createElement('p');
    p.className = 'console-line' + (variant ? ` console-line--${variant}` : '');
    p.textContent = text;
    consoleOutput.appendChild(p);
    consoleOutput.scrollTop = consoleOutput.scrollHeight;
  }

  function bootConsoleIfNeeded() {
    if (consoleBooted) return;
    consoleBooted = true;
    appendConsoleLine('SPECIMEN-001 DIAGNOSTIC SHELL v2.4 — BOURGES LAB', 'muted');
    appendConsoleLine('TYPE "help" FOR AVAILABLE DIRECTIVES.', 'muted');
  }

  function setConsoleOpen(open) {
    if (!consoleDrawer || !consoleToggleBtn) return;
    consoleDrawer.hidden = !open;
    consoleToggleBtn.setAttribute('aria-expanded', String(open));
    AudioEngine.playClick(open ? 1120 : 680);
    if (open) {
      bootConsoleIfNeeded();
      if (consoleInput) consoleInput.focus();
    }
  }

  function executeConsoleCommand(raw) {
    const trimmed = raw.trim();
    if (!trimmed) return;

    cmdHistory.push(trimmed);
    historyPtr = cmdHistory.length;
    appendConsoleLine(`yb@001:~$ ${trimmed}`, 'cmd');

    const parts = trimmed.toLowerCase().split(/\s+/);
    const cmd = parts[0];
    const arg = parts[1] || '';

    switch (cmd) {
      case 'help':
        appendConsoleLine('DIRECTIVES:');
        appendConsoleLine('  whoami      — Operator identification & station');
        appendConsoleLine('  projects    — List extracted findings (or: open 01..03)');
        appendConsoleLine('  stack       — Core engineering & AI instrumentation');
        appendConsoleLine('  xray        — Toggle scanner [xray full|active|off]');
        appendConsoleLine('  audio       — Toggle synthesized diagnostic audio');
        appendConsoleLine('  contact     — Print direct transmission channels');
        appendConsoleLine('  clear       — Purge terminal buffer');
        break;

      case 'whoami':
        appendConsoleLine('OPERATOR: YASSIR BENHADDOUCHE');
        appendConsoleLine('ROLE: SOFTWARE ENGINEERING & AI');
        appendConsoleLine('INSTITUTION: INSA CENTRE VAL DE LOIRE · BOURGES, FR');
        appendConsoleLine('SUBJECT: SPECIMEN NO. 001 (STATUS: UNDER OBSERVATION)');
        break;

      case 'projects':
        PORTFOLIO_CONFIG.findings.forEach((f) => {
          appendConsoleLine(`[${f.code}] ${f.title} (${f.year}) — ${f.origin}`);
        });
        appendConsoleLine('TIP: TYPE "open 01", "open 02", OR "open 03" TO INSPECT CASE FILE.', 'muted');
        break;

      case 'open': {
        const idx = PORTFOLIO_CONFIG.findings.findIndex(
          (f) => f.code === arg || f.code === `0${arg}`
        );
        if (idx >= 0) {
          appendConsoleLine(`OPENING CASE FILE [${PORTFOLIO_CONFIG.findings[idx].code}]...`);
          openCaseModal(idx, consoleInput);
        } else {
          appendConsoleLine('ERR: SPECIFY FINDING CODE (E.G. "open 01").', 'err');
        }
        break;
      }

      case 'stack':
        appendConsoleLine('AI / AGENTS  : PYTHON, MCP, FASTAPI, PGVECTOR, EVAL HARNESSES');
        appendConsoleLine('FULL-STACK   : TYPESCRIPT, REACT, NEXT.JS, NODE.JS, POSTGRESQL, DOCKER');
        appendConsoleLine('SYSTEMS/LAB  : C, LINUX, POSIX, GO, VANILLA JS, WEB AUDIO');
        break;

      case 'xray': {
        if (['active', 'full', 'off'].includes(arg)) {
          setScanMode(arg);
          appendConsoleLine(`X-RAY SCANNER SET TO: ${arg.toUpperCase()}`);
        } else {
          const next = state.scanMode === 'full' ? 'active' : 'full';
          setScanMode(next);
          appendConsoleLine(`X-RAY SCANNER TOGGLED -> ${next.toUpperCase()}`);
        }
        if (stage) stage.scrollIntoView({ behavior: 'smooth', block: 'start' });
        break;
      }

      case 'audio':
        AudioEngine.toggle();
        appendConsoleLine(`DIAGNOSTIC AUDIO: ${AudioEngine.isEnabled() ? 'ON' : 'OFF'}`);
        break;

      case 'contact':
        appendConsoleLine(`EMAIL    : ${PORTFOLIO_CONFIG.contact.emailDisplay}`);
        appendConsoleLine(`GITHUB   : ${PORTFOLIO_CONFIG.contact.github}`);
        appendConsoleLine(`LINKEDIN : ${PORTFOLIO_CONFIG.contact.linkedin}`);
        break;

      case 'clear':
        if (consoleOutput) consoleOutput.innerHTML = '';
        break;

      default:
        appendConsoleLine(`ERR 404: DIRECTIVE "${trimmed}" NOT RECOGNIZED. TYPE "help".`, 'err');
        break;
    }
  }

  if (consoleToggleBtn) {
    consoleToggleBtn.addEventListener('click', () => {
      setConsoleOpen(consoleDrawer ? consoleDrawer.hidden : true);
    });
  }

  if (consoleCloseBtn) {
    consoleCloseBtn.addEventListener('click', () => setConsoleOpen(false));
  }

  if (consoleForm && consoleInput) {
    consoleForm.addEventListener('submit', (e) => {
      e.preventDefault();
      AudioEngine.playClick(1080);
      executeConsoleCommand(consoleInput.value);
      consoleInput.value = '';
    });

    consoleInput.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowUp' && cmdHistory.length) {
        e.preventDefault();
        historyPtr = Math.max(0, historyPtr - 1);
        consoleInput.value = cmdHistory[historyPtr] || '';
      } else if (e.key === 'ArrowDown' && cmdHistory.length) {
        e.preventDefault();
        historyPtr = Math.min(cmdHistory.length, historyPtr + 1);
        consoleInput.value = cmdHistory[historyPtr] || '';
      }
    });
  }

  /* ------------------------------------------------------------------------
     7. X-RAY SCANNER ENGINE + PARALLAX FRAME + SUBJECT PULSE TELEMETRY
     ------------------------------------------------------------------------ */
  const state = {
    scanMode: 'active', // 'active' | 'full' | 'off'
    inputMode: 'lens', // 'lens' | 'split'
    targetX: 0,
    targetY: 0,
    currentX: 0,
    currentY: 0,
    pxTargetX: 0,
    pxTargetY: 0,
    pxCurrX: 0,
    pxCurrY: 0,
    splitPct: 50,
    hasPointerMoved: false,
    isDraggingSplit: false,
    isDraggingLens: false,
    lockedPin: null,
    overSpecimen: true,
    stageRect: null,
    frameRect: null,
    currentBpm: 68,
  };

  function measureStage() {
    if (!stage) return;
    state.stageRect = stage.getBoundingClientRect();
    const frameEl = stage.querySelector('.stage-layer--surface .specimen-frame');
    state.frameRect = frameEl ? frameEl.getBoundingClientRect() : state.stageRect;

    if (lensTag) {
      const r = window.innerWidth <= 768 ? 96 : 140;
      lensTag.textContent = `72kV · ${r}PX`;
    }

    if (!state.hasPointerMoved) {
      state.targetX = state.stageRect.width * 0.515;
      state.targetY = state.stageRect.height * 0.455;
      state.currentX = state.targetX;
      state.currentY = state.targetY;
      applyLensPosition(state.currentX, state.currentY);
      updateTelemetry(state.currentX, state.currentY);
    }
  }

  function applyLensPosition(x, y) {
    if (!stage) return;
    stage.style.setProperty('--lens-x', `${x.toFixed(1)}px`);
    stage.style.setProperty('--lens-y', `${y.toFixed(1)}px`);
  }

  function applySplitPosition(pct) {
    const clamped = Math.max(0, Math.min(100, pct));
    state.splitPct = clamped;
    if (stage) stage.style.setProperty('--split-pos', `${clamped.toFixed(1)}%`);
    if (splitRange) splitRange.value = String(Math.round(clamped));
    if (splitPct) splitPct.textContent = `${Math.round(clamped)}%`;
    if (state.inputMode === 'split' && state.stageRect) {
      updateTelemetry((clamped / 100) * state.stageRect.width, state.stageRect.height * 0.48);
    }
  }

  function updateStatusReadout() {
    if (!telStatus) return;

    if (state.scanMode === 'off') {
      telStatus.textContent = 'SURFACE ONLY';
      return;
    }

    if (state.lockedPin) {
      telStatus.textContent = `NODE LOCKED [${state.lockedPin}]`;
      return;
    }

    if (state.scanMode === 'full') {
      telStatus.textContent = 'FULL EXPOSURE';
      return;
    }

    if (state.inputMode === 'split') {
      telStatus.textContent = `SPLIT SWEEP ${Math.round(state.splitPct)}%`;
      return;
    }

    telStatus.textContent = state.overSpecimen ? 'UNDER INSPECTION' : 'CALIBRATING';
  }

  function updateTelemetry(stageX, stageY) {
    if (!state.stageRect) return;

    const normX = Math.max(0, Math.min(999, Math.round((stageX / Math.max(1, state.stageRect.width)) * 999)));
    const normY = Math.max(0, Math.min(999, Math.round((stageY / Math.max(1, state.stageRect.height)) * 999)));

    if (telX) telX.textContent = String(normX).padStart(3, '0');
    if (telY) telY.textContent = String(normY).padStart(3, '0');

    let depthCm = 0.0;
    let bpm = 68;

    if (state.frameRect) {
      const absX = state.stageRect.left + stageX;
      const absY = state.stageRect.top + stageY;
      const relX = (absX - state.frameRect.left) / Math.max(1, state.frameRect.width);
      const relY = (absY - state.frameRect.top) / Math.max(1, state.frameRect.height);

      const inside = relX >= 0.28 && relX <= 0.74 && relY >= 0.26 && relY <= 0.73;
      state.overSpecimen = inside;

      if (inside && state.scanMode !== 'off') {
        const dx = (relX - 0.51) / 0.23;
        const dy = (relY - 0.48) / 0.24;
        const radial = Math.min(1, Math.hypot(dx, dy));
        depthCm = 1.2 + (1 - radial) * 2.6;

        // Proximity to glowing thoracic heart core (53.6%, 41.4%) gently elevates subject pulse
        const heartDist = Math.hypot(relX - 0.536, relY - 0.414);
        bpm = Math.round(68 + Math.max(0, 1 - heartDist * 4.5) * 16);
      }
    }

    if (state.lockedPin) bpm = 86;
    if (state.scanMode === 'off') bpm = 0;

    state.currentBpm = bpm;

    if (telDepth) {
      telDepth.textContent = state.scanMode === 'off' ? '0.0cm' : `${depthCm.toFixed(1)}cm`;
    }

    if (telPulse) {
      telPulse.textContent = bpm === 0 ? 'STANDBY' : `${bpm} BPM`;
      if (stage && bpm > 0) {
        stage.style.setProperty('--pulse-duration', `${(60 / bpm).toFixed(2)}s`);
      }
    }

    updateStatusReadout();
  }

  const LERP_LENS = 0.16;
  const LERP_PARALLAX = 0.08;
  const LERP_TOOLTIP = 0.22;

  function animationLoop() {
    // 1. Smoothed circular X-ray lens + scan hum velocity
    let lensVelocity = 0;
    if (state.scanMode === 'active' && state.inputMode === 'lens') {
      const dx = state.targetX - state.currentX;
      const dy = state.targetY - state.currentY;
      lensVelocity = Math.hypot(dx, dy);

      if (lensVelocity > 0.1) {
        state.currentX += dx * LERP_LENS;
        state.currentY += dy * LERP_LENS;
        applyLensPosition(state.currentX, state.currentY);
        updateTelemetry(state.currentX, state.currentY);
      }
    }

    // Drive subtle oscillator scan hum only when lens is actively sweeping over the specimen
    AudioEngine.updateScanHum(state.overSpecimen ? Math.min(1, lensVelocity / 42) : 0);

    // 2. Smoothed multi-layered parallax frame
    if (stage) {
      const pdx = state.pxTargetX - state.pxCurrX;
      const pdy = state.pxTargetY - state.pxCurrY;
      if (Math.abs(pdx) > 0.002 || Math.abs(pdy) > 0.002) {
        state.pxCurrX += pdx * LERP_PARALLAX;
        state.pxCurrY += pdy * LERP_PARALLAX;
        stage.style.setProperty('--px-outer-x', `${(state.pxCurrX * -5).toFixed(2)}px`);
        stage.style.setProperty('--px-outer-y', `${(state.pxCurrY * -5).toFixed(2)}px`);
        stage.style.setProperty('--px-inner-x', `${(state.pxCurrX * 11).toFixed(2)}px`);
        stage.style.setProperty('--px-inner-y', `${(state.pxCurrY * 11).toFixed(2)}px`);
      }
    }

    // 3. Smoothed cursor-following archive tooltip
    if (archiveTooltip && tooltipState.visible) {
      tooltipState.currX += (tooltipState.targetX - tooltipState.currX) * LERP_TOOLTIP;
      tooltipState.currY += (tooltipState.targetY - tooltipState.currY) * LERP_TOOLTIP;
      archiveTooltip.style.transform = `translate3d(${tooltipState.currX.toFixed(1)}px, ${tooltipState.currY.toFixed(1)}px, 0)`;
    }

    window.requestAnimationFrame(animationLoop);
  }

  /* ------------------------------------------------------------------------
     8. SCANNER CONTROLS, POINTER EVENTS & KEYBOARD SHORTCUTS
     ------------------------------------------------------------------------ */
  function setScanMode(mode) {
    if (!['active', 'full', 'off'].includes(mode)) return;
    state.scanMode = mode;
    body.dataset.scanMode = mode;

    scanModeButtons.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.mode === mode);
    });

    if (navScanToggle) {
      const labels = { active: '[ SCAN: ON ]', full: '[ SCAN: FULL ]', off: '[ SCAN: OFF ]' };
      navScanToggle.textContent = labels[mode];
    }

    if (hudInstruction) {
      if (mode === 'full') {
        hudInstruction.textContent = 'FULL X-RAY LOCKED — CLICK ANY PIN [01–03] FOR CASE FILE';
      } else if (mode === 'off') {
        hudInstruction.textContent = 'SCANNER STANDBY — SURFACE SPECIMEN VIEW';
      } else {
        hudInstruction.textContent =
          state.inputMode === 'split'
            ? 'DRAG BEAM TO SWEEP INTERNAL ARCHITECTURE'
            : 'SCAN TO INSPECT INTERNAL ARCHITECTURE';
      }
    }

    updateTelemetry(state.currentX, state.currentY);
  }

  function setInputMode(aperture) {
    if (!['lens', 'split'].includes(aperture)) return;
    state.inputMode = aperture;
    body.dataset.inputMode = aperture;

    apertureButtons.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.aperture === aperture);
    });

    if (state.scanMode !== 'active') {
      setScanMode('active');
    } else if (hudInstruction) {
      hudInstruction.textContent =
        aperture === 'split'
          ? 'DRAG BEAM TO SWEEP INTERNAL ARCHITECTURE'
          : 'SCAN TO INSPECT INTERNAL ARCHITECTURE';
    }

    if (aperture === 'split') applySplitPosition(state.splitPct);
    updateStatusReadout();
  }

  if (navScanToggle) {
    navScanToggle.addEventListener('click', () => {
      AudioEngine.playClick(900);
      const order = ['active', 'full', 'off'];
      setScanMode(order[(order.indexOf(state.scanMode) + 1) % order.length]);
    });
  }

  scanModeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      AudioEngine.playClick(920);
      setScanMode(btn.dataset.mode);
    });
  });

  apertureButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      AudioEngine.playClick(920);
      setInputMode(btn.dataset.aperture);
    });
  });

  // Global keyboard shortcuts (Modal nav, Console toggle, X-Ray toggle)
  document.addEventListener('keydown', (e) => {
    const tag = e.target && e.target.tagName;
    const typing = tag === 'INPUT' || tag === 'TEXTAREA';

    // Case File Modal takes priority when open
    if (caseModal && !caseModal.hidden) {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeCaseModal();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        AudioEngine.playClick(780);
        populateCaseModal(activeModalIndex - 1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        AudioEngine.playClick(980);
        populateCaseModal(activeModalIndex + 1);
      }
      return;
    }

    if (e.key === '`' && !typing) {
      e.preventDefault();
      setConsoleOpen(consoleDrawer ? consoleDrawer.hidden : true);
      return;
    }

    if (e.key === 'Escape' && consoleDrawer && !consoleDrawer.hidden) {
      setConsoleOpen(false);
      return;
    }

    if (typing) return;

    if (e.key === 'x' || e.key === 'X') {
      AudioEngine.playClick(860);
      setScanMode(state.scanMode === 'full' ? 'active' : 'full');
    } else if (e.key === 'Escape' && state.scanMode === 'full') {
      setScanMode('active');
    }
  });

  function setTargetFromClientPoint(clientX, clientY) {
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    state.stageRect = rect;
    const frameEl = stage.querySelector('.stage-layer--surface .specimen-frame');
    if (frameEl) state.frameRect = frameEl.getBoundingClientRect();

    state.hasPointerMoved = true;
    state.targetX = Math.max(0, Math.min(rect.width, clientX - rect.left));
    state.targetY = Math.max(0, Math.min(rect.height, clientY - rect.top));

    // Normalized -1..+1 parallax target
    state.pxTargetX = ((clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
    state.pxTargetY = ((clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
  }

  if (stage) {
    stage.addEventListener('pointermove', (e) => {
      if (state.isDraggingSplit) {
        const rect = stage.getBoundingClientRect();
        const pct = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100;
        applySplitPosition(pct);
        AudioEngine.updateScanHum(0.5);
        return;
      }

      if (e.pointerType === 'mouse') {
        const rect = stage.getBoundingClientRect();
        state.pxTargetX = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
        state.pxTargetY = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
      }

      if (state.scanMode !== 'active' || state.inputMode !== 'lens') return;

      if (e.pointerType === 'mouse' || state.isDraggingLens) {
        setTargetFromClientPoint(e.clientX, e.clientY);
      }
    });

    stage.addEventListener('pointerleave', () => {
      state.pxTargetX = 0;
      state.pxTargetY = 0;
      AudioEngine.updateScanHum(0);
    });

    stage.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button, a, input, .hud-corner, .mobile-split-bar')) return;

      if (state.scanMode === 'active' && state.inputMode === 'lens') {
        setTargetFromClientPoint(e.clientX, e.clientY);
        if (e.pointerType !== 'mouse') state.isDraggingLens = true;
      } else if (state.scanMode === 'active' && state.inputMode === 'split') {
        const rect = stage.getBoundingClientRect();
        const pct = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100;
        applySplitPosition(pct);
        state.isDraggingSplit = true;
      }
    });

    // Touch drag directly on figurine moves the lens without trapping margin scroll
    let touchOnSpecimen = false;

    stage.addEventListener(
      'touchstart',
      (e) => {
        if (e.target.closest('button, a, input, .hud-corner, .mobile-split-bar')) {
          touchOnSpecimen = false;
          return;
        }
        const touch = e.touches[0];
        if (!touch || state.scanMode !== 'active' || state.inputMode !== 'lens') {
          touchOnSpecimen = false;
          return;
        }
        const frameEl = stage.querySelector('.stage-layer--surface .specimen-frame');
        const fRect = frameEl ? frameEl.getBoundingClientRect() : stage.getBoundingClientRect();
        const relX = (touch.clientX - fRect.left) / Math.max(1, fRect.width);
        const relY = (touch.clientY - fRect.top) / Math.max(1, fRect.height);
        touchOnSpecimen = relX >= 0.25 && relX <= 0.76 && relY >= 0.24 && relY <= 0.75;
        if (touchOnSpecimen) setTargetFromClientPoint(touch.clientX, touch.clientY);
      },
      { passive: true }
    );

    stage.addEventListener(
      'touchmove',
      (e) => {
        if (!touchOnSpecimen || state.scanMode !== 'active' || state.inputMode !== 'lens') return;
        const touch = e.touches[0];
        if (!touch) return;
        e.preventDefault();
        setTargetFromClientPoint(touch.clientX, touch.clientY);
      },
      { passive: false }
    );

    stage.addEventListener('touchend', () => {
      touchOnSpecimen = false;
      AudioEngine.updateScanHum(0);
    }, { passive: true });
  }

  if (splitHandle) {
    splitHandle.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      state.isDraggingSplit = true;
      if (splitHandle.setPointerCapture) splitHandle.setPointerCapture(e.pointerId);
    });
  }

  window.addEventListener('pointerup', () => {
    state.isDraggingSplit = false;
    state.isDraggingLens = false;
  });

  window.addEventListener('pointercancel', () => {
    state.isDraggingSplit = false;
    state.isDraggingLens = false;
  });

  if (splitRange) {
    splitRange.addEventListener('input', (e) => {
      applySplitPosition(Number(e.target.value));
    });
  }

  window.addEventListener('resize', measureStage, { passive: true });
  window.addEventListener('scroll', () => {
    if (!stage) return;
    state.stageRect = stage.getBoundingClientRect();
    const frameEl = stage.querySelector('.stage-layer--surface .specimen-frame');
    if (frameEl) state.frameRect = frameEl.getBoundingClientRect();
  }, { passive: true });

  /* ------------------------------------------------------------------------
     9. INITIALIZE
     ------------------------------------------------------------------------ */
  renderPins();
  renderFindings();
  renderArchive('ALL');
  measureStage();
  applySplitPosition(50);

  if (window.matchMedia && window.matchMedia('(pointer: coarse)').matches && window.innerWidth <= 768) {
    if (hudInstruction) hudInstruction.textContent = 'DRAG SPECIMEN OR SWITCH TO SPLIT SCAN';
  }

  window.requestAnimationFrame(animationLoop);
})();
