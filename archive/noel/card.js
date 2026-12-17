(async () => {
  const THREE = await import('three');

  // ---------------------------------------------------------------------------
  // URL Query Personalization & DOM Elements
  // ---------------------------------------------------------------------------
  const params = new URLSearchParams(window.location.search);
  const greetingState = {
    to: (params.get('to') || 'Gửi bạn thân mến').trim(),
    msg: (
      params.get('msg') ||
      'Chúc bạn một mùa Giáng Sinh an lành, ấm áp và tràn ngập những điều kỳ diệu!'
    ).trim(),
    from: (params.get('from') || 'Gửi trọn yêu thương ✨').trim(),
  };

  const wrap = document.getElementById('card-canvas-wrap');
  const loadingEl = document.getElementById('loading');
  const openPromptEl = document.getElementById('open-prompt');
  const greetingBannerEl = document.getElementById('greeting-banner');
  const controlsBarEl = document.getElementById('card-controls');
  const bannerToEl = document.getElementById('banner-to');
  const bannerMsgEl = document.getElementById('banner-msg');
  const bannerFromEl = document.getElementById('banner-from');
  const toastEl = document.getElementById('toast');

  const btnOpenCard = document.getElementById('btn-open-card');
  const btnFireworks = document.getElementById('btn-fireworks');
  const btnDropGift = document.getElementById('btn-drop-gift');
  const btnLightMode = document.getElementById('btn-light-mode');
  const btnMusic = document.getElementById('btn-music');
  const btnAddPhoto = document.getElementById('btn-add-photo');
  const btnWriteWish = document.getElementById('btn-write-wish');
  const btnReplay = document.getElementById('btn-replay');
  const quickPhotoInput = document.getElementById('quick-photo-input');

  const photoLightbox = document.getElementById('photo-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTo = document.getElementById('lightbox-to');
  const lightboxMsg = document.getElementById('lightbox-msg');
  const btnLightboxClose = document.getElementById('btn-lightbox-close');
  const btnLightboxPrev = document.getElementById('btn-lightbox-prev');
  const btnLightboxNext = document.getElementById('btn-lightbox-next');

  const shareModal = document.getElementById('share-modal');
  const inputTo = document.getElementById('input-to');
  const inputMsg = document.getElementById('input-msg');
  const inputFrom = document.getElementById('input-from');
  const inputPhotoUrl = document.getElementById('input-photo-url');
  const btnModalPickPhoto = document.getElementById('btn-modal-pick-photo');
  const photoPreviewStrip = document.getElementById('photo-preview-strip');
  const btnModalClose = document.getElementById('btn-modal-close');
  const btnCopyLink = document.getElementById('btn-copy-link');
  const btnApplyWish = document.getElementById('btn-apply-wish');

  let toastTimer = null;
  function showToast(text) {
    toastEl.textContent = text;
    toastEl.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
  }

  function syncBannerDom() {
    if (bannerToEl) bannerToEl.textContent = greetingState.to || 'Gửi bạn thân mến';
    if (bannerMsgEl) bannerMsgEl.textContent = greetingState.msg;
    if (bannerFromEl) bannerFromEl.textContent = greetingState.from ? `— ${greetingState.from}` : '';
  }
  syncBannerDom();

  // ---------------------------------------------------------------------------
  // Synthesized Christmas Music Box & Magical Chimes (Web Audio API)
  // ---------------------------------------------------------------------------
  let audioCtx = null;
  let musicPlaying = false;
  let musicTimeout = null;
  let musicIdx = 0;

  // "We Wish You a Merry Christmas" + "Jingle Bells" gentle music-box notes
  const CAROLS = [
    [392.0, 0.36], [523.25, 0.36], [523.25, 0.2], [587.33, 0.2], [523.25, 0.2], [493.88, 0.2],
    [440.0, 0.36], [440.0, 0.36], [440.0, 0.36], [587.33, 0.36], [587.33, 0.2], [659.25, 0.2],
    [587.33, 0.2], [523.25, 0.2], [493.88, 0.36], [392.0, 0.36], [392.0, 0.36], [659.25, 0.36],
    [659.25, 0.2], [698.46, 0.2], [659.25, 0.2], [587.33, 0.2], [523.25, 0.36], [440.0, 0.36],
    [392.0, 0.22], [392.0, 0.22], [440.0, 0.36], [587.33, 0.36], [493.88, 0.36], [523.25, 0.85],
    // Jingle Bells chorus
    [659.25, 0.3], [659.25, 0.3], [659.25, 0.58], [659.25, 0.3], [659.25, 0.3], [659.25, 0.58],
    [659.25, 0.3], [783.99, 0.3], [523.25, 0.42], [587.33, 0.18], [659.25, 0.85],
    [698.46, 0.3], [698.46, 0.3], [698.46, 0.42], [698.46, 0.18], [698.46, 0.3], [659.25, 0.3],
    [659.25, 0.3], [659.25, 0.3], [659.25, 0.3], [587.33, 0.3], [587.33, 0.3], [659.25, 0.3],
    [587.33, 0.52], [783.99, 0.82],
  ];

  function ensureAudio() {
    if (!audioCtx) {
      const Ctor = window.AudioContext || window.webkitAudioContext;
      if (Ctor) audioCtx = new Ctor();
    }
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
  }

  function playChime(freq, dur = 0.7, vol = 0.045) {
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const overtone = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const oGain = audioCtx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, now);
    oGain.gain.setValueAtTime(0.16, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(vol, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur * 1.45);

    osc.connect(gain);
    overtone.connect(oGain);
    oGain.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + dur * 1.5);
    overtone.stop(now + dur * 1.5);
  }

  function playMagicArpeggio() {
    ensureAudio();
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98];
    notes.forEach((f, idx) => {
      setTimeout(() => playChime(f, 0.75, 0.042), idx * 75);
    });
  }

  function stepMusic() {
    if (!musicPlaying) return;
    const [freq, dur] = CAROLS[musicIdx];
    playChime(freq, dur, 0.036);
    musicIdx = (musicIdx + 1) % CAROLS.length;
    musicTimeout = setTimeout(stepMusic, dur * 1000);
  }

  function setMusic(enabled) {
    if (enabled) ensureAudio();
    musicPlaying = enabled;
    if (btnMusic) {
      btnMusic.textContent = musicPlaying ? '🔔 Nhạc Noel' : '🔇 Nhạc Noel';
      btnMusic.classList.toggle('active', musicPlaying);
    }
    if (musicTimeout) {
      clearTimeout(musicTimeout);
      musicTimeout = null;
    }
    if (musicPlaying) {
      stepMusic();
    }
  }

  // ---------------------------------------------------------------------------
  // Renderer, Scene & Fixed Hero Camera (View cố định + subtle mouse parallax)
  // ---------------------------------------------------------------------------
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.16;
  wrap.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x09132b, 0.011);

  const camera = new THREE.PerspectiveCamera(44, window.innerWidth / window.innerHeight, 0.25, 220);
  const BASE_CAM_POS = new THREE.Vector3(0, 2.8, 19.2);
  const BASE_CAM_LOOK = new THREE.Vector3(0, 1.35, 0);
  camera.position.copy(BASE_CAM_POS);
  camera.lookAt(BASE_CAM_LOOK);

  // Subtle pointer parallax (keeps the view fixed and framed like a postcard)
  const pointerNorm = { x: 0, y: 0 };
  const smoothPointer = { x: 0, y: 0 };

  window.addEventListener('pointermove', (e) => {
    pointerNorm.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointerNorm.y = (e.clientY / window.innerHeight) * 2 - 1;
  });

  // ---------------------------------------------------------------------------
  // Procedural Glow & Snowflake Textures
  // ---------------------------------------------------------------------------
  function createRadialTex(c0, c1, c2, size = 128) {
    const cv = document.createElement('canvas');
    cv.width = size;
    cv.height = size;
    const ctx = cv.getContext('2d');
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0, c0);
    g.addColorStop(0.42, c1);
    g.addColorStop(1, c2);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
    const tex = new THREE.CanvasTexture(cv);
    tex.needsUpdate = true;
    return tex;
  }

  const warmGlowTex = createRadialTex('rgba(255,252,225,1)', 'rgba(255,205,110,0.52)', 'rgba(255,150,50,0)');
  const coolGlowTex = createRadialTex('rgba(255,255,255,1)', 'rgba(185,225,255,0.48)', 'rgba(140,200,255,0)');
  const snowTex = createRadialTex('rgba(255,255,255,0.98)', 'rgba(230,242,255,0.72)', 'rgba(210,230,255,0)', 64);

  // ---------------------------------------------------------------------------
  // Lighting — Cozy Warm Holiday Studio + Starry Night Rim
  // ---------------------------------------------------------------------------
  const hemiLight = new THREE.HemisphereLight(0x9bc2ff, 0x1b2442, 0.95);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xfff1d6, 1.35);
  keyLight.position.set(10, 18, 16);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(2048, 2048);
  keyLight.shadow.camera.near = 2;
  keyLight.shadow.camera.far = 65;
  keyLight.shadow.camera.left = -14;
  keyLight.shadow.camera.right = 14;
  keyLight.shadow.camera.top = 14;
  keyLight.shadow.camera.bottom = -14;
  keyLight.shadow.bias = -0.0005;
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x7cb8ff, 0.75);
  rimLight.position.set(-14, 10, -14);
  scene.add(rimLight);

  const treeWarmLight = new THREE.PointLight(0xffcb70, 26, 28, 1.5);
  treeWarmLight.position.set(0, 1.8, 3.8);
  scene.add(treeWarmLight);

  // ---------------------------------------------------------------------------
  // Dreamy Starry Night Backdrop & Soft Bokeh Halo
  // ---------------------------------------------------------------------------
  const bgStarCount = 900;
  const bgStarPos = new Float32Array(bgStarCount * 3);
  const bgStarCol = new Float32Array(bgStarCount * 3);
  const bgStarPalette = [
    new THREE.Color(0xffffff),
    new THREE.Color(0xffe8b0),
    new THREE.Color(0xc2e2ff),
    new THREE.Color(0xffcad4),
  ];

  for (let i = 0; i < bgStarCount; i++) {
    bgStarPos[i * 3] = (Math.random() - 0.5) * 95;
    bgStarPos[i * 3 + 1] = (Math.random() - 0.35) * 58;
    bgStarPos[i * 3 + 2] = -22 - Math.random() * 55;
    const c = bgStarPalette[Math.floor(Math.random() * bgStarPalette.length)];
    bgStarCol[i * 3] = c.r;
    bgStarCol[i * 3 + 1] = c.g;
    bgStarCol[i * 3 + 2] = c.b;
  }

  const bgStarGeo = new THREE.BufferGeometry();
  bgStarGeo.setAttribute('position', new THREE.BufferAttribute(bgStarPos, 3));
  bgStarGeo.setAttribute('color', new THREE.BufferAttribute(bgStarCol, 3));
  const bgStarMat = new THREE.PointsMaterial({
    size: 0.45,
    map: coolGlowTex,
    vertexColors: true,
    transparent: true,
    opacity: 0.88,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  scene.add(new THREE.Points(bgStarGeo, bgStarMat));

  // Soft warm winter moon in the upper-left corner of the postcard backdrop
  const moonGroup = new THREE.Group();
  moonGroup.position.set(-14.5, 10.2, -26);
  moonGroup.add(new THREE.Mesh(new THREE.SphereGeometry(2.1, 24, 24), new THREE.MeshBasicMaterial({ color: 0xfff8e2 })));
  const moonGlow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: warmGlowTex,
      color: 0xffe4a8,
      transparent: true,
      opacity: 0.48,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  moonGlow.scale.set(13, 13, 1);
  moonGroup.add(moonGlow);
  scene.add(moonGroup);

  // ---------------------------------------------------------------------------
  // Canvas Texture Painters for the 3D Christmas Greeting Card
  // ---------------------------------------------------------------------------
  function drawCornerFlourish(ctx, x, y, sx, sy, color = '#f4cf6d') {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(sx, sy);
    ctx.strokeStyle = color;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, 62);
    ctx.quadraticCurveTo(0, 0, 62, 0);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(22, 22, 7, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.restore();
  }

  function createFrontCoverTexture() {
    const cv = document.createElement('canvas');
    cv.width = 768;
    cv.height = 1024;
    const ctx = cv.getContext('2d');

    // Deep velvet crimson gradient
    const bg = ctx.createLinearGradient(0, 0, 768, 1024);
    bg.addColorStop(0, '#9c1226');
    bg.addColorStop(0.5, '#7a0c1d');
    bg.addColorStop(1, '#520713');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 768, 1024);

    // Subtle festive snow dots
    ctx.fillStyle = 'rgba(255, 240, 195, 0.22)';
    for (let i = 0; i < 95; i++) {
      const r = 1.5 + Math.random() * 3.5;
      ctx.beginPath();
      ctx.arc(Math.random() * 768, Math.random() * 1024, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Ornate double golden frame
    ctx.strokeStyle = '#f5d06c';
    ctx.lineWidth = 8;
    ctx.strokeRect(36, 36, 696, 952);
    ctx.lineWidth = 2.5;
    ctx.strokeRect(54, 54, 660, 916);

    drawCornerFlourish(ctx, 64, 64, 1, 1);
    drawCornerFlourish(ctx, 704, 64, -1, 1);
    drawCornerFlourish(ctx, 64, 960, 1, -1);
    drawCornerFlourish(ctx, 704, 960, -1, -1);

    // Golden stylized Christmas tree emblem in center
    ctx.save();
    ctx.translate(384, 410);
    const goldGrad = ctx.createLinearGradient(0, -210, 0, 180);
    goldGrad.addColorStop(0, '#fff4bf');
    goldGrad.addColorStop(0.5, '#f2c14e');
    goldGrad.addColorStop(1, '#c88d22');
    ctx.fillStyle = goldGrad;

    // 4 stylized tiers
    const tiers = [
      { y: -155, w: 72, h: 95 },
      { y: -85, w: 118, h: 110 },
      { y: -5, w: 162, h: 120 },
      { y: 80, w: 205, h: 125 },
    ];
    for (const t of tiers) {
      ctx.beginPath();
      ctx.moveTo(0, t.y);
      ctx.lineTo(-t.w, t.y + t.h);
      ctx.quadraticCurveTo(0, t.y + t.h - 22, t.w, t.y + t.h);
      ctx.closePath();
      ctx.fill();
    }
    // Trunk
    ctx.fillRect(-20, 195, 40, 48);

    // Top star
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? 34 : 14;
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      const px = Math.cos(a) * r;
      const py = -182 + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fillStyle = '#fff6cc';
    ctx.fill();
    ctx.restore();

    // Festive title typography
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffe9a8';
    ctx.font = 'italic 700 66px Georgia, "Times New Roman", serif';
    ctx.fillText('Merry Christmas', 384, 755);

    ctx.fillStyle = '#f5cf6e';
    ctx.font = '600 32px "Segoe UI", sans-serif';
    ctx.fillText('★  2 0 2 6  ★', 384, 822);

    const tex = new THREE.CanvasTexture(cv);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }

  function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight) {
    const words = text.split(/\s+/);
    let line = '';
    let curY = y;
    for (let i = 0; i < words.length; i++) {
      const test = line ? `${line} ${words[i]}` : words[i];
      if (ctx.measureText(test).width > maxWidth && line) {
        ctx.fillText(line, x, curY);
        line = words[i];
        curY += lineHeight;
      } else {
        line = test;
      }
    }
    if (line) ctx.fillText(line, x, curY);
    return curY;
  }

  // ---------------------------------------------------------------------------
  // Recipient Photo Manager (Supports 1 or Multiple Photos: File Upload, Drag-Drop, URL, ./photo.jpg)
  // Used in BOTH (1) Inside-Left Card Page & (2) 6 Hanging 3D Photo Ornaments on the Tree
  // ---------------------------------------------------------------------------
  const photoEntries = []; // { id, src, shareableUrl, canvas, texture, dataUrl, isDefault }
  const hangingPhotoOrnaments = [];
  const hangingPhotoHitMeshes = [];
  let hoveredPhotoSlot = -1;
  let currentLightboxIdx = 0;

  function drawImageCover(ctx, img, dx, dy, dw, dh) {
    const iw = img.naturalWidth || img.width || 1;
    const ih = img.naturalHeight || img.height || 1;
    const scale = Math.max(dw / iw, dh / ih);
    const sw = dw / scale;
    const sh = dh / scale;
    const sx = (iw - sw) * 0.5;
    const sy = (ih - sh) * 0.5;
    ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
  }

  function createDefaultKeepsakeCanvas(variant = 0) {
    const cv = document.createElement('canvas');
    cv.width = 512;
    cv.height = 512;
    const ctx = cv.getContext('2d');

    const palettes = [
      ['#1b2d5a', '#4a1c40', '#ffd97d'],
      ['#123542', '#265c4b', '#ffe399'],
      ['#3b1838', '#7d1e3b', '#ffcf70'],
    ];
    const [cTop, cBot, accent] = palettes[variant % palettes.length];
    const grad = ctx.createLinearGradient(0, 0, 512, 512);
    grad.addColorStop(0, cTop);
    grad.addColorStop(1, cBot);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);

    // Soft glowing bokeh circles
    for (let i = 0; i < 24; i++) {
      ctx.fillStyle = `rgba(255, 240, 190, ${0.08 + (i % 4) * 0.05})`;
      ctx.beginPath();
      ctx.arc(((i * 97) % 460) + 26, ((i * 131) % 440) + 30, 8 + (i % 5) * 9, 0, Math.PI * 2);
      ctx.fill();
    }

    // Center glowing festive snow-globe emblem
    ctx.save();
    ctx.translate(256, 225);
    ctx.fillStyle = 'rgba(255, 250, 235, 0.14)';
    ctx.beginPath();
    ctx.arc(0, 0, 132, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 4;
    ctx.stroke();

    // Cute cozy illustrated snowman / heart / tree depending on variant
    if (variant % 3 === 0) {
      // Smiling festive snowman
      ctx.fillStyle = '#f8fbff';
      ctx.beginPath();
      ctx.arc(0, 58, 52, 0, Math.PI * 2);
      ctx.arc(0, -18, 36, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#d62839';
      ctx.fillRect(-34, 8, 68, 14);
      ctx.fillRect(14, 14, 14, 34);
      ctx.fillStyle = '#1d1f26';
      ctx.beginPath();
      ctx.arc(-12, -24, 4.5, 0, Math.PI * 2);
      ctx.arc(12, -24, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ff7b29';
      ctx.beginPath();
      ctx.moveTo(0, -16);
      ctx.lineTo(26, -10);
      ctx.lineTo(0, -6);
      ctx.closePath();
      ctx.fill();
      // Santa hat
      ctx.fillStyle = '#d62839';
      ctx.beginPath();
      ctx.moveTo(-28, -46);
      ctx.lineTo(28, -46);
      ctx.lineTo(6, -102);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(8, -104, 10, 0, Math.PI * 2);
      ctx.fill();
    } else if (variant % 3 === 1) {
      // Glowing festive heart & golden star
      ctx.fillStyle = '#e63946';
      ctx.beginPath();
      ctx.moveTo(0, 72);
      ctx.bezierCurveTo(-95, 10, -88, -72, 0, -24);
      ctx.bezierCurveTo(88, -72, 95, 10, 0, 72);
      ctx.fill();
      ctx.strokeStyle = '#ffe399';
      ctx.lineWidth = 4;
      ctx.stroke();
    } else {
      // Golden pine tree silhouette
      ctx.fillStyle = '#258a60';
      ctx.beginPath();
      ctx.moveTo(0, -85);
      ctx.lineTo(-74, 58);
      ctx.lineTo(74, 58);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#ffd166';
      ctx.beginPath();
      ctx.arc(0, -90, 14, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#fff3cf';
    ctx.font = 'italic 700 30px Georgia, serif';
    ctx.fillText('Merry Christmas', 256, 422);
    ctx.fillStyle = 'rgba(255, 240, 200, 0.78)';
    ctx.font = '500 20px "Segoe UI", sans-serif';
    ctx.fillText('✨ Thêm ảnh người nhận ✨', 256, 462);

    return cv;
  }

  function makePhotoEntryFromCanvas(cv, src, shareableUrl = null, isDefault = false) {
    const tex = new THREE.CanvasTexture(cv);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return {
      id: `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      src,
      shareableUrl,
      canvas: cv,
      texture: tex,
      dataUrl: cv.toDataURL('image/jpeg', 0.9),
      isDefault,
    };
  }

  // Seed 3 charming default keepsake frames until the user adds recipient photo(s)
  for (let i = 0; i < 3; i++) {
    const defCv = createDefaultKeepsakeCanvas(i);
    photoEntries.push(makePhotoEntryFromCanvas(defCv, '', null, true));
  }

  function getActivePhotos() {
    const custom = photoEntries.filter((p) => !p.isDefault);
    return custom.length > 0 ? custom : photoEntries;
  }

  function syncPhotoTexturesToScene() {
    renderInsideLeftTexture();
    const active = getActivePhotos();
    hangingPhotoOrnaments.forEach((orn, idx) => {
      const entry = active[idx % active.length];
      orn.photoMat.map = entry.texture;
      orn.photoMat.emissiveMap = entry.texture;
      orn.photoMat.needsUpdate = true;
      orn.entryIndex = idx % active.length;
    });
    renderModalPhotoPreview();
  }

  function loadPhotoFromSrc(src, shareableUrl = null, autoPush = true) {
    return new Promise((resolve) => {
      const encodedSrc = src.startsWith('data:') ? src : encodeURI(src);
      const img = new Image();
      if (encodedSrc.startsWith('http://') || encodedSrc.startsWith('https://')) {
        img.crossOrigin = 'anonymous';
      }
      img.onload = () => {
        try {
          const cv = document.createElement('canvas');
          cv.width = 512;
          cv.height = 512;
          const ctx = cv.getContext('2d');
          drawImageCover(ctx, img, 0, 0, 512, 512);
          let safeDataUrl = encodedSrc;
          try {
            safeDataUrl = cv.toDataURL('image/jpeg', 0.88);
          } catch {
            // Keep encodedSrc if opened via file://
          }
          const tex = new THREE.CanvasTexture(cv);
          tex.colorSpace = THREE.SRGBColorSpace;
          tex.needsUpdate = true;
          const entry = {
            id: `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
            src: encodedSrc,
            shareableUrl,
            canvas: cv,
            texture: tex,
            dataUrl: encodedSrc.startsWith('data:') ? safeDataUrl : encodedSrc,
            isDefault: false,
          };
          if (autoPush) photoEntries.push(entry);
          resolve(entry);
        } catch {
          resolve(null);
        }
      };
      img.onerror = () => resolve(null);
      img.src = encodedSrc;
    });
  }

  async function addPhotosFromFiles(fileList) {
    const files = Array.from(fileList || []).filter((f) => f.type.startsWith('image/')).slice(0, 6);
    if (files.length === 0) return;

    let added = 0;
    for (const file of files) {
      const dataUrl = await new Promise((res) => {
        const reader = new FileReader();
        reader.onload = () => res(reader.result);
        reader.onerror = () => res(null);
        reader.readAsDataURL(file);
      });
      if (dataUrl) {
        const entry = await loadPhotoFromSrc(dataUrl, null);
        if (entry) added++;
      }
    }
    if (added > 0) {
      syncPhotoTexturesToScene();
      showToast(`📷 Đã gắn ${added} ảnh lên thiệp & cây thông 3D!`);
    }
  }

  function renderModalPhotoPreview() {
    if (!photoPreviewStrip) return;
    const custom = photoEntries.filter((p) => !p.isDefault);
    photoPreviewStrip.innerHTML = '';
    custom.forEach((entry) => {
      const box = document.createElement('div');
      box.className = 'photo-thumb';
      const img = document.createElement('img');
      img.src = entry.dataUrl;
      img.alt = 'Ảnh người nhận';
      const del = document.createElement('button');
      del.type = 'button';
      del.textContent = '×';
      del.title = 'Xóa ảnh này';
      del.addEventListener('click', () => {
        const idx = photoEntries.indexOf(entry);
        if (idx >= 0) {
          entry.texture.dispose();
          photoEntries.splice(idx, 1);
          syncPhotoTexturesToScene();
        }
      });
      box.append(img, del);
      photoPreviewStrip.appendChild(box);
    });
  }

  function openPhotoLightbox(photoIndex) {
    const active = getActivePhotos();
    if (active.length === 0) return;
    currentLightboxIdx = ((photoIndex % active.length) + active.length) % active.length;
    const entry = active[currentLightboxIdx];

    lightboxImg.src = entry.src || entry.dataUrl;
    if (lightboxTo) lightboxTo.textContent = '';
    if (lightboxMsg) lightboxMsg.textContent = active.length > 1 ? `${currentLightboxIdx + 1} / ${active.length}` : '';

    const multi = active.length > 1;
    btnLightboxPrev.classList.toggle('hidden', !multi);
    btnLightboxNext.classList.toggle('hidden', !multi);

    photoLightbox.classList.add('open');
    photoLightbox.setAttribute('aria-hidden', 'false');
  }

  function closePhotoLightbox() {
    photoLightbox.classList.remove('open');
    photoLightbox.setAttribute('aria-hidden', 'true');
  }

  const insideLeftCanvas = document.createElement('canvas');
  insideLeftCanvas.width = 768;
  insideLeftCanvas.height = 1024;
  const insideLeftTex = new THREE.CanvasTexture(insideLeftCanvas);
  insideLeftTex.colorSpace = THREE.SRGBColorSpace;

  // Helper to draw a golden-trimmed Polaroid photo on the inside-left card page
  function drawCardPolaroid(ctx, photoEntry, cx, cy, fw, fh, rot, withHolly = false) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);

    ctx.shadowColor = 'rgba(42, 24, 12, 0.28)';
    ctx.shadowBlur = 22;
    ctx.shadowOffsetX = 4;
    ctx.shadowOffsetY = 10;

    ctx.fillStyle = '#fffefb';
    ctx.fillRect(-fw / 2, -fh / 2, fw, fh);

    ctx.shadowColor = 'transparent';
    ctx.strokeStyle = '#d8ae4e';
    ctx.lineWidth = 4;
    ctx.strokeRect(-fw / 2, -fh / 2, fw, fh);

    const pad = Math.round(fw * 0.068);
    const imgSize = fw - pad * 2;
    const imgX = -imgSize / 2;
    const imgY = -fh / 2 + pad;
    if (photoEntry && photoEntry.canvas) {
      ctx.drawImage(photoEntry.canvas, imgX, imgY, imgSize, imgSize);
    }
    ctx.strokeStyle = 'rgba(200, 155, 60, 0.65)';
    ctx.lineWidth = 2;
    ctx.strokeRect(imgX, imgY, imgSize, imgSize);

    if (withHolly) {
      ctx.fillStyle = '#1f6f43';
      ctx.beginPath();
      ctx.ellipse(-24, -fh / 2 + 2, 24, 11, -0.35, 0, Math.PI * 2);
      ctx.ellipse(24, -fh / 2 + 2, 24, 11, 0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#d62828';
      ctx.beginPath();
      ctx.arc(0, -fh / 2 + 3, 11, 0, Math.PI * 2);
      ctx.arc(-11, -fh / 2 + 12, 7.5, 0, Math.PI * 2);
      ctx.arc(11, -fh / 2 + 12, 7.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // (1) Inside-Left Card Page — Pure Photo Collage Showcase (No Greeting Wish Text)
  function renderInsideLeftTexture() {
    const ctx = insideLeftCanvas.getContext('2d');
    const bg = ctx.createLinearGradient(0, 0, 768, 1024);
    bg.addColorStop(0, '#fffaf0');
    bg.addColorStop(1, '#f4e6ca');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 768, 1024);

    // Subtle decorative frame
    ctx.strokeStyle = '#c89b3c';
    ctx.lineWidth = 6;
    ctx.strokeRect(38, 38, 692, 948);
    ctx.strokeStyle = 'rgba(178, 34, 52, 0.35)';
    ctx.lineWidth = 2;
    ctx.strokeRect(54, 54, 660, 916);

    drawCornerFlourish(ctx, 62, 62, 1, 1, '#c89b3c');
    drawCornerFlourish(ctx, 706, 62, -1, 1, '#c89b3c');
    drawCornerFlourish(ctx, 62, 962, 1, -1, '#c89b3c');
    drawCornerFlourish(ctx, 706, 962, -1, -1, '#c89b3c');

    // Subtle festive gold snowflake dots
    ctx.fillStyle = 'rgba(200, 155, 60, 0.28)';
    for (let i = 0; i < 28; i++) {
      ctx.beginPath();
      ctx.arc(90 + ((i * 113) % 588), 90 + ((i * 179) % 844), 3 + (i % 4), 0, Math.PI * 2);
      ctx.fill();
    }

    const activePhotos = getActivePhotos();
    if (activePhotos.length >= 3) {
      // Three-photo Polaroid collage filling the inside-left page beautifully
      drawCardPolaroid(ctx, activePhotos[1], 238, 725, 256, 290, -0.11, false);
      drawCardPolaroid(ctx, activePhotos[2], 530, 718, 256, 290, 0.1, false);
      drawCardPolaroid(ctx, activePhotos[0], 384, 345, 396, 444, -0.03, true);
    } else {
      drawCardPolaroid(ctx, activePhotos[0], 384, 512, 460, 520, -0.03, true);
    }

    insideLeftTex.needsUpdate = true;
  }
  renderInsideLeftTexture();

  function createInsideRightTexture() {
    const cv = document.createElement('canvas');
    cv.width = 768;
    cv.height = 1024;
    const ctx = cv.getContext('2d');

    // Deep starry night interior backdrop for the 3D pop-up tree
    const bg = ctx.createLinearGradient(0, 0, 0, 1024);
    bg.addColorStop(0, '#0f1f44');
    bg.addColorStop(0.7, '#1d3666');
    bg.addColorStop(1, '#dce9fa');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 768, 1024);

    // Snowy hill at bottom of inside right card
    ctx.fillStyle = '#eef5ff';
    ctx.beginPath();
    ctx.moveTo(0, 820);
    ctx.quadraticCurveTo(384, 725, 768, 820);
    ctx.lineTo(768, 1024);
    ctx.lineTo(0, 1024);
    ctx.closePath();
    ctx.fill();

    // Golden stars inside card sky
    ctx.fillStyle = 'rgba(255, 238, 175, 0.78)';
    for (let i = 0; i < 65; i++) {
      ctx.beginPath();
      ctx.arc(60 + Math.random() * 648, 60 + Math.random() * 640, 1.5 + Math.random() * 3, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.strokeStyle = '#f4cf6d';
    ctx.lineWidth = 6;
    ctx.strokeRect(36, 36, 696, 952);

    const tex = new THREE.CanvasTexture(cv);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }

  // ---------------------------------------------------------------------------
  // 3D Hinged Pop-Up Greeting Card Assembly
  // ---------------------------------------------------------------------------
  const CARD_W = 5.2;
  const CARD_H = 6.95;
  const CARD_T = 0.08;

  const cardRoot = new THREE.Group();
  // Spine is at local x = 0; when closed, shift cardRoot.x = -CARD_W/2 so cover is centered at x = 0
  cardRoot.position.set(-CARD_W * 0.5, 1.65, 2.2);
  scene.add(cardRoot);

  const frontCoverTex = createFrontCoverTexture();
  const insideRightTex = createInsideRightTexture();

  const cardEdgeMat = new THREE.MeshStandardMaterial({ color: 0xe8c474, roughness: 0.45, metalness: 0.35, transparent: true });
  const frontCoverMat = new THREE.MeshStandardMaterial({ map: frontCoverTex, roughness: 0.42, metalness: 0.12, transparent: true });
  const insideLeftMat = new THREE.MeshStandardMaterial({ map: insideLeftTex, roughness: 0.62, transparent: true });
  const insideRightMat = new THREE.MeshStandardMaterial({ map: insideRightTex, roughness: 0.52, transparent: true });
  const backCoverMat = new THREE.MeshStandardMaterial({ color: 0x6f0b1a, roughness: 0.5, transparent: true });

  const cardMaterialsToFade = [cardEdgeMat, frontCoverMat, insideLeftMat, insideRightMat, backCoverMat];

  // Right / Base Card Panel (local x ∈ [0, CARD_W])
  const rightPanelMats = [
    cardEdgeMat, // +x
    cardEdgeMat, // -x
    cardEdgeMat, // +y
    cardEdgeMat, // -y
    insideRightMat, // +z (inside right)
    backCoverMat, // -z (back outside)
  ];
  const rightPanel = new THREE.Mesh(new THREE.BoxGeometry(CARD_W, CARD_H, CARD_T), rightPanelMats);
  rightPanel.position.set(CARD_W * 0.5, 0, -CARD_T * 0.5);
  rightPanel.castShadow = true;
  rightPanel.receiveShadow = true;
  cardRoot.add(rightPanel);

  // Left / Front Cover hinged cleanly along spine (local x = 0)
  const coverHinge = new THREE.Group();
  coverHinge.position.set(0, 0, 0);
  cardRoot.add(coverHinge);

  const frontPanelMats = [
    cardEdgeMat,
    cardEdgeMat,
    cardEdgeMat,
    cardEdgeMat,
    frontCoverMat, // +z (front cover)
    insideLeftMat, // -z (inside left page, visible once opened!)
  ];
  const frontPanel = new THREE.Mesh(new THREE.BoxGeometry(CARD_W, CARD_H, CARD_T), frontPanelMats);
  frontPanel.position.set(CARD_W * 0.5, 0, CARD_T * 0.5);
  frontPanel.castShadow = true;
  coverHinge.add(frontPanel);

  // Tactile Gold Ribbon & Wax Seal on Front Cover (fades on open)
  const waxSealMat = new THREE.MeshStandardMaterial({
    color: 0xffd15c,
    metalness: 0.72,
    roughness: 0.25,
    emissive: 0x704800,
    emissiveIntensity: 0.35,
    transparent: true,
  });
  const sealGroup = new THREE.Group();
  sealGroup.position.set(CARD_W - 0.55, 0, CARD_T + 0.05);
  const sealDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.45, 0.08, 18), waxSealMat);
  sealDisc.rotation.x = Math.PI / 2;
  sealGroup.add(sealDisc);
  const sealStar = new THREE.Mesh(new THREE.OctahedronGeometry(0.22, 0), waxSealMat);
  sealStar.position.z = 0.06;
  sealGroup.add(sealStar);
  coverHinge.add(sealGroup);
  cardMaterialsToFade.push(waxSealMat);

  // Small snowy pop-up ledge inside the right page of the card
  const miniPadMat = new THREE.MeshStandardMaterial({ color: 0xf0f7ff, roughness: 0.78, transparent: true });
  const miniCardPad = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.6, 0.22, 24), miniPadMat);
  miniCardPad.position.set(CARD_W * 0.5, -1.75, 0.95);
  miniCardPad.scale.set(0.001, 0.001, 0.001);
  cardRoot.add(miniCardPad);
  cardMaterialsToFade.push(miniPadMat);

  // ---------------------------------------------------------------------------
  // Ultra-Detailed Giant Centerpiece Christmas Tree (8 Tầng Cành, Siêu Chi Tiết!)
  // ---------------------------------------------------------------------------
  function createRichBoughGeo(radius, height, lobes, droop, twist, isSnow) {
    const geo = new THREE.ConeGeometry(radius, height, lobes * 2, isSnow ? 2 : 3, false);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      let vx = pos.getX(i);
      let vy = pos.getY(i);
      let vz = pos.getZ(i);
      const hNorm = (vy + height * 0.5) / height;
      const rHoriz = Math.hypot(vx, vz);
      if (rHoriz > 0.001 && hNorm < 0.94) {
        const ang = Math.atan2(vz, vx);
        const lobe = Math.cos(ang * lobes);
        const w = Math.pow(1 - hNorm, 1.15);
        const rScale = 1 + lobe * (isSnow ? 0.24 : 0.34) * w;
        const jitter = 1 + Math.sin(ang * (lobes + 3)) * 0.055 * w;
        vx *= rScale * jitter;
        vz *= rScale * jitter;
        vy -= (lobe > 0 ? lobe : lobe * 0.22) * droop * w;
        pos.setXYZ(i, vx, vy, vz);
      }
    }
    if (twist !== 0) geo.rotateY(twist);
    geo.computeVertexNormals();
    return geo;
  }

  const treeStage = new THREE.Group(); // Holds the centerpiece tree (moves from inside card -> center!)
  scene.add(treeStage);

  const heroTree = new THREE.Group();
  treeStage.add(heroTree);

  // Fairy light channels (with 3 selectable light modes!)
  const LIGHT_MODES = [
    { name: '💡 Đèn: Đa sắc', id: 'multicolor' },
    { name: '💡 Đèn: Cầu vồng', id: 'rainbow' },
    { name: '💡 Đèn: Vàng ấm', id: 'warmgold' },
  ];
  let lightModeIdx = 0;

  const bulbChannels = [];
  const multiColors = [0xff4066, 0xffd166, 0x3ecfff, 0x62ed85, 0xff9b26, 0xd874ff];
  for (let i = 0; i < 18; i++) {
    const hex = multiColors[i % multiColors.length];
    const mat = new THREE.MeshStandardMaterial({
      color: hex,
      emissive: hex,
      emissiveIntensity: 2.0,
      roughness: 0.18,
    });
    bulbChannels.push({ mat, baseHex: hex, idx: i });
  }

  // Materials for the giant centerpiece tree
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x4d2e1b, roughness: 0.92, flatShading: true });
  const pineMats = [
    new THREE.MeshStandardMaterial({ color: 0x114532, roughness: 0.84, flatShading: true }),
    new THREE.MeshStandardMaterial({ color: 0x185c42, roughness: 0.82, flatShading: true }),
    new THREE.MeshStandardMaterial({ color: 0x207050, roughness: 0.8, flatShading: true }),
  ];
  const snowFrostMat = new THREE.MeshStandardMaterial({ color: 0xf2f8ff, roughness: 0.74, flatShading: true });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xffd25a,
    metalness: 0.84,
    roughness: 0.18,
    emissive: 0x6b4700,
    emissiveIntensity: 0.25,
  });
  const pearlMat = new THREE.MeshStandardMaterial({ color: 0xfff8eb, metalness: 0.35, roughness: 0.22 });
  const velvetRedMat = new THREE.MeshStandardMaterial({ color: 0xd90429, roughness: 0.42 });
  const candyWhiteMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.32 });
  const gingerMat = new THREE.MeshStandardMaterial({ color: 0xc97b36, roughness: 0.75 });
  const crystalMat = new THREE.MeshStandardMaterial({
    color: 0xd9f3ff,
    emissive: 0x80d4ff,
    emissiveIntensity: 0.55,
    metalness: 0.5,
    roughness: 0.12,
  });

  // Trunk & decorative red-gold tree skirt collar
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.58, 2.2, 10), trunkMat);
  trunk.position.y = 1.1;
  trunk.castShadow = true;
  heroTree.add(trunk);

  const treeSkirt = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 2.55, 0.32, 24), velvetRedMat);
  treeSkirt.position.y = 0.16;
  treeSkirt.receiveShadow = true;
  heroTree.add(treeSkirt);

  const skirtRim = new THREE.Mesh(new THREE.TorusGeometry(2.52, 0.08, 8, 32), goldMat);
  skirtRim.rotation.x = Math.PI / 2;
  skirtRim.position.y = 0.08;
  heroTree.add(skirtRim);

  // 8 lush overlapping bough tiers + snow-frosted bough caps
  const heroTiers = [
    { r: 3.55, h: 2.35, y: 2.05, lobes: 14, droop: 0.42, twist: 0.0 },
    { r: 3.15, h: 2.25, y: 3.22, lobes: 13, droop: 0.38, twist: 0.24 },
    { r: 2.75, h: 2.15, y: 4.35, lobes: 12, droop: 0.35, twist: 0.51 },
    { r: 2.32, h: 2.05, y: 5.42, lobes: 11, droop: 0.31, twist: 0.15 },
    { r: 1.9, h: 1.92, y: 6.45, lobes: 10, droop: 0.27, twist: 0.44 },
    { r: 1.48, h: 1.8, y: 7.42, lobes: 9, droop: 0.23, twist: 0.78 },
    { r: 1.06, h: 1.65, y: 8.32, lobes: 8, droop: 0.18, twist: 0.22 },
    { r: 0.64, h: 1.5, y: 9.18, lobes: 7, droop: 0.14, twist: 0.6 },
  ];

  heroTiers.forEach((t, idx) => {
    const bGeo = createRichBoughGeo(t.r, t.h, t.lobes, t.droop, t.twist, false);
    const bMesh = new THREE.Mesh(bGeo, pineMats[idx % pineMats.length]);
    bMesh.position.y = t.y;
    bMesh.castShadow = true;
    bMesh.receiveShadow = true;
    heroTree.add(bMesh);

    const sGeo = createRichBoughGeo(t.r * 0.87, t.h * 0.36, t.lobes, t.droop * 0.55, t.twist, true);
    const sMesh = new THREE.Mesh(sGeo, snowFrostMat);
    sMesh.position.y = t.y + t.h * 0.34;
    sMesh.receiveShadow = true;
    heroTree.add(sMesh);
  });

  // Helper to compute outer surface radius at any height y on the 8-tier tree
  function getTreeSurfaceRadius(py) {
    const t = THREE.MathUtils.clamp((py - 1.1) / 8.5, 0, 1);
    return THREE.MathUtils.lerp(3.52, 0.38, t);
  }

  // 1) Golden Spiral Ribbon Garland
  const goldRibbonPts = [];
  for (let i = 0; i <= 96; i++) {
    const t = i / 96;
    const ang = t * Math.PI * 2 * 6.2;
    const py = 1.35 + t * 8.1;
    const rad = getTreeSurfaceRadius(py) + 0.06 + Math.sin(t * 38) * 0.07;
    goldRibbonPts.push(new THREE.Vector3(Math.cos(ang) * rad, py, Math.sin(ang) * rad));
  }
  const goldRibbon = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(goldRibbonPts), 140, 0.062, 6, false),
    goldMat
  );
  heroTree.add(goldRibbon);

  // 2) Delicate Pearl Bead Garland (counter-spiralling!)
  const pearlGeo = new THREE.SphereGeometry(0.068, 7, 7);
  for (let i = 0; i < 95; i++) {
    const t = i / 94;
    const ang = -t * Math.PI * 2 * 5.0 + 1.1;
    const py = 1.55 + t * 7.8;
    const rad = getTreeSurfaceRadius(py) + 0.09;
    const bead = new THREE.Mesh(pearlGeo, pearlMat);
    bead.position.set(Math.cos(ang) * rad, py, Math.sin(ang) * rad);
    heroTree.add(bead);
  }

  // 3) 96 Twinkling Fairy Light Bulbs + Soft Additive Glow Sprites
  const bulbGeo = new THREE.SphereGeometry(0.115, 8, 8);
  const bulbGlowSprites = [];
  for (let i = 0; i < 96; i++) {
    const t = i / 95;
    const ang = t * Math.PI * 2 * 8.5 + 0.4;
    const py = 1.25 + t * 8.35;
    const rad = getTreeSurfaceRadius(py) + 0.14;
    const ch = bulbChannels[i % bulbChannels.length];
    const bulb = new THREE.Mesh(bulbGeo, ch.mat);
    bulb.position.set(Math.cos(ang) * rad, py, Math.sin(ang) * rad);
    heroTree.add(bulb);

    if (i % 3 === 0) {
      const spMat = new THREE.SpriteMaterial({
        map: warmGlowTex,
        color: ch.baseHex,
        transparent: true,
        opacity: 0.62,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const sp = new THREE.Sprite(spMat);
      sp.position.copy(bulb.position);
      sp.scale.set(0.95, 0.95, 1);
      heroTree.add(sp);
      bulbGlowSprites.push({ mat: spMat, ch });
    }
  }

  // 4) 60 Glossy Metallic Baubles (Quả châu bóng nhiều cỡ + móc vàng)
  const baublePalette = [0xe01e37, 0xffd152, 0x2679e8, 0x18b087, 0xf0f6ff, 0xe84894, 0xff7f2a];
  const baubleMats = baublePalette.map(
    (hex) =>
      new THREE.MeshStandardMaterial({
        color: hex,
        metalness: 0.82,
        roughness: 0.14,
        emissive: hex,
        emissiveIntensity: 0.15,
      })
  );
  const baubleGeo = new THREE.SphereGeometry(1, 14, 12);
  const baubleCapGeo = new THREE.CylinderGeometry(0.28, 0.34, 0.35, 8);

  for (let i = 0; i < 60; i++) {
    const t = (i + 0.35) / 60;
    const ang = i * 2.399963; // Golden angle
    const py = 1.45 + t * 7.8;
    const rad = getTreeSurfaceRadius(py) + 0.1;
    const bSize = THREE.MathUtils.lerp(0.26, 0.15, t) * (0.85 + (i % 3) * 0.14);

    const bx = Math.cos(ang) * rad;
    const bz = Math.sin(ang) * rad;

    const bMesh = new THREE.Mesh(baubleGeo, baubleMats[i % baubleMats.length]);
    bMesh.scale.setScalar(bSize);
    bMesh.position.set(bx, py, bz);
    heroTree.add(bMesh);

    const cap = new THREE.Mesh(baubleCapGeo, goldMat);
    cap.scale.setScalar(bSize);
    cap.position.set(bx, py + bSize * 1.02, bz);
    heroTree.add(cap);
  }

  // 5) Handcrafted Ornaments: Candy Canes, Golden Bells, Velvet Bows, Crystal Snowflakes & Gingerbread Stars
  const caneCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, -0.32, 0),
    new THREE.Vector3(0, 0.16, 0),
    new THREE.Vector3(0.1, 0.3, 0),
    new THREE.Vector3(0.22, 0.22, 0),
  ]);
  const caneGeo = new THREE.TubeGeometry(caneCurve, 12, 0.052, 6, false);
  const bellGeo = new THREE.ConeGeometry(0.18, 0.28, 10);
  const bowLoopGeo = new THREE.TorusGeometry(0.14, 0.048, 6, 12);
  const bowTailGeo = new THREE.BoxGeometry(0.06, 0.28, 0.02);

  for (let i = 0; i < 36; i++) {
    const t = (i + 0.5) / 36;
    const ang = i * 1.82 + 0.7;
    const py = 1.65 + t * 7.35;
    const rad = getTreeSurfaceRadius(py) + 0.16;
    const ox = Math.cos(ang) * rad;
    const oz = Math.sin(ang) * rad;
    const outwardRotY = Math.atan2(ox, oz);

    const kind = i % 5;
    if (kind === 0) {
      // Candy cane with white accent ring
      const caneGroup = new THREE.Group();
      caneGroup.position.set(ox, py, oz);
      caneGroup.rotation.y = outwardRotY + 0.5;
      caneGroup.rotation.z = 0.22;
      caneGroup.add(new THREE.Mesh(caneGeo, velvetRedMat));
      const stripe = new THREE.Mesh(new THREE.TorusGeometry(0.058, 0.02, 5, 10), candyWhiteMat);
      stripe.rotation.x = Math.PI / 2;
      caneGroup.add(stripe);
      heroTree.add(caneGroup);
    } else if (kind === 1) {
      // Golden Christmas Bell
      const bellGroup = new THREE.Group();
      bellGroup.position.set(ox, py, oz);
      bellGroup.rotation.z = 0.16;
      bellGroup.add(new THREE.Mesh(bellGeo, goldMat));
      const clapper = new THREE.Mesh(new THREE.SphereGeometry(0.06, 6, 6), goldMat);
      clapper.position.y = -0.15;
      bellGroup.add(clapper);
      heroTree.add(bellGroup);
    } else if (kind === 2) {
      // Red Velvet Bow with trailing ribbons
      const bow = new THREE.Group();
      bow.position.set(ox, py, oz);
      bow.rotation.y = outwardRotY;
      const l1 = new THREE.Mesh(bowLoopGeo, velvetRedMat);
      l1.position.x = -0.11;
      const l2 = new THREE.Mesh(bowLoopGeo, velvetRedMat);
      l2.position.x = 0.11;
      const t1 = new THREE.Mesh(bowTailGeo, velvetRedMat);
      t1.position.set(-0.07, -0.18, 0);
      t1.rotation.z = -0.22;
      const t2 = new THREE.Mesh(bowTailGeo, velvetRedMat);
      t2.position.set(0.07, -0.18, 0);
      t2.rotation.z = 0.22;
      bow.add(l1, l2, t1, t2);
      heroTree.add(bow);
    } else if (kind === 3) {
      // Glowing Crystal Snowflake Charm
      const flake = new THREE.Group();
      flake.position.set(ox, py, oz);
      flake.rotation.y = outwardRotY;
      for (let a = 0; a < 3; a++) {
        const bar = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.045, 0.045), crystalMat);
        bar.rotation.z = (a * Math.PI) / 3;
        flake.add(bar);
      }
      heroTree.add(flake);
    } else {
      // Cute Gingerbread Star Cookie
      const cookie = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.06, 5), gingerMat);
      cookie.rotation.x = Math.PI / 2;
      cookie.position.set(ox, py, oz);
      cookie.rotation.z = outwardRotY;
      heroTree.add(cookie);
    }
  }

  // 6) (2) 10 Hanging 3D Polaroid Photo Ornaments on the Giant Tree (Clickable to Zoom!)
  const photoFrameWhiteMat = new THREE.MeshStandardMaterial({ color: 0xfffcf5, roughness: 0.42 });
  const photoFrameBackMat = new THREE.MeshStandardMaterial({ color: 0x8f1426, roughness: 0.55 });
  const photoPlaneGeo = new THREE.PlaneGeometry(0.76, 0.76);
  const polaroidBoardGeo = new THREE.BoxGeometry(0.88, 1.06, 0.055);
  const polaroidGoldBezelGeo = new THREE.BoxGeometry(0.93, 1.11, 0.036);
  const photoHookGeo = new THREE.TorusGeometry(0.08, 0.022, 6, 12);

  const photoOrnamentSlots = [
    { py: 2.55, ang: 0.1, tiltZ: -0.07 },
    { py: 2.85, ang: 1.65, tiltZ: 0.07 },
    { py: 2.65, ang: 3.2, tiltZ: -0.06 },
    { py: 2.9, ang: 4.78, tiltZ: 0.08 },
    { py: 4.35, ang: 0.88, tiltZ: 0.07 },
    { py: 4.6, ang: 2.42, tiltZ: -0.07 },
    { py: 4.4, ang: 3.98, tiltZ: 0.06 },
    { py: 4.65, ang: 5.55, tiltZ: -0.08 },
    { py: 6.1, ang: 1.5, tiltZ: -0.06 },
    { py: 6.25, ang: 4.65, tiltZ: 0.07 },
  ];

  const initialPhotos = getActivePhotos();
  photoOrnamentSlots.forEach((slot, idx) => {
    const rad = getTreeSurfaceRadius(slot.py) + 0.34;
    const ox = Math.cos(slot.ang) * rad;
    const oz = Math.sin(slot.ang) * rad;

    const anchor = new THREE.Group();
    anchor.position.set(ox, slot.py, oz);
    anchor.rotation.y = Math.atan2(ox, oz);
    // Slight upward tilt so the hanging photo catches the viewer's eye cleanly
    anchor.rotation.x = -0.14;

    const swayPivot = new THREE.Group();
    swayPivot.position.y = 0.58; // Pivot from the hanging hook!
    anchor.add(swayPivot);

    // Golden hook & tiny red ribbon loop
    const hook = new THREE.Mesh(photoHookGeo, goldMat);
    hook.position.y = 0.02;
    const string = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.18, 5), velvetRedMat);
    string.position.y = -0.08;
    swayPivot.add(hook, string);

    const frameHolder = new THREE.Group();
    frameHolder.position.y = -0.62;
    swayPivot.add(frameHolder);

    const goldBezel = new THREE.Mesh(polaroidGoldBezelGeo, goldMat);
    goldBezel.position.z = -0.015;
    const board = new THREE.Mesh(polaroidBoardGeo, photoFrameWhiteMat);
    board.castShadow = true;
    const backCover = new THREE.Mesh(new THREE.PlaneGeometry(0.84, 1.02), photoFrameBackMat);
    backCover.rotation.y = Math.PI;
    backCover.position.z = -0.036;

    const entry = initialPhotos[idx % initialPhotos.length];
    const photoMat = new THREE.MeshStandardMaterial({
      map: entry.texture,
      emissive: 0xffffff,
      emissiveMap: entry.texture,
      emissiveIntensity: 0.34,
      roughness: 0.32,
      metalness: 0.05,
    });
    const photoMesh = new THREE.Mesh(photoPlaneGeo, photoMat);
    photoMesh.position.set(0, 0.075, 0.032);

    // Cute miniature red bow on top of the Polaroid frame
    const topBow = new THREE.Group();
    topBow.position.set(0, 0.54, 0.045);
    const bl1 = new THREE.Mesh(bowLoopGeo, velvetRedMat);
    bl1.scale.setScalar(0.65);
    bl1.position.x = -0.07;
    const bl2 = new THREE.Mesh(bowLoopGeo, velvetRedMat);
    bl2.scale.setScalar(0.65);
    bl2.position.x = 0.07;
    topBow.add(bl1, bl2);

    // Subtle golden sparkle halo behind the hanging photo frame
    const fGlow = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: warmGlowTex,
        color: 0xffe291,
        transparent: true,
        opacity: 0.38,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    fGlow.position.z = -0.04;
    fGlow.scale.set(1.65, 1.85, 1);

    frameHolder.add(goldBezel, board, backCover, photoMesh, topBow, fGlow);
    heroTree.add(anchor);

    // Mark clickable meshes for Raycaster hover & click-to-zoom
    photoMesh.userData.photoOrnamentSlot = idx;
    board.userData.photoOrnamentSlot = idx;
    goldBezel.userData.photoOrnamentSlot = idx;
    hangingPhotoHitMeshes.push(photoMesh, board, goldBezel);

    hangingPhotoOrnaments.push({
      slotIdx: idx,
      entryIndex: idx % initialPhotos.length,
      swayPivot,
      frameHolder,
      photoMat,
      baseTiltZ: slot.tiltZ,
      phase: idx * 1.15,
    });
  });

  // 7) Grand Spinning 3D Glowing Star Topper
  const topperGroup = new THREE.Group();
  topperGroup.position.y = 10.35;
  const starCoreMat = new THREE.MeshStandardMaterial({
    color: 0xfff0aa,
    emissive: 0xffc83d,
    emissiveIntensity: 3.0,
    metalness: 0.4,
    roughness: 0.15,
  });
  const star1 = new THREE.Mesh(new THREE.OctahedronGeometry(0.66, 0), starCoreMat);
  const star2 = new THREE.Mesh(new THREE.OctahedronGeometry(0.58, 0), starCoreMat);
  star2.rotation.set(Math.PI / 4, Math.PI / 4, 0);
  const starRing = new THREE.Mesh(new THREE.TorusGeometry(0.86, 0.045, 8, 24), goldMat);
  topperGroup.add(star1, star2, starRing);

  const topperHalo = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: warmGlowTex,
      color: 0xffde75,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  topperHalo.scale.set(4.5, 4.5, 1);
  topperGroup.add(topperHalo);
  heroTree.add(topperGroup);

  // ---------------------------------------------------------------------------
  // Grand Snowy Pedestal Stage (Piled Gifts, Animated Mini Toy Train & Snowmen!)
  // Scales up gracefully when the tree blooms out of the card!
  // ---------------------------------------------------------------------------
  const pedestalStage = new THREE.Group();
  pedestalStage.position.set(0, -4.35, 0);
  pedestalStage.scale.setScalar(0.0001);
  scene.add(pedestalStage);

  // Rolling circular snow island base
  const snowBaseGeo = new THREE.CylinderGeometry(7.2, 8.6, 1.35, 40);
  const snowBaseMat = new THREE.MeshStandardMaterial({ color: 0xeef5ff, roughness: 0.84, flatShading: true });
  const snowBase = new THREE.Mesh(snowBaseGeo, snowBaseMat);
  snowBase.position.y = -0.68;
  snowBase.receiveShadow = true;
  pedestalStage.add(snowBase);

  // Pile of 16 colorful wrapped presents around the tree base
  const giftBoxGeo = new THREE.BoxGeometry(1, 1, 1);
  const giftRibA = new THREE.BoxGeometry(1.04, 1.03, 0.22);
  const giftRibB = new THREE.BoxGeometry(0.22, 1.03, 1.04);
  const giftBowGeo = new THREE.TorusGeometry(0.2, 0.065, 6, 12);

  const giftStyles = [
    { box: 0xd92638, rib: 0xffd166 },
    { box: 0x1b998b, rib: 0xff4d6d },
    { box: 0x2b6cb0, rib: 0xe6f0ff },
    { box: 0xf4a261, rib: 0xc1121f },
    { box: 0x7b2cbf, rib: 0xffd166 },
    { box: 0xffffff, rib: 0xd90429 },
  ];
  const giftMats = giftStyles.map((s) => ({
    box: new THREE.MeshStandardMaterial({ color: s.box, roughness: 0.42 }),
    rib: new THREE.MeshStandardMaterial({ color: s.rib, metalness: 0.45, roughness: 0.28 }),
  }));

  function buildGiftMesh(scaleX = 0.85, scaleY = 0.75, scaleZ = 0.85, styleIdx = -1) {
    const st = giftMats[styleIdx >= 0 ? styleIdx % giftMats.length : Math.floor(Math.random() * giftMats.length)];
    const g = new THREE.Group();
    const box = new THREE.Mesh(giftBoxGeo, st.box);
    box.castShadow = true;
    box.receiveShadow = true;
    g.add(box, new THREE.Mesh(giftRibA, st.rib), new THREE.Mesh(giftRibB, st.rib));
    const b1 = new THREE.Mesh(giftBowGeo, st.rib);
    b1.position.set(-0.14, 0.56, 0);
    b1.rotation.set(0.3, 0.25, 0.42);
    const b2 = new THREE.Mesh(giftBowGeo, st.rib);
    b2.position.set(0.14, 0.56, 0);
    b2.rotation.set(0.3, -0.25, -0.42);
    g.add(b1, b2);
    g.scale.set(scaleX, scaleY, scaleZ);
    return g;
  }

  for (let i = 0; i < 16; i++) {
    const ang = (i / 16) * Math.PI * 2 + (i % 2) * 0.14;
    const rad = 2.0 + (i % 3) * 0.62;
    const sx = 0.65 + (i % 3) * 0.24;
    const sy = 0.52 + ((i + 1) % 3) * 0.26;
    const sz = 0.62 + ((i + 2) % 3) * 0.22;
    const gift = buildGiftMesh(sx, sy, sz, i);
    gift.position.set(Math.cos(ang) * rad, sy * 0.5, Math.sin(ang) * rad);
    gift.rotation.y = ang + 0.5;
    pedestalStage.add(gift);
  }

  // Animated Miniature Christmas Toy Train Chugging Around the Tree Base!
  const TRAIN_RADIUS = 4.65;
  const trackMat = new THREE.MeshStandardMaterial({ color: 0x5c3824, roughness: 0.9 });
  const railMetalMat = new THREE.MeshStandardMaterial({ color: 0xbac7d8, metalness: 0.72, roughness: 0.3 });

  for (const rOff of [-0.26, 0.26]) {
    const rail = new THREE.Mesh(new THREE.TorusGeometry(TRAIN_RADIUS + rOff, 0.035, 6, 64), railMetalMat);
    rail.rotation.x = Math.PI / 2;
    rail.position.y = 0.06;
    pedestalStage.add(rail);
  }
  const sleeperGeo = new THREE.BoxGeometry(0.76, 0.05, 0.14);
  for (let i = 0; i < 42; i++) {
    const a = (i / 42) * Math.PI * 2;
    const sl = new THREE.Mesh(sleeperGeo, trackMat);
    sl.position.set(Math.cos(a) * TRAIN_RADIUS, 0.025, Math.sin(a) * TRAIN_RADIUS);
    sl.rotation.y = -a;
    pedestalStage.add(sl);
  }

  const trainPivot = new THREE.Group();
  pedestalStage.add(trainPivot);

  const trainRedMat = new THREE.MeshStandardMaterial({ color: 0xc9182b, roughness: 0.35, metalness: 0.2 });
  const trainBlackMat = new THREE.MeshStandardMaterial({ color: 0x1d1f26, roughness: 0.5 });
  const trainGreenMat = new THREE.MeshStandardMaterial({ color: 0x1c7c54, roughness: 0.4 });
  const headlightMat = new THREE.MeshStandardMaterial({ color: 0xfff2b2, emissive: 0xffc640, emissiveIntensity: 3.0 });

  function buildTrainCar(isEngine, carColorMat) {
    const car = new THREE.Group();
    if (isEngine) {
      const chassis = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.16, 1.35), trainBlackMat);
      chassis.position.y = 0.22;
      const boiler = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.85, 12), trainRedMat);
      boiler.rotation.x = Math.PI / 2;
      boiler.position.set(0, 0.5, 0.2);
      const cabin = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.58, 0.48), trainRedMat);
      cabin.position.set(0, 0.58, -0.38);
      const roof = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.08, 0.58), goldMat);
      roof.position.set(0, 0.9, -0.38);
      const stack = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.07, 0.36, 8), trainBlackMat);
      stack.position.set(0, 0.84, 0.42);
      const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 8), headlightMat);
      lamp.position.set(0, 0.52, 0.65);
      car.add(chassis, boiler, cabin, roof, stack, lamp);
    } else {
      const bed = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.32, 0.96), carColorMat);
      bed.position.y = 0.34;
      const trim = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.06, 1.0), goldMat);
      trim.position.y = 0.5;
      const miniGift = buildGiftMesh(0.36, 0.34, 0.36);
      miniGift.position.set(0, 0.66, 0);
      car.add(bed, trim, miniGift);
    }

    // Wheels
    const wheelGeo = new THREE.CylinderGeometry(0.13, 0.13, 0.07, 10);
    wheelGeo.rotateZ(Math.PI / 2);
    for (const sx of [-0.3, 0.3]) {
      for (const sz of [-0.36, 0.36]) {
        const w = new THREE.Mesh(wheelGeo, goldMat);
        w.position.set(sx, 0.16, sz);
        car.add(w);
      }
    }
    return car;
  }

  const trainCars = [
    { mesh: buildTrainCar(true, trainRedMat), offsetAngle: 0 },
    { mesh: buildTrainCar(false, trainGreenMat), offsetAngle: -0.32 },
    { mesh: buildTrainCar(false, trainRedMat), offsetAngle: -0.6 },
  ];
  trainCars.forEach((c) => trainPivot.add(c.mesh));

  // Two cute little snowmen flanking the tree base!
  const snowmenToAnimate = [];
  function createStageSnowman(x, z, rotY, scale, scarfHex, hasTopHat) {
    const sm = new THREE.Group();
    sm.position.set(x, 0, z);
    sm.rotation.y = rotY;
    sm.scale.setScalar(scale);

    const snowM = new THREE.MeshStandardMaterial({ color: 0xf9fcff, roughness: 0.8 });
    const coalM = new THREE.MeshStandardMaterial({ color: 0x1b1d24, roughness: 0.65 });
    const carrotM = new THREE.MeshStandardMaterial({ color: 0xff6b1a, roughness: 0.55 });
    const scarfM = new THREE.MeshStandardMaterial({ color: scarfHex, roughness: 0.82 });

    const b1 = new THREE.Mesh(new THREE.SphereGeometry(0.68, 14, 12), snowM);
    b1.position.y = 0.58;
    const b2 = new THREE.Mesh(new THREE.SphereGeometry(0.49, 14, 12), snowM);
    b2.position.y = 1.38;
    const b3 = new THREE.Mesh(new THREE.SphereGeometry(0.35, 14, 12), snowM);
    b3.position.y = 2.02;
    sm.add(b1, b2, b3);

    for (const s of [-1, 1]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.042, 6, 6), coalM);
      eye.position.set(s * 0.12, 2.08, 0.31);
      sm.add(eye);
    }
    const nose = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.32, 7), carrotM);
    nose.rotation.x = Math.PI / 2;
    nose.position.set(0, 2.02, 0.44);
    sm.add(nose);

    const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.31, 0.08, 7, 14), scarfM);
    scarf.rotation.x = Math.PI / 2;
    scarf.position.y = 1.74;
    const scarfEnd = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.44, 0.06), scarfM);
    scarfEnd.position.set(0.2, 1.52, 0.28);
    scarfEnd.rotation.z = 0.2;
    sm.add(scarf, scarfEnd);

    if (hasTopHat) {
      const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.06, 12), coalM);
      brim.position.y = 2.3;
      const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.25, 0.48, 12), coalM);
      crown.position.y = 2.55;
      const band = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.1, 12), velvetRedMat);
      band.position.y = 2.38;
      sm.add(brim, crown, band);
    } else {
      const trim = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.075, 6, 12), snowM);
      trim.rotation.x = Math.PI / 2;
      trim.position.y = 2.28;
      const hat = new THREE.Mesh(new THREE.ConeGeometry(0.29, 0.58, 10), velvetRedMat);
      hat.position.set(0.06, 2.54, -0.04);
      hat.rotation.z = -0.3;
      const pom = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 8), snowM);
      pom.position.set(0.18, 2.78, -0.08);
      sm.add(trim, hat, pom);
    }

    // Twig waving arms
    let waveArm = null;
    for (const s of [-1, 1]) {
      const armPiv = new THREE.Group();
      armPiv.position.set(s * 0.44, 1.46, 0);
      const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.036, 0.72, 5), trunkMat);
      stick.position.set(s * 0.3, 0.14, 0.04);
      stick.rotation.z = -s * 1.05;
      armPiv.add(stick);
      sm.add(armPiv);
      if (s === 1) waveArm = armPiv;
    }

    pedestalStage.add(sm);
    snowmenToAnimate.push({ group: sm, waveArm, phase: Math.random() * Math.PI * 2 });
  }

  createStageSnowman(-5.7, 1.4, 0.45, 1.02, 0xe63946, true);
  createStageSnowman(5.8, 1.0, -0.5, 0.85, 0x1b998b, false);

  // ---------------------------------------------------------------------------
  // Santa Claus Riding Reindeer Sleigh Flying Back & Forth (Ông già Noel chạy qua chạy lại)
  // ---------------------------------------------------------------------------
  const reindeerList = [];
  let santaSackAnchor = null;
  let santaRunnerAnchor = null;
  let santaWaveArm = null;

  function createMiniReindeer(isRudolph) {
    const d = new THREE.Group();
    const furM = new THREE.MeshStandardMaterial({ color: isRudolph ? 0x8e5732 : 0x7a4a2b, roughness: 0.82 });
    const antM = new THREE.MeshStandardMaterial({ color: 0x432a19, roughness: 0.9 });

    const body = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.42, 0.96), furM);
    body.position.y = 0.6;
    const neck = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.44, 0.25), furM);
    neck.position.set(0, 0.88, 0.42);
    neck.rotation.x = 0.25;
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.26, 0.42), furM);
    head.position.set(0, 1.1, 0.56);
    d.add(body, neck, head);

    const noseMat = isRudolph
      ? new THREE.MeshStandardMaterial({ color: 0xff1e2d, emissive: 0xff1e2d, emissiveIntensity: 3.2 })
      : new THREE.MeshStandardMaterial({ color: 0x241610 });
    const nose = new THREE.Mesh(new THREE.SphereGeometry(isRudolph ? 0.08 : 0.055, 8, 8), noseMat);
    nose.position.set(0, 1.1, 0.78);
    d.add(nose);

    if (isRudolph) {
      const nHalo = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: warmGlowTex,
          color: 0xff3b47,
          transparent: true,
          opacity: 0.92,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      nHalo.position.copy(nose.position);
      nHalo.scale.set(1.1, 1.1, 1);
      d.add(nHalo);
    }

    for (const s of [-1, 1]) {
      const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.025, 0.42, 5), antM);
      ant.position.set(s * 0.14, 1.36, 0.46);
      ant.rotation.z = -s * 0.45;
      d.add(ant);
    }

    const legGeo = new THREE.BoxGeometry(0.1, 0.52, 0.1);
    legGeo.translate(0, -0.25, 0);
    const legs = [];
    for (const ls of [
      { x: -0.14, z: 0.32, front: true },
      { x: 0.14, z: 0.32, front: true },
      { x: -0.14, z: -0.32, front: false },
      { x: 0.14, z: -0.32, front: false },
    ]) {
      const piv = new THREE.Group();
      piv.position.set(ls.x, 0.45, ls.z);
      piv.add(new THREE.Mesh(legGeo, furM));
      d.add(piv);
      legs.push({ piv, front: ls.front, side: Math.sign(ls.x) });
    }
    return { group: d, legs };
  }

  function createSantaSystem() {
    const pivot = new THREE.Group();
    const rig = new THREE.Group();
    pivot.add(rig);

    const redM = new THREE.MeshStandardMaterial({ color: 0xc9182b, roughness: 0.35, metalness: 0.15 });
    const whiteM = new THREE.MeshStandardMaterial({ color: 0xf7fbff, roughness: 0.88 });
    const skinM = new THREE.MeshStandardMaterial({ color: 0xffccb3, roughness: 0.65 });
    const blackM = new THREE.MeshStandardMaterial({ color: 0x1a1c22, roughness: 0.55 });

    // Sleigh
    const base = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.22, 2.35), redM);
    base.position.y = 0.42;
    rig.add(base);

    for (const s of [-1, 1]) {
      const side = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.68, 2.2), redM);
      side.position.set(s * 0.68, 0.78, -0.08);
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.09, 2.28), goldMat);
      rail.position.set(s * 0.68, 1.14, -0.08);
      const runnerCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(s * 0.72, 0.04, -1.5),
        new THREE.Vector3(s * 0.72, 0.04, 1.0),
        new THREE.Vector3(s * 0.72, 0.36, 1.6),
        new THREE.Vector3(s * 0.72, 0.82, 1.72),
      ]);
      const runner = new THREE.Mesh(new THREE.TubeGeometry(runnerCurve, 16, 0.055, 6, false), goldMat);
      rig.add(side, rail, runner);
    }

    const frontDash = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.82, 0.16), redM);
    frontDash.position.set(0, 0.82, 1.05);
    frontDash.rotation.x = 0.25;
    const backRest = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.96, 0.16), redM);
    backRest.position.set(0, 0.9, -1.22);
    backRest.rotation.x = -0.2;
    rig.add(frontDash, backRest);

    // Front sleigh glowing lantern
    const lantern = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 8), headlightMat);
    lantern.position.set(0, 1.24, 1.24);
    rig.add(lantern);
    const lGlow = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: warmGlowTex,
        color: 0xffcc66,
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    lGlow.position.copy(lantern.position);
    lGlow.scale.set(1.8, 1.8, 1);
    rig.add(lGlow);

    // Gift Sack in back of sleigh
    const sack = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.65, 1),
      new THREE.MeshStandardMaterial({ color: 0x9b5d33, roughness: 0.9, flatShading: true })
    );
    sack.position.set(0, 1.06, -0.76);
    rig.add(sack);

    santaSackAnchor = new THREE.Object3D();
    santaSackAnchor.position.set(0, 1.48, -0.82);
    rig.add(santaSackAnchor);

    santaRunnerAnchor = new THREE.Object3D();
    santaRunnerAnchor.position.set(0, 0.12, -1.55);
    rig.add(santaRunnerAnchor);

    // Santa Claus sitting & waving
    const santa = new THREE.Group();
    santa.position.set(0, 0.72, 0.22);
    const torso = new THREE.Mesh(new THREE.SphereGeometry(0.46, 12, 10), redM);
    torso.position.y = 0.45;
    const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.46, 0.12, 12), blackM);
    belt.position.y = 0.4;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.29, 12, 10), skinM);
    head.position.y = 1.06;
    const beard = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.45, 8), whiteM);
    beard.rotation.x = Math.PI;
    beard.position.set(0, 0.82, 0.18);
    const hatBrim = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.075, 6, 12), whiteM);
    hatBrim.rotation.x = Math.PI / 2;
    hatBrim.position.y = 1.28;
    const hatCone = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.56, 8), redM);
    hatCone.position.set(0, 1.54, -0.08);
    hatCone.rotation.x = -0.32;
    const hatPom = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 8), whiteM);
    hatPom.position.set(0, 1.76, -0.24);
    santa.add(torso, belt, head, beard, hatBrim, hatCone, hatPom);

    santaWaveArm = new THREE.Group();
    santaWaveArm.position.set(0.42, 0.78, 0);
    const armM = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.11, 0.55, 7), redM);
    armM.position.set(0.18, 0.2, 0);
    armM.rotation.z = -0.7;
    santaWaveArm.add(armM);
    santa.add(santaWaveArm);
    rig.add(santa);

    // 4 Galloping Reindeer (2 pairs, Rudolph in front!)
    const slots = [
      { x: -0.68, z: 3.0, phase: 0.0, rudolph: false },
      { x: 0.68, z: 3.0, phase: 1.5, rudolph: false },
      { x: -0.68, z: 5.0, phase: 2.9, rudolph: false },
      { x: 0.68, z: 5.0, phase: 0.8, rudolph: true },
    ];
    for (const sl of slots) {
      const rd = createMiniReindeer(sl.rudolph);
      rd.group.position.set(sl.x, 0.18, sl.z);
      rig.add(rd.group);
      reindeerList.push({ group: rd.group, legs: rd.legs, baseY: 0.18, phase: sl.phase });
    }

    // Golden reins
    for (const s of [-1, 1]) {
      const rCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(s * 0.35, 1.15, 0.85),
        new THREE.Vector3(s * 0.68, 0.92, 2.0),
        new THREE.Vector3(s * 0.68, 0.92, 5.4),
      ]);
      rig.add(new THREE.Mesh(new THREE.TubeGeometry(rCurve, 18, 0.024, 5, false), goldMat));
    }

    rig.scale.setScalar(0.86);
    pivot.visible = false;
    scene.add(pivot);
    return { pivot, rig };
  }

  const santaSystem = createSantaSystem();

  function getSantaFlightPos(t, out = new THREE.Vector3()) {
    const x = Math.sin(t) * 14.5;
    const y = 4.5 + Math.sin(t * 2 + 0.5) * 1.35;
    const z = -6.0 + Math.sin(t * 2) * 3.0; // Sweeps cleanly behind & beside the giant tree
    return out.set(x, y, z);
  }

  let santaT = -1.2;
  let santaBank = 0;
  const santaPos = new THREE.Vector3();
  const santaNextPos = new THREE.Vector3();

  // ---------------------------------------------------------------------------
  // Sparkle / Stardust / Firework Burst Particle System
  // ---------------------------------------------------------------------------
  const SPARK_MAX = 900;
  const sparkPos = new Float32Array(SPARK_MAX * 3);
  const sparkCol = new Float32Array(SPARK_MAX * 3);
  const sparkBaseCol = new Float32Array(SPARK_MAX * 3);
  const sparkAge = new Float32Array(SPARK_MAX);
  const sparkLife = new Float32Array(SPARK_MAX);
  const sparkGrav = new Float32Array(SPARK_MAX);
  const sparkVel = Array.from({ length: SPARK_MAX }, () => new THREE.Vector3());
  let sparkCursor = 0;

  for (let i = 0; i < SPARK_MAX; i++) {
    sparkAge[i] = 99;
    sparkLife[i] = 1;
    sparkPos[i * 3 + 1] = -999;
  }

  const sparkGeo = new THREE.BufferGeometry();
  sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkPos, 3));
  sparkGeo.setAttribute('color', new THREE.BufferAttribute(sparkCol, 3));
  const sparkMat = new THREE.PointsMaterial({
    size: 0.65,
    map: warmGlowTex,
    vertexColors: true,
    transparent: true,
    opacity: 0.95,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const sparkPoints = new THREE.Points(sparkGeo, sparkMat);
  sparkPoints.frustumCulled = false;
  scene.add(sparkPoints);

  function spawnSpark(pos, vx, vy, vz, colorObj, life = 1.2, gravity = 1.2) {
    const i = sparkCursor;
    sparkCursor = (sparkCursor + 1) % SPARK_MAX;
    sparkPos[i * 3] = pos.x;
    sparkPos[i * 3 + 1] = pos.y;
    sparkPos[i * 3 + 2] = pos.z;
    sparkVel[i].set(vx, vy, vz);
    sparkBaseCol[i * 3] = colorObj.r;
    sparkBaseCol[i * 3 + 1] = colorObj.g;
    sparkBaseCol[i * 3 + 2] = colorObj.b;
    sparkCol[i * 3] = colorObj.r;
    sparkCol[i * 3 + 1] = colorObj.g;
    sparkCol[i * 3 + 2] = colorObj.b;
    sparkAge[i] = 0;
    sparkLife[i] = life;
    sparkGrav[i] = gravity;
  }

  const fireworkColors = [
    new THREE.Color(0xffe07d),
    new THREE.Color(0xff4d6d),
    new THREE.Color(0x52d6ff),
    new THREE.Color(0x7af592),
    new THREE.Color(0xe18fff),
  ];

  function launchFirework(origin = null) {
    const center =
      origin ||
      new THREE.Vector3((Math.random() < 0.5 ? -1 : 1) * (4.5 + Math.random() * 6.5), 4.5 + Math.random() * 4.5, -8 - Math.random() * 5);
    const mainCol = fireworkColors[Math.floor(Math.random() * fireworkColors.length)];
    const accentCol = fireworkColors[(Math.floor(Math.random() * fireworkColors.length) + 1) % fireworkColors.length];

    for (let k = 0; k < 56; k++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const speed = 2.6 + Math.random() * 4.4;
      const vx = Math.sin(phi) * Math.cos(theta) * speed;
      const vy = Math.cos(phi) * speed;
      const vz = Math.sin(phi) * Math.sin(theta) * speed;
      spawnSpark(center, vx, vy, vz, k % 3 === 0 ? accentCol : mainCol, 1.1 + Math.random() * 0.7, 3.4);
    }

    if (audioCtx && musicPlaying) {
      playChime(1174.66 + Math.random() * 350, 0.35, 0.025);
    }
  }

  // ---------------------------------------------------------------------------
  // Falling Gifts Dropped by Santa
  // ---------------------------------------------------------------------------
  const fallingGifts = [];
  let autoGiftTimer = 1.6;
  const tmpWorld = new THREE.Vector3();

  function dropGiftFromSanta() {
    if (!santaSystem.pivot.visible) return;
    santaSackAnchor.getWorldPosition(tmpWorld);
    const g = buildGiftMesh(0.45, 0.45, 0.45);
    g.position.copy(tmpWorld);
    g.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
    scene.add(g);

    fallingGifts.push({
      mesh: g,
      vel: new THREE.Vector3((Math.random() - 0.5) * 1.8, 1.2 + Math.random() * 1.2, (Math.random() - 0.5) * 1.2),
      spin: new THREE.Vector3((Math.random() - 0.5) * 4, (Math.random() - 0.5) * 4, (Math.random() - 0.5) * 4),
      age: 0,
    });
  }

  // ---------------------------------------------------------------------------
  // Gentle 3D Snowfall
  // ---------------------------------------------------------------------------
  const SNOW_COUNT = 1200;
  const snowPos = new Float32Array(SNOW_COUNT * 3);
  const snowMeta = new Float32Array(SNOW_COUNT * 3);
  for (let i = 0; i < SNOW_COUNT; i++) {
    snowPos[i * 3] = (Math.random() - 0.5) * 38;
    snowPos[i * 3 + 1] = (Math.random() - 0.35) * 26;
    snowPos[i * 3 + 2] = (Math.random() - 0.5) * 28;
    snowMeta[i * 3] = 1.0 + Math.random() * 1.6;
    snowMeta[i * 3 + 1] = 0.25 + Math.random() * 0.65;
    snowMeta[i * 3 + 2] = Math.random() * Math.PI * 2;
  }
  const snowGeo = new THREE.BufferGeometry();
  snowGeo.setAttribute('position', new THREE.BufferAttribute(snowPos, 3));
  const snowMat = new THREE.PointsMaterial({
    size: 0.28,
    map: snowTex,
    color: 0xffffff,
    transparent: true,
    opacity: 0.85,
    depthWrite: false,
  });
  const snowPoints = new THREE.Points(snowGeo, snowMat);
  snowPoints.frustumCulled = false;
  scene.add(snowPoints);

  // ---------------------------------------------------------------------------
  // 4-Stage Choreographed Card Opening State Machine
  // 'closed' -> 'opening' (cover opens + mini tree pops up inside card)
  //          -> 'growing' (card dissolves + tree grows huge at center + stage blooms)
  //          -> 'celebration' (fixed hero view + Santa flying back and forth!)
  // ---------------------------------------------------------------------------
  let stage = 'closed';
  let stageTime = 0;
  let treePulse = 0;
  let fireworkAutoTimer = 9.0;

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }
  function easeOutBack(t) {
    const c1 = 1.70158;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  }

  // Initial state: tree hidden inside closed card
  treeStage.scale.setScalar(0.0001);
  treeStage.visible = false;

  const goldSparkColor = new THREE.Color(0xffe184);

  function setCardOpacity(alpha) {
    cardMaterialsToFade.forEach((m) => {
      m.opacity = alpha;
    });
    cardRoot.visible = alpha > 0.01;
  }

  function startOpeningSequence() {
    if (stage !== 'closed') return;
    stage = 'opening';
    stageTime = 0;
    openPromptEl.classList.add('hidden');
    treeStage.visible = true;

    playMagicArpeggio();
    if (!musicPlaying) setMusic(true);

    // Burst golden sparkles from the wax seal
    const sealWorld = new THREE.Vector3();
    sealGroup.getWorldPosition(sealWorld);
    for (let i = 0; i < 32; i++) {
      spawnSpark(
        sealWorld,
        (Math.random() - 0.5) * 4.5,
        (Math.random() - 0.3) * 4.2,
        (Math.random() - 0.5) * 3.5,
        goldSparkColor,
        1.1,
        1.4
      );
    }
  }

  function replayCardOpening() {
    stage = 'closed';
    stageTime = 0;
    if (greetingBannerEl) greetingBannerEl.classList.remove('visible');
    if (controlsBarEl) controlsBarEl.classList.remove('visible');
    openPromptEl.classList.remove('hidden');

    // Reset 3D card & tree cleanly
    setCardOpacity(1);
    cardRoot.position.set(-CARD_W * 0.5, 1.65, 2.2);
    cardRoot.rotation.set(0, 0, 0);
    coverHinge.rotation.y = 0;
    sealGroup.scale.setScalar(1);
    miniCardPad.scale.setScalar(0.001);

    treeStage.visible = false;
    treeStage.scale.setScalar(0.0001);
    pedestalStage.scale.setScalar(0.0001);
    santaSystem.pivot.visible = false;
  }

  // ---------------------------------------------------------------------------
  // Click & UI Event Listeners
  // ---------------------------------------------------------------------------
  btnOpenCard.addEventListener('click', startOpeningSequence);

  // Raycaster for hovering & clicking hanging Polaroid photo ornaments on the 3D tree
  const raycaster = new THREE.Raycaster();
  const rayPointer = new THREE.Vector2();

  function pickHangingPhotoSlot(clientX, clientY) {
    if (stage !== 'celebration') return -1;
    const rect = renderer.domElement.getBoundingClientRect();
    rayPointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    rayPointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(rayPointer, camera);
    const hits = raycaster.intersectObjects(hangingPhotoHitMeshes, false);
    if (hits.length > 0 && hits[0].object.userData.photoOrnamentSlot !== undefined) {
      return hits[0].object.userData.photoOrnamentSlot;
    }
    return -1;
  }

  renderer.domElement.addEventListener('pointermove', (e) => {
    const slot = pickHangingPhotoSlot(e.clientX, e.clientY);
    hoveredPhotoSlot = slot;
    if (stage === 'closed' || slot >= 0) {
      renderer.domElement.style.cursor = 'pointer';
    } else {
      renderer.domElement.style.cursor = 'default';
    }
  });

  // Clicking on the 3D canvas opens the card when closed, zooms a hanging photo if clicked, or sparkles the tree!
  renderer.domElement.addEventListener('click', (e) => {
    if (stage === 'closed') {
      startOpeningSequence();
    } else if (stage === 'celebration') {
      const hitSlot = pickHangingPhotoSlot(e.clientX, e.clientY);
      if (hitSlot >= 0) {
        const orn = hangingPhotoOrnaments[hitSlot];
        const worldPos = new THREE.Vector3();
        orn.frameHolder.getWorldPosition(worldPos);
        for (let i = 0; i < 24; i++) {
          spawnSpark(
            worldPos,
            (Math.random() - 0.5) * 3.8,
            0.8 + Math.random() * 2.5,
            (Math.random() - 0.5) * 3.8,
            goldSparkColor,
            0.95,
            1.6
          );
        }
        if (audioCtx) playChime(1318.5, 0.55, 0.04);
        openPhotoLightbox(orn.entryIndex);
        return;
      }

      treePulse = 1.0;
      const burstOrigin = new THREE.Vector3((Math.random() - 0.5) * 2.5, 1.2 + Math.random() * 3.0, 2.2);
      for (let i = 0; i < 28; i++) {
        const col = fireworkColors[i % fireworkColors.length];
        spawnSpark(
          burstOrigin,
          (Math.random() - 0.5) * 4.2,
          1.2 + Math.random() * 3.2,
          (Math.random() - 0.5) * 4.2,
          col,
          1.0,
          2.2
        );
      }
      if (audioCtx) playChime(1046.5 + Math.random() * 450, 0.4, 0.032);
    }
  });

  if (btnFireworks) {
    btnFireworks.addEventListener('click', () => {
      launchFirework();
      setTimeout(() => launchFirework(), 260);
      setTimeout(() => launchFirework(), 540);
    });
  }

  if (btnDropGift) {
    btnDropGift.addEventListener('click', () => {
      treePulse = 1.0;
      for (let i = 0; i < 3; i++) {
        setTimeout(() => dropGiftFromSanta(), i * 150);
      }
      showToast('🎁 Ông già Noel vừa thả thêm quà!');
    });
  }

  if (btnLightMode) {
    btnLightMode.addEventListener('click', () => {
      lightModeIdx = (lightModeIdx + 1) % LIGHT_MODES.length;
      btnLightMode.textContent = LIGHT_MODES[lightModeIdx].name;
    });
  }

  if (btnMusic) {
    btnMusic.addEventListener('click', () => {
      setMusic(!musicPlaying);
    });
  }

  if (btnAddPhoto) {
    btnAddPhoto.addEventListener('click', () => {
      quickPhotoInput.click();
    });
  }

  quickPhotoInput.addEventListener('change', async (e) => {
    await addPhotosFromFiles(e.target.files);
    quickPhotoInput.value = '';
  });

  // Drag-and-drop image files directly onto the greeting card!
  window.addEventListener('dragover', (e) => e.preventDefault());
  window.addEventListener('drop', async (e) => {
    e.preventDefault();
    if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      await addPhotosFromFiles(e.dataTransfer.files);
    }
  });

  // Polaroid Lightbox Controls
  btnLightboxClose.addEventListener('click', closePhotoLightbox);
  photoLightbox.addEventListener('click', (e) => {
    if (e.target === photoLightbox) closePhotoLightbox();
  });
  btnLightboxPrev.addEventListener('click', () => openPhotoLightbox(currentLightboxIdx - 1));
  btnLightboxNext.addEventListener('click', () => openPhotoLightbox(currentLightboxIdx + 1));
  window.addEventListener('keydown', (e) => {
    if (!photoLightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closePhotoLightbox();
    if (e.key === 'ArrowLeft') openPhotoLightbox(currentLightboxIdx - 1);
    if (e.key === 'ArrowRight') openPhotoLightbox(currentLightboxIdx + 1);
  });

  if (btnReplay) {
    btnReplay.addEventListener('click', () => {
      replayCardOpening();
    });
  }

  // Personalize / Share Modal
  if (btnWriteWish) {
    btnWriteWish.addEventListener('click', () => {
      inputTo.value = greetingState.to;
      inputMsg.value = greetingState.msg;
      inputFrom.value = greetingState.from;
      const shareUrls = photoEntries.filter((p) => !p.isDefault && p.shareableUrl).map((p) => p.shareableUrl);
      inputPhotoUrl.value = shareUrls.join(', ');
      renderModalPhotoPreview();
      shareModal.classList.add('open');
      shareModal.setAttribute('aria-hidden', 'false');
    });
  }

  btnModalPickPhoto.addEventListener('click', () => {
    quickPhotoInput.click();
  });

  function closeModal() {
    shareModal.classList.remove('open');
    shareModal.setAttribute('aria-hidden', 'true');
  }
  btnModalClose.addEventListener('click', closeModal);
  shareModal.addEventListener('click', (e) => {
    if (e.target === shareModal) closeModal();
  });

  async function applyModalValues() {
    greetingState.to = inputTo.value.trim() || 'Gửi bạn thân mến';
    greetingState.msg =
      inputMsg.value.trim() || 'Chúc bạn một mùa Giáng Sinh an lành, ấm áp và tràn ngập những điều kỳ diệu!';
    greetingState.from = inputFrom.value.trim() || 'Gửi trọn yêu thương ✨';
    syncBannerDom();

    // Load any newly entered remote photo URLs
    const rawUrls = inputPhotoUrl.value
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    for (const u of rawUrls) {
      const exists = photoEntries.some((p) => p.shareableUrl === u);
      if (!exists) {
        const loaded = await loadPhotoFromSrc(u, u);
        if (!loaded) {
          showToast('⚠️ Không tải được link ảnh (kiểm tra quyền CORS của ảnh).');
        }
      }
    }
    syncPhotoTexturesToScene();
  }

  btnApplyWish.addEventListener('click', async () => {
    await applyModalValues();
    closeModal();
    replayCardOpening();
    setTimeout(() => startOpeningSequence(), 280);
  });

  btnCopyLink.addEventListener('click', async () => {
    await applyModalValues();
    const url = new URL(window.location.href);
    url.searchParams.set('to', greetingState.to);
    url.searchParams.set('msg', greetingState.msg);
    url.searchParams.set('from', greetingState.from);
    const shareUrls = photoEntries.filter((p) => !p.isDefault && p.shareableUrl).map((p) => p.shareableUrl);
    if (shareUrls.length > 0) {
      url.searchParams.set('photo', shareUrls.join(','));
    } else {
      url.searchParams.delete('photo');
    }
    try {
      await navigator.clipboard.writeText(url.toString());
      showToast('🔗 Đã copy link thiệp Noel cá nhân hóa!');
    } catch {
      window.history.replaceState({}, '', url.toString());
      showToast('✨ Đã cập nhật link trên thanh địa chỉ!');
    }
  });

  // Auto-load all 10 recipient photos from ../../photos/ (or ?photo= query override)
  const LOCAL_PHOTOS = [
    '../../photos/Image.jpeg',
    '../../photos/Image (1).jpeg',
    '../../photos/Image (2).jpeg',
    '../../photos/Image (3).jpeg',
    '../../photos/Image (4).jpeg',
    '../../photos/Image (5).jpeg',
    '../../photos/Image (6).jpeg',
    '../../photos/Image (7).jpeg',
    '../../photos/Image (8).jpeg',
    '../../photos/Image (9).jpeg',
  ];

  (async () => {
    const photoParam = params.get('photo');
    const urlsToLoad = photoParam
      ? photoParam
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean)
      : LOCAL_PHOTOS;

    const results = await Promise.all(
      urlsToLoad.map((u) => loadPhotoFromSrc(u, photoParam ? u : null, false))
    );
    const valid = results.filter(Boolean);
    if (valid.length > 0) {
      valid.forEach((entry) => photoEntries.push(entry));
      syncPhotoTexturesToScene();
    }
  })();

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // ---------------------------------------------------------------------------
  // Main Animation Loop
  // ---------------------------------------------------------------------------
  const clock = new THREE.Clock();
  const cardTreeAnchor = new THREE.Vector3();
  const centerTreePos = new THREE.Vector3(0, -4.35, 0);
  const tmpColor = new THREE.Color();
  let sparkleEmitAcc = 0;

  requestAnimationFrame(() => loadingEl.classList.add('hidden'));

  function animate() {
    requestAnimationFrame(animate);
    const dt = Math.min(clock.getDelta(), 0.05);
    const elapsed = clock.elapsedTime;
    stageTime += dt;

    // 1. Fixed View Camera with Ultra-Gentle Mouse Parallax
    smoothPointer.x = THREE.MathUtils.lerp(smoothPointer.x, pointerNorm.x, dt * 3.2);
    smoothPointer.y = THREE.MathUtils.lerp(smoothPointer.y, pointerNorm.y, dt * 3.2);
    camera.position.set(
      BASE_CAM_POS.x + smoothPointer.x * 0.95,
      BASE_CAM_POS.y - smoothPointer.y * 0.45,
      BASE_CAM_POS.z
    );
    camera.lookAt(BASE_CAM_LOOK);

    // 2. Choreographed 3D Card -> Pop-Up Tree -> Giant Centerpiece Tree
    if (stage === 'closed') {
      cardRoot.position.x = -CARD_W * 0.5;
      cardRoot.position.y = 1.65 + Math.sin(elapsed * 1.8) * 0.16;
      cardRoot.position.z = 2.6;
      cardRoot.rotation.y = Math.sin(elapsed * 0.95) * 0.14;
      cardRoot.rotation.x = 0.04 + Math.cos(elapsed * 1.1) * 0.03;

      // Ambient magic sparkles around closed card
      sparkleEmitAcc += dt;
      if (sparkleEmitAcc > 0.16) {
        sparkleEmitAcc = 0;
        const p = new THREE.Vector3((Math.random() - 0.5) * 5.8, 1.6 + (Math.random() - 0.5) * 7.2, 3.0);
        spawnSpark(p, (Math.random() - 0.5) * 0.4, 0.5 + Math.random() * 0.5, 0.2, goldSparkColor, 1.1, 0.1);
      }
    } else if (stage === 'opening') {
      // 0..1.35s: Open front cover + center spread + pop up miniature tree inside card
      // 1.35..3.0s: Hold open card so user admires greeting + pop-up tree inside the card
      const openT = THREE.MathUtils.clamp(stageTime / 1.35, 0, 1);
      const eOpen = easeInOutCubic(openT);

      // Center the open double-page card spread neatly in view
      cardRoot.position.x = THREE.MathUtils.lerp(-CARD_W * 0.5, -0.15, eOpen);
      cardRoot.position.y = THREE.MathUtils.lerp(1.65, 1.25, eOpen);
      cardRoot.position.z = THREE.MathUtils.lerp(2.6, 1.6, eOpen);
      cardRoot.rotation.y = THREE.MathUtils.lerp(cardRoot.rotation.y, 0.04, dt * 4);
      cardRoot.rotation.x = THREE.MathUtils.lerp(0.04, -0.22, eOpen);

      coverHinge.rotation.y = -eOpen * 2.58; // Swings open ~148 deg
      sealGroup.scale.setScalar(Math.max(0.001, 1 - openT * 3.0));

      // Pop-up miniature snow pad & mini Christmas tree right inside the open card!
      const popT = THREE.MathUtils.clamp((stageTime - 0.45) / 0.95, 0, 1);
      const popEase = popT > 0 ? Math.max(0.001, easeOutBack(popT)) : 0.001;
      miniCardPad.scale.setScalar(popEase);

      cardRoot.updateMatrixWorld(true);
      cardTreeAnchor.set(CARD_W * 0.5, -1.65, 0.95).applyMatrix4(cardRoot.matrixWorld);
      treeStage.position.copy(cardTreeAnchor);
      treeStage.scale.setScalar(popEase * 0.31);
      heroTree.rotation.y += dt * 0.35;

      if (stageTime >= 3.0) {
        stage = 'growing';
        stageTime = 0;
        playMagicArpeggio();
      }
    } else if (stage === 'growing') {
      // 0..2.1s: Tree glides to exact center & grows grandly (0.31 -> 1.0) while card dissolves!
      const growT = THREE.MathUtils.clamp(stageTime / 2.1, 0, 1);
      const eGrow = easeInOutCubic(growT);

      // Card glides gently downward & fades away
      cardRoot.position.y = THREE.MathUtils.lerp(1.25, -4.5, eGrow);
      cardRoot.position.z = THREE.MathUtils.lerp(1.6, -2.5, eGrow);
      setCardOpacity(Math.max(0, 1 - growT * 1.45));

      // Giant Christmas Tree grows from inside the card to center stage!
      treeStage.position.lerpVectors(cardTreeAnchor, centerTreePos, eGrow);
      const curScale = THREE.MathUtils.lerp(0.31, 1.0, eGrow);
      treeStage.scale.setScalar(curScale);
      heroTree.rotation.y += dt * (0.35 + (1 - eGrow) * 1.4);

      // Snowy pedestal, gifts, train & snowmen blossom into place
      const pedT = THREE.MathUtils.clamp((growT - 0.25) / 0.75, 0, 1);
      pedestalStage.scale.setScalar(Math.max(0.0001, easeOutBack(pedT)));

      // Rising golden magic swirl around the growing tree
      sparkleEmitAcc += dt;
      if (sparkleEmitAcc > 0.02) {
        sparkleEmitAcc = 0;
        const a = elapsed * 7.5;
        const r = 1.6 + growT * 2.4;
        const sp = new THREE.Vector3(Math.cos(a) * r, -3.2 + growT * 8.5, Math.sin(a) * r);
        spawnSpark(sp, -Math.sin(a) * 1.2, 1.4, Math.cos(a) * 1.2, goldSparkColor, 1.0, 0.3);
      }

      if (growT >= 1) {
        stage = 'celebration';
        stageTime = 0;
        setCardOpacity(0);
        treeStage.position.copy(centerTreePos);
        treeStage.scale.setScalar(1.0);
        pedestalStage.scale.setScalar(1.0);
        santaSystem.pivot.visible = true;

        if (greetingBannerEl) greetingBannerEl.classList.add('visible');
        if (controlsBarEl) controlsBarEl.classList.add('visible');

        // Celebratory opening firework pair!
        launchFirework(new THREE.Vector3(-7.5, 6.2, -9));
        setTimeout(() => launchFirework(new THREE.Vector3(7.5, 6.8, -9.5)), 380);
      }
    } else if (stage === 'celebration') {
      // Gentle majestic slow rotation (pauses softly when hovering a photo ornament so clicking is effortless!)
      const rotSpeed = hoveredPhotoSlot >= 0 ? 0.025 : 0.18;
      heroTree.rotation.y += dt * rotSpeed;

      // Cheerful bounce pulse when clicked or shaking tree
      if (treePulse > 0) {
        treePulse = Math.max(0, treePulse - dt * 2.6);
        const s = 1.0 + Math.sin(treePulse * Math.PI * 3) * 0.035 * treePulse;
        treeStage.scale.set(s, 1 / Math.sqrt(s), s);
      } else {
        treeStage.scale.setScalar(1.0);
      }

      // Animated Miniature Christmas Train chugging smoothly around tree base
      const trainAngle = elapsed * 0.55;
      for (const car of trainCars) {
        const a = trainAngle + car.offsetAngle;
        car.mesh.position.set(Math.cos(a) * TRAIN_RADIUS, 0.05, Math.sin(a) * TRAIN_RADIUS);
        const nextA = a + 0.06;
        car.mesh.lookAt(
          pedestalStage.position.x + Math.cos(nextA) * TRAIN_RADIUS,
          pedestalStage.position.y + 0.05,
          pedestalStage.position.z + Math.sin(nextA) * TRAIN_RADIUS
        );
      }

      // Flanking Snowmen gently swaying & waving
      for (const sm of snowmenToAnimate) {
        sm.group.rotation.z = Math.sin(elapsed * 1.6 + sm.phase) * 0.04;
        if (sm.waveArm) {
          sm.waveArm.rotation.z = Math.sin(elapsed * 4.6 + sm.phase) * 0.32;
        }
      }

      // Santa Claus & Reindeer Sleigh Flying Back and Forth!
      santaT += dt * 0.42;
      getSantaFlightPos(santaT, santaPos);
      getSantaFlightPos(santaT + 0.05, santaNextPos);
      santaSystem.pivot.position.copy(santaPos);
      santaSystem.pivot.lookAt(santaNextPos);

      const targetBank = THREE.MathUtils.clamp(-Math.sin(santaT) * 0.34, -0.38, 0.38);
      santaBank = THREE.MathUtils.lerp(santaBank, targetBank, dt * 3.5);
      santaSystem.rig.rotation.z = santaBank;

      // Reindeer galloping stride & Santa waving
      for (const rd of reindeerList) {
        const g = elapsed * 11.0 + rd.phase;
        rd.group.position.y = rd.baseY + Math.sin(g) * 0.16;
        rd.group.rotation.x = Math.cos(g) * 0.12;
        for (const leg of rd.legs) {
          leg.piv.rotation.x = Math.sin(g + (leg.front ? 0 : Math.PI) + leg.side * 0.25) * 0.78;
        }
      }
      if (santaWaveArm) {
        santaWaveArm.rotation.z = Math.sin(elapsed * 6.5) * 0.35;
      }

      // Magic golden stardust trail behind Santa's sleigh
      sparkleEmitAcc += dt;
      if (sparkleEmitAcc >= 0.025) {
        sparkleEmitAcc = 0;
        santaRunnerAnchor.getWorldPosition(tmpWorld);
        spawnSpark(
          tmpWorld,
          (Math.random() - 0.5) * 0.7,
          -0.35 + Math.random() * 0.4,
          (Math.random() - 0.5) * 0.7,
          goldSparkColor,
          0.95,
          0.4
        );
      }

      // Santa drops occasional festive mini gifts as he runs back and forth
      autoGiftTimer -= dt;
      if (autoGiftTimer <= 0 && Math.abs(santaPos.x) < 9.5) {
        dropGiftFromSanta();
        autoGiftTimer = 2.0 + Math.random() * 1.6;
      }

      // Occasional festive firework in background sky
      fireworkAutoTimer -= dt;
      if (fireworkAutoTimer <= 0) {
        launchFirework();
        fireworkAutoTimer = 9.5 + Math.random() * 6.0;
      }
    }

    // 3. Animate Christmas Tree Star Topper, Hanging Photo Ornaments & Fairy Light Modes
    topperGroup.rotation.y = elapsed * 0.85;
    topperHalo.scale.setScalar(4.3 + Math.sin(elapsed * 3.2) * 0.45);

    for (let i = 0; i < hangingPhotoOrnaments.length; i++) {
      const orn = hangingPhotoOrnaments[i];
      orn.swayPivot.rotation.z = orn.baseTiltZ + Math.sin(elapsed * 1.9 + orn.phase) * 0.055;
      const targetScale = hoveredPhotoSlot === orn.slotIdx ? 1.18 : 1.0;
      const curS = THREE.MathUtils.lerp(orn.frameHolder.scale.x, targetScale, dt * 10);
      orn.frameHolder.scale.setScalar(curS);
    }

    const modeId = LIGHT_MODES[lightModeIdx].id;
    for (let i = 0; i < bulbChannels.length; i++) {
      const ch = bulbChannels[i];
      if (modeId === 'multicolor') {
        ch.mat.color.setHex(ch.baseHex);
        ch.mat.emissive.setHex(ch.baseHex);
        const pulse = 0.5 + 0.5 * Math.sin(elapsed * 3.6 + i * 0.7);
        ch.mat.emissiveIntensity = 0.4 + Math.pow(pulse, 1.7) * 2.5;
      } else if (modeId === 'rainbow') {
        const hue = (elapsed * 0.18 + i / bulbChannels.length) % 1;
        tmpColor.setHSL(hue, 0.92, 0.6);
        ch.mat.color.copy(tmpColor);
        ch.mat.emissive.copy(tmpColor);
        ch.mat.emissiveIntensity = 2.2;
      } else {
        // Warm classic candlelit gold
        ch.mat.color.setHex(0xffda7b);
        ch.mat.emissive.setHex(0xffbe42);
        const shimmer = 0.65 + 0.35 * Math.sin(elapsed * 2.8 + i * 1.1);
        ch.mat.emissiveIntensity = 1.2 + shimmer * 1.6;
      }
    }
    for (let i = 0; i < bulbGlowSprites.length; i++) {
      const sp = bulbGlowSprites[i];
      sp.mat.color.copy(sp.ch.mat.emissive);
      sp.mat.opacity = 0.25 + Math.min(0.65, sp.ch.mat.emissiveIntensity * 0.25);
    }

    // 4. Update Falling Gifts from Santa
    for (let i = fallingGifts.length - 1; i >= 0; i--) {
      const g = fallingGifts[i];
      g.age += dt;
      g.vel.y -= 5.4 * dt; // Gentle dreamy gravity
      g.mesh.position.addScaledVector(g.vel, dt);
      g.mesh.rotation.x += g.spin.x * dt;
      g.mesh.rotation.y += g.spin.y * dt;
      g.mesh.rotation.z += g.spin.z * dt;

      if (g.mesh.position.y <= -4.1 || g.age > 4.5) {
        // Festive sparkle burst when gift touches the snow
        for (let k = 0; k < 12; k++) {
          const col = fireworkColors[k % fireworkColors.length];
          spawnSpark(
            g.mesh.position,
            (Math.random() - 0.5) * 3.0,
            1.0 + Math.random() * 2.2,
            (Math.random() - 0.5) * 3.0,
            col,
            0.85,
            2.6
          );
        }
        scene.remove(g.mesh);
        fallingGifts.splice(i, 1);
      }
    }

    // 5. Update Sparkles & Fireworks
    for (let i = 0; i < SPARK_MAX; i++) {
      if (sparkAge[i] < sparkLife[i]) {
        sparkAge[i] += dt;
        const p = sparkAge[i] / sparkLife[i];
        if (p >= 1) {
          sparkPos[i * 3 + 1] = -999;
        } else {
          sparkVel[i].y -= sparkGrav[i] * dt;
          sparkVel[i].multiplyScalar(1 - 1.15 * dt);
          sparkPos[i * 3] += sparkVel[i].x * dt;
          sparkPos[i * 3 + 1] += sparkVel[i].y * dt;
          sparkPos[i * 3 + 2] += sparkVel[i].z * dt;
          const fade = 1 - p;
          sparkCol[i * 3] = sparkBaseCol[i * 3] * fade;
          sparkCol[i * 3 + 1] = sparkBaseCol[i * 3 + 1] * fade;
          sparkCol[i * 3 + 2] = sparkBaseCol[i * 3 + 2] * fade;
        }
      }
    }
    sparkGeo.attributes.position.needsUpdate = true;
    sparkGeo.attributes.color.needsUpdate = true;

    // 6. Update Snowfall
    const breeze = Math.sin(elapsed * 0.4) * 0.65;
    for (let i = 0; i < SNOW_COUNT; i++) {
      const idx = i * 3;
      const spd = snowMeta[idx];
      const sway = snowMeta[idx + 1];
      const ph = snowMeta[idx + 2];

      snowPos[idx] += (breeze + Math.sin(elapsed * 1.1 + ph) * sway) * dt;
      snowPos[idx + 1] -= spd * dt;

      if (snowPos[idx + 1] < -9.5) {
        snowPos[idx + 1] = 15.5;
        snowPos[idx] = (Math.random() - 0.5) * 38;
      }
      if (snowPos[idx] > 19) snowPos[idx] -= 38;
      if (snowPos[idx] < -19) snowPos[idx] += 38;
    }
    snowGeo.attributes.position.needsUpdate = true;

    renderer.render(scene, camera);
  }

  animate();
})().catch((err) => {
  console.error('Failed to initialize 3D Christmas Card:', err);
  const loadingEl = document.getElementById('loading');
  if (loadingEl) {
    loadingEl.innerHTML =
      '<div class="loader-icon">⚠️</div><p>Không thể tải Three.js từ CDN. Hãy kiểm tra kết nối mạng và tải lại trang.</p>';
  }
});
