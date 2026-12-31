(() => {
  'use strict';

  const BASE_IMG = './assets';
  const resolveAsset = (path) => (window.__EMBEDDED_ASSETS__ && window.__EMBEDDED_ASSETS__[path]) || path;

  /* =========================================================================
     DATA: 13 Activity Archive Entries (Verbatim from hodunamubreath.com)
     ========================================================================= */
  const ACTIVITIES = [
    {
      label: '최근 명상 기록 · 인스타그램',
      date: '2026.12.27 게시',
      title: '명상 공간에서의 기록',
      org: '인스타그램 릴스',
      desc: '수련 공간의 매트와 따스한 빛이 담긴 공개 릴스. 선생님의 최근 활동은 인스타그램에서 이어집니다.',
      url: 'https://www.instagram.com/sumyoungjin/reel/DheZKFKhJ-k/',
      category: '명상',
      audiences: ['일반', '명상전문과정'],
      source: '인스타그램'
    },
    {
      label: '명상 집중수행 · 기관 자료',
      date: '2026.12.25–27',
      title: '하트스마일명상 3일 집중수행',
      org: '하트스마일명상 기본과정',
      desc: '2026년 12월 기본과정 진행자로 공식 공지된 3일 명상 프로그램.',
      url: 'https://heartsmile.org/bbs/board.php?bo_table=calendar&wr_id=310',
      category: '명상',
      audiences: ['일반', '명상전문과정'],
      source: '기관 정보'
    },
    {
      label: '움직임과 알아차림 · 인스타그램',
      date: '2026.12.07 게시',
      title: '알렉산더테크닉',
      org: '몸과 마음 탐색',
      desc: '의식적 움직임과 알렉산더테크닉을 소개하는 공개 릴스 및 교사과정 게시물이 확인됩니다.',
      url: 'https://www.instagram.com/sumyoungjin/reel/Dgpy2JFS_03/',
      category: '몸·움직임',
      audiences: ['일반', '명상전문과정'],
      source: '인스타그램'
    },
    {
      label: '학부모 교육 · 인스타그램',
      date: '2026.11',
      title: '하트스마일명상 학부모 프로그램',
      org: '대구학부모센터',
      desc: '11월 17·23·26일 프로그램 포스터에서 관계 스트레스, 긴장, 온화한 주의 등을 다룬 일정이 확인됩니다.',
      url: 'https://www.instagram.com/sumyoungjin/p/DgRRMU5GaIA/',
      category: '부모·학교',
      audiences: ['부모'],
      source: '인스타그램'
    },
    {
      label: '공공기관 · 몸과 마음 · 인스타그램',
      date: '2026.10.19',
      title: '신체이완 프로그램',
      org: '과천시보건소',
      desc: '신체 감각과 이완을 살피는 프로그램. 공개 활동 포스터에 진수명·최이레 강사로 소개되었습니다.',
      url: 'https://www.instagram.com/sumyoungjin/p/DgW8bDohN0W/',
      category: '몸·움직임',
      audiences: ['일반', '노인'],
      source: '인스타그램'
    },
    {
      label: '학교 교육 · 인스타그램',
      date: '2026.09.17',
      title: '학교에서 만나는 마음챙김과 소통',
      org: '학교 강의 활동',
      desc: '공개 게시물의 강의 자료에서 경청, 연결, 마음챙김 소통을 주제로 한 활동이 확인됩니다.',
      url: 'https://www.instagram.com/sumyoungjin/p/DgZcQVqGUsJ/',
      category: '부모·학교',
      audiences: ['학생', '부모'],
      source: '인스타그램'
    },
    {
      label: '도심 명상 클래스 · 언론 기사',
      date: '2026.02.07',
      title: '마음챙김 소통명상',
      org: '남산 충정사 정월마중 명상클래스',
      desc: '마음챙김과 감정코칭을 결합하여 자기 자신과의 소통을 안내하는 명상 프로그램.',
      url: 'https://healing-news.com/ko-kr/articles/4808',
      category: '명상',
      audiences: ['일반'],
      source: '언론 기사'
    },
    {
      label: '조직·감정코칭 · 제공 프로필',
      date: '2024–2026',
      title: '군기교육대 감정코칭',
      org: '파주 군기교육대',
      desc: '제공 프로필에 일반병을 대상으로 한 감정코칭 활동이 2024·2025·2026년 이력으로 기재되어 있습니다.',
      url: '',
      category: '기관 교육',
      audiences: ['군인'],
      source: '제공 프로필'
    },
    {
      label: '평생학습 · 기관 자료',
      date: '2025.08–09',
      title: '마음챙기며 소통하는 법',
      org: '인천 계양구 평생학습관',
      desc: '일상에서 마음을 살피고 대화를 연습하는 성인 대상 평생학습 강좌.',
      url: 'https://info.koreacharts.com/lecture/101517/contents.html',
      category: '기관 교육',
      audiences: ['일반', '노인'],
      source: '기관 정보'
    },
    {
      label: '평생학습 · 제공 프로필',
      date: '2025.04–05',
      title: '시민교육 8차시',
      org: '인천서구평생학습관',
      desc: '제공 프로필에 4~5월 8차시 시민교육 이력이 기재되어 있습니다.',
      url: '',
      category: '기관 교육',
      audiences: ['일반', '노인'],
      source: '제공 프로필'
    },
    {
      label: '학교·학부모 교육 · 제공 프로필',
      date: '2025',
      title: '학교와 학부모 대상 감정코칭',
      org: '새움초 · 볍씨학교 · 인천동춘초 · 백령중',
      desc: '제공받은 강의 경력 자료에 학교 교사·학부모 및 교육 현장 활동으로 기재되어 있습니다.',
      url: '',
      category: '부모·학교',
      audiences: ['부모', '학생'],
      source: '제공 프로필'
    },
    {
      label: '기관 교육 · 제공 프로필',
      date: '2025',
      title: '복지기관 및 직원 교육',
      org: '미추홀종합사회복지관 · 온세상나눔재단',
      desc: '제공 프로필에 복지기관과 재단 직원 대상 활동이 기재되어 있습니다.',
      url: '',
      category: '기관 교육',
      audiences: ['일반', '노인'],
      source: '제공 프로필'
    },
    {
      label: '기획 · 명상 대중화 · 기관 자료',
      date: '2024–2025',
      title: '서울국제명상엑스포',
      org: '명상 행사 기획 참여',
      desc: '하트스마일명상 공식 소개에서 서울국제명상엑스포의 기획 참여 이력이 확인됩니다.',
      url: 'https://heartsmile.org/bbs/board.php?bo_table=calendar&wr_id=310',
      category: '명상',
      audiences: ['일반', '명상전문과정'],
      source: '기관 정보'
    }
  ];

  /* =========================================================================
     DATA: 23 Field Notes Gallery Photos
     ========================================================================= */
  const GALLERY = [
    { src: `${BASE_IMG}/photos/outdoor-practice.webp`, caption: '자연 속에서 수행하는 진수명', category: '명상 · 수행' },
    { src: `${BASE_IMG}/photos/school-lecture.webp`, caption: '교육 현장 · 강의 중인 진수명', category: '교육 · 소통' },
    { src: `${BASE_IMG}/photos/group-connection.webp`, caption: '함께 이야기를 나누는 명상 모임', category: '교육 · 소통' },
    { src: `${BASE_IMG}/photos/red-studio-circle.webp`, caption: '명상 공간에서 함께하는 수련', category: '명상 · 수행' },
    { src: `${BASE_IMG}/photos/gentle-silence.webp`, caption: '온화한 침묵 · 몸의 감각을 알아차리기', category: '몸과 움직임' },
    { src: `${BASE_IMG}/photos/guided-meditation.webp`, caption: '마이크를 들고 명상을 안내하는 모습', category: '명상 · 수행' },
    { src: `${BASE_IMG}/photos/movement-learning.webp`, caption: '몸과 움직임을 탐색하는 교육 현장', category: '몸과 움직임' },
    { src: `${BASE_IMG}/photos/singing-bowl-guidance.webp`, caption: '싱잉볼과 함께하는 명상 안내', category: '명상 · 수행' },
    { src: `${BASE_IMG}/photos/temple-circle.webp`, caption: '함께 둘러앉아 나누는 마음', category: '명상 · 수행' },
    { src: `${BASE_IMG}/photos/studio-portrait.webp`, caption: '명상 공간에서의 진수명', category: '쉼 · 일상' },
    { src: `${BASE_IMG}/photos/nonjudgment-class.webp`, caption: '2월 7일 · 마음챙김소통명상, 비판단', category: '교육 · 소통' },
    { src: `${BASE_IMG}/photos/non-striving-class.webp`, caption: '3월 21일 · 마음챙김소통명상, 애쓰지 않기', category: '교육 · 소통' },
    { src: `${BASE_IMG}/photos/group-movement.webp`, caption: '몸의 감각에 주의를 기울이는 참가자들', category: '몸과 움직임' },
    { src: `${BASE_IMG}/photos/resting-practice.webp`, caption: '누워서 진행하는 명상 수련', category: '명상 · 수행' },
    { src: `${BASE_IMG}/photos/conversation-circle.webp`, caption: '원을 이루어 함께하는 소통의 시간', category: '교육 · 소통' },
    { src: `${BASE_IMG}/photos/body-awareness.webp`, caption: '몸의 감각과 자세에 주의를 기울이는 연습', category: '몸과 움직임' },
    { src: `${BASE_IMG}/photos/sunlit-studio.webp`, caption: '햇살이 비치는 명상 공간', category: '쉼 · 일상' },
    { src: `${BASE_IMG}/photos/prepared-mats.webp`, caption: '수련을 기다리는 명상 공간', category: '쉼 · 일상' },
    { src: `${BASE_IMG}/photos/bowl-in-light.webp`, caption: '햇살과 싱잉볼', category: '쉼 · 일상' },
    { src: `${BASE_IMG}/photos/tea-by-window.webp`, caption: '창가의 찻잔', category: '쉼 · 일상' },
    { src: `${BASE_IMG}/photos/tea-cup.webp`, caption: '잠시 쉬어가는 찻잔', category: '쉼 · 일상' },
    { src: `${BASE_IMG}/photos/shared-tea-table.webp`, caption: '함께 나누기 위해 준비된 차와 간식', category: '교육 · 소통' },
    { src: `${BASE_IMG}/photos/shared-refreshments.webp`, caption: '작은 환대의 순간', category: '쉼 · 일상' }
  ];

  /* =========================================================================
     DATA: Featured Program Phases & Program Modals
     ========================================================================= */
  const PHASES = [
    {
      badge: 'STEP 01 · 마음 알아차림',
      img: `${BASE_IMG}/photos/group-connection.webp`,
      alt: '마음 알아차림 단계 명상 모임',
      html: '<strong>마음 알아차림.</strong> 감정 경험 나누기, 마음챙김 태도와 경청을 통해 지금 내 안에서 일어나는 감각과 감정을 있는 그대로 살핍니다.'
    },
    {
      badge: 'STEP 02 · 관계와 표현',
      img: `${BASE_IMG}/photos/conversation-circle.webp`,
      alt: '관계와 표현 단계 소통 현장',
      html: '<strong>관계와 표현.</strong> 회복탄력성, 자애명상, 적절한 표현과 공감을 연습하며 자신과 상대를 함께 존중하는 대화로 이어 갑니다.'
    },
    {
      badge: 'STEP 03 · 일상으로 연결',
      img: `${BASE_IMG}/photos/resting-practice.webp`,
      alt: '일상으로 연결 단계 이완과 나눔',
      html: '<strong>일상으로 연결.</strong> 비판단적 알아차림과 나눔, 마무리를 통해 수업에서 경험한 고요와 소통의 태도를 매일의 삶으로 가져갑니다.'
    }
  ];

  const PROGRAM_DETAILS = {
    parent: {
      eyebrow: '부모 교육 · EMOTIONAL COACHING',
      title: '부모님을 위한 감정코칭',
      img: `${BASE_IMG}/photos/school-lecture.webp`,
      desc: '자녀의 감정을 이해하고 부모 자신의 태도와 관계를 살피는 교육입니다. 감정코칭의 5단계와 마음챙김 태도를 결합해 가정 안에서 안전하고 따뜻한 대화를 돕습니다.',
      points: [
        '부모 자신의 감정 패턴 알아차림과 자기돌봄',
        '자녀의 감정을 수용하고 한계를 건강하게 안내하는 대화법',
        '학교·학부모센터·공공기관 맞춤형 단회 특강 및 다회기 구성 가능'
      ],
      selectKind: '부모님을 위한 감정코칭'
    },
    heartsmile: {
      eyebrow: '명상 수행 · HEARTSMILE MEDITATION',
      title: '하트스마일명상',
      img: `${BASE_IMG}/photos/guided-meditation.webp`,
      desc: '자신과 타인에게 온화하게 주의를 기울이는 명상입니다. 가슴에 따뜻한 미소를 머금듯 친절한 알아차림을 키우며 일상의 긴장과 스트레스를 부드럽게 내려놓습니다.',
      points: [
        '하트스마일명상 기본과정 및 3일 집중수행 진행 경험 기반 안내',
        '호흡·신체 감각·자애의 마음을 연결하는 단계별 실습',
        '명상 입문자부터 심화 수행자까지 폭넓게 참여 가능'
      ],
      selectKind: '하트스마일명상'
    },
    ceta: {
      eyebrow: '교육 도구 · CETA CARD',
      title: '코칭과 명상, CETA카드',
      img: `${BASE_IMG}/photos/non-striving-class.webp`,
      desc: '공동 저술한 마음챙김소통 CETA카드와 가이드북을 활용해 감정과 관계를 구체적으로 탐색하는 프로그램입니다.',
      points: [
        '부모·교사·상담자·기관 담당자를 위한 직관적인 감정·소통 도구',
        '카드를 매개로 안전하게 마음을 열고 경청하는 워크숍 구성',
        '학교 현장과 소그룹 모임에서 바로 적용할 수 있는 실천 안내'
      ],
      selectKind: '코칭과 명상 · CETA카드'
    },
    selfcare: {
      eyebrow: '회복탄력성 · SELF-CARE',
      title: '자기돌봄 · 마음근력키우기',
      img: `${BASE_IMG}/photos/resting-practice.webp`,
      desc: '감정 이해와 회복탄력성을 바탕으로 일상에서 자신을 살피고 돌보는 연습입니다. 소진과 스트레스 속에서도 중심을 회복하는 마음의 근력을 기릅니다.',
      points: [
        '신체 이완과 호흡 알아차림으로 긴장 신호 알아채기',
        '감정응급처치(EFA)와 회복탄력성 원리를 일상 습관으로 연결',
        '일반 성인, 직장인, 복지기관 종사자, 시니어 대상 맞춤 구성'
      ],
      selectKind: '자기돌봄 · 마음근력키우기'
    }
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
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2800);
  }

  /* =========================================================================
     SCROLL REVEAL & STICKY NAV ACTIVE STATE
     ========================================================================= */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach((el) => revObs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // Mobile Nav Drawer
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      const open = mobileDrawer.hidden;
      mobileDrawer.hidden = !open;
      mobileToggle.setAttribute('aria-expanded', String(open));
    });
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.hidden = true;
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Active section tracking for Sticky Local Nav
  const navLinks = document.querySelectorAll('[data-nav-link]');
  const trackedIds = ['home', 'programs', 'career', 'activities'];
  const trackedSections = trackedIds.map((id) => document.getElementById(id)).filter(Boolean);
  if (trackedSections.length && 'IntersectionObserver' in window) {
    const navObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach((a) => a.classList.toggle('is-active', a.dataset.navLink === id));
        }
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    trackedSections.forEach((sec) => navObs.observe(sec));
  }

  /* =========================================================================
     SECTION 1: Highlights Timed Carousel (Apple HomeView Dotnav Scrim)
     ========================================================================= */
  const highlightsStage = document.querySelector('.highlights-stage');
  const slides = document.querySelectorAll('.highlight-slide');
  const dots = document.querySelectorAll('.dotnav-dot');
  const highlightsToggle = document.getElementById('highlights-toggle');
  let activeSlide = 0;
  let isPaused = false;
  let slideTimer = null;

  function showSlide(index) {
    activeSlide = (index + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('is-active', i === activeSlide));
    dots.forEach((d, i) => {
      const active = i === activeSlide;
      d.classList.remove('is-active');
      d.setAttribute('aria-selected', String(active));
      if (active) {
        void d.offsetWidth; // restart progress animation cleanly
        d.classList.add('is-active');
      }
    });
    scheduleNextSlide();
  }

  function scheduleNextSlide() {
    clearTimeout(slideTimer);
    if (!isPaused) {
      slideTimer = setTimeout(() => showSlide(activeSlide + 1), 5500);
    }
  }

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      showSlide(Number(dot.dataset.dot));
    });
  });

  if (highlightsToggle && highlightsStage) {
    const pauseIcon = highlightsToggle.querySelector('.icon-pause');
    const playIcon = highlightsToggle.querySelector('.icon-play');
    highlightsToggle.addEventListener('click', () => {
      isPaused = !isPaused;
      highlightsStage.classList.toggle('is-paused', isPaused);
      highlightsToggle.setAttribute('aria-pressed', String(isPaused));
      highlightsToggle.setAttribute('aria-label', isPaused ? '자동 재생 시작' : '자동 재생 일시정지');
      pauseIcon.toggleAttribute('hidden', isPaused);
      playIcon.toggleAttribute('hidden', !isPaused);
      if (isPaused) {
        clearTimeout(slideTimer);
      } else {
        showSlide(activeSlide);
      }
    });
  }
  scheduleNextSlide();

  /* =========================================================================
     SECTION 2: Closer Look Interactive Frosted Pills
     ========================================================================= */
  const viewerPills = document.querySelectorAll('.viewer-pill');
  const viewerFigures = document.querySelectorAll('.viewer-figure');
  const viewerPrev = document.getElementById('viewer-prev');
  const viewerNext = document.getElementById('viewer-next');
  let viewerIndex = 0;

  function setViewer(index) {
    viewerIndex = (index + viewerPills.length) % viewerPills.length;
    viewerPills.forEach((pill, i) => {
      const open = i === viewerIndex;
      pill.classList.toggle('is-expanded', open);
      pill.setAttribute('aria-expanded', String(open));
    });
    viewerFigures.forEach((fig, i) => {
      fig.classList.toggle('is-active', i === viewerIndex);
    });
  }

  viewerPills.forEach((pill) => {
    pill.addEventListener('click', () => setViewer(Number(pill.dataset.viewer)));
  });
  viewerPrev?.addEventListener('click', () => setViewer(viewerIndex - 1));
  viewerNext?.addEventListener('click', () => setViewer(viewerIndex + 1));

  /* =========================================================================
     SECTION 4: Featured Program 3-Tab Segmented Platter
     ========================================================================= */
  const phasePills = document.querySelectorAll('[data-phase]');
  const phaseImg = document.getElementById('phase-image');
  const phaseStepBadge = document.getElementById('phase-step-badge');
  const phaseDesc = document.getElementById('phase-desc');

  phasePills.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.phase);
      const data = PHASES[idx];
      if (!data) return;
      phasePills.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      if (phaseImg) {
        phaseImg.style.opacity = '0.35';
        setTimeout(() => {
          phaseImg.src = resolveAsset(data.img);
          phaseImg.alt = data.alt;
          phaseImg.style.opacity = '1';
        }, 140);
      }
      if (phaseStepBadge) phaseStepBadge.textContent = data.badge;
      if (phaseDesc) phaseDesc.innerHTML = data.html;
    });
  });

  /* =========================================================================
     SECTION 5: Pause & Connect Breathing Widget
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
     SECTION 6: Programs Carousel Paddles & Detail Modal
     ========================================================================= */
  const programScroller = document.getElementById('program-scroller');
  document.getElementById('prog-prev')?.addEventListener('click', () => {
    programScroller?.scrollBy({ left: -390, behavior: 'smooth' });
  });
  document.getElementById('prog-next')?.addEventListener('click', () => {
    programScroller?.scrollBy({ left: 390, behavior: 'smooth' });
  });

  const programDialog = document.getElementById('program-dialog');
  document.querySelectorAll('[data-program-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.programModal;
      const item = PROGRAM_DETAILS[key];
      if (!item || !programDialog) return;
      document.getElementById('program-dialog-eyebrow').textContent = item.eyebrow;
      document.getElementById('program-dialog-title').textContent = item.title;
      const img = document.getElementById('program-dialog-img');
      img.src = resolveAsset(item.img);
      img.alt = item.title;
      document.getElementById('program-dialog-desc').textContent = item.desc;
      const ul = document.getElementById('program-dialog-points');
      ul.innerHTML = item.points.map((pt) => `<li>${pt}</li>`).join('');
      const cta = document.getElementById('program-dialog-cta');
      cta.onclick = () => {
        const kindSelect = document.getElementById('kind');
        if (kindSelect) kindSelect.value = item.selectKind;
        programDialog.close();
      };
      programDialog.showModal();
    });
  });

  /* =========================================================================
     SECTION 9: Searchable & Filterable 13-Item Activity Archive
     ========================================================================= */
  const archiveGrid = document.getElementById('archive-grid');
  const archiveCount = document.getElementById('archive-count');
  const categoryBtns = document.querySelectorAll('#category-filters .filter-pill');
  const audienceSelect = document.getElementById('audience-filter');
  const sourceSelect = document.getElementById('source-filter');
  const searchInput = document.getElementById('activity-search');

  let currentCategory = '전체';

  function renderArchive() {
    if (!archiveGrid || !archiveCount) return;
    const audience = audienceSelect?.value || '모든 대상';
    const source = sourceSelect?.value || '모든 출처';
    const query = (searchInput?.value || '').trim().toLowerCase();

    const filtered = ACTIVITIES.filter((item) => {
      const matchCat = currentCategory === '전체' || item.category === currentCategory;
      const matchAud = audience === '모든 대상' || item.audiences.includes(audience);
      const matchSrc = source === '모든 출처' || item.source === source;
      const haystack = `${item.title} ${item.org} ${item.desc} ${item.label} ${item.date}`.toLowerCase();
      const matchQuery = !query || haystack.includes(query);
      return matchCat && matchAud && matchSrc && matchQuery;
    });

    archiveCount.textContent = `${filtered.length}건의 활동 기록`;

    if (!filtered.length) {
      archiveGrid.innerHTML = '<div class="archive-empty">선택한 조건에 맞는 활동 기록이 없습니다. 필터를 초기화해 보세요.</div>';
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
          ${item.url
            ? `<a href="${item.url}" target="_blank" rel="noopener noreferrer">출처 확인 ›</a>`
            : `<span>${item.source}</span>`
          }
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
  sourceSelect?.addEventListener('change', renderArchive);
  searchInput?.addEventListener('input', renderArchive);
  renderArchive();

  /* =========================================================================
     SECTION 10: Field Notes Gallery (23 Photos + Lightbox)
     ========================================================================= */
  const galleryGrid = document.getElementById('gallery-grid');
  const galleryCounter = document.getElementById('gallery-counter');
  const galleryExpandBtn = document.getElementById('gallery-expand-btn');
  const galleryTabs = document.querySelectorAll('#gallery-tabs .tabnav-pill');

  let galleryCat = '전체';
  let galleryExpanded = false;
  let visiblePhotos = [];
  let lightboxIndex = 0;

  function renderGallery() {
    if (!galleryGrid || !galleryCounter || !galleryExpandBtn) return;
    const matched = galleryCat === '전체'
      ? GALLERY
      : GALLERY.filter((p) => p.category === galleryCat);

    const limit = (galleryCat === '전체' && !galleryExpanded) ? 8 : matched.length;
    visiblePhotos = matched.slice(0, limit);

    galleryCounter.textContent = `${matched.length}장의 사진 중 ${visiblePhotos.length}장`;

    galleryGrid.innerHTML = visiblePhotos.map((photo, idx) => `
      <button type="button" class="gallery-card" data-photo-idx="${idx}" aria-label="${photo.caption} 확대 보기">
        <img src="${resolveAsset(photo.src)}" data-src="${photo.src}" alt="${photo.caption}">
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
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      renderGallery();
    });
  });

  galleryExpandBtn?.addEventListener('click', () => {
    galleryExpanded = !galleryExpanded;
    renderGallery();
  });

  // Lightbox
  const photoDialog = document.getElementById('photo-dialog');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCap = document.getElementById('lightbox-caption');
  const lightboxCounter = document.getElementById('lightbox-counter');

  function openLightbox(idx) {
    const pool = galleryCat === '전체' ? GALLERY : visiblePhotos;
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
    if (!card) return;
    openLightbox(Number(card.dataset.photoIdx));
  });

  document.getElementById('lightbox-prev')?.addEventListener('click', () => openLightbox(lightboxIndex - 1));
  document.getElementById('lightbox-next')?.addEventListener('click', () => openLightbox(lightboxIndex + 1));

  photoDialog?.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') openLightbox(lightboxIndex - 1);
    if (e.key === 'ArrowRight') openLightbox(lightboxIndex + 1);
  });

  renderGallery();

  /* =========================================================================
     SECTION 11: FAQ Accordion (Apple HomeView Expand All + Row Toggle)
     ========================================================================= */
  const faqTriggers = document.querySelectorAll('.faq-trigger');
  const faqExpandAll = document.getElementById('faq-expand-all');

  function updateExpandAllLabel() {
    if (!faqExpandAll) return;
    const allOpen = Array.from(faqTriggers).every((t) => t.getAttribute('aria-expanded') === 'true');
    faqExpandAll.setAttribute('aria-expanded', String(allOpen));
    faqExpandAll.firstChild.textContent = allOpen ? '모두 접기 ' : '모두 펼치기 ';
  }

  faqTriggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      const panel = btn.nextElementSibling;
      if (panel) panel.hidden = expanded;
      updateExpandAllLabel();
    });
  });

  faqExpandAll?.addEventListener('click', () => {
    const currentlyAllOpen = faqExpandAll.getAttribute('aria-expanded') === 'true';
    faqTriggers.forEach((btn) => {
      btn.setAttribute('aria-expanded', String(!currentlyAllOpen));
      const panel = btn.nextElementSibling;
      if (panel) panel.hidden = currentlyAllOpen;
    });
    updateExpandAllLabel();
  });

  /* =========================================================================
     SECTION 12: Contact Form (Web3Forms Direct Email + DM Copy) & Profile Utilities
     ========================================================================= */
  const WEB3FORMS_KEY = 'eaf7706d-5eca-4294-9f93-9733c3369a62';
  const inquiryForm = document.getElementById('inquiry-form');
  const sendEmailBtn = document.getElementById('send-email-btn');
  const copyDmBtn = document.getElementById('copy-dm-btn');
  const formStatus = document.getElementById('form-status');

  function buildInquiryText() {
    const kind = document.getElementById('kind')?.value || '마음챙김 소통명상';
    const org = document.getElementById('organization')?.value.trim() || '(미입력)';
    const contact = document.getElementById('reply-contact')?.value.trim() || '(미입력)';
    const msg = document.getElementById('message')?.value.trim() || '(내용을 입력해 주세요)';
    return `[호두나무숨결 · 진수명 강의·협업 문의]\n- 문의 분야: ${kind}\n- 기관/성함: ${org}\n- 회신 연락처: ${contact}\n- 문의 내용:\n${msg}`;
  }

  function setFormStatus(type, text) {
    if (!formStatus) return;
    formStatus.hidden = false;
    formStatus.className = `form-status form-status--${type}`;
    formStatus.textContent = text;
  }

  inquiryForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const kind = document.getElementById('kind')?.value || '강의·협업';
    const orgEl = document.getElementById('organization');
    const contactEl = document.getElementById('reply-contact');
    const msgEl = document.getElementById('message');
    const org = orgEl?.value.trim() || '';
    const contact = contactEl?.value.trim() || '';
    const msg = msgEl?.value.trim() || '';

    if (!org) {
      setFormStatus('error', '기관·모임 또는 성함을 입력해 주세요.');
      orgEl?.focus();
      return;
    }
    if (!contact) {
      setFormStatus('error', '답변받으실 이메일 또는 전화번호를 입력해 주세요.');
      contactEl?.focus();
      return;
    }
    if (!msg) {
      setFormStatus('error', '문의 내용을 입력해 주세요.');
      msgEl?.focus();
      return;
    }

    if (sendEmailBtn) {
      sendEmailBtn.disabled = true;
      sendEmailBtn.textContent = '전송 중…';
    }
    if (formStatus) formStatus.hidden = true;

    const payload = {
      access_key: WEB3FORMS_KEY,
      subject: `[호두나무숨결 문의] ${kind} - ${org}`,
      from_name: '호두나무숨결 홈페이지',
      '문의 분야': kind,
      '기관·모임 또는 성함': org,
      '회신 연락처': contact,
      '문의 내용': msg
    };
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)) {
      payload.email = contact;
      payload.replyto = contact;
    }

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setFormStatus('success', '문의가 진수명 선생님 이메일(sjo213@naver.com)로 정상 전송되었습니다. 확인 후 답변드리겠습니다.');
        showToast('문의 메일이 정상적으로 전송되었습니다.');
        inquiryForm.reset();
      } else {
        throw new Error(data.message || '전송 오류');
      }
    } catch (err) {
      setFormStatus('error', '전송 중 일시적인 오류가 발생했습니다. 잠시 후 다시 시도하시거나 아래 ‘DM 내용 복사’ 또는 sjo213@naver.com으로 직접 문의해 주세요.');
      showToast('메일 전송에 실패했습니다. 다시 시도해 주세요.');
    } finally {
      if (sendEmailBtn) {
        sendEmailBtn.disabled = false;
        sendEmailBtn.textContent = '메일로 바로 보내기';
      }
    }
  });

  copyDmBtn?.addEventListener('click', async () => {
    const text = buildInquiryText();
    try {
      await navigator.clipboard.writeText(text);
      showToast('DM 문의 내용을 복사했습니다. @sumyoungjin으로 전달해 주세요.');
    } catch {
      showToast('복사에 실패했습니다. 내용을 직접 선택해 복사해 주세요.');
    }
  });

  // Profile Copy & Print
  document.getElementById('copy-profile-btn')?.addEventListener('click', async () => {
    const summary = [
      '진수명 | 호두나무숨결 · 마음챙김소통',
      '- 활동: 마음챙김소통연구소 대표, 인천시민교수',
      '- 학력: 동국대학교 일반대학원 선학과 명상수행코칭전공 박사수료 (2024.01) / 서울불교대학원대학교 심신통합치유전공 석사 졸업 (2021.08)',
      '- 전문 분야: 마음챙김, 감정코칭, 관계교육, 회복탄력성',
      '- 명상: 하트스마일명상 · 선명상 · MBSR',
      '- 저술: 마음챙김소통 CETA카드 및 가이드북 공동 저술',
      '- 연락처: sjo213@naver.com / Instagram @sumyoungjin'
    ].join('\n');
    try {
      await navigator.clipboard.writeText(summary);
      showToast('진수명 선생님 프로필을 클립보드에 복사했습니다.');
    } catch {
      showToast('클립보드 복사를 지원하지 않는 환경입니다.');
    }
  });

  document.getElementById('print-profile-btn')?.addEventListener('click', () => window.print());

  /* =========================================================================
     MODALS: Digital Business Card (.vcf) & Brand Intro Replay
     ========================================================================= */
  const cardDialog = document.getElementById('card-dialog');
  const vcfBtn = document.getElementById('download-vcf-btn');
  if (vcfBtn) {
    const vcard = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      'N:진;수명;;;',
      'FN:진수명 (호두나무숨결)',
      'ORG:호두나무숨결 · 마음챙김소통연구소',
      'TITLE:명상 안내자 · 마음챙김소통',
      'EMAIL;TYPE=INTERNET:sjo213@naver.com',
      'URL:https://www.hodunamubreath.com/',
      'X-SOCIALPROFILE;TYPE=instagram:https://www.instagram.com/sumyoungjin/',
      'NOTE:마음챙김 · 하트스마일명상 · 감정코칭 · 관계와 소통',
      'END:VCARD'
    ].join('\r\n');
    vcfBtn.href = `data:text/vcard;charset=utf-8,${encodeURIComponent(vcard)}`;
  }

  document.querySelectorAll('[data-open-card]').forEach((btn) => {
    btn.addEventListener('click', () => cardDialog?.showModal());
  });

  document.getElementById('copy-site-link-btn')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('https://www.hodunamubreath.com/');
      showToast('홈페이지 주소(https://www.hodunamubreath.com/)를 복사했습니다.');
    } catch {
      showToast('주소 복사에 실패했습니다.');
    }
  });

  // Brand Intro Replay Modal
  const introDialog = document.getElementById('intro-dialog');
  const introCopy = document.getElementById('intro-copy');
  const introLines = [
    '나를 이해하는 마음.',
    '잠시 멈추고, 숨을 고르는 시간.',
    '마음을 돌보고, 서로의 삶을 잇습니다.'
  ];
  let introTimers = [];

  function playIntroSequence() {
    introTimers.forEach(clearTimeout);
    introTimers = [];
    if (!introCopy) return;
    introLines.forEach((line, idx) => {
      const t = setTimeout(() => {
        introCopy.textContent = line;
      }, idx * 2000);
      introTimers.push(t);
    });
  }

  function openIntroModal() {
    if (!introDialog) return;
    introDialog.showModal();
    playIntroSequence();
  }

  document.getElementById('open-intro-top')?.addEventListener('click', openIntroModal);
  document.getElementById('open-intro-highlights')?.addEventListener('click', openIntroModal);
  document.getElementById('open-intro-footer')?.addEventListener('click', openIntroModal);
  document.getElementById('intro-replay-btn')?.addEventListener('click', playIntroSequence);

  // Generic Dialog Close Buttons & Backdrop Click Close
  document.querySelectorAll('[data-close-dialog]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.closeDialog);
      target?.close();
    });
  });

  document.querySelectorAll('dialog').forEach((dlg) => {
    dlg.addEventListener('click', (e) => {
      if (e.target === dlg) dlg.close();
    });
  });
})();
