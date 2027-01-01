(() => {
  'use strict';

  const C = window.SITE_CONTENT;
  if (!C) return;

  const resolveAsset = (path) => (window.__EMBEDDED_ASSETS__ && window.__EMBEDDED_ASSETS__[path]) || path;

  const ICONS = {
    heart: '<svg viewBox="0 0 28 28" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 23.2s-7.8-4.9-9.5-9.7C3.3 10.1 5.4 6.5 9 6.5c2.1 0 3.8 1.2 5 2.9 1.2-1.7 2.9-2.9 5-2.9 3.6 0 5.7 3.6 4.5 7-1.7 4.8-9.5 9.7-9.5 9.7Z"/></svg>',
    body: '<svg viewBox="0 0 28 28" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="14" cy="7" r="2.8"/><path d="M6.5 13.5c2.4-1.2 5-1.8 7.5-1.8s5.1.6 7.5 1.8"/><path d="M14 11.7v6.3"/><path d="M10.5 24l3.5-6 3.5 6"/></svg>',
    chat: '<svg viewBox="0 0 28 28" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M5 7.5A3.5 3.5 0 0 1 8.5 4h11A3.5 3.5 0 0 1 23 7.5v8A3.5 3.5 0 0 1 19.5 19H12l-5 4v-4A3.5 3.5 0 0 1 5 15.5v-8Z"/></svg>',
    music: '<svg viewBox="0 0 28 28" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20V7.5l11-2.5v12.5"/><circle cx="8" cy="20" r="3"/><circle cx="19" cy="17.5" r="3"/></svg>'
  };

  /* =========================================================================
     TOAST HELPER
     ========================================================================= */
  const toastEl = document.getElementById('apple-toast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastEl.hidden = true; }, 3000);
  }

  /* =========================================================================
     PDF HANDLER (Downloads PDF if present, else opens helpful request/print modal)
     ========================================================================= */
  const pdfDialog = document.getElementById('pdf-dialog');
  const pdfDialogDesc = document.getElementById('pdf-dialog-desc');
  const pdfRequestBtn = document.getElementById('pdf-request-btn');
  const pdfPrintBtn = document.getElementById('pdf-print-btn');

  function handlePdfAction(label, pdfUrl, fileName, audienceHint) {
    if (pdfUrl && pdfUrl.trim()) {
      const a = document.createElement('a');
      a.href = pdfUrl;
      a.download = fileName || '';
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      document.body.appendChild(a);
      a.click();
      a.remove();
      showToast(`${label} PDF 다운로드를 시작합니다.`);
      return;
    }
    if (!pdfDialog || !pdfDialogDesc) return;
    pdfDialogDesc.textContent =
      `[${label}] 전용 PDF 파일(${fileName})이 곧 등록될 예정입니다.\n\n지금 바로 필요하신 경우 아래 버튼으로 이메일(${C.brand.email}) 요청을 남겨 주시면 1~2일 이내에 최신 PDF 파일을 회신해 드립니다. 또는 현재 페이지의 요약 프로필을 바로 PDF로 인쇄·저장하실 수 있습니다.`;
    pdfRequestBtn.onclick = () => {
      pdfDialog.close();
      const audSelect = document.getElementById('inquiry-audience');
      const msgBox = document.getElementById('message');
      if (audSelect && audienceHint) audSelect.value = audienceHint;
      if (msgBox && !msgBox.value.trim()) {
        msgBox.value = `[${label}] 최신 강의안 PDF 자료를 요청드립니다.`;
      }
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      document.getElementById('organization')?.focus();
    };
    pdfPrintBtn.onclick = () => {
      pdfDialog.close();
      window.print();
    };
    pdfDialog.showModal();
  }

  /* =========================================================================
     ① RENDER HOME (HERO, STRENGTHS, 4 PREVIEW CARDS, REVIEWS, CTA)
     ========================================================================= */
  document.getElementById('nav-brand').textContent = C.brand.name;
  document.getElementById('hero-eyebrow').textContent = C.brand.eyebrow;
  document.getElementById('hero-line-1').textContent = C.hero.mainCopyLine1;
  document.getElementById('hero-line-2').textContent = C.hero.mainCopyLine2;
  document.getElementById('hero-subcopy').textContent = C.hero.subCopy;
  document.getElementById('hero-primary-cta').textContent = C.hero.primaryCtaText;
  document.getElementById('hero-profile-pdf-btn').textContent = C.hero.secondaryCtaText;
  document.getElementById('hero-meta-strong').textContent = C.hero.metaStrong;
  document.getElementById('hero-meta-sub').textContent = C.hero.metaSub;

  const showcaseEl = document.getElementById('hero-showcase');
  if (showcaseEl) {
    showcaseEl.innerHTML = C.hero.showcaseCards.map((card, i) => `
      <figure class="fan-card${card.isCenter ? ' fan-card--center' : ''}" data-fan-index="${i}">
        <div class="fan-card__bezel">
          <img src="${resolveAsset(card.src)}" data-src="${card.src}" alt="${card.alt}" loading="eager">
          <figcaption class="fan-card__badge">${card.badge}</figcaption>
        </div>
      </figure>
    `).join('');
  }

  const strengthsGrid = document.getElementById('strengths-grid');
  if (strengthsGrid) {
    strengthsGrid.innerHTML = C.strengths.map((s) => `
      <article class="strength-card">
        <span class="strength-card__icon strength-card__icon--${s.color}" aria-hidden="true">${ICONS[s.icon] || ''}</span>
        <p class="eyebrow-tag">${s.kicker}</p>
        <h3>${s.title}</h3>
        <p>${s.desc}</p>
      </article>
    `).join('');
  }

  const previewGrid = document.getElementById('preview-cards-grid');
  if (previewGrid) {
    previewGrid.innerHTML = C.programs.map((p) => `
      <button type="button" class="apple-tile apple-tile--${p.theme}" data-jump-program="${p.id}">
        <div>
          <p class="apple-tile__eyebrow">${p.tabLabel}</p>
          <h3 class="apple-tile__headline">${p.headline}</h3>
          <p class="apple-tile__desc">${p.audience}</p>
          <p class="apple-tile__meta">${p.duration}</p>
        </div>
        <div class="apple-tile__media">
          <img src="${resolveAsset(p.img)}" data-src="${p.img}" alt="${p.tabLabel} 강의 현장">
        </div>
        <span class="tile-arrow-badge" aria-hidden="true">›</span>
      </button>
    `).join('');
  }

  const testimonialsGrid = document.getElementById('testimonials-grid');
  if (testimonialsGrid) {
    testimonialsGrid.innerHTML = C.testimonials.map((t) => `
      <article class="testimonial-card">
        <blockquote>${t.quote}</blockquote>
        <div class="testimonial-card__footer">
          <span class="testimonial-card__author">${t.author}</span>
          <span class="testimonial-card__context">${t.context}</span>
        </div>
      </article>
    `).join('');
  }

  document.getElementById('mid-cta-eyebrow').textContent = C.midCtaBanner.eyebrow;
  document.getElementById('mid-cta-title').textContent = C.midCtaBanner.headline;
  document.getElementById('mid-cta-sub').textContent = C.midCtaBanner.sub;
  document.getElementById('mid-cta-btn').textContent = C.midCtaBanner.buttonText;

  /* =========================================================================
     ② RENDER ABOUT (STORY, PHILOSOPHY VIEWER, METRICS, PROFILE, TIMELINE, CREDENTIALS)
     ========================================================================= */
  document.getElementById('about-eyebrow').textContent = C.about.eyebrow;
  document.getElementById('about-title').textContent = C.about.headline;
  document.getElementById('about-story-copy').innerHTML = C.about.storyParagraphs.map((p) => `<p>${p}</p>`).join('');
  document.getElementById('philosophy-title').textContent = C.about.philosophyTitle;

  const philPills = document.getElementById('philosophy-pills');
  const philCanvas = document.getElementById('philosophy-canvas');
  if (philPills && philCanvas) {
    philPills.innerHTML = C.about.philosophyPillars.map((item, i) => `
      <button type="button" class="viewer-pill${i === 0 ? ' is-expanded' : ''}" data-phil="${i}" aria-expanded="${i === 0}">
        <span class="viewer-pill__head">
          <span class="viewer-pill__plus" aria-hidden="true">+</span>
          <span>${item.title}</span>
        </span>
        <span class="viewer-pill__body">
          <strong>${item.label}</strong>
          ${item.desc}
        </span>
      </button>
    `).join('');

    philCanvas.innerHTML = C.about.philosophyPillars.map((item, i) => `
      <figure class="viewer-figure${i === 0 ? ' is-active' : ''}" data-phil-media="${i}">
        <img src="${resolveAsset(item.img)}" data-src="${item.img}" alt="${item.caption}">
        <figcaption>${item.caption}</figcaption>
      </figure>
    `).join('');

    philPills.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-phil]');
      if (!btn) return;
      const idx = Number(btn.dataset.phil);
      philPills.querySelectorAll('[data-phil]').forEach((b, i) => {
        b.classList.toggle('is-expanded', i === idx);
        b.setAttribute('aria-expanded', String(i === idx));
      });
      philCanvas.querySelectorAll('[data-phil-media]').forEach((f, i) => {
        f.classList.toggle('is-active', i === idx);
      });
    });
  }

  document.getElementById('about-metrics').innerHTML = C.about.metrics.map((m) => `
    <div class="metric-item">
      <p class="metric-item__value">${m.value}</p>
      <p class="metric-item__label">${m.label}</p>
      <p class="metric-item__note">${m.note}</p>
    </div>
  `).join('');

  document.getElementById('about-profile-dl').innerHTML = C.about.profileRows.map((row) => `
    <div class="profile-dl__row">
      <dt>${row.label}</dt>
      <dd>${row.value}</dd>
    </div>
  `).join('');

  document.getElementById('about-timeline').innerHTML = C.about.timeline.map((t) => `
    <li class="timeline-item">
      <span class="timeline-item__year">${t.year}</span>
      <div>
        <h4>${t.title}</h4>
        <p>${t.desc}</p>
      </div>
    </li>
  `).join('');

  document.getElementById('about-credentials').innerHTML = C.about.credentialGroups.map((g) => `
    <div class="cred-col">
      <h4>${g.title}</h4>
      <ul>
        ${g.items.map((it) => `<li><strong>${it.name}</strong><span>${it.org}</span></li>`).join('')}
      </ul>
    </div>
  `).join('');

  /* =========================================================================
     ③ RENDER PROGRAMS (4 AUDIENCE TABS + DETAIL CARD + COMPARISON TABLE)
     ========================================================================= */
  const programTabsEl = document.getElementById('program-tabs');
  const programDetailEl = document.getElementById('program-detail-card');
  const programTableBody = document.getElementById('program-compare-tbody');
  let activeProgramId = C.programs[0].id;

  function renderProgramTabs() {
    if (!programTabsEl) return;
    programTabsEl.innerHTML = C.programs.map((p) => `
      <button type="button" class="tabnav-pill${p.id === activeProgramId ? ' is-active' : ''}" role="tab" aria-selected="${p.id === activeProgramId}" data-prog-tab="${p.id}">
        ${p.tabLabel}
      </button>
    `).join('');
  }

  function renderActiveProgram() {
    const p = C.programs.find((item) => item.id === activeProgramId) || C.programs[0];
    if (!programDetailEl || !p) return;
    programDetailEl.innerHTML = `
      <div>
        <p class="eyebrow-tag eyebrow-tag--amber">${p.badge} · ${p.tabLabel}</p>
        <h3 class="program-detail__title">${p.headline}</h3>
        <p class="program-detail__desc">${p.shortDesc}</p>
        <div class="program-detail__meta-grid">
          <div class="meta-pill-box"><span>주요 대상</span><strong>${p.audience}</strong></div>
          <div class="meta-pill-box"><span>권장 시간 · 인원</span><strong>${p.duration} / ${p.groupSize}</strong></div>
        </div>
        <ul class="program-detail__steps">
          ${p.steps.map((step) => `<li>${step}</li>`).join('')}
        </ul>
        <div class="program-detail__actions">
          <button type="button" class="pill-btn pill-btn--primary pill-btn--lg" id="active-prog-pdf-btn">
            ${p.tabLabel} 강의안 PDF 받기
          </button>
          <button type="button" class="pill-btn pill-btn--secondary pill-btn--lg" id="active-prog-inquire-btn">
            이 프로그램 의뢰하기
          </button>
        </div>
      </div>
      <figure class="program-detail__media">
        <img src="${resolveAsset(p.img)}" data-src="${p.img}" alt="${p.tabLabel} 강의 현장">
      </figure>
    `;

    document.getElementById('active-prog-pdf-btn')?.addEventListener('click', () => {
      handlePdfAction(`${p.tabLabel} 강의안`, p.pdfUrl, p.pdfFileName, p.inquiryAudience);
    });
    document.getElementById('active-prog-inquire-btn')?.addEventListener('click', () => {
      const audSelect = document.getElementById('inquiry-audience');
      if (audSelect) audSelect.value = p.inquiryAudience;
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      document.getElementById('organization')?.focus();
    });
  }

  function selectProgram(id, shouldScroll) {
    activeProgramId = id;
    renderProgramTabs();
    renderActiveProgram();
    if (shouldScroll) {
      document.getElementById('programs')?.scrollIntoView({ behavior: 'smooth' });
    }
  }

  programTabsEl?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-prog-tab]');
    if (!btn) return;
    selectProgram(btn.dataset.progTab, false);
  });

  if (programTableBody) {
    programTableBody.innerHTML = C.programs.map((p) => `
      <tr>
        <td>${p.tabLabel}</td>
        <td>${p.audience}</td>
        <td>${p.curriculum}</td>
        <td>${p.duration}</td>
        <td><button type="button" class="table-pdf-btn" data-table-pdf="${p.id}">${p.pdfFileName} ↓</button></td>
      </tr>
    `).join('');

    programTableBody.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-table-pdf]');
      if (!btn) return;
      const p = C.programs.find((item) => item.id === btn.dataset.tablePdf);
      if (p) handlePdfAction(`${p.tabLabel} 강의안`, p.pdfUrl, p.pdfFileName, p.inquiryAudience);
    });
  }

  document.addEventListener('click', (e) => {
    const jump = e.target.closest('[data-jump-program]');
    if (!jump) return;
    selectProgram(jump.dataset.jumpProgram, true);
  });

  renderProgramTabs();
  renderActiveProgram();

  // Profile PDF Triggers
  ['hero-profile-pdf-btn', 'table-profile-pdf-btn', 'contact-profile-pdf-btn'].forEach((id) => {
    document.getElementById(id)?.addEventListener('click', () => {
      handlePdfAction('전체 요약 강사 프로필', C.brand.profilePdfFile, '전체_강사_프로필.pdf', '기타');
    });
  });

  /* =========================================================================
     ④ RENDER CONTENTS & KITS + INLINE YOUTUBE PLAYERS
     ========================================================================= */
  document.getElementById('contents-eyebrow').textContent = C.contents.eyebrow;
  document.getElementById('contents-title').textContent = C.contents.headline;
  document.getElementById('contents-sub').textContent = C.contents.sub;

  document.getElementById('kits-grid').innerHTML = C.contents.kits.map((k) => `
    <article class="kit-card">
      <figure class="kit-card__img">
        <img src="${resolveAsset(k.img)}" data-src="${k.img}" alt="${k.title}">
      </figure>
      <div class="kit-card__body">
        <p class="eyebrow-tag eyebrow-tag--amber">${k.badge}</p>
        <h3>${k.title}</h3>
        <p>${k.desc}</p>
        <ul class="kit-card__tags">${k.items.map((it) => `<li>${it}</li>`).join('')}</ul>
        <div class="kit-card__links">
          <a href="${k.ctaHref}" ${k.external ? 'target="_blank" rel="noopener noreferrer"' : ''} class="text-link-cta">${k.ctaLabel}</a>
          ${k.secondaryHref ? `<a href="${k.secondaryHref}" target="_blank" rel="noopener noreferrer" class="text-link-cta">${k.secondaryLabel}</a>` : ''}
        </div>
      </div>
    </article>
  `).join('');

  document.getElementById('media-players-grid').innerHTML = C.contents.mediaPlayers.map((m) => `
    <article class="media-tile">
      <div class="media-tile__head">
        <span class="strength-card__icon strength-card__icon--${m.color}" aria-hidden="true">${ICONS[m.icon] || ''}</span>
        <p class="eyebrow-tag" style="margin:0">${m.eyebrow}</p>
      </div>
      <h4>${m.title}</h4>
      <p>${m.desc}</p>
      <div class="resource-player">
        <iframe
          src="https://www.youtube.com/embed/${m.embedId}?rel=0&amp;modestbranding=1"
          title="${m.title}"
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen></iframe>
      </div>
      <div class="media-tile__foot">
        <span class="media-tile__tags">${m.tags}</span>
        <a href="${m.watchUrl}" target="_blank" rel="noopener noreferrer" class="text-link-cta">유튜브에서 보기 ›</a>
      </div>
    </article>
  `).join('');

  document.getElementById('extra-links-grid').innerHTML = C.contents.extraLinks.map((x) => `
    <article class="extra-link-card">
      <p class="eyebrow-tag">${x.eyebrow}</p>
      <h4>${x.title}</h4>
      <p>${x.desc}</p>
      <a href="${x.href}" ${x.external ? 'target="_blank" rel="noopener noreferrer"' : ''} class="text-link-cta">${x.ctaLabel}</a>
    </article>
  `).join('');

  /* =========================================================================
     PAUSE & CONNECT BREATHING WIDGET
     ========================================================================= */
  const breathCircle = document.getElementById('breath-circle');
  const breathText = document.getElementById('breath-text');
  const breathBtn = document.getElementById('breath-button');
  let breathRunning = false;
  let breathInterval = null;
  let breathPhaseInhale = true;

  function stepBreath() {
    if (!breathCircle || !breathText) return;
    if (breathPhaseInhale) {
      breathCircle.classList.add('is-inhale');
      breathCircle.classList.remove('is-exhale');
      breathText.textContent = '부드러운 들숨';
    } else {
      breathCircle.classList.remove('is-inhale');
      breathCircle.classList.add('is-exhale');
      breathText.textContent = '편안한 날숨';
    }
    breathPhaseInhale = !breathPhaseInhale;
  }

  breathBtn?.addEventListener('click', () => {
    breathRunning = !breathRunning;
    breathBtn.setAttribute('aria-pressed', String(breathRunning));
    if (breathRunning) {
      breathBtn.textContent = '멈추기';
      breathPhaseInhale = true;
      stepBreath();
      breathInterval = setInterval(stepBreath, 4200);
    } else {
      clearInterval(breathInterval);
      breathBtn.textContent = '함께 숨 고르기';
      breathCircle?.classList.remove('is-inhale', 'is-exhale');
      if (breathText) breathText.textContent = '잠시 멈춤';
    }
  });

  /* =========================================================================
     ⑤ ARCHIVE & 23-PHOTO GALLERY + LIGHTBOX
     ========================================================================= */
  document.getElementById('updated-badge').textContent = `최근 업데이트 ${C.brand.updatedDate}`;

  const archiveGrid = document.getElementById('archive-grid');
  const archiveCount = document.getElementById('archive-count');
  const categoryBtns = document.querySelectorAll('#category-filters .filter-pill');
  const audienceSelect = document.getElementById('audience-filter');
  const searchInput = document.getElementById('activity-search');
  let currentCategory = '전체';

  function renderArchive() {
    if (!archiveGrid || !archiveCount) return;
    const audience = audienceSelect?.value || '모든 대상';
    const query = (searchInput?.value || '').trim().toLowerCase();

    const filtered = C.activities.filter((item) => {
      const matchCat = currentCategory === '전체' || item.category === currentCategory;
      const matchAud = audience === '모든 대상' || item.audiences.includes(audience);
      const hay = `${item.title} ${item.org} ${item.desc} ${item.label} ${item.date}`.toLowerCase();
      return matchCat && matchAud && (!query || hay.includes(query));
    });

    archiveCount.textContent = `${filtered.length}건의 활동 기록`;
    if (!filtered.length) {
      archiveGrid.innerHTML = '<div class="archive-empty">선택한 조건에 맞는 활동 기록이 없습니다.</div>';
      return;
    }

    archiveGrid.innerHTML = filtered.map((item) => `
      <article class="archive-item">
        <div class="archive-item__top">
          <span>${item.label}</span>
          <span class="archive-item__date">${item.date}</span>
        </div>
        <h4>${item.title}</h4>
        <p class="archive-item__org">${item.org}</p>
        <p class="archive-item__desc">${item.desc}</p>
        <div class="archive-item__footer">
          <span>대상: ${item.audiences.join(' · ')}</span>
          ${item.url ? `<a href="${item.url}" target="_blank" rel="noopener noreferrer">출처 확인 ›</a>` : `<span>${item.source}</span>`}
        </div>
      </article>
    `).join('');
  }

  categoryBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      currentCategory = btn.dataset.category || '전체';
      categoryBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      renderArchive();
    });
  });
  audienceSelect?.addEventListener('change', renderArchive);
  searchInput?.addEventListener('input', renderArchive);
  renderArchive();

  // Gallery
  const galleryGrid = document.getElementById('gallery-grid');
  const galleryCounter = document.getElementById('gallery-counter');
  const galleryExpandBtn = document.getElementById('gallery-expand-btn');
  const galleryTabs = document.querySelectorAll('#gallery-tabs .tabnav-pill');
  let galleryCat = '전체';
  let galleryExpanded = false;
  let visiblePhotos = [];
  let lightboxIndex = 0;

  function renderGallery() {
    const matched = galleryCat === '전체' ? C.gallery : C.gallery.filter((p) => p.category === galleryCat);
    const limit = (galleryCat === '전체' && !galleryExpanded) ? 8 : matched.length;
    visiblePhotos = matched.slice(0, limit);
    galleryCounter.textContent = `${matched.length}장의 사진 중 ${visiblePhotos.length}장`;

    galleryGrid.innerHTML = visiblePhotos.map((photo, idx) => `
      <button type="button" class="gallery-card" data-photo-idx="${idx}" aria-label="${photo.caption} 확대 보기">
        <img class="${photo.isStudioPortrait ? 'is-studio-portrait' : ''}" src="${resolveAsset(photo.src)}" data-src="${photo.src}" alt="${photo.caption}">
        <span class="gallery-card__cap">${photo.caption}</span>
      </button>
    `).join('');

    if (galleryCat === '전체' && matched.length > 8) {
      galleryExpandBtn.hidden = false;
      galleryExpandBtn.textContent = galleryExpanded ? '사진 접기' : `전체 사진 보기 (${matched.length}장)`;
    } else {
      galleryExpandBtn.hidden = true;
    }
  }

  galleryTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      galleryCat = tab.dataset.galleryCat || '전체';
      galleryTabs.forEach((t) => {
        t.classList.toggle('is-active', t === tab);
        t.setAttribute('aria-selected', String(t === tab));
      });
      renderGallery();
    });
  });
  galleryExpandBtn?.addEventListener('click', () => { galleryExpanded = !galleryExpanded; renderGallery(); });

  const photoDialog = document.getElementById('photo-dialog');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCap = document.getElementById('lightbox-caption');
  const lightboxCounter = document.getElementById('lightbox-counter');

  function openLightbox(idx) {
    const pool = galleryCat === '전체' ? C.gallery : visiblePhotos;
    if (!pool.length || !photoDialog) return;
    lightboxIndex = (idx + pool.length) % pool.length;
    const item = pool[lightboxIndex];
    lightboxImg.src = resolveAsset(item.src);
    lightboxImg.alt = item.caption;
    lightboxCap.textContent = item.caption;
    lightboxCounter.textContent = `${lightboxIndex + 1} / ${pool.length}`;
    if (!photoDialog.open) photoDialog.showModal();
  }

  galleryGrid?.addEventListener('click', (e) => {
    const card = e.target.closest('[data-photo-idx]');
    if (card) openLightbox(Number(card.dataset.photoIdx));
  });
  document.getElementById('lightbox-prev')?.addEventListener('click', () => openLightbox(lightboxIndex - 1));
  document.getElementById('lightbox-next')?.addEventListener('click', () => openLightbox(lightboxIndex + 1));
  photoDialog?.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') openLightbox(lightboxIndex - 1);
    if (e.key === 'ArrowRight') openLightbox(lightboxIndex + 1);
  });
  renderGallery();

  /* =========================================================================
     ⑥ CONTACT FORM (Web3Forms Direct Email + Kakao Channel + Copy)
     ========================================================================= */
  if (C.brand.kakaoChannelUrl) {
    const kakaoRow = document.getElementById('contact-kakao-row');
    const kakaoLink = document.getElementById('contact-kakao-link');
    if (kakaoRow && kakaoLink) {
      kakaoRow.hidden = false;
      kakaoLink.href = C.brand.kakaoChannelUrl;
    }
  }

  const inquiryForm = document.getElementById('inquiry-form');
  const sendEmailBtn = document.getElementById('send-email-btn');
  const copyDmBtn = document.getElementById('copy-dm-btn');
  const formStatus = document.getElementById('form-status');

  function setFormStatus(type, text) {
    if (!formStatus) return;
    formStatus.hidden = false;
    formStatus.className = `form-status form-status--${type}`;
    formStatus.textContent = text;
  }

  function buildInquiryText() {
    const org = document.getElementById('organization')?.value.trim() || '(미입력)';
    const contact = document.getElementById('reply-contact')?.value.trim() || '(미입력)';
    const aud = document.getElementById('inquiry-audience')?.value || '학부모';
    const headcount = document.getElementById('headcount')?.value.trim() || '(협의)';
    const schedule = document.getElementById('schedule')?.value.trim() || '(협의)';
    const msg = document.getElementById('message')?.value.trim() || '(내용 미입력)';
    return [
      `[${C.brand.name} 강의·협업 의뢰]`,
      `- 기관명/담당자: ${org}`,
      `- 연락처: ${contact}`,
      `- 대상/인원: ${aud} / ${headcount}`,
      `- 희망 일정: ${schedule}`,
      `- 주제·고민:\n${msg}`
    ].join('\n');
  }

  inquiryForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const orgEl = document.getElementById('organization');
    const contactEl = document.getElementById('reply-contact');
    const msgEl = document.getElementById('message');
    const org = orgEl?.value.trim() || '';
    const contact = contactEl?.value.trim() || '';
    const aud = document.getElementById('inquiry-audience')?.value || '학부모';
    const headcount = document.getElementById('headcount')?.value.trim() || '협의';
    const schedule = document.getElementById('schedule')?.value.trim() || '협의';
    const msg = msgEl?.value.trim() || '';

    if (!org) { setFormStatus('error', '기관명 또는 담당자 성함을 입력해 주세요.'); orgEl?.focus(); return; }
    if (!contact) { setFormStatus('error', '회신받으실 이메일 또는 휴대전화를 입력해 주세요.'); contactEl?.focus(); return; }
    if (!msg) { setFormStatus('error', '원하시는 주제나 문의 내용을 입력해 주세요.'); msgEl?.focus(); return; }

    if (sendEmailBtn) { sendEmailBtn.disabled = true; sendEmailBtn.textContent = '전송 중…'; }
    if (formStatus) formStatus.hidden = true;

    const payload = {
      access_key: C.brand.web3formsKey,
      subject: `[${C.brand.name} 강의 의뢰] ${aud} - ${org}`,
      from_name: `${C.brand.name} 홈페이지`,
      '기관명 / 담당자': org,
      '회신 연락처': contact,
      '대상': aud,
      '예상 인원': headcount,
      '희망 일정 및 시간': schedule,
      '주제 또는 고민': msg
    };
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)) {
      payload.email = contact;
      payload.replyto = contact;
    }

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setFormStatus('success', `강의 의뢰가 ${C.brand.email}으로 정상 접수되었습니다. 1~2일 이내에 회신드리겠습니다.`);
        showToast('문의가 정상적으로 전송되었습니다.');
        inquiryForm.reset();
      } else {
        throw new Error(data.message || '전송 실패');
      }
    } catch {
      setFormStatus('error', `전송 중 일시적인 오류가 발생했습니다. ‘문의 내용 복사’ 후 ${C.brand.email} 또는 인스타그램으로 전달해 주세요.`);
      showToast('메일 전송에 실패했습니다.');
    } finally {
      if (sendEmailBtn) { sendEmailBtn.disabled = false; sendEmailBtn.textContent = '의뢰하기'; }
    }
  });

  copyDmBtn?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(buildInquiryText());
      showToast('문의 내용을 복사했습니다. 이메일 또는 인스타그램 DM으로 전달해 주세요.');
    } catch {
      showToast('복사에 실패했습니다.');
    }
  });

  /* =========================================================================
     PROFILE COPY, DIGITAL CARD, NAV, SCROLL REVEAL
     ========================================================================= */
  document.getElementById('copy-profile-btn')?.addEventListener('click', async () => {
    const lines = [
      `[${C.brand.teacherName} 강사 요약 프로필 · ${C.brand.name}]`,
      ...C.about.profileRows.map((r) => `- ${r.label}: ${r.value.replace(/\n/g, ' / ')}`),
      `- 연락처: ${C.brand.email} / Instagram ${C.brand.instagramHandle} / ${C.brand.siteUrl}`
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      showToast('기관 기안용 약력을 클립보드에 복사했습니다.');
    } catch {
      showToast('복사를 지원하지 않는 환경입니다.');
    }
  });

  document.getElementById('print-profile-btn')?.addEventListener('click', () => window.print());

  // Digital Business Card
  const cardDialog = document.getElementById('card-dialog');
  const vcfBtn = document.getElementById('download-vcf-btn');
  if (vcfBtn) {
    const vcard = [
      'BEGIN:VCARD', 'VERSION:3.0', 'N:진;수명;;;',
      `FN:${C.brand.teacherName} (${C.brand.name})`,
      `ORG:${C.brand.name} · 마음챙김소통연구소`,
      'TITLE:하트스마일러 · 명상·알렉산더 테크닉·감정코칭 강사',
      `EMAIL;TYPE=INTERNET:${C.brand.email}`,
      `URL:${C.brand.siteUrl}`,
      `X-SOCIALPROFILE;TYPE=instagram:${C.brand.instagramUrl}`,
      'END:VCARD'
    ].join('\r\n');
    vcfBtn.href = `data:text/vcard;charset=utf-8,${encodeURIComponent(vcard)}`;
  }

  document.querySelectorAll('[data-open-card]').forEach((btn) => {
    btn.addEventListener('click', () => cardDialog?.showModal());
  });
  document.getElementById('copy-site-link-btn')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(C.brand.siteUrl);
      showToast(`홈페이지 주소(${C.brand.siteUrl})를 복사했습니다.`);
    } catch {
      showToast('복사에 실패했습니다.');
    }
  });

  document.querySelectorAll('[data-close-dialog]').forEach((btn) => {
    btn.addEventListener('click', () => document.getElementById(btn.dataset.closeDialog)?.close());
  });
  document.querySelectorAll('dialog').forEach((dlg) => {
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  });

  // Mobile Menu
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  mobileToggle?.addEventListener('click', () => {
    const open = mobileDrawer.hidden;
    mobileDrawer.hidden = !open;
    mobileToggle.setAttribute('aria-expanded', String(open));
  });
  mobileDrawer?.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      mobileDrawer.hidden = true;
      mobileToggle?.setAttribute('aria-expanded', 'false');
    });
  });

  // Scroll Reveal & Active Nav
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    revealEls.forEach((el) => revObs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  const navLinks = document.querySelectorAll('[data-nav-link]');
  const tracked = ['about', 'programs', 'contents', 'archive'].map((id) => document.getElementById(id)).filter(Boolean);
  if (tracked.length && 'IntersectionObserver' in window) {
    const navObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((a) => a.classList.toggle('is-active', a.dataset.navLink === entry.target.id));
        }
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    tracked.forEach((sec) => navObs.observe(sec));
  }
})();
