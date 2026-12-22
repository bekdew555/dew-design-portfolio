/* ==========================================================================
   DEW DESIGN — Portfolio Interactivity & Smart Bundle Calculator
   ========================================================================== */

(function () {
  'use strict';

  // All 17 real artworks imported from Google Drive folder "Port"
  const ARTWORKS = [
    // POSTER DESIGN (8)
    {
      id: 'poster-2',
      category: 'poster',
      categoryLabel: 'POSTER // AUTOMOTIVE',
      title: 'Apollo EVO — Hypercar Showcase',
      caption: 'โปสเตอร์ซูเปอร์คาร์โทนมืดหรูหรา จัดวางองค์ประกอบหลายมุมมองพร้อมโลโก้และ Typography',
      rateHint: 'เรทงานออกแบบ Poster: ฿70 – ฿3,500',
      calcMode: 'poster',
      shape: 'portrait',
      src: './assets/real/poster/poster-2-apollo.jpg'
    },
    {
      id: 'poster-4',
      category: 'poster',
      categoryLabel: 'POSTER // MOTORSPORT',
      title: 'Kévin Estre — Porsche 24h Le Mans',
      caption: 'โปสเตอร์นักแข่งและรถ Porsche GT3 โทนสีตัดกันระหว่างแดง Le Mans และเขียว Nürburgring',
      rateHint: 'เรทงานออกแบบ Poster: ฿70 – ฿3,500',
      calcMode: 'poster',
      shape: 'portrait',
      src: './assets/real/poster/poster-4-kevin.jpg'
    },
    {
      id: 'poster-6',
      category: 'poster',
      categoryLabel: 'POSTER // AUTOMOTIVE',
      title: 'McLaren 765LT — Editorial Layout',
      caption: 'งานออกแบบโปสเตอร์รถยนต์จัดวางตัวเลขขนาดใหญ่ซ้อนเลเยอร์พร้อมภาพเจาะดีเทลตัวรถ',
      rateHint: 'เรทงานออกแบบ Poster: ฿70 – ฿3,500',
      calcMode: 'poster',
      shape: 'portrait',
      src: './assets/real/poster/poster-6-canva.jpg'
    },
    {
      id: 'poster-1',
      category: 'poster',
      categoryLabel: 'POSTER // ESPORTS',
      title: 'Air Superiority — Delta Force Esports',
      caption: 'โปสเตอร์ไฮไลต์สถิติการแข่งขัน Esports (ZTH • HERTAxCL) โทนสีจัดจ้านพร้อมเอฟเฟกต์แสง',
      rateHint: 'เรทงานออกแบบ Poster: ฿70 – ฿3,500',
      calcMode: 'poster',
      shape: 'portrait',
      src: './assets/real/poster/poster-1-air.jpg'
    },
    {
      id: 'poster-7',
      category: 'poster',
      categoryLabel: 'POSTER // ESPORTS KV',
      title: 'DFI 2026 — Delta Force Invitational',
      caption: 'คีย์วิชวลโปรโมตทัวร์นาเมนต์เกมและคาแรกเตอร์คอสเพลย์ จัดคอมโพสิชันสามเหลี่ยมพร้อมโลโก้รายการ',
      rateHint: 'เรทงานออกแบบ Poster: ฿70 – ฿3,500',
      calcMode: 'poster',
      shape: 'portrait',
      src: './assets/real/poster/poster-7-proj6.jpg'
    },
    {
      id: 'poster-3',
      category: 'poster',
      categoryLabel: 'POSTER // CONCEPTUAL',
      title: 'The Underwater War — Fine Art Concept',
      caption: 'โปสเตอร์แนวเซอร์เรียลจัดวางกรอบหลุยส์ทองตัดกับภาพเรือรบและเครื่องบินรบเหนือเมฆ',
      rateHint: 'เรทงานออกแบบ Poster: ฿70 – ฿3,500',
      calcMode: 'poster',
      shape: 'portrait',
      src: './assets/real/poster/poster-3-img.jpg'
    },
    {
      id: 'poster-8',
      category: 'poster',
      categoryLabel: 'POSTER // CAMPAIGN AD',
      title: 'SMOKING KILL — Conceptual Print Ad',
      caption: 'โปสเตอร์โฆษณารณรงค์เชิงแนวคิด เปรียบเทียบควันบุหรี่กับมิสไซล์ตรวจจับความร้อน AIM-9X',
      rateHint: 'เรทงานออกแบบ Poster: ฿70 – ฿3,500',
      calcMode: 'poster',
      shape: 'portrait',
      src: './assets/real/poster/poster-8-proj8.jpg'
    },
    {
      id: 'poster-5',
      category: 'poster',
      categoryLabel: 'POSTER // POP GRAPHIC',
      title: 'RAY LIGHT — Lamborghini Pop Collage',
      caption: 'โปสเตอร์แนวป๊อปกราฟิกผสมภาพซูเปอร์คาร์ ขาว-ดำ Halftone และไอคอนโซเชียลสีสันสดใส',
      rateHint: 'เรทงานออกแบบ Poster: ฿70 – ฿3,500',
      calcMode: 'poster',
      shape: 'portrait',
      src: './assets/real/poster/poster-5-raylight.jpg'
    },

    // COSPLAY & PORTRAIT PHOTOGRAPHY (5)
    {
      id: 'cos-5',
      category: 'cosplay',
      categoryLabel: 'COSPLAY // PORTRAIT',
      title: 'Ethereal Light — Cosplay Portrait',
      caption: 'ภาพถ่ายคอสเพลย์โทนสว่างละมุน เก็บรายละเอียดชุดแฟนตาซีและแสงย้อนด้านหลังอย่างนุ่มนวล',
      rateHint: 'แพ็กเกจถ่ายภาพ Cosplay: เซ็ต 1–5 (฿199 – ฿1,599)',
      calcMode: 'set3',
      shape: 'portrait',
      src: './assets/real/cosplay/cos-5.jpg'
    },
    {
      id: 'cos-4',
      category: 'cosplay',
      categoryLabel: 'COSPLAY // OUTDOOR',
      title: 'Summer Poolside — Natural Sunlight',
      caption: 'ภาพถ่ายคอสเพลย์กลางแจ้งรับแสงแดดธรรมชาติ โทนสีสดใสคมชัดพร้อมโบเก้ฉากหลังละมุน',
      rateHint: 'แพ็กเกจถ่ายภาพ Cosplay: เซ็ต 1–5 (฿199 – ฿1,599)',
      calcMode: 'set2',
      shape: 'portrait',
      src: './assets/real/cosplay/cos-4.jpg'
    },
    {
      id: 'cos-3',
      category: 'cosplay',
      categoryLabel: 'COSPLAY // INDOOR',
      title: 'Warm Curtain — Character Portrait',
      caption: 'ภาพถ่ายคอสเพลย์ในร่มโทนสีอุ่น เรียบหรู เน้นอินเนอร์และท่าโพสที่เป็นธรรมชาติ',
      rateHint: 'แพ็กเกจถ่ายภาพ Cosplay: เซ็ต 1–5 (฿199 – ฿1,599)',
      calcMode: 'set2',
      shape: 'portrait',
      src: './assets/real/cosplay/cos-3.jpg'
    },
    {
      id: 'cos-1',
      category: 'cosplay',
      categoryLabel: 'COSPLAY // DUO STORY',
      title: 'Dramatic Duo — Warm Chiaroscuro',
      caption: 'ภาพถ่ายคอสเพลย์คู่แนวเล่าเรื่อง ใช้แสงเงาตัดกันสร้างบรรยากาศอารมณ์ภาพยนตร์',
      rateHint: 'ถ่ายภาพ Portrait / Cosplay: ฿199 – ฿1,599 หรือ ฿500–1,500/ชม.',
      calcMode: 'set3',
      shape: 'square',
      src: './assets/real/cosplay/cos-1.jpg'
    },
    {
      id: 'cos-2',
      category: 'cosplay',
      categoryLabel: 'COSPLAY // MONOCHROME',
      title: 'Silhouette Noir — Black & White Duo',
      caption: 'ภาพถ่ายเงาย้อนแสงขาว-ดำ High Contrast ดึงเส้นสายและอารมณ์ของสองตัวละครอย่างชัดเจน',
      rateHint: 'ถ่ายภาพ Portrait / Cosplay: ฿199 – ฿1,599 หรือ ฿500–1,500/ชม.',
      calcMode: 'set3',
      shape: 'square',
      src: './assets/real/cosplay/cos-2.jpg'
    },

    // CGI COSPLAY (4)
    {
      id: 'cgi-1',
      category: 'cgi',
      categoryLabel: 'CGI COSPLAY // FANTASY',
      title: 'Crimson Blood Moon & Ancient Ruins',
      caption: 'ซ้อนฉากทุ่งดอกไม้สีแดง วิหารโบราณ เปียโน และพระจันทร์สีเลือดพร้อมปรับแสงสีให้กลืนกับตัวแบบ',
      rateHint: 'เรท CGI Cosplay: ฿70 – ฿3,500 (ลด 50% เมื่อจองคู่แพ็กถ่ายภาพ / ฟรีในเซ็ต 5)',
      calcMode: 'cgi-only',
      shape: 'landscape',
      src: './assets/real/cgi/cgi-1.jpg'
    },
    {
      id: 'cgi-2',
      category: 'cgi',
      categoryLabel: 'CGI COSPLAY // EVENT VFX',
      title: 'Event Hall to Fantasy Glow VFX',
      caption: 'เปลี่ยนภาพถ่ายในฮอลล์งานอีเวนต์ให้มีชีวิตชีวาด้วยเอฟเฟกต์ริบบิ้นแสง ผีเสื้อ และดอกไม้เรืองแสง',
      rateHint: 'เรท CGI Cosplay: ฿70 – ฿3,500 (ลด 50% เมื่อจองคู่แพ็กถ่ายภาพ / ฟรีในเซ็ต 5)',
      calcMode: 'cgi-only',
      shape: 'landscape',
      src: './assets/real/cgi/cgi-2.jpg'
    },
    {
      id: 'cgi-4',
      category: 'cgi',
      categoryLabel: 'CGI COSPLAY // COSMIC',
      title: 'Starlight Ocean — Full Cosmic CGI',
      caption: 'แต่งฉากทะเลดวงดาว ผีเสื้อเรืองแสง และท้องฟ้ายามค่ำคืนโทนน้ำเงินครามเชื่อมต่อกับแสงบนตัวแบบ',
      rateHint: 'เรท CGI Cosplay: ฿70 – ฿3,500 (ลด 50% เมื่อจองคู่แพ็กถ่ายภาพ / ฟรีในเซ็ต 5)',
      calcMode: 'cgi-only',
      shape: 'landscape',
      src: './assets/real/cgi/cgi-4.jpg'
    },
    {
      id: 'cgi-3',
      category: 'cgi',
      categoryLabel: 'CGI COSPLAY // CONCEPT',
      title: 'Sunset Galaxy Portal — Layered CGI',
      caption: 'คอมโพสิชันแนวแฟนตาซีซ้อนมิติกรอบท้องฟ้ากาแล็กซีตัดกับแสงอาทิตย์ตกและผีเสื้อโปร่งแสง',
      rateHint: 'เรท CGI Cosplay: ฿70 – ฿3,500 (ลด 50% เมื่อจองคู่แพ็กถ่ายภาพ / ฟรีในเซ็ต 5)',
      calcMode: 'cgi-only',
      shape: 'landscape',
      src: './assets/real/cgi/cgi-3.jpg'
    }
  ];

  // 1. Mobile Navigation Toggle
  const menuBtn = document.getElementById('mobile-menu-toggle');
  const navEl = document.getElementById('primary-nav');

  if (menuBtn && navEl) {
    menuBtn.addEventListener('click', () => {
      const open = navEl.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.textContent = open ? 'CLOSE' : 'MENU';
    });

    navEl.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navEl.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.textContent = 'MENU';
      });
    });
  }

  // 2. Render Portfolio Grid & Filter
  const worksGrid = document.getElementById('works-grid');
  const filterTabs = document.querySelectorAll('.filter-tab');
  let activeFilter = 'all';

  function renderWorks() {
    if (!worksGrid) return;
    worksGrid.innerHTML = ARTWORKS.map((item) => {
      const shapeClass =
        item.shape === 'landscape'
          ? 'is-landscape'
          : item.shape === 'square'
          ? 'is-square'
          : '';
      return `
        <article class="work-card ${shapeClass}" data-category="${item.category}" data-work-id="${item.id}" tabindex="0">
          <div class="work-thumb">
            <img src="${item.src}" alt="${item.title}" />
            <span class="work-zoom-hint">ดูภาพเต็ม ↗</span>
          </div>
          <div class="work-cat-row">
            <span>${item.categoryLabel}</span>
            <span>DEW DESIGN</span>
          </div>
          <h3 class="work-title">${item.title}</h3>
          <p class="work-caption">${item.caption}</p>
        </article>
      `;
    }).join('');

    worksGrid.querySelectorAll('.work-card').forEach((card) => {
      card.addEventListener('click', () => openLightboxById(card.dataset.workId));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightboxById(card.dataset.workId);
        }
      });
    });
  }

  function applyFilter(filter) {
    activeFilter = filter;
    filterTabs.forEach((t) => t.classList.toggle('is-active', t.dataset.filter === filter));
    document.querySelectorAll('.work-card').forEach((card) => {
      card.hidden = !(filter === 'all' || card.dataset.category === filter);
    });
  }

  renderWorks();
  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => applyFilter(tab.dataset.filter));
  });

  // 3. Lightbox Modal with Prev / Next Navigation
  const lightbox = document.getElementById('artwork-lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbCat = document.getElementById('lightbox-cat');
  const lbTitle = document.getElementById('lightbox-title');
  const lbDesc = document.getElementById('lightbox-desc');
  const lbRate = document.getElementById('lightbox-rate');
  const lbClose = document.getElementById('lightbox-close-btn');
  const lbPrev = document.getElementById('lightbox-prev-btn');
  const lbNext = document.getElementById('lightbox-next-btn');
  const lbBook = document.getElementById('lightbox-book-btn');

  let currentLightboxIndex = 0;

  function showLightboxIndex(idx) {
    const safeIdx = (idx + ARTWORKS.length) % ARTWORKS.length;
    currentLightboxIndex = safeIdx;
    const item = ARTWORKS[safeIdx];
    lbImg.src = item.src;
    lbImg.alt = item.title;
    lbCat.textContent = item.categoryLabel;
    lbTitle.textContent = item.title;
    lbDesc.textContent = item.caption;
    lbRate.textContent = item.rateHint;
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function openLightboxById(workId) {
    const idx = ARTWORKS.findIndex((w) => w.id === workId);
    if (idx >= 0) {
      showLightboxIndex(idx);
      lbClose.focus();
    }
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }

  lbClose?.addEventListener('click', closeLightbox);
  lbPrev?.addEventListener('click', () => showLightboxIndex(currentLightboxIndex - 1));
  lbNext?.addEventListener('click', () => showLightboxIndex(currentLightboxIndex + 1));
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (lightbox && !lightbox.hidden) {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showLightboxIndex(currentLightboxIndex - 1);
      if (e.key === 'ArrowRight') showLightboxIndex(currentLightboxIndex + 1);
    }
  });

  // Mini CGI Spotlight Cards open lightbox too
  document.querySelectorAll('.cgi-mini-card').forEach((card) => {
    card.addEventListener('click', () => openLightboxById(card.dataset.openWork));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightboxById(card.dataset.openWork);
      }
    });
  });

  // 4. Interactive CGI Comparison Slider
  const cgiStage = document.getElementById('cgi-stage');
  const cgiSlider = document.getElementById('cgi-slider');
  const cgiReadout = document.getElementById('cgi-readout');
  const presetBtns = document.querySelectorAll('.preset-btn');

  function setCgiSplit(val) {
    const pct = Math.max(0, Math.min(100, Number(val)));
    if (cgiStage) cgiStage.style.setProperty('--split', `${pct}%`);
    if (cgiSlider) cgiSlider.value = String(pct);
    if (cgiReadout) {
      if (pct === 100) cgiReadout.textContent = 'VIEWING // SUNSET GALAXY PORTAL';
      else if (pct === 0) cgiReadout.textContent = 'VIEWING // COSMIC OCEAN STARLIGHT';
      else cgiReadout.textContent = `SPLIT VIEW // ${pct}% : ${100 - pct}%`;
    }
    presetBtns.forEach((b) => b.classList.toggle('is-active', Number(b.dataset.split) === pct));
  }

  cgiSlider?.addEventListener('input', (e) => setCgiSplit(e.target.value));
  presetBtns.forEach((btn) => btn.addEventListener('click', () => setCgiSplit(btn.dataset.split)));

  // 5. Smart Rate Calculator (Exact Dew design Prices + 50% CGI Bundle Discount)
  const serviceSelect = document.getElementById('calc-service');
  const customWrap = document.getElementById('custom-price-wrap');
  const customLabel = document.getElementById('custom-range-label');
  const customRange = document.getElementById('calc-custom-range');
  const customReadout = document.getElementById('custom-range-readout');

  const cgiAddonContainer = document.getElementById('cgi-addon-container');
  const cgiCheckbox = document.getElementById('calc-add-cgi');
  const cgiHint = document.getElementById('cgi-addon-hint');
  const cgiSliderWrap = document.getElementById('cgi-tier-slider-wrap');
  const cgiPriceRange = document.getElementById('calc-cgi-price');
  const cgiPriceReadout = document.getElementById('cgi-range-readout');

  const summaryLinesEl = document.getElementById('summary-lines');
  const summaryTotalEl = document.getElementById('summary-total-price');
  const copyEstimateBtn = document.getElementById('copy-estimate-btn');
  const calcStatusMsg = document.getElementById('calc-status-msg');

  const PACKAGES = {
    set1: { label: 'Cosplay เซ็ต 1 (ได้ภาพ 30 ใบ)', price: 199, isPhoto: true, freeCgi: false },
    set2: { label: 'Cosplay เซ็ต 2 (ได้ภาพ 100–120 ใบ)', price: 399, isPhoto: true, freeCgi: false },
    set3: { label: 'Cosplay เซ็ต 3 (ได้ภาพ 150–200 ใบ)', price: 799, isPhoto: true, freeCgi: false },
    set4: { label: 'Cosplay เซ็ต 4 (ได้ภาพ 300 ใบ)', price: 999, isPhoto: true, freeCgi: false },
    set5: { label: 'Cosplay เซ็ต 5 (ภาพไม่จำกัด + ฟรี CGI)', price: 1599, isPhoto: true, freeCgi: true },
    hourly: { label: 'ถ่ายภาพ Portrait / ทั่วไป (รายชั่วโมง)', min: 500, max: 1500, defaultVal: 800, isPhoto: true, freeCgi: false },
    poster: { label: 'ออกแบบ Poster Design', min: 70, max: 3500, defaultVal: 500, isPhoto: false, freeCgi: false },
    'cgi-only': { label: 'ทำ CGI Cosplay (ส่งไฟล์มาทำอย่างเดียว)', min: 70, max: 3500, defaultVal: 600, isPhoto: false, freeCgi: false }
  };

  function fmt(num) {
    return '฿' + Math.round(num).toLocaleString('th-TH');
  }

  function configureRangeForMode(mode) {
    const pkg = PACKAGES[mode];
    if (pkg.min !== undefined) {
      customWrap.hidden = false;
      customRange.min = String(pkg.min);
      customRange.max = String(pkg.max);
      customRange.value = String(pkg.defaultVal);
      if (mode === 'hourly') {
        customLabel.textContent = 'เรทถ่ายภาพรายชั่วโมง (฿500 – ฿1,500 / ชม.)';
      } else if (mode === 'poster') {
        customLabel.textContent = 'งบประมาณงานโปสเตอร์ (฿70 – ฿3,500)';
      } else {
        customLabel.textContent = 'เรทงาน CGI Cosplay (฿70 – ฿3,500)';
      }
    } else {
      customWrap.hidden = true;
    }
  }

  let latestSummaryText = '';

  function updateCalculator() {
    const mode = serviceSelect.value;
    const pkg = PACKAGES[mode];
    const basePrice = pkg.price !== undefined ? pkg.price : Number(customRange.value);

    if (!customWrap.hidden) {
      customReadout.textContent = mode === 'hourly' ? `${fmt(basePrice)} / ชม.` : fmt(basePrice);
    }

    // Show CGI add-on option for photo packages (sets 1-5 & hourly)
    cgiAddonContainer.hidden = !pkg.isPhoto;
    const addCgi = pkg.isPhoto && cgiCheckbox.checked;

    const cgiNormal = Number(cgiPriceRange.value);
    cgiPriceReadout.textContent = fmt(cgiNormal);

    let rowsHtml = `
      <div class="summary-row">
        <span>${pkg.label}</span>
        <span>${fmt(basePrice)}</span>
      </div>
    `;
    let textLines = [
      '=== DEW DESIGN // สอบถามคิวงานและประเมินราคา ===',
      `บริการหลัก: ${pkg.label} (${fmt(basePrice)})`
    ];

    let total = basePrice;

    if (pkg.isPhoto) {
      if (pkg.freeCgi) {
        cgiSliderWrap.hidden = true;
        cgiHint.textContent = 'เซ็ต 5 รวมสิทธิ์แถมฟรี CGI Cosplay ในแพ็กเกจแล้ว!';
        if (addCgi) {
          rowsHtml += `
            <div class="summary-row is-discount">
              <span>+ สิทธิ์พิเศษ CGI Cosplay (แถมในเซ็ต 5)</span>
              <span>ฟรี (฿0)</span>
            </div>
          `;
          textLines.push('CGI Cosplay: ฟรี (รวมอยู่ในแพ็กเกจเซ็ต 5)');
        }
      } else {
        cgiSliderWrap.hidden = !addCgi;
        cgiHint.textContent = 'โปรโมชันพิเศษ: ลดค่า CGI Cosplay ทันที 50% เมื่อจองคู่กับแพ็กถ่ายภาพ!';
        if (addCgi) {
          const discounted = Math.round(cgiNormal * 0.5);
          const saved = cgiNormal - discounted;
          total += discounted;
          rowsHtml += `
            <div class="summary-row">
              <span>+ CGI Cosplay (เรทปกติ ${fmt(cgiNormal)})</span>
              <span>${fmt(cgiNormal)}</span>
            </div>
            <div class="summary-row is-discount">
              <span>ส่วนลดแพ็กคู่ถ่ายภาพ (-50%)</span>
              <span>-${fmt(saved)}</span>
            </div>
          `;
          textLines.push(`เพิ่ม CGI Cosplay: เรทปกติ ${fmt(cgiNormal)} → ลด 50% เหลือ ${fmt(discounted)}`);
        }
      }
    }

    summaryLinesEl.innerHTML = rowsHtml;
    summaryTotalEl.textContent = fmt(total);

    textLines.push(`ยอดประเมินสุทธิ: ${fmt(total)}`);
    textLines.push('ติดต่อผ่านเว็บไซต์ Dew design (IG: @dedewsirawich / TikTok: @daaasirawit)');
    latestSummaryText = textLines.join('\n');
  }

  serviceSelect?.addEventListener('change', () => {
    configureRangeForMode(serviceSelect.value);
    updateCalculator();
  });
  customRange?.addEventListener('input', updateCalculator);
  cgiCheckbox?.addEventListener('change', updateCalculator);
  cgiPriceRange?.addEventListener('input', updateCalculator);

  configureRangeForMode(serviceSelect.value);
  updateCalculator();

  // Jump buttons from Rate Cards, Tiers, and Lightbox
  function jumpToCalculator(mode, enableCgi) {
    serviceSelect.value = mode;
    configureRangeForMode(mode);
    if (typeof enableCgi === 'boolean') {
      cgiCheckbox.checked = enableCgi;
    }
    updateCalculator();
    document.getElementById('price-calculator')?.scrollIntoView({ behavior: 'smooth' });
  }

  document.querySelectorAll('.select-cosplay-tier').forEach((btn) => {
    btn.addEventListener('click', () => jumpToCalculator(btn.dataset.tier, btn.dataset.tier === 'set5'));
  });

  document.querySelectorAll('.quick-calc-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const m = btn.dataset.presetMode;
      if (m === 'cgi-bundle') {
        jumpToCalculator('set2', true);
      } else {
        jumpToCalculator(m, false);
      }
    });
  });

  lbBook?.addEventListener('click', () => {
    const item = ARTWORKS[currentLightboxIndex];
    closeLightbox();
    jumpToCalculator(item.calcMode || 'poster', item.calcMode === 'set5');
  });

  // Copy Brief & Copy Social Handles
  copyEstimateBtn?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(latestSummaryText);
      calcStatusMsg.textContent = 'คัดลอกสรุปบรีฟเรียบร้อยแล้ว! สามารถกดวางส่งในแชท IG (@dedewsirawich) หรือ TikTok (@daaasirawit) ได้ทันที';
    } catch (_e) {
      calcStatusMsg.textContent = 'เตรียมข้อมูลสรุปบรีฟพร้อมแล้ว สามารถทักแชทแจ้งแพ็กเกจที่เลือกได้ทาง IG @dedewsirawich ครับ';
    }
    calcStatusMsg.hidden = false;
  });

  document.querySelectorAll('.copy-handle-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const handle = btn.dataset.copyText;
      const orig = btn.textContent;
      try {
        await navigator.clipboard.writeText(handle);
        btn.textContent = `คัดลอก ${handle} แล้ว ✓`;
        setTimeout(() => {
          btn.textContent = orig;
        }, 2000);
      } catch (_e) {
        btn.textContent = handle;
      }
    });
  });
})();
