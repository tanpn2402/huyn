/* ==========================================================================
   HUỲN HUỲN — eMAGAZINE INTERACTIVE ENGINE
   Zero-dependency vanilla JS: 3D Hero, Scroll-Scrubbed Canvas Collages,
   Typewriter, Spotlight Stage, Odometer, Accordion, Story Modal & Polaroid Wheel
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. CURATED DATA — 10 PHOTOS & 5 CHAPTERS
     ------------------------------------------------------------------------ */
  const PHOTOS = [
    {
      id: 1,
      src: 'assets/01-sen-cuoi.webp',
      pos: '50% 24%',
      chapterId: 'sen-trang',
      chapterLabel: 'MÙA SEN TRẮNG',
      shortLabel: 'Hồ sen · 01',
      mood: 'RẠNG RỠ · THUẦN KHIẾT',
      title: 'Nụ cười bên hồ sen trắng',
      desc: 'Áo phông trắng giản dị, một bó sen đầu mùa trên tay và nụ cười tươi đến mức làm dịu lại cả buổi chiều.',
      detail: 'Ánh sáng mềm · Tông xanh ngọc & trắng tinh khôi',
    },
    {
      id: 2,
      src: 'assets/02-sen-lang.webp',
      pos: '50% 26%',
      chapterId: 'sen-trang',
      chapterLabel: 'MÙA SEN TRẮNG',
      shortLabel: 'Hồ sen · 02',
      mood: 'TĨNH LẶNG · MƠ MÀNG',
      title: 'Khoảnh khắc nghiêng đầu lặng lẽ',
      desc: 'Không nhìn vào ống kính, chỉ khẽ tựa lan can nhìn ra mặt hồ xanh — một góc nghiêng nhẹ nhàng và rất thơ.',
      detail: 'Góc nghiêng dịu dàng · Sen trắng & mặt hồ',
    },
    {
      id: 3,
      src: 'assets/03-dam-sung.webp',
      pos: '58% 44%',
      chapterId: 'lua-truc',
      chapterLabel: 'LỤA TRẮNG & TRÚC XANH',
      shortLabel: 'Đầm hoa súng · 03',
      mood: 'DỊU DÀNG · THANH TAO',
      title: 'Ngồi bên đầm hoa súng',
      desc: 'Nắng khẽ vương trên mái tóc, váy lụa màu ngà bên cầu gỗ nhỏ và mấy bông súng hồng vừa kịp nở trên mặt nước.',
      detail: 'Cầu gỗ · Váy lụa ngà & hoa súng hồng',
    },
    {
      id: 4,
      src: 'assets/04-truc-vang.webp',
      pos: '50% 28%',
      chapterId: 'lua-truc',
      chapterLabel: 'LỤA TRẮNG & TRÚC XANH',
      shortLabel: 'Hàng trúc vàng · 04',
      mood: 'NHẸ NHÀNG · CỔ ĐIỂN',
      title: 'Dưới bóng hàng trúc vàng',
      desc: 'Khăn voan mỏng hoạ tiết hoa, đứng giữa khoảng xanh của hàng trúc — một nét dịu dàng rất riêng, chẳng cần phô trương.',
      detail: 'Trúc vàng · Nụ cười hiền & khăn voan hoa',
    },
    {
      id: 5,
      src: 'assets/05-non-nuoc.webp',
      pos: '42% 36%',
      chapterId: 'non-nuoc',
      chapterLabel: 'NON NƯỚC MÂY TRỜI',
      shortLabel: 'Sông núi · 05',
      mood: 'KHOÁNG ĐẠT · TỰ DO',
      title: 'Giữa núi non và dòng sông xanh',
      desc: 'Phía sau là núi đá trùng điệp và dòng nước phẳng lặng — khung cảnh rộng lớn đến đâu vẫn chỉ muốn giữ em ở giữa khuôn hình.',
      detail: 'Toàn cảnh thiên nhiên · Sương nhẹ & sông xanh',
    },
    {
      id: 6,
      src: 'assets/06-tan-xanh.webp',
      pos: '54% 44%',
      chapterId: 'non-nuoc',
      chapterLabel: 'NON NƯỚC MÂY TRỜI',
      shortLabel: 'Tán cây xanh · 06',
      mood: 'TRONG TRẺO · AN NHIÊN',
      title: 'Nắng xuyên qua tán lá xanh',
      desc: 'Khẽ vén lọn tóc bên lan can đá cũ dưới vòm cây xanh rì — cảm giác như cả mùa hè mát rượi đều gói gọn trong một tấm ảnh.',
      detail: 'Vòm lá xanh · Lan can đá & nắng sớm',
    },
    {
      id: 7,
      src: 'assets/07-nang-vui.webp',
      pos: '50% 34%',
      chapterId: 'non-nuoc',
      chapterLabel: 'NON NƯỚC MÂY TRỜI',
      shortLabel: 'Nắng chiều · 07',
      mood: 'TƯƠI VUI · DỄ THƯƠNG',
      title: 'Nắng chiều & chữ V tinh nghịch',
      desc: 'Một chút nhí nhảnh rất Huỳn Huỳn giữa nền trời xanh và rặng núi sau lưng — vừa hồn nhiên vừa làm người xem bất giác cười theo.',
      detail: 'Trời xanh · Nụ cười tinh nghịch',
    },
    {
      id: 8,
      src: 'assets/08-san-vuon.webp',
      pos: '56% 30%',
      chapterId: 'san-vuon',
      chapterLabel: 'NẮNG SÂN VƯỜN',
      shortLabel: 'Sân vườn · 08',
      mood: 'AN YÊN · ẤM ÁP',
      title: 'Một chiều nắng nhẹ ở góc quán',
      desc: 'Áo vàng pastel hòa vào ánh nắng rọi qua tán cây, mái tóc buông dài tự nhiên — bình yên đôi khi chỉ giản đơn như một buổi cà phê chiều.',
      detail: 'Tông vàng nắng · Quán cà phê sân vườn',
    },
    {
      id: 9,
      src: 'assets/09-buoi-hen.webp',
      pos: '56% 28%',
      chapterId: 'buoi-hen',
      chapterLabel: 'NHỮNG BUỔI HẸN NHỎ',
      shortLabel: 'Buổi hẹn · 09',
      mood: 'GẦN GŨI · ẤM CÚNG',
      title: 'Nụ cười khẽ bên bàn ăn tối',
      desc: 'Ánh đèn quán ấm, tóc búi gọn gàng và nụ cười thoáng qua khi nhìn điện thoại — một khoảnh khắc chụp vội nhưng lại cực kỳ có hồn.',
      detail: 'Đèn ấm · Khoảnh khắc đời thường',
    },
    {
      id: 10,
      src: 'assets/10-cho-mon.webp',
      pos: '50% 32%',
      chapterId: 'buoi-hen',
      chapterLabel: 'NHỮNG BUỔI HẸN NHỎ',
      shortLabel: 'Chờ món ăn · 10',
      mood: 'ĐÁNG YÊU · CHÂN THẬT',
      title: 'Gương mặt chăm chú chờ món',
      desc: 'Hai tay cầm đôi đũa chống cằm, ánh mắt ngóng xem món sắp ra chưa — tấm ảnh chứng minh chẳng cần tạo dáng cầu kỳ vẫn "cưng xỉu".',
      detail: 'Cà phê sữa đá · Khoảnh khắc đáng yêu nhất',
    },
  ];

  const CHAPTERS = [
    {
      id: 'sen-trang',
      num: '01',
      tag: 'CHƯƠNG 01 · HỒ SEN',
      title: 'Mùa Sen Trắng',
      watermark: 'SEN TRẮNG',
      subtitle: 'Thuần khiết & Rạng rỡ',
      coverPhotoId: 1,
      insetPhotoId: 2,
      photoIds: [1, 2],
      teaser: 'Giữa mặt hồ xanh dịu, chỉ một bó sen trắng và nụ cười khẽ nghiêng đã đủ làm sáng bừng cả khung hình.',
      canvasBlurb: 'Giữa mặt hồ tĩnh lặng, chỉ một bó sen trắng và nụ cười rạng rỡ của em đã đủ làm sáng cả buổi chiều.',
      canvasHighlight: 'nụ cười rạng rỡ',
      modalIntro: 'Hai khung hình đối lập mà hòa quyện: một tấm cười tươi trọn vẹn, một tấm lặng lẽ nghiêng đầu bên mặt nước. Đều nhẹ nhàng và trong veo theo cách rất riêng của Huỳn Huỳn.',
    },
    {
      id: 'lua-truc',
      num: '02',
      tag: 'CHƯƠNG 02 · SẮC LỤA',
      title: 'Lụa Trắng & Trúc Xanh',
      watermark: 'LỤA NGÀ',
      subtitle: 'Dịu dàng & Thanh tao',
      coverPhotoId: 3,
      insetPhotoId: 4,
      photoIds: [3, 4],
      teaser: 'Áo lụa màu ngà bên đầm hoa súng hồng và hàng trúc vàng — vẻ dịu dàng nhẹ tênh như một thước phim cũ.',
      canvasBlurb: 'Váy lụa ngà bên đầm hoa súng hồng, đứng giữa hàng trúc vàng — một vẻ dịu dàng không cần ồn ào.',
      canvasHighlight: 'vẻ dịu dàng',
      modalIntro: 'Khi ánh nắng chiều chạm nhẹ lên tà lụa trắng bên mặt hồ có hoa súng nở và hàng trúc xanh phía sau, mọi nhịp vội vã đều chậm lại một nhịp.',
    },
    {
      id: 'non-nuoc',
      num: '03',
      tag: 'CHƯƠNG 03 · CHUYẾN ĐI',
      title: 'Non Nước Mây Trời',
      watermark: 'MÂY TRỜI',
      subtitle: 'Khoáng đạt & Trong trẻo',
      coverPhotoId: 5,
      insetPhotoId: 6,
      photoIds: [5, 6, 7],
      teaser: 'Núi đá trùng điệp, dòng sông xanh và vòm cây đầy nắng — ba khoảnh khắc từ thơ mộng đến tinh nghịch.',
      canvasBlurb: 'Núi xanh, sông biếc và nắng xuyên qua tán lá — cảnh rộng đến đâu vẫn chỉ muốn giữ em ở giữa khuôn hình.',
      canvasHighlight: 'giữ em ở giữa khuôn hình',
      modalIntro: 'Ba nhịp cảm xúc trong cùng một chuyến đi: đứng giữa trời mây bao la, khẽ vén tóc dưới tán lá xanh và giơ tay tạo dáng chữ V đầy nắng.',
    },
    {
      id: 'san-vuon',
      num: '04',
      tag: 'CHƯƠNG 04 · CHIỀU NẮNG',
      title: 'Nắng Sân Vườn',
      watermark: 'NẮNG CHIỀU',
      subtitle: 'An yên một chiều nắng nhẹ',
      coverPhotoId: 8,
      insetPhotoId: 8,
      photoIds: [8],
      teaser: 'Một buổi cà phê dưới tán cây xanh, sắc áo vàng nhạt dịu mắt và ánh nhìn thư thái không vướng bận.',
      canvasBlurb: 'Một buổi chiều ngồi dưới tán cây, sắc vàng nhạt hòa vào nắng — bình yên đôi khi chỉ giản đơn như thế.',
      canvasHighlight: 'bình yên đôi khi chỉ giản đơn',
      modalIntro: 'Không cần phông nền cầu kỳ, chỉ cần chút nắng lọt qua tán lá sân vườn và vẻ thư thái rất đỗi dễ chịu của em trong một chiều rảnh rang.',
    },
    {
      id: 'buoi-hen',
      num: '05',
      tag: 'CHƯƠNG 05 · ĐỜI THƯỜNG',
      title: 'Những Buổi Hẹn Nhỏ',
      watermark: 'ĐỜI THƯỜNG',
      subtitle: 'Gần gũi & Cưng xỉu',
      coverPhotoId: 10,
      insetPhotoId: 9,
      photoIds: [9, 10],
      teaser: 'Những khoảnh khắc chụp tự nhiên bên bàn ăn — khi thì mỉm cười nhẹ nhàng, lúc lại cầm đũa chờ món cực đáng yêu.',
      canvasBlurb: 'Những lúc chẳng tạo dáng cầu kỳ — chỉ là ánh mắt cười bên bàn ăn hay gương mặt chờ món cực kỳ đáng yêu.',
      canvasHighlight: 'cực kỳ đáng yêu',
      modalIntro: 'Đôi khi những tấm ảnh đẹp nhất lại không nằm ở những nơi xa xôi, mà ở ngay phía đối diện bàn ăn — tự nhiên, ấm áp và chân thật nhất.',
    },
  ];

  const getPhoto = (id) => PHOTOS.find((p) => p.id === id) || PHOTOS[0];

  /* ------------------------------------------------------------------------
     2. HELPER: SPLIT CHARACTERS FOR HERO TITLE
     ------------------------------------------------------------------------ */
  function initSplitChars() {
    const title = document.querySelector('[data-split-chars]');
    if (!title) return;
    const lines = title.querySelectorAll('.hh-line');
    let idx = 0;

    lines.forEach((line) => {
      const text = line.textContent.trim();
      line.textContent = '';
      // Split by words so line wrapping never splits mid-word
      const words = text.split(' ');
      words.forEach((word, wIdx) => {
        const wordSpan = document.createElement('span');
        wordSpan.style.display = 'inline-block';
        wordSpan.style.whiteSpace = 'nowrap';

        Array.from(word).forEach((ch) => {
          const wrap = document.createElement('span');
          wrap.className = 'hh-ch-wrap';
          const inner = document.createElement('span');
          inner.className = 'hh-ch';
          inner.textContent = ch;
          inner.style.setProperty('--d', `${0.06 + idx * 0.028}s`);
          wrap.appendChild(inner);
          wordSpan.appendChild(wrap);
          idx++;
        });

        line.appendChild(wordSpan);
        if (wIdx < words.length - 1) {
          line.appendChild(document.createTextNode(' '));
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. SCENE 0: 3D FLOATING HERO CARDS
     ------------------------------------------------------------------------ */
  const FLY_SLOTS = [
    { photoId: 1, x: 9, y: 18, w: 148, h: 196, z: 0.9, rot: -7, phase: 0.0 },
    { photoId: 3, x: 84, y: 17, w: 142, h: 190, z: 1.0, rot: 6, phase: 1.1 },
    { photoId: 5, x: 13, y: 74, w: 184, h: 126, z: 0.8, rot: 5, phase: 2.3 },
    { photoId: 8, x: 83, y: 73, w: 148, h: 194, z: 0.95, rot: -6, phase: 3.4 },
    { photoId: 4, x: 25, y: 14, w: 112, h: 150, z: 0.55, rot: 4, phase: 4.2 },
    { photoId: 9, x: 72, y: 15, w: 114, h: 150, z: 0.6, rot: -5, phase: 5.0 },
    { photoId: 6, x: 27, y: 82, w: 112, h: 148, z: 0.5, rot: -4, phase: 1.7 },
    { photoId: 10, x: 70, y: 81, w: 118, h: 152, z: 0.65, rot: 7, phase: 2.9 },
  ];

  const flyEls = [];
  let mouseX = 0;
  let mouseY = 0;
  let smoothMouseX = 0;
  let smoothMouseY = 0;

  function initFlyCards() {
    const layer = document.getElementById('hhFlyLayer');
    if (!layer) return;
    layer.innerHTML = '';

    FLY_SLOTS.forEach((slot) => {
      const photo = getPhoto(slot.photoId);
      const card = document.createElement('div');
      card.className = 'hh-fly-card';
      card.style.left = `${slot.x}%`;
      card.style.top = `${slot.y}%`;
      card.style.width = `clamp(${Math.round(slot.w * 0.55)}px, ${(slot.w / 14.4).toFixed(2)}vw, ${slot.w}px)`;
      card.style.height = `clamp(${Math.round(slot.h * 0.55)}px, ${(slot.h / 14.4).toFixed(2)}vw, ${slot.h}px)`;
      card.style.marginLeft = `calc(clamp(${Math.round(slot.w * 0.55)}px, ${(slot.w / 14.4).toFixed(2)}vw, ${slot.w}px) / -2)`;
      card.style.marginTop = `calc(clamp(${Math.round(slot.h * 0.55)}px, ${(slot.h / 14.4).toFixed(2)}vw, ${slot.h}px) / -2)`;

      const img = document.createElement('img');
      img.src = photo.src;
      img.alt = '';
      img.style.objectPosition = photo.pos;
      card.appendChild(img);
      layer.appendChild(card);

      flyEls.push({ el: card, slot });
    });

    window.addEventListener(
      'mousemove',
      (e) => {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
      },
      { passive: true }
    );
  }

  function updateFlyCards(nowSec, s0Progress) {
    smoothMouseX += (mouseX - smoothMouseX) * 0.06;
    smoothMouseY += (mouseY - smoothMouseY) * 0.06;

    const burst = Math.max(0, Math.min(1, s0Progress));
    const isNarrow = window.innerWidth < 768;

    flyEls.forEach(({ el, slot }, i) => {
      if (isNarrow && i >= 4) {
        el.style.opacity = '0';
        return;
      }
      const dxDir = slot.x < 50 ? -1 : 1;
      const dyDir = slot.y < 50 ? -1 : 1;
      const idleX = Math.sin(nowSec * 0.55 + slot.phase) * 8 * slot.z;
      const idleY = Math.cos(nowSec * 0.45 + slot.phase) * 10 * slot.z;
      const mx = smoothMouseX * 22 * slot.z;
      const my = smoothMouseY * 16 * slot.z;
      const burstX = dxDir * burst * 240 * slot.z;
      const burstY = dyDir * burst * 160 * slot.z;
      const scale = 1 + burst * 0.28;
      const rot = slot.rot + dxDir * burst * 12;
      const baseOp = slot.z > 0.7 ? 0.72 : 0.42;
      const op = Math.max(0, baseOp * (1 - burst * 1.15));

      el.style.opacity = op.toFixed(3);
      el.style.transform = `translate3d(${(idleX + mx + burstX).toFixed(1)}px, ${(idleY + my + burstY).toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
    });
  }

  /* ------------------------------------------------------------------------
     4. SCENE 1: HTML5 CANVAS 5-CHAPTER KINETIC COLLAGES
     ------------------------------------------------------------------------ */
  const imgCache = new Map();
  const grayCache = new Map();

  function preloadImages() {
    PHOTOS.forEach((p) => {
      const im = new Image();
      im.decoding = 'async';
      im.src = p.src;
      im.onload = () => {
        imgCache.set(p.id, im);
        // Pre-bake a crisp monochrome archival copy on offscreen canvas
        try {
          const maxDim = 760;
          const ratio = Math.min(1, maxDim / Math.max(im.naturalWidth, im.naturalHeight));
          const cw = Math.max(1, Math.round(im.naturalWidth * ratio));
          const ch = Math.max(1, Math.round(im.naturalHeight * ratio));
          const off = document.createElement('canvas');
          off.width = cw;
          off.height = ch;
          const octx = off.getContext('2d');
          octx.drawImage(im, 0, 0, cw, ch);
          const idata = octx.getImageData(0, 0, cw, ch);
          const d = idata.data;
          for (let i = 0; i < d.length; i += 4) {
            const lum = d[i] * 0.299 + d[i + 1] * 0.587 + d[i + 2] * 0.114;
            // Subtle warm film monochrome contrast
            const c = Math.max(0, Math.min(255, (lum - 128) * 1.12 + 122));
            d[i] = Math.min(255, c * 1.03);
            d[i + 1] = c;
            d[i + 2] = c * 0.94;
          }
          octx.putImageData(idata, 0, 0);
          grayCache.set(p.id, off);
        } catch (_) {
          grayCache.set(p.id, im);
        }
      };
    });
  }

  function parseObjectPos(posStr) {
    const parts = (posStr || '50% 50%').split(' ');
    const fx = (parseFloat(parts[0]) || 50) / 100;
    const fy = (parseFloat(parts[1]) || 50) / 100;
    return [fx, fy];
  }

  function drawCoverImage(ctx, img, x, y, w, h, posStr, zoom = 1) {
    if (!img) return;
    const iw = img.naturalWidth || img.width;
    const ih = img.naturalHeight || img.height;
    if (!iw || !ih) return;

    const [fx, fy] = parseObjectPos(posStr);
    const scale = Math.max(w / iw, h / ih) * zoom;
    const dw = iw * scale;
    const dh = ih * scale;
    const dx = x + (w - dw) * fx;
    const dy = y + (h - dh) * fy;

    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    ctx.drawImage(img, dx, dy, dw, dh);
    ctx.restore();
  }

  function drawWrappedText(ctx, text, x, y, maxWidth, lineHeight, highlightPhrase) {
    const words = text.split(' ');
    const lines = [];
    let current = '';
    for (let i = 0; i < words.length; i++) {
      const test = current ? `${current} ${words[i]}` : words[i];
      if (ctx.measureText(test).width > maxWidth && current) {
        lines.push(current);
        current = words[i];
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);

    lines.forEach((line, idx) => {
      const ly = y + idx * lineHeight;
      if (highlightPhrase && line.includes(highlightPhrase)) {
        const start = line.indexOf(highlightPhrase);
        const before = line.slice(0, start);
        const after = line.slice(start + highlightPhrase.length);
        let cx = x;
        ctx.fillStyle = 'rgba(247, 244, 238, 0.86)';
        ctx.fillText(before, cx, ly);
        cx += ctx.measureText(before).width;
        ctx.fillStyle = '#e8c56e';
        ctx.fillText(highlightPhrase, cx, ly);
        cx += ctx.measureText(highlightPhrase).width;
        ctx.fillStyle = 'rgba(247, 244, 238, 0.86)';
        ctx.fillText(after, cx, ly);
      } else {
        ctx.fillStyle = 'rgba(247, 244, 238, 0.86)';
        ctx.fillText(line, x, ly);
      }
    });
  }

  function wrapLines(ctx, text, maxWidth) {
    const words = text.split(' ');
    const lines = [];
    let current = '';
    for (let i = 0; i < words.length; i++) {
      const test = current ? `${current} ${words[i]}` : words[i];
      if (ctx.measureText(test).width > maxWidth && current) {
        lines.push(current);
        current = words[i];
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  function renderChapterSlide(ctx, w, h, chIndex, localT, nowSec) {
    const ch = CHAPTERS[chIndex];
    const mainPhoto = getPhoto(ch.coverPhotoId);
    const insetPhoto = getPhoto(ch.insetPhotoId);
    const mainImg = imgCache.get(mainPhoto.id);
    const insetGray = grayCache.get(insetPhoto.id) || imgCache.get(insetPhoto.id);
    const isMobile = w < 768;

    // 1. Rich obsidian backdrop + warm champagne ambient glow
    ctx.fillStyle = '#080809';
    ctx.fillRect(0, 0, w, h);

    const glow = ctx.createRadialGradient(w * 0.56, h * 0.45, 20, w * 0.56, h * 0.45, Math.max(w, h) * 0.65);
    glow.addColorStop(0, chIndex % 2 === 0 ? 'rgba(232, 197, 110, 0.13)' : 'rgba(229, 163, 178, 0.11)');
    glow.addColorStop(1, 'rgba(8, 8, 9, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    // 2. Giant background outline watermark typography with horizontal parallax
    ctx.save();
    const wmSize = isMobile ? Math.round(w * 0.24) : Math.round(Math.min(w * 0.165, 230));
    ctx.font = `400 ${wmSize}px "Anton", Impact, sans-serif`;
    ctx.textBaseline = 'middle';
    const wmX = w * 0.06 - (localT - 0.5) * 90;
    const wmY = isMobile ? h * 0.25 : h * 0.34;
    ctx.lineWidth = 1.4;
    ctx.strokeStyle = 'rgba(232, 197, 110, 0.15)';
    ctx.strokeText(ch.watermark, wmX, wmY);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.025)';
    ctx.fillText(ch.num, w * 0.78 + (localT - 0.5) * 45, h * 0.28);
    ctx.restore();

    // 3. Geometric editorial accents (AutoPro-style gold strip & dashed arc)
    ctx.save();
    ctx.fillStyle = '#e8c56e';
    const stripX = isMobile ? 18 : Math.round(w * 0.05);
    const stripY = isMobile ? 96 : Math.round(h * 0.14);
    ctx.fillRect(stripX, stripY, 4, isMobile ? 64 : 118);

    ctx.beginPath();
    ctx.setLineDash([5, 7]);
    ctx.strokeStyle = 'rgba(232, 197, 110, 0.24)';
    ctx.lineWidth = 1.2;
    ctx.arc(w * 0.52, h * 0.5, Math.min(w, h) * (isMobile ? 0.38 : 0.34), -0.6, 2.2);
    ctx.stroke();
    ctx.restore();

    if (!isMobile) {
      // DESKTOP EDITORIAL SPREAD LAYOUT
      // Center full-color focal photo (computed first so left title never overlaps it)
      const mainIsWide = mainPhoto.id === 5;
      const mainW = mainIsWide ? Math.round(Math.min(w * 0.38, 520)) : Math.round(Math.min(w * 0.28, 395));
      const mainH = mainIsWide ? Math.round(mainW * 0.67) : Math.round(Math.min(h * 0.64, mainW * 1.36));
      const mainX = Math.round(w * 0.53 - mainW * 0.48);
      const mainY = Math.round(h * 0.51 - mainH * 0.52 + (localT - 0.5) * 26);

      // Left monochrome archival photo positioned neatly below the chapter title
      const archW = Math.round(Math.min(w * 0.21, 275));
      const archH = Math.round(archW * 1.26);
      const archX = Math.round(w * 0.085);
      const archY = Math.round(h * 0.49 - (localT - 0.5) * 30);

      ctx.save();
      ctx.globalAlpha = 0.82;
      drawCoverImage(ctx, insetGray, archX, archY, archW, archH, insetPhoto.pos, 1.04 + localT * 0.05);
      ctx.strokeStyle = 'rgba(232, 197, 110, 0.32)';
      ctx.lineWidth = 1;
      ctx.strokeRect(archX + 0.5, archY + 0.5, archW - 1, archH - 1);
      ctx.restore();

      // Champagne gold tinted block behind main focal card
      ctx.fillStyle = 'rgba(232, 197, 110, 0.16)';
      ctx.fillRect(mainX + 16, mainY + 16, mainW, mainH);

      ctx.save();
      ctx.shadowColor = 'rgba(0, 0, 0, 0.72)';
      ctx.shadowBlur = 44;
      ctx.shadowOffsetY = 20;
      ctx.fillStyle = '#121214';
      ctx.fillRect(mainX, mainY, mainW, mainH);
      ctx.restore();

      drawCoverImage(ctx, mainImg, mainX, mainY, mainW, mainH, mainPhoto.pos, 1.0 + localT * 0.07);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
      ctx.lineWidth = 1;
      ctx.strokeRect(mainX + 0.5, mainY + 0.5, mainW - 1, mainH - 1);

      // Top-left Chapter Title Lockup — constrained strictly left of mainX with generous Vietnamese diacritic gap
      const headX = stripX + 20;
      const maxTitleW = Math.max(230, mainX - headX - 32);

      ctx.font = '700 11px "Space Mono", monospace';
      ctx.fillStyle = '#e8c56e';
      ctx.textBaseline = 'top';
      ctx.fillText(`${ch.tag}  ·  ${ch.photoIds.length} KHUNG HÌNH`, headX, stripY);

      const titleFontSize = Math.round(Math.min(w * 0.038, 52));
      const titleLineH = Math.round(titleFontSize * 1.24);
      ctx.font = `400 ${titleFontSize}px "Anton", Impact, sans-serif`;
      ctx.fillStyle = '#f7f4ee';
      const titleLines = wrapLines(ctx, ch.title.toUpperCase(), maxTitleW);
      const titleStartY = stripY + 34;
      titleLines.forEach((line, i) => {
        ctx.fillText(line, headX, titleStartY + i * titleLineH);
      });

      const subY = titleStartY + titleLines.length * titleLineH + 6;
      ctx.font = 'italic 400 17px "Playfair Display", Georgia, serif';
      ctx.fillStyle = 'rgba(247, 244, 238, 0.72)';
      ctx.fillText(ch.subtitle, headX, subY);

      // Right-bottom Editorial Blurb
      const blurbX = Math.round(Math.max(mainX + mainW + 38, w * 0.74));
      const blurbW = Math.max(200, w - blurbX - 32);
      const blurbY = Math.round(h * 0.62);

      ctx.fillStyle = '#e8c56e';
      ctx.fillRect(blurbX, blurbY - 16, 36, 2);

      ctx.font = '400 15px "Be Vietnam Pro", sans-serif';
      ctx.textBaseline = 'top';
      drawWrappedText(ctx, ch.canvasBlurb, blurbX, blurbY, blurbW, 25, ch.canvasHighlight);

      ctx.font = '700 10px "Space Mono", monospace';
      ctx.fillStyle = 'rgba(232, 197, 110, 0.8)';
      ctx.fillText(`HUỲN HUỲN  /  ${ch.num}—05`, blurbX, blurbY + 114);
    } else {
      // MOBILE PORTRAIT EDITORIAL SPREAD LAYOUT
      // Extra top clearance below the top-right CHƯƠNG 0X/05 pill so diacritics are never covered
      const pad = 18;
      const headX = pad + 14;
      ctx.font = '700 10px "Space Mono", monospace';
      ctx.fillStyle = '#e8c56e';
      ctx.textBaseline = 'top';
      ctx.fillText(ch.tag, headX, stripY);

      let mFontSize = 31;
      const maxTitleW = w - headX - pad;
      ctx.font = `400 ${mFontSize}px "Anton", Impact, sans-serif`;
      while (mFontSize > 22 && ctx.measureText(ch.title.toUpperCase()).width > maxTitleW) {
        mFontSize -= 2;
        ctx.font = `400 ${mFontSize}px "Anton", Impact, sans-serif`;
      }
      ctx.fillStyle = '#f7f4ee';
      ctx.fillText(ch.title.toUpperCase(), headX, stripY + 26);

      const mainW = Math.round(w - pad * 2 - 20);
      const mainH = Math.round(Math.min(h * 0.43, mainW * 1.12));
      const mainX = Math.round((w - mainW) / 2);
      const mainY = stripY + 80;

      ctx.fillStyle = 'rgba(232, 197, 110, 0.18)';
      ctx.fillRect(mainX + 10, mainY + 10, mainW, mainH);
      drawCoverImage(ctx, mainImg, mainX, mainY, mainW, mainH, mainPhoto.pos, 1.02 + localT * 0.05);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
      ctx.strokeRect(mainX + 0.5, mainY + 0.5, mainW - 1, mainH - 1);

      const blurbY = mainY + mainH + 26;
      ctx.font = '400 14px "Be Vietnam Pro", sans-serif';
      drawWrappedText(ctx, ch.canvasBlurb, pad, blurbY, w - pad * 2, 23, ch.canvasHighlight);
    }

    // 4. Bottom continuous marquee ticker (AutoPro signature!)
    const barH = 38;
    const barY = h - barH;
    ctx.fillStyle = 'rgba(7, 7, 7, 0.86)';
    ctx.fillRect(0, barY, w, barH);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.09)';
    ctx.fillRect(0, barY, w, 1);

    const tickerUnit = `  ◆  ${ch.num} ${ch.title.toUpperCase()}  ◆  HUỲN HUỲN  ◆  ${ch.subtitle.toUpperCase()}  ◆  10 KHUNG HÌNH`;
    ctx.font = '700 11px "Space Mono", monospace';
    ctx.textBaseline = 'middle';
    const unitW = ctx.measureText(tickerUnit).width;
    const offset = (nowSec * 52) % unitW;
    ctx.fillStyle = 'rgba(232, 197, 110, 0.84)';
    for (let tx = -offset; tx < w + unitW; tx += unitW) {
      ctx.fillText(tickerUnit, tx, barY + barH / 2 + 1);
    }
  }

  let canvasEl;
  let canvasCtx;
  let canvasW = 0;
  let canvasH = 0;

  function resizeCanvas() {
    if (!canvasEl) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvasW = window.innerWidth;
    canvasH = window.innerHeight;
    canvasEl.width = Math.round(canvasW * dpr);
    canvasEl.height = Math.round(canvasH * dpr);
    canvasCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function renderScene1Canvas(s1Progress, nowSec) {
    if (!canvasCtx || !canvasW || !canvasH) return;
    const total = CHAPTERS.length;
    const scaled = Math.max(0, Math.min(total - 0.0001, s1Progress * total));
    const curIdx = Math.floor(scaled);
    const localT = scaled - curIdx;

    const wipeStart = 0.78;
    let hudIdx = curIdx;
    let easeW = 0;
    if (localT > wipeStart && curIdx < total - 1) {
      const wt = (localT - wipeStart) / (1 - wipeStart);
      easeW = 1 - Math.pow(1 - wt, 3);
      if (easeW >= 0.5) hudIdx = curIdx + 1;
    }

    // Update chapter pill HUD in sync with visual diagonal wipe midpoint
    const pill = document.getElementById('hhCanvasChapter');
    if (pill) {
      pill.textContent = `CHƯƠNG 0${hudIdx + 1} / 0${total}`;
    }

    // Draw current chapter
    renderChapterSlide(canvasCtx, canvasW, canvasH, curIdx, localT, nowSec);

    // Diagonal dark wipe into next chapter during the last 22% of each slice
    if (localT > wipeStart && curIdx < total - 1) {
      const slant = canvasW * 0.22;
      const cutX = canvasW + slant - easeW * (canvasW + slant * 2);

      canvasCtx.save();
      canvasCtx.beginPath();
      canvasCtx.moveTo(cutX, 0);
      canvasCtx.lineTo(canvasW + slant, 0);
      canvasCtx.lineTo(canvasW + slant, canvasH);
      canvasCtx.lineTo(cutX - slant, canvasH);
      canvasCtx.closePath();
      canvasCtx.clip();

      renderChapterSlide(canvasCtx, canvasW, canvasH, curIdx + 1, 0, nowSec);

      // Crisp champagne gold diagonal leading edge
      canvasCtx.strokeStyle = 'rgba(232, 197, 110, 0.7)';
      canvasCtx.lineWidth = 2;
      canvasCtx.beginPath();
      canvasCtx.moveTo(cutX, 0);
      canvasCtx.lineTo(cutX - slant, canvasH);
      canvasCtx.stroke();
      canvasCtx.restore();
    }
  }

  /* ------------------------------------------------------------------------
     5. SCENE 3: FIVE-SPOTLIGHT STAGE
     ------------------------------------------------------------------------ */
  const spotCols = [];

  function initSpotlights() {
    const container = document.getElementById('hhSpotlights');
    if (!container) return;
    container.innerHTML = '';

    CHAPTERS.forEach((ch) => {
      const p = getPhoto(ch.coverPhotoId);
      const col = document.createElement('div');
      col.className = 'hh-spot-col';
      col.innerHTML = `
        <div class="hh-spot-beam"></div>
        <div class="hh-spot-frame">
          <img src="${p.src}" alt="${ch.title}" style="object-position: ${p.pos}" loading="lazy" />
          <span class="hh-spot-stamp">CHƯƠNG ${ch.num}</span>
        </div>
        <div class="hh-spot-label">${ch.title}</div>
        <div class="hh-spot-sub">${ch.photoIds.length} khung hình</div>
      `;
      container.appendChild(col);
      spotCols.push(col);
    });
  }

  /* ------------------------------------------------------------------------
     6. MASTER SCROLLYTELLING LOOP (SILKY LERP)
     ------------------------------------------------------------------------ */
  const TYPEWRITER_FULL =
    '“Có những ngày trôi qua rất bình thường… nhưng chỉ cần có Huỳn Huỳn trong khung hình, mọi khoảnh khắc bỗng trở nên đáng nhớ.”';

  let targetP = 0;
  let smoothP = 0;

  function computeStoryProgress() {
    const story = document.getElementById('hhStory');
    if (!story) return 0;
    const rect = story.getBoundingClientRect();
    const maxScroll = Math.max(1, story.offsetHeight - window.innerHeight);
    return Math.max(0, Math.min(1, -rect.top / maxScroll));
  }

  function updateGlobalScrollBar() {
    const bar = document.getElementById('hhScrollBar');
    if (!bar) return;
    const maxDoc = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.max(0, Math.min(100, (window.scrollY / maxDoc) * 100));
    bar.style.width = `${pct.toFixed(2)}%`;
  }

  function tickScrollytelling(nowMs) {
    const nowSec = nowMs * 0.001;
    targetP = computeStoryProgress();
    smoothP += (targetP - smoothP) * 0.12;
    const p = smoothP;

    const s0 = document.getElementById('hhScene0');
    const s1 = document.getElementById('hhScene1');
    const s2 = document.getElementById('hhScene2');
    const s3 = document.getElementById('hhScene3');
    const scrollCue = document.getElementById('hhScrollCue');

    // Scene 0: 0.00 -> 0.14
    const s0Out = Math.max(0, Math.min(1, p / 0.13));
    if (s0) {
      s0.style.opacity = (1 - s0Out).toFixed(3);
      s0.style.pointerEvents = s0Out > 0.85 ? 'none' : 'auto';
      s0.style.transform = `scale(${(1 + s0Out * 0.04).toFixed(4)})`;
    }
    if (scrollCue) {
      scrollCue.style.opacity = Math.max(0, 1 - p * 18).toFixed(3);
    }
    if (s0Out < 0.99) {
      updateFlyCards(nowSec, s0Out);
    }

    // Scene 1 (Canvas 5 Chapters): 0.09 -> 0.72
    const s1In = Math.max(0, Math.min(1, (p - 0.07) / 0.06));
    const s1Out = Math.max(0, Math.min(1, (p - 0.70) / 0.05));
    const s1Op = s1In * (1 - s1Out);
    if (s1) {
      s1.style.opacity = s1Op.toFixed(3);
    }
    if (s1Op > 0.01) {
      const s1Progress = Math.max(0, Math.min(1, (p - 0.12) / 0.58));
      renderScene1Canvas(s1Progress, nowSec);
    }

    // Scene 2 (Typewriter Interlude): 0.71 -> 0.86
    const s2In = Math.max(0, Math.min(1, (p - 0.71) / 0.04));
    const s2Out = Math.max(0, Math.min(1, (p - 0.84) / 0.04));
    const s2Op = s2In * (1 - s2Out);
    if (s2) {
      s2.style.opacity = s2Op.toFixed(3);
      if (s2Op > 0.01) {
        const tLocal = Math.max(0, Math.min(1, (p - 0.72) / 0.11));
        const chars = Math.round(tLocal * TYPEWRITER_FULL.length);
        const typeEl = document.getElementById('hhTypeText');
        if (typeEl) typeEl.textContent = TYPEWRITER_FULL.slice(0, chars);
        const prog2 = document.getElementById('hhProg2');
        if (prog2) prog2.style.width = `${(tLocal * 100).toFixed(1)}%`;
      }
    }

    // Scene 3 (Five-Spotlight Stage): 0.85 -> 1.00
    const s3In = Math.max(0, Math.min(1, (p - 0.85) / 0.04));
    if (s3) {
      s3.style.opacity = s3In.toFixed(3);
      if (s3In > 0.01) {
        const s3Local = Math.max(0, Math.min(1, (p - 0.86) / 0.13));
        spotCols.forEach((col, i) => {
          const threshold = i * 0.14;
          col.classList.toggle('is-lit', s3Local >= threshold);
        });
        const prog3 = document.getElementById('hhProg3');
        if (prog3) prog3.style.width = `${(s3Local * 100).toFixed(1)}%`;
      }
    }

    requestAnimationFrame(tickScrollytelling);
  }

  /* ------------------------------------------------------------------------
     7. ROLLING ODOMETER COUNTERS
     ------------------------------------------------------------------------ */
  function buildOdometer(el, targetStr) {
    el.innerHTML = '';
    Array.from(targetStr).forEach((ch, idx) => {
      if (!/\d/.test(ch)) {
        const s = document.createElement('span');
        s.textContent = ch;
        el.appendChild(s);
        return;
      }
      const digit = parseInt(ch, 10);
      const col = document.createElement('span');
      col.className = 'hh-odo-col';
      col.style.transitionDelay = `${idx * 0.12}s`;
      for (let d = 0; d <= 9; d++) {
        const n = document.createElement('span');
        n.textContent = d;
        col.appendChild(n);
      }
      col.dataset.target = String(digit);
      col.style.transform = 'translateY(0%)';
      el.appendChild(col);
    });
  }

  function triggerOdometer(container) {
    container.querySelectorAll('.hh-odo-col').forEach((col) => {
      const target = parseInt(col.dataset.target || '0', 10);
      // Each span is 10% of the 10-digit column height
      col.style.transform = `translateY(-${target * 10}%)`;
    });
  }

  function initOdometers() {
    const stats = document.getElementById('hhStats');
    if (!stats) return;
    stats.querySelectorAll('[data-odo]').forEach((el) => {
      buildOdometer(el, el.dataset.odo);
    });

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            triggerOdometer(stats);
            obs.disconnect();
          }
        });
      },
      { threshold: 0.35 }
    );
    obs.observe(stats);
  }

  /* ------------------------------------------------------------------------
     8. SECTION 2: INTERACTIVE ACCORDION DECK (5 CHAPTERS)
     ------------------------------------------------------------------------ */
  let activeDeckIndex = 0;

  function initAccordionDeck() {
    const deck = document.getElementById('hhDeck');
    if (!deck) return;
    deck.innerHTML = '';

    CHAPTERS.forEach((ch, idx) => {
      const cover = getPhoto(ch.coverPhotoId);
      const card = document.createElement('article');
      card.className = `hh-card${idx === activeDeckIndex ? ' is-active' : ''}`;
      card.setAttribute('tabindex', '0');
      card.setAttribute('role', 'tab');
      card.setAttribute('aria-selected', idx === activeDeckIndex ? 'true' : 'false');

      card.innerHTML = `
        <img class="hh-card-bg" src="${cover.src}" alt="${ch.title}" style="object-position: ${cover.pos}" loading="lazy" />
        <div class="hh-card-scrim"></div>
        <span class="hh-card-index">${ch.num}</span>
        <span class="hh-card-vertical">${ch.title}</span>
        <div class="hh-card-content">
          <span class="hh-card-tag">${ch.tag}</span>
          <h3 class="hh-card-title">${ch.title}</h3>
          <p class="hh-card-teaser">${ch.teaser}</p>
          <div class="hh-card-footer">
            <div class="hh-card-metric">
              <strong>0${ch.photoIds.length}</strong>
              <span>Khung hình</span>
            </div>
            <button type="button" class="hh-btn-gold hh-open-story" data-chapter="${ch.id}">
              MỞ CÂU CHUYỆN →
            </button>
          </div>
        </div>
      `;

      card.addEventListener('click', (e) => {
        const btn = e.target.closest('.hh-open-story');
        if (btn) {
          e.stopPropagation();
          openChapterModal(ch.id);
          return;
        }
        setActiveDeckCard(idx);
      });

      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          if (idx === activeDeckIndex) {
            openChapterModal(ch.id);
          } else {
            setActiveDeckCard(idx);
          }
        }
      });

      deck.appendChild(card);
    });
  }

  function setActiveDeckCard(idx) {
    activeDeckIndex = idx;
    const cards = document.querySelectorAll('#hhDeck .hh-card');
    cards.forEach((card, i) => {
      const active = i === idx;
      card.classList.toggle('is-active', active);
      card.setAttribute('aria-selected', active ? 'true' : 'false');
    });
  }

  /* ------------------------------------------------------------------------
     9. FULL-SCREEN CHAPTER STORY MODAL (B&W -> Color Scroll Reveal)
     ------------------------------------------------------------------------ */
  let modalObserver = null;

  function openChapterModal(chapterId) {
    const chIdx = CHAPTERS.findIndex((c) => c.id === chapterId);
    const ch = CHAPTERS[chIdx] || CHAPTERS[0];
    const nextCh = CHAPTERS[(chIdx + 1) % CHAPTERS.length];
    const cover = getPhoto(ch.coverPhotoId);
    const chPhotos = ch.photoIds.map(getPhoto);

    const modal = document.getElementById('hhModal');
    const scrollBox = document.getElementById('hhModalScroll');
    const body = document.getElementById('hhModalBody');
    const counter = document.getElementById('hhModalCounter');
    if (!modal || !body) return;

    if (modalObserver) {
      modalObserver.disconnect();
      modalObserver = null;
    }

    const entriesHtml = chPhotos
      .map(
        (p, i) => `
        <article class="hh-m-entry${i === 0 ? ' is-focused' : ''}" data-entry-idx="${i + 1}">
          <div class="hh-m-entry-meta">
            <div class="hh-m-entry-idx">0${p.id}</div>
            <div class="hh-m-entry-mood">${p.mood}</div>
          </div>
          <div class="hh-m-photo-wrap">
            <img src="${p.src}" alt="${p.title}" style="object-position: ${p.pos}" />
          </div>
          <div class="hh-m-entry-copy">
            <h3>${p.title}</h3>
            <p>${p.desc}</p>
            <span class="hh-m-detail-tag">${p.detail}</span>
          </div>
        </article>
      `
      )
      .join('');

    body.innerHTML = `
      <section class="hh-m-hero">
        <img class="hh-m-hero-bg" src="${cover.src}" alt="" style="object-position: ${cover.pos}" />
        <div class="hh-m-hero-scrim"></div>
        <div class="hh-m-hero-inner">
          <div>
            <p class="hh-eyebrow">${ch.tag} · ${ch.subtitle.toUpperCase()}</p>
            <h2 class="hh-m-title">${ch.title}</h2>
            <p class="hh-m-intro">${ch.modalIntro}</p>
          </div>
          <div class="hh-m-odos">
            <div class="hh-m-odo-box">
              <div class="hh-odo hh-m-odo-num" data-modal-odo="${ch.num}">${ch.num}</div>
              <div class="hh-m-odo-label">Chương</div>
            </div>
            <div class="hh-m-odo-box">
              <div class="hh-odo hh-m-odo-num" data-modal-odo="0${chPhotos.length}">0${chPhotos.length}</div>
              <div class="hh-m-odo-label">Khung hình</div>
            </div>
          </div>
        </div>
      </section>

      <section class="hh-m-timeline">
        ${entriesHtml}
      </section>

      <div class="hh-m-footer">
        <button type="button" class="hh-btn-ghost" id="hhModalHome">← VỀ TRANG CHÍNH</button>
        <button type="button" class="hh-btn-gold" id="hhModalNext" data-next="${nextCh.id}">
          CHƯƠNG TIẾP: ${nextCh.title.toUpperCase()} →
        </button>
      </div>
    `;

    // Build & trigger modal odometers
    body.querySelectorAll('[data-modal-odo]').forEach((el) => {
      buildOdometer(el, el.dataset.modalOdo);
    });
    requestAnimationFrame(() => {
      requestAnimationFrame(() => triggerOdometer(body));
    });

    counter.textContent = `1/${chPhotos.length}`;

    // Wire modal internal buttons
    const homeBtn = document.getElementById('hhModalHome');
    const nextBtn = document.getElementById('hhModalNext');
    if (homeBtn) homeBtn.addEventListener('click', closeChapterModal);
    if (nextBtn) nextBtn.addEventListener('click', () => openChapterModal(nextCh.id));

    // Scroll-linked grayscale -> vivid color observer
    const entries = body.querySelectorAll('.hh-m-entry');
    modalObserver = new IntersectionObserver(
      (obsEntries) => {
        obsEntries.forEach((oe) => {
          if (oe.isIntersecting) {
            oe.target.classList.add('is-focused');
            const idx = oe.target.dataset.entryIdx || '1';
            counter.textContent = `${idx}/${chPhotos.length}`;
          }
        });
      },
      { root: scrollBox, threshold: 0.42 }
    );
    entries.forEach((ent) => modalObserver.observe(ent));

    scrollBox.scrollTop = 0;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
  }

  function closeChapterModal() {
    const modal = document.getElementById('hhModal');
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (modalObserver) {
      modalObserver.disconnect();
      modalObserver = null;
    }
  }

  /* ------------------------------------------------------------------------
     10. SECTION 3: HIGH-CONTRAST IVORY RADIAL POLAROID WHEEL (ALL 10 PHOTOS)
     ------------------------------------------------------------------------ */
  let wheelIndex = 0;
  const polaroidEls = [];

  function initWheelDialSVG() {
    const svg = document.getElementById('hhWheelDial');
    if (!svg) return;
    const cx = 450;
    const cy = 590;
    const rOuter = 440;
    const rInner = 415;
    let markup = '';

    // Faint arc guides
    markup += `<circle cx="${cx}" cy="${cy}" r="${rOuter}" fill="none" stroke="rgba(20,19,18,0.08)" stroke-width="1" />`;
    markup += `<circle cx="${cx}" cy="${cy}" r="${rOuter - 54}" fill="none" stroke="rgba(20,19,18,0.05)" stroke-dasharray="4 6" stroke-width="1" />`;

    // Calibrated tick marks around upper arc (-70 deg to +70 deg)
    for (let deg = -72; deg <= 72; deg += 3) {
      const rad = ((deg - 90) * Math.PI) / 180;
      const isMajor = deg % 12 === 0;
      const r1 = isMajor ? rInner - 8 : rInner;
      const r2 = rOuter;
      const x1 = (cx + Math.cos(rad) * r1).toFixed(1);
      const y1 = (cy + Math.sin(rad) * r1).toFixed(1);
      const x2 = (cx + Math.cos(rad) * r2).toFixed(1);
      const y2 = (cy + Math.sin(rad) * r2).toFixed(1);
      const stroke = isMajor ? '#c89e39' : 'rgba(20,19,18,0.18)';
      const sw = isMajor ? 2 : 1;
      markup += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}" />`;

      if (deg % 24 === 0) {
        const sx = (cx + Math.cos(rad) * 180).toFixed(1);
        const sy = (cy + Math.sin(rad) * 180).toFixed(1);
        markup += `<line x1="${sx}" y1="${sy}" x2="${x1}" y2="${y1}" stroke="rgba(20,19,18,0.045)" stroke-width="1" />`;
      }
    }

    svg.innerHTML = markup;
  }

  function initPolaroidWheel() {
    initWheelDialSVG();

    const cardsWrap = document.getElementById('hhWheelCards');
    const dotsWrap = document.getElementById('hhWheelDots');
    if (!cardsWrap || !dotsWrap) return;

    cardsWrap.innerHTML = '';
    dotsWrap.innerHTML = '';

    PHOTOS.forEach((p, idx) => {
      const card = document.createElement('div');
      card.className = 'hh-polaroid';
      card.innerHTML = `
        <div class="hh-polaroid-imgwrap">
          <img src="${p.src}" alt="${p.title}" style="object-position: ${p.pos}" loading="lazy" />
          <span class="hh-polaroid-num">${String(p.id).padStart(2, '0')}</span>
        </div>
        <div class="hh-polaroid-foot">
          <span>${p.shortLabel}</span>
          <span>✦</span>
        </div>
      `;

      card.addEventListener('click', () => {
        if (idx === wheelIndex) {
          openLightbox(idx);
        } else {
          setWheelIndex(idx);
        }
      });

      cardsWrap.appendChild(card);
      polaroidEls.push(card);

      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'hh-wheel-dot';
      dot.setAttribute('aria-label', `Khoảnh khắc ${idx + 1}`);
      dot.addEventListener('click', () => setWheelIndex(idx));
      dotsWrap.appendChild(dot);
    });

    const prevBtn = document.getElementById('hhWheelPrev');
    const nextBtn = document.getElementById('hhWheelNext');
    if (prevBtn) prevBtn.addEventListener('click', () => setWheelIndex(wheelIndex - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => setWheelIndex(wheelIndex + 1));

    // Touch swipe support on the wheel stage
    const stage = document.getElementById('hhWheelStage');
    let touchStartX = 0;
    if (stage) {
      stage.addEventListener(
        'touchstart',
        (e) => {
          touchStartX = e.changedTouches[0].clientX;
        },
        { passive: true }
      );
      stage.addEventListener(
        'touchend',
        (e) => {
          const dx = e.changedTouches[0].clientX - touchStartX;
          if (Math.abs(dx) > 40) {
            setWheelIndex(wheelIndex + (dx < 0 ? 1 : -1));
          }
        },
        { passive: true }
      );
    }

    setWheelIndex(0);
  }

  function setWheelIndex(newIdx) {
    const n = PHOTOS.length;
    wheelIndex = ((newIdx % n) + n) % n;

    const isMobile = window.innerWidth < 768;
    const xStep = isMobile ? 112 : 168;
    const arcDrop = isMobile ? 22 : 30;
    const rotStep = isMobile ? 11 : 13;

    polaroidEls.forEach((card, i) => {
      // Shortest signed circular distance
      let delta = i - wheelIndex;
      if (delta > n / 2) delta -= n;
      if (delta < -n / 2) delta += n;

      const absD = Math.abs(delta);
      const isCenter = delta === 0;
      const visible = absD <= (isMobile ? 2 : 3);

      const tx = delta * xStep;
      const ty = absD * absD * arcDrop - (isCenter ? 24 : 0);
      const rot = delta * rotStep;
      const scale = isCenter ? 1.12 : Math.max(0.74, 0.94 - absD * 0.08);
      const op = visible ? Math.max(0.28, 1 - absD * 0.22) : 0;

      card.classList.toggle('is-center', isCenter);
      card.style.zIndex = String(30 - absD);
      card.style.opacity = op.toFixed(2);
      card.style.pointerEvents = visible ? 'auto' : 'none';
      card.style.transform = `translate(-50%, -50%) translate3d(${tx}px, ${ty}px, 0) rotate(${rot}deg) scale(${scale.toFixed(3)})`;
    });

    // Update active photo caption
    const cur = PHOTOS[wheelIndex];
    const tagEl = document.getElementById('hhWheelTag');
    const titleEl = document.getElementById('hhWheelPhotoTitle');
    const descEl = document.getElementById('hhWheelPhotoDesc');
    if (tagEl) tagEl.textContent = `${String(cur.id).padStart(2, '0')} / 10 · ${cur.chapterLabel}`;
    if (titleEl) titleEl.textContent = cur.title;
    if (descEl) descEl.textContent = cur.desc;

    document.querySelectorAll('#hhWheelDots .hh-wheel-dot').forEach((d, i) => {
      d.classList.toggle('is-active', i === wheelIndex);
    });
  }

  /* ------------------------------------------------------------------------
     11. FULL-RESOLUTION PHOTO LIGHTBOX
     ------------------------------------------------------------------------ */
  let lightboxIdx = 0;

  function openLightbox(idx) {
    const lb = document.getElementById('hhLightbox');
    if (!lb) return;
    lightboxIdx = ((idx % PHOTOS.length) + PHOTOS.length) % PHOTOS.length;
    updateLightboxContent();
    lb.classList.add('is-open');
    lb.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
  }

  function updateLightboxContent() {
    const p = PHOTOS[lightboxIdx];
    const img = document.getElementById('hhLbImg');
    const tag = document.getElementById('hhLbTag');
    const title = document.getElementById('hhLbTitle');
    const desc = document.getElementById('hhLbDesc');
    if (img) {
      img.src = p.src;
      img.alt = p.title;
    }
    if (tag) tag.textContent = `${String(p.id).padStart(2, '0')} / 10 · ${p.chapterLabel}`;
    if (title) title.textContent = p.title;
    if (desc) desc.textContent = p.desc;
  }

  function closeLightbox() {
    const lb = document.getElementById('hhLightbox');
    if (!lb) return;
    lb.classList.remove('is-open');
    lb.setAttribute('aria-hidden', 'true');
    const modal = document.getElementById('hhModal');
    if (!modal || !modal.classList.contains('is-open')) {
      document.body.classList.remove('modal-open');
    }
  }

  /* ------------------------------------------------------------------------
     12. OUTRO SEALED NOTE & GLOBAL EVENTS
     ------------------------------------------------------------------------ */
  function initOutroNote() {
    const btn = document.getElementById('hhToggleNote');
    const card = document.getElementById('hhNoteCard');
    if (!btn || !card) return;

    btn.addEventListener('click', () => {
      const opening = card.hidden;
      card.hidden = !opening;
      btn.setAttribute('aria-expanded', opening ? 'true' : 'false');
      btn.textContent = opening ? 'ĐÓNG LỜI NHẮN ✦' : 'MỞ LỜI NHẮN CHO HUỲN HUỲN ✦';
      if (opening) {
        setTimeout(() => card.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 120);
      }
    });
  }

  function initGlobalBindings() {
    const modalBack = document.getElementById('hhModalBack');
    if (modalBack) modalBack.addEventListener('click', closeChapterModal);

    const lbClose = document.getElementById('hhLbClose');
    const lbPrev = document.getElementById('hhLbPrev');
    const lbNext = document.getElementById('hhLbNext');
    const lb = document.getElementById('hhLightbox');
    if (lbClose) lbClose.addEventListener('click', closeLightbox);
    if (lbPrev) {
      lbPrev.addEventListener('click', () => {
        lightboxIdx = (lightboxIdx - 1 + PHOTOS.length) % PHOTOS.length;
        updateLightboxContent();
        setWheelIndex(lightboxIdx);
      });
    }
    if (lbNext) {
      lbNext.addEventListener('click', () => {
        lightboxIdx = (lightboxIdx + 1) % PHOTOS.length;
        updateLightboxContent();
        setWheelIndex(lightboxIdx);
      });
    }
    if (lb) {
      lb.addEventListener('click', (e) => {
        if (e.target === lb) closeLightbox();
      });
    }

    document.addEventListener('keydown', (e) => {
      const lbOpen = lb && lb.classList.contains('is-open');
      const modal = document.getElementById('hhModal');
      const modalOpen = modal && modal.classList.contains('is-open');

      if (e.key === 'Escape') {
        if (lbOpen) closeLightbox();
        else if (modalOpen) closeChapterModal();
      } else if (lbOpen && e.key === 'ArrowLeft') {
        lightboxIdx = (lightboxIdx - 1 + PHOTOS.length) % PHOTOS.length;
        updateLightboxContent();
        setWheelIndex(lightboxIdx);
      } else if (lbOpen && e.key === 'ArrowRight') {
        lightboxIdx = (lightboxIdx + 1) % PHOTOS.length;
        updateLightboxContent();
        setWheelIndex(lightboxIdx);
      }
    });

    window.addEventListener('scroll', updateGlobalScrollBar, { passive: true });
    window.addEventListener('resize', () => {
      resizeCanvas();
      setWheelIndex(wheelIndex);
    });
  }

  /* ------------------------------------------------------------------------
     13. BOOTSTRAP
     ------------------------------------------------------------------------ */
  function init() {
    canvasEl = document.getElementById('hhCanvas');
    if (canvasEl) {
      canvasCtx = canvasEl.getContext('2d');
      resizeCanvas();
    }

    preloadImages();
    initSplitChars();
    initFlyCards();
    initSpotlights();
    initOdometers();
    initAccordionDeck();
    initPolaroidWheel();
    initOutroNote();
    initGlobalBindings();
    updateGlobalScrollBar();

    requestAnimationFrame(tickScrollytelling);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
