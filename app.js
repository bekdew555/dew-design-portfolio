/* ==========================================================================
   DEW DESIGN — KINETIC MOTION GRAPHICS ENGINE
   60fps Reactive Canvas · Shutter Scene Switcher · 3D Coverflow · Calculator
   ========================================================================== */

(function () {
  'use strict';

  // All 17 real artworks from Google Drive "Port"
  const ARTWORKS = [
    { id: 'poster-2', cat: 'poster', catLabel: 'POSTER // AUTOMOTIVE', title: 'Apollo EVO — Hypercar Showcase', caption: 'โปสเตอร์ซูเปอร์คาร์โทนมืดหรูหรา จัดวางองค์ประกอบหลายมุมมองพร้อม Typography', rate: 'Poster Design: ฿70 – ฿3,500', calcMode: 'poster', landscape: false, src: './assets/real/poster/poster-2-apollo.jpg' },
    { id: 'poster-4', cat: 'poster', catLabel: 'POSTER // MOTORSPORT', title: 'Kévin Estre — Porsche 24h Le Mans', caption: 'โปสเตอร์นักแข่งและรถ Porsche GT3 โทนสีแดง Le Mans ตัดเขียว Nürburgring', rate: 'Poster Design: ฿70 – ฿3,500', calcMode: 'poster', landscape: false, src: './assets/real/poster/poster-4-kevin.jpg' },
    { id: 'poster-6', cat: 'poster', catLabel: 'POSTER // AUTOMOTIVE', title: 'McLaren 765LT — Editorial Layout', caption: 'โปสเตอร์รถยนต์จัดวางตัวเลขขนาดใหญ่ซ้อนเลเยอร์พร้อมเจาะดีเทลตัวรถ', rate: 'Poster Design: ฿70 – ฿3,500', calcMode: 'poster', landscape: false, src: './assets/real/poster/poster-6-canva.jpg' },
    { id: 'poster-1', cat: 'poster', catLabel: 'POSTER // ESPORTS', title: 'Air Superiority — Delta Force', caption: 'โปสเตอร์ไฮไลต์สถิติการแข่งขัน Esports (ZTH • HERTAxCL) โทนสีจัดจ้าน', rate: 'Poster Design: ฿70 – ฿3,500', calcMode: 'poster', landscape: false, src: './assets/real/poster/poster-1-air.jpg' },
    { id: 'poster-7', cat: 'poster', catLabel: 'POSTER // ESPORTS KV', title: 'DFI 2026 — Delta Force Invitational', caption: 'คีย์วิชวลโปรโมตทัวร์นาเมนต์เกมและคาแรกเตอร์คอสเพลย์คอมโพสิชันสามเหลี่ยม', rate: 'Poster Design: ฿70 – ฿3,500', calcMode: 'poster', landscape: false, src: './assets/real/poster/poster-7-proj6.jpg' },
    { id: 'poster-3', cat: 'poster', catLabel: 'POSTER // CONCEPTUAL', title: 'The Underwater War — Fine Art', caption: 'โปสเตอร์แนวเซอร์เรียลจัดวางกรอบหลุยส์ทองตัดกับเรือรบและเครื่องบินรบ', rate: 'Poster Design: ฿70 – ฿3,500', calcMode: 'poster', landscape: false, src: './assets/real/poster/poster-3-img.jpg' },
    { id: 'poster-8', cat: 'poster', catLabel: 'POSTER // CAMPAIGN AD', title: 'SMOKING KILL — Conceptual Print Ad', caption: 'โปสเตอร์รณรงค์เชิงแนวคิด เปรียบเทียบควันบุหรี่กับมิสไซล์ AIM-9X', rate: 'Poster Design: ฿70 – ฿3,500', calcMode: 'poster', landscape: false, src: './assets/real/poster/poster-8-proj8.jpg' },
    { id: 'poster-5', cat: 'poster', catLabel: 'POSTER // POP GRAPHIC', title: 'RAY LIGHT — Lamborghini Collage', caption: 'โปสเตอร์ป๊อปกราฟิกผสมภาพซูเปอร์คาร์ Halftone และไอคอนสีสันสดใส', rate: 'Poster Design: ฿70 – ฿3,500', calcMode: 'poster', landscape: false, src: './assets/real/poster/poster-5-raylight.jpg' },

    { id: 'cos-5', cat: 'cosplay', catLabel: 'COSPLAY // PORTRAIT', title: 'Ethereal Light — Cosplay Portrait', caption: 'ภาพถ่ายคอสเพลย์โทนสว่างละมุน เก็บรายละเอียดชุดและแสงย้อนด้านหลัง', rate: 'Cosplay Set 1–5: ฿199 – ฿1,599', calcMode: 'set3', landscape: false, src: './assets/real/cosplay/cos-5.jpg' },
    { id: 'cos-4', cat: 'cosplay', catLabel: 'COSPLAY // OUTDOOR', title: 'Summer Poolside — Natural Sun', caption: 'ภาพถ่ายคอสเพลย์กลางแจ้งรับแสงแดดธรรมชาติ โทนสีสดใสคมชัด', rate: 'Cosplay Set 1–5: ฿199 – ฿1,599', calcMode: 'set2', landscape: false, src: './assets/real/cosplay/cos-4.jpg' },
    { id: 'cos-3', cat: 'cosplay', catLabel: 'COSPLAY // INDOOR', title: 'Warm Curtain — Character Portrait', caption: 'ภาพถ่ายคอสเพลย์ในร่มโทนสีอุ่น เรียบหรู เน้นอินเนอร์ตัวละคร', rate: 'Cosplay Set 1–5: ฿199 – ฿1,599', calcMode: 'set2', landscape: false, src: './assets/real/cosplay/cos-3.jpg' },
    { id: 'cos-1', cat: 'cosplay', catLabel: 'COSPLAY // DUO STORY', title: 'Dramatic Duo — Chiaroscuro', caption: 'ภาพถ่ายคอสเพลย์คู่แนวเล่าเรื่อง ใช้แสงเงาตัดกันอารมณ์ภาพยนตร์', rate: 'Portrait / Cosplay: ฿199 – ฿1,599', calcMode: 'set3', landscape: false, src: './assets/real/cosplay/cos-1.jpg' },
    { id: 'cos-2', cat: 'cosplay', catLabel: 'COSPLAY // MONOCHROME', title: 'Silhouette Noir — B&W Duo', caption: 'ภาพถ่ายเงาย้อนแสงขาว-ดำ High Contrast ดึงเส้นสายและอารมณ์ตัวละคร', rate: 'Portrait / Cosplay: ฿199 – ฿1,599', calcMode: 'set3', landscape: false, src: './assets/real/cosplay/cos-2.jpg' },

    { id: 'cgi-1', cat: 'cgi', catLabel: 'CGI COSPLAY // FANTASY', title: 'Crimson Blood Moon & Ruins', caption: 'ซ้อนฉากทุ่งดอกไม้สีแดง วิหารโบราณ เปียโน และพระจันทร์สีเลือดเต็มเฟรม', rate: 'CGI Cosplay: ฿70 – ฿3,500 (-50% คู่แพ็กถ่าย)', calcMode: 'cgi-only', landscape: true, src: './assets/real/cgi/cgi-1.jpg' },
    { id: 'cgi-2', cat: 'cgi', catLabel: 'CGI COSPLAY // EVENT VFX', title: 'Event Hall to Fantasy Glow VFX', caption: 'เปลี่ยนภาพถ่ายในฮอลล์อีเวนต์ด้วยเอฟเฟกต์ริบบิ้นแสงและดอกไม้เรืองแสง', rate: 'CGI Cosplay: ฿70 – ฿3,500 (-50% คู่แพ็กถ่าย)', calcMode: 'cgi-only', landscape: true, src: './assets/real/cgi/cgi-2.jpg' },
    { id: 'cgi-4', cat: 'cgi', catLabel: 'CGI COSPLAY // COSMIC', title: 'Starlight Ocean — Cosmic CGI', caption: 'แต่งฉากทะเลดวงดาว ผีเสื้อเรืองแสง และท้องฟ้ายามค่ำคืนโทนน้ำเงินคราม', rate: 'CGI Cosplay: ฿70 – ฿3,500 (-50% คู่แพ็กถ่าย)', calcMode: 'cgi-only', landscape: true, src: './assets/real/cgi/cgi-4.jpg' },
    { id: 'cgi-3', cat: 'cgi', catLabel: 'CGI COSPLAY // CONCEPT', title: 'Sunset Galaxy Portal — CGI', caption: 'คอมโพสิชันแฟนตาซีซ้อนมิติกรอบท้องฟ้ากาแล็กซีตัดกับแสงอาทิตย์ตก', rate: 'CGI Cosplay: ฿70 – ฿3,500 (-50% คู่แพ็กถ่าย)', calcMode: 'cgi-only', landscape: true, src: './assets/real/cgi/cgi-3.jpg' }
  ];

  // ========================================================================
  // 1. 60FPS REACTIVE MOTION GRAPHICS BACKGROUND CANVAS
  // ========================================================================
  const canvas = document.getElementById('mg-canvas');
  const ctx = canvas?.getContext('2d');
  let cw = 0;
  let ch = 0;
  let mouseX = 0.5;
  let mouseY = 0.5;
  let smoothX = 0.5;
  let smoothY = 0.5;
  let warpBoost = 0;

  const isMobileInit = window.innerWidth <= 768;
  const streaks = Array.from({ length: isMobileInit ? 16 : 32 }, () => ({
    x: Math.random(),
    y: Math.random(),
    len: 40 + Math.random() * 140,
    speed: 0.0007 + Math.random() * 0.0018,
    alpha: 0.08 + Math.random() * 0.22,
    hue: Math.random() > 0.72 ? '11, 86%, 55%' : '215, 92%, 62%'
  }));

  function resizeCanvas() {
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cw = window.innerWidth;
    ch = window.innerHeight;
    canvas.width = cw * dpr;
    canvas.height = ch * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  let tick = 0;
  function animateCanvas() {
    if (!ctx) return;
    tick += 0.008 + warpBoost * 0.04;
    warpBoost *= 0.92;
    smoothX += (mouseX - smoothX) * 0.07;
    smoothY += (mouseY - smoothY) * 0.07;

    ctx.clearRect(0, 0, cw, ch);

    // Subtle atmospheric radial spotlight following pointer
    const px = smoothX * cw;
    const py = smoothY * ch;
    const grad = ctx.createRadialGradient(px, py, 20, px, py, Math.max(cw, ch) * 0.55);
    grad.addColorStop(0, 'hsla(215, 92%, 56%, 0.11)');
    grad.addColorStop(0.5, 'hsla(11, 86%, 55%, 0.03)');
    grad.addColorStop(1, 'transparent');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, cw, ch);

    // Kinetic rotating orbital viewfinder rings
    const cx = cw * (0.52 + (smoothX - 0.5) * 0.06);
    const cy = ch * (0.5 + (smoothY - 0.5) * 0.06);
    const baseR = Math.min(cw, ch) * 0.34;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(tick * 0.35);
    ctx.strokeStyle = 'hsla(36, 26%, 95%, 0.06)';
    ctx.lineWidth = 1;
    ctx.setLineDash([12, 18]);
    ctx.beginPath();
    ctx.arc(0, 0, baseR, 0, Math.PI * 2);
    ctx.stroke();

    ctx.rotate(-tick * 0.7);
    ctx.strokeStyle = 'hsla(215, 92%, 62%, 0.12)';
    ctx.setLineDash([40, 26, 6, 26]);
    ctx.beginPath();
    ctx.arc(0, 0, baseR * 1.24, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Horizontal motion-graphics kinetic light streaks
    ctx.setLineDash([]);
    streaks.forEach((s) => {
      s.x += s.speed * (1 + warpBoost * 14);
      if (s.x > 1.2) {
        s.x = -0.2;
        s.y = Math.random();
      }
      const sx = s.x * cw;
      const sy = s.y * ch + (smoothY - 0.5) * 28;
      const g = ctx.createLinearGradient(sx - s.len, sy, sx, sy);
      g.addColorStop(0, 'transparent');
      g.addColorStop(1, `hsla(${s.hue}, ${s.alpha + warpBoost * 0.25})`);
      ctx.strokeStyle = g;
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.moveTo(sx - s.len * (1 + warpBoost * 1.8), sy);
      ctx.lineTo(sx, sy);
      ctx.stroke();
    });

    requestAnimationFrame(animateCanvas);
  }
  requestAnimationFrame(animateCanvas);

  // Magnetic Cursor & Hero 3D Parallax Deck
  const cursorEl = document.getElementById('mg-cursor');
  const deckCards = document.querySelectorAll('#parallax-deck .deck-card');

  window.addEventListener('pointermove', (e) => {
    mouseX = e.clientX / window.innerWidth;
    mouseY = e.clientY / window.innerHeight;
    if (cursorEl) {
      cursorEl.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
    }
    const dx = mouseX - 0.5;
    const dy = mouseY - 0.5;
    deckCards.forEach((card) => {
      const depth = Number(card.dataset.depth || 20);
      card.style.marginLeft = `${dx * depth}px`;
      card.style.marginTop = `${dy * depth}px`;
    });
  });

  document.addEventListener('mouseover', (e) => {
    if (!cursorEl) return;
    const interactive = e.target.closest('button, a, .cf-card, .deck-card, input, select');
    cursorEl.classList.toggle('is-hover', Boolean(interactive));
  });

  // ========================================================================
  // 2. ZERO-SCROLL 5-SCENE ENGINE WITH SHUTTER WIPE TRANSITION
  // ========================================================================
  const scenes = Array.from(document.querySelectorAll('.scene'));
  const hudPills = Array.from(document.querySelectorAll('.hud-pill'));
  const timelineNodes = Array.from(document.querySelectorAll('.timeline-node'));
  const shutter = document.getElementById('shutter-overlay');
  const shutterLabel = document.getElementById('shutter-label');

  const mobileSceneBadge = document.getElementById('mobile-scene-badge');

  let currentScene = 0;
  let isTransitioning = false;
  let wheelLockUntil = 0;

  function goToScene(targetIdx, skipShutter = false) {
    const nextIdx = (targetIdx + scenes.length) % scenes.length;
    if (nextIdx === currentScene || isTransitioning) return;

    isTransitioning = true;
    warpBoost = 1;

    const applySwitch = () => {
      scenes.forEach((sc, idx) => {
        sc.classList.toggle('is-active', idx === nextIdx);
        sc.classList.toggle('is-prev', idx < nextIdx);
        if (idx === nextIdx) sc.scrollTop = 0;
      });
      hudPills.forEach((p, idx) => p.classList.toggle('is-active', idx === nextIdx));
      timelineNodes.forEach((n, idx) => n.classList.toggle('is-active', idx === nextIdx));
      if (mobileSceneBadge) {
        mobileSceneBadge.textContent = `0${nextIdx + 1} / 0${scenes.length}`;
      }
      currentScene = nextIdx;
    };

    if (skipShutter || !shutter) {
      applySwitch();
      isTransitioning = false;
      return;
    }

    shutterLabel.textContent = scenes[nextIdx].dataset.label || `SCENE 0${nextIdx + 1}`;
    shutter.classList.remove('is-wiping');
    void shutter.offsetWidth;
    shutter.classList.add('is-wiping');

    setTimeout(applySwitch, 240);
    setTimeout(() => {
      shutter.classList.remove('is-wiping');
      isTransitioning = false;
    }, 580);
  }

  document.querySelectorAll('[data-goto]').forEach((el) => {
    el.addEventListener('click', () => goToScene(Number(el.dataset.goto)));
  });

  document.getElementById('scene-prev-btn')?.addEventListener('click', () => goToScene(currentScene - 1));
  document.getElementById('scene-next-btn')?.addEventListener('click', () => goToScene(currentScene + 1));

  // Mouse wheel triggers horizontal scene switch (NEVER vertical page scroll)
  window.addEventListener(
    'wheel',
    (e) => {
      const lb = document.getElementById('lightbox');
      if (lb && !lb.hidden) return;
      if (window.innerWidth <= 1024) return; // allow touch/small-screen internal scroll safety

      const now = Date.now();
      if (now < wheelLockUntil) return;
      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (Math.abs(delta) < 22) return;

      wheelLockUntil = now + 720;
      if (currentScene === 2 && Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        // Horizontal trackpad gesture in 3D Reel rotates carousel!
        rotateReel(delta > 0 ? 1 : -1);
      } else {
        goToScene(delta > 0 ? currentScene + 1 : currentScene - 1);
      }
    },
    { passive: true }
  );

  // Touch swipe left/right with horizontal-vs-vertical disambiguation
  let touchStartX = 0;
  let touchStartY = 0;
  window.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
  }, { passive: true });

  window.addEventListener('touchend', (e) => {
    const lb = document.getElementById('lightbox');
    if (lb && !lb.hidden) return;
    if (e.target.closest('#cgi-stage-box, input[type="range"], .reel-filters')) return;

    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.35) {
      if (currentScene === 2 && e.target.closest('#coverflow-arena')) {
        rotateReel(dx < 0 ? 1 : -1);
      } else {
        goToScene(dx < 0 ? currentScene + 1 : currentScene - 1);
      }
    }
  }, { passive: true });

  // Keyboard navigation: Arrows & 1–5
  document.addEventListener('keydown', (e) => {
    const lb = document.getElementById('lightbox');
    if (lb && !lb.hidden) {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') openLightboxAt(lbIndex - 1);
      if (e.key === 'ArrowRight') openLightboxAt(lbIndex + 1);
      return;
    }
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
    if (e.key === 'ArrowRight') goToScene(currentScene + 1);
    if (e.key === 'ArrowLeft') goToScene(currentScene - 1);
    if (['1', '2', '3', '4', '5'].includes(e.key)) {
      goToScene(Number(e.key) - 1);
    }
  });

  // ========================================================================
  // 3. SCENE 03: 3D COVERFLOW ARCHIVE REEL (ALL 17 ARTWORKS)
  // ========================================================================
  const cfArena = document.getElementById('coverflow-arena');
  const rfBtns = document.querySelectorAll('.reel-filter-btn');
  const reelCat = document.getElementById('reel-active-cat');
  const reelTitle = document.getElementById('reel-active-title');
  const reelCaption = document.getElementById('reel-active-caption');
  const reelCounter = document.getElementById('reel-counter');

  let filteredWorks = [...ARTWORKS];
  let reelIndex = 0;

  function buildCoverFlow() {
    if (!cfArena) return;
    cfArena.innerHTML = filteredWorks
      .map(
        (item, idx) => `
      <article class="cf-card ${item.landscape ? 'is-landscape' : ''}" data-cf-idx="${idx}">
        <img src="${item.src}" alt="${item.title}" />
      </article>
    `
      )
      .join('');

    cfArena.querySelectorAll('.cf-card').forEach((card) => {
      card.addEventListener('click', () => {
        const idx = Number(card.dataset.cfIdx);
        if (idx === reelIndex) {
          openLightboxAt(idx);
        } else {
          reelIndex = idx;
          layoutCoverFlow();
        }
      });
    });

    layoutCoverFlow();
  }

  function layoutCoverFlow() {
    const cards = cfArena?.querySelectorAll('.cf-card') || [];
    const total = filteredWorks.length;
    if (!total) return;

    cards.forEach((card, idx) => {
      let offset = idx - reelIndex;
      // Wrap circularly for seamless infinite 3D deck feel
      if (offset > total / 2) offset -= total;
      if (offset < -total / 2) offset += total;

      const abs = Math.abs(offset);
      const isCenter = offset === 0;
      const hidden = abs > 3;

      const stepX = window.innerWidth < 520 ? 128 : window.innerWidth < 820 ? 175 : 255;
      const tx = offset * stepX;
      const tz = isCenter ? 90 : -110 - abs * 65;
      const ry = isCenter ? 0 : offset > 0 ? -36 : 36;
      const sc = isCenter ? 1 : Math.max(0.68, 0.88 - abs * 0.08);

      card.classList.toggle('is-center', isCenter);
      card.style.opacity = hidden ? '0' : isCenter ? '1' : String(Math.max(0.28, 0.78 - abs * 0.2));
      card.style.pointerEvents = hidden ? 'none' : 'auto';
      card.style.zIndex = String(20 - abs);
      card.style.filter = isCenter ? 'none' : 'brightness(0.62)';
      card.style.transform = `translate3d(${tx}px, 0, ${tz}px) rotateY(${ry}deg) scale(${sc})`;
    });

    const active = filteredWorks[reelIndex];
    if (active) {
      reelCat.textContent = active.catLabel;
      reelTitle.textContent = active.title;
      reelCaption.textContent = active.caption;
      reelCounter.textContent = `${String(reelIndex + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
    }
  }

  function rotateReel(dir) {
    if (!filteredWorks.length) return;
    reelIndex = (reelIndex + dir + filteredWorks.length) % filteredWorks.length;
    layoutCoverFlow();
  }

  document.getElementById('reel-prev-btn')?.addEventListener('click', () => rotateReel(-1));
  document.getElementById('reel-next-btn')?.addEventListener('click', () => rotateReel(1));
  document.getElementById('reel-inspect-btn')?.addEventListener('click', () => openLightboxAt(reelIndex));

  rfBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const f = btn.dataset.filter;
      rfBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      filteredWorks = f === 'all' ? [...ARTWORKS] : ARTWORKS.filter((w) => w.cat === f);
      reelIndex = 0;
      buildCoverFlow();
    });
  });

  buildCoverFlow();
  window.addEventListener('resize', layoutCoverFlow);

  // ========================================================================
  // 4. LIGHTBOX INSPECTOR
  // ========================================================================
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lb-img');
  const lbCat = document.getElementById('lb-cat');
  const lbTitle = document.getElementById('lb-title');
  const lbDesc = document.getElementById('lb-desc');
  const lbRate = document.getElementById('lb-rate');
  let lbIndex = 0;

  function openLightboxAt(idx) {
    if (!filteredWorks.length || !lightbox) return;
    lbIndex = (idx + filteredWorks.length) % filteredWorks.length;
    const item = filteredWorks[lbIndex];
    lbImg.src = item.src;
    lbImg.alt = item.title;
    lbCat.textContent = item.catLabel;
    lbTitle.textContent = item.title;
    lbDesc.textContent = item.caption;
    lbRate.textContent = item.rate;
    lightbox.hidden = false;
  }

  function closeLightbox() {
    if (lightbox) lightbox.hidden = true;
  }

  document.getElementById('lb-close-btn')?.addEventListener('click', closeLightbox);
  document.getElementById('lb-prev-btn')?.addEventListener('click', () => openLightboxAt(lbIndex - 1));
  document.getElementById('lb-next-btn')?.addEventListener('click', () => openLightboxAt(lbIndex + 1));
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.getElementById('lb-book-btn')?.addEventListener('click', () => {
    const item = filteredWorks[lbIndex];
    closeLightbox();
    selectBookingDeck('rates');
    if (item) {
      setCalculatorMode(item.calcMode || 'poster', item.calcMode === 'set5');
    }
    goToScene(4);
  });

  // ========================================================================
  // 5. SCENE 04: CGI COSPLAY INTERACTIVE FX LAB
  // ========================================================================
  const cgiBox = document.getElementById('cgi-stage-box');
  const cgiSlider = document.getElementById('cgi-slider');
  const cgiBaseImg = document.getElementById('cgi-img-base');
  const cgiTopClip = document.getElementById('cgi-before-clip');
  const cgiDivider = document.getElementById('cgi-divider');
  const cgiBadgeL = document.getElementById('cgi-badge-l');
  const cgiBadgeR = document.getElementById('cgi-badge-r');
  const cgiModeCards = document.querySelectorAll('.cgi-mode-card');

  function setCgiSplit(val) {
    if (!cgiBox) return;
    cgiBox.style.setProperty('--split', `${val}%`);
    if (cgiSlider) cgiSlider.value = String(val);
  }

  cgiSlider?.addEventListener('input', (e) => setCgiSplit(e.target.value));

  cgiModeCards.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.cgiMode;
      cgiModeCards.forEach((b) => b.classList.toggle('is-active', b === btn));

      if (mode === 'split') {
        cgiBaseImg.src = './assets/real/cgi/cgi-4.jpg';
        cgiTopClip.hidden = false;
        cgiDivider.hidden = false;
        cgiSlider.hidden = false;
        cgiBadgeL.hidden = false;
        cgiBadgeL.textContent = 'LAYER A // SUNSET GALAXY';
        cgiBadgeR.textContent = 'LAYER B // COSMIC OCEAN';
        setCgiSplit(50);
      } else if (mode === 'bloodmoon') {
        cgiBaseImg.src = './assets/real/cgi/cgi-1.jpg';
        cgiTopClip.hidden = true;
        cgiDivider.hidden = true;
        cgiSlider.hidden = true;
        cgiBadgeL.hidden = true;
        cgiBadgeR.textContent = 'CGI VFX // CRIMSON BLOOD MOON';
      } else if (mode === 'eventglow') {
        cgiBaseImg.src = './assets/real/cgi/cgi-2.jpg';
        cgiTopClip.hidden = true;
        cgiDivider.hidden = true;
        cgiSlider.hidden = true;
        cgiBadgeL.hidden = true;
        cgiBadgeR.textContent = 'CGI VFX // EVENT FLOOR TO FANTASY';
      }
    });
  });

  document.getElementById('cgi-to-calc-btn')?.addEventListener('click', () => {
    selectBookingDeck('rates');
    setCalculatorMode('set2', true);
    goToScene(4);
  });

  // ========================================================================
  // 6. SCENE 05: RATES + 50% CGI DISCOUNT CALCULATOR + SOCIAL QR HUB
  // ========================================================================
  const deckTabs = document.querySelectorAll('.deck-tab');
  const panelRates = document.getElementById('panel-rates');
  const panelSocial = document.getElementById('panel-social');

  function selectBookingDeck(tabName) {
    deckTabs.forEach((t) => t.classList.toggle('is-active', t.dataset.deckTab === tabName));
    if (panelRates) panelRates.hidden = tabName !== 'rates';
    if (panelSocial) panelSocial.hidden = tabName !== 'social';
  }

  deckTabs.forEach((t) => t.addEventListener('click', () => selectBookingDeck(t.dataset.deckTab)));

  document.getElementById('hud-book-btn')?.addEventListener('click', () => {
    selectBookingDeck('social');
    goToScene(4);
  });
  document.getElementById('about-social-btn')?.addEventListener('click', () => {
    selectBookingDeck('social');
    goToScene(4);
  });
  document.getElementById('jump-social-tab-btn')?.addEventListener('click', () => selectBookingDeck('social'));

  // Smart Calculator Logic
  const serviceSel = document.getElementById('calc-service');
  const customWrap = document.getElementById('custom-slider-wrap');
  const customLabel = document.getElementById('custom-slider-label');
  const customValEl = document.getElementById('custom-slider-val');
  const customRange = document.getElementById('calc-custom-range');

  const cgiAddonWrap = document.getElementById('cgi-addon-wrap');
  const cgiCheck = document.getElementById('calc-add-cgi');
  const cgiToggleText = document.getElementById('cgi-toggle-text');
  const cgiPriceWrap = document.getElementById('cgi-price-slider-wrap');
  const cgiRange = document.getElementById('calc-cgi-range');
  const cgiValEl = document.getElementById('cgi-price-val');

  const calcLines = document.getElementById('calc-lines');
  const calcTotal = document.getElementById('calc-total');
  const copyToast = document.getElementById('copy-toast');
  const tierChips = document.querySelectorAll('.tier-chip');

  const PACKAGES = {
    set1: { label: 'Cosplay เซ็ต 1 (30 ใบ)', price: 199, photo: true, freeCgi: false },
    set2: { label: 'Cosplay เซ็ต 2 (100–120 ใบ)', price: 399, photo: true, freeCgi: false },
    set3: { label: 'Cosplay เซ็ต 3 (150–200 ใบ)', price: 799, photo: true, freeCgi: false },
    set4: { label: 'Cosplay เซ็ต 4 (300 ใบ)', price: 999, photo: true, freeCgi: false },
    set5: { label: 'Cosplay เซ็ต 5 (ไม่จำกัด + ฟรี CGI)', price: 1599, photo: true, freeCgi: true },
    hourly: { label: 'ถ่ายภาพ Portrait (รายชั่วโมง)', min: 500, max: 1500, def: 800, photo: true, freeCgi: false },
    poster: { label: 'ออกแบบ Poster Design', min: 70, max: 3500, def: 500, photo: false, freeCgi: false },
    'cgi-only': { label: 'ทำ CGI Cosplay (ส่งไฟล์มาทำ)', min: 70, max: 3500, def: 600, photo: false, freeCgi: false }
  };

  const fmt = (n) => '฿' + Math.round(n).toLocaleString('th-TH');
  let latestBrief = '';

  function syncRangeConfig(mode) {
    const p = PACKAGES[mode];
    if (p.min !== undefined) {
      customWrap.hidden = false;
      customRange.min = String(p.min);
      customRange.max = String(p.max);
      customRange.value = String(p.def);
      customLabel.textContent = mode === 'hourly' ? 'เรทรายชั่วโมง (฿500–1,500)' : 'ระดับงบประมาณ (฿70–3,500)';
    } else {
      customWrap.hidden = true;
    }
    tierChips.forEach((c) => c.classList.toggle('is-selected', c.dataset.tier === mode));
  }

  function recalc() {
    const mode = serviceSel.value;
    const p = PACKAGES[mode];
    const base = p.price !== undefined ? p.price : Number(customRange.value);
    if (!customWrap.hidden) {
      customValEl.textContent = mode === 'hourly' ? `${fmt(base)}/ชม.` : fmt(base);
    }

    cgiAddonWrap.hidden = !p.photo;
    const addCgi = p.photo && cgiCheck.checked;
    const cgiNorm = Number(cgiRange.value);
    cgiValEl.textContent = fmt(cgiNorm);

    let html = `<div class="calc-line"><span>${p.label}</span><span>${fmt(base)}</span></div>`;
    let brief = ['=== DEW DESIGN // BRIEF ===', `บริการ: ${p.label} (${fmt(base)})`];
    let total = base;

    if (p.photo) {
      if (p.freeCgi) {
        cgiPriceWrap.hidden = true;
        cgiToggleText.textContent = 'เซ็ต 5 แถมฟรี CGI Cosplay ในแพ็กเกจ!';
        if (addCgi) {
          html += `<div class="calc-line is-save"><span>+ สิทธิ์ฟรี CGI Cosplay</span><span>ฟรี (฿0)</span></div>`;
          brief.push('CGI Cosplay: ฟรี (รวมในเซ็ต 5)');
        }
      } else {
        cgiPriceWrap.hidden = !addCgi;
        cgiToggleText.textContent = 'เพิ่ม CGI Cosplay คู่แพ็กถ่ายภาพ (ลดทันที 50%)';
        if (addCgi) {
          const disc = Math.round(cgiNorm * 0.5);
          total += disc;
          html += `<div class="calc-line"><span>+ CGI (ปกติ ${fmt(cgiNorm)})</span><span>${fmt(cgiNorm)}</span></div>`;
          html += `<div class="calc-line is-save"><span>ส่วนลดคู่แพ็กถ่ายภาพ (-50%)</span><span>-${fmt(cgiNorm - disc)}</span></div>`;
          brief.push(`CGI Cosplay: ปกติ ${fmt(cgiNorm)} → ลด 50% เหลือ ${fmt(disc)}`);
        }
      }
    }

    calcLines.innerHTML = html;
    calcTotal.textContent = fmt(total);
    brief.push(`ยอดประเมินสุทธิ: ${fmt(total)}`);
    brief.push('IG: @dedewsirawich | TikTok: @daaasirawit');
    latestBrief = brief.join('\n');
  }

  function setCalculatorMode(mode, enableCgi) {
    serviceSel.value = mode;
    syncRangeConfig(mode);
    if (typeof enableCgi === 'boolean') cgiCheck.checked = enableCgi;
    recalc();
  }

  serviceSel?.addEventListener('change', () => {
    syncRangeConfig(serviceSel.value);
    recalc();
  });
  customRange?.addEventListener('input', recalc);
  cgiCheck?.addEventListener('change', recalc);
  cgiRange?.addEventListener('input', recalc);

  tierChips.forEach((chip) => {
    chip.addEventListener('click', () => setCalculatorMode(chip.dataset.tier, chip.dataset.tier === 'set5'));
  });

  syncRangeConfig(serviceSel.value);
  recalc();

  document.getElementById('copy-brief-btn')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(latestBrief);
      copyToast.textContent = 'คัดลอกสรุปบรีฟแล้ว! วางส่งทาง IG @dedewsirawich ได้ทันที';
    } catch (_e) {
      copyToast.textContent = 'พร้อมส่งบรีฟแล้ว กดเปิดแท็บ Social QR เพื่อทักแชทได้เลยครับ';
    }
    copyToast.hidden = false;
  });

  document.querySelectorAll('.copy-handle-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const h = btn.dataset.handle;
      const orig = btn.textContent;
      try {
        await navigator.clipboard.writeText(h);
        btn.textContent = `คัดลอก ${h} ✓`;
        setTimeout(() => (btn.textContent = orig), 2000);
      } catch (_e) {
        btn.textContent = h;
      }
    });
  });
})();
