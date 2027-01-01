/**
 * ============================================================================
 * 호두나무숨결명상 · 진수명 홈페이지 콘텐츠 설정 파일 (site-content.js)
 * ============================================================================
 * ★ 이 파일 하나만 수정하시면 홈페이지의 문구, 사진, PDF, 후기, 유튜브 링크를
 *   HTML 코드를 건드리지 않고 아주 쉽게 바꾸실 수 있습니다.
 *
 * [수정 팁]
 * - 따옴표(' ' 또는 " ") 안의 글자만 바꾸세요. 쉼표(,)는 지우지 마세요.
 * - PDF 파일은 `pdfs/` 폴더에 넣고 아래 `pdfFile`에 파일명만 적으면 자동 연결됩니다.
 *   (아직 PDF가 없으면 '' 빈칸으로 두세요 → '준비 중 / 프로필 인쇄'로 안내됩니다.)
 * ============================================================================
 */
window.SITE_CONTENT = {
  /* --------------------------------------------------------------------------
     1. 브랜드 기본 정보 & 연락처
     -------------------------------------------------------------------------- */
  brand: {
    name: '호두나무숨결명상',
    shortName: '호두나무숨결',
    eyebrow: '진수명의 호두나무숨결명상 · MINDFUL CONNECTION',
    teacherName: '진수명',
    teacherNameEn: 'JIN SUMYOUNG',
    email: 'sjo213@naver.com',
    instagramHandle: '@sumyoungjin',
    instagramUrl: 'https://www.instagram.com/sumyoungjin/',
    kakaoChannelUrl: '', // 카카오톡 채널 개설 시 주소 입력 (예: 'https://pf.kakao.com/...')
    siteUrl: 'https://www.hodunamubreath.com/',
    web3formsKey: 'eaf7706d-5eca-4294-9f93-9733c3369a62',
    updatedDate: '2027-01-01',
    profilePdfFile: '' // 예: './pdfs/전체_강사_프로필.pdf' (비워두면 인쇄/PDF 저장 창 열림)
  },

  /* --------------------------------------------------------------------------
     2. 메인 첫 화면 (Hero)
     -------------------------------------------------------------------------- */
  hero: {
    mainCopyLine1: '당신의 숨이 머무는 곳,',
    mainCopyLine2: '몸과 마음을 깨우는 하트스마일러 진수명입니다.',
    subCopy: '마음챙김 명상 · 알렉산더 테크닉 · 감정코칭으로 학부모, 학생, 직장인, 시니어의 일상에 온화한 쉼과 소통을 더합니다.',
    primaryCtaText: '강의 의뢰하기',
    secondaryCtaText: '전체 강사 프로필 PDF 받기',
    metaStrong: '하트스마일러 진수명 · 호두나무숨결명상 대표 · 마음챙김소통연구소 대표',
    metaSub: '동국대학교 선학과 명상수행코칭전공 박사수료 · 알렉산더 테크닉 & 바디매핑 350시간 수료',
    // ★ 첫 화면 5장 균등 크기 사진 (사진 파일명과 아래 배지 글자만 바꾸면 즉시 반영됩니다)
    showcaseCards: [
      {
        src: './assets/photos/school-lecture.webp',
        alt: '학교와 기관에서 강의하는 진수명',
        badge: '학부모 · 성인 소통'
      },
      {
        src: './assets/photos/group-connection.webp',
        alt: '참가자들과 둘러앉아 소통하는 명상 모임',
        badge: '마음챙김소통'
      },
      {
        src: './assets/photos/outdoor-practice.webp',
        alt: '자연 속에서 명상하는 진수명 선생님',
        badge: '하트스마일러 진수명',
        isCenter: true
      },
      {
        src: './assets/photos/singing-bowl-guidance.webp',
        alt: '싱잉볼과 함께하는 하트스마일명상 안내',
        badge: '하트스마일명상'
      },
      {
        src: './assets/photos/movement-learning.webp',
        alt: '알렉산더 테크닉과 몸의 자각 수련',
        badge: '알렉산더 테크닉 · 소마틱'
      }
    ]
  },

  /* --------------------------------------------------------------------------
     3. 메인 핵심 강점 3가지
     -------------------------------------------------------------------------- */
  strengths: [
    {
      icon: 'heart',
      color: 'amber',
      kicker: 'STRENGTH 01',
      title: '마음챙김 & 하트스마일 명상',
      desc: '김완두 소장님 사사. 자신과 타인을 향해 ‘온화한 주의’를 기울이며 일상의 긴장을 부드럽게 비추는 명상 수행.'
    },
    {
      icon: 'body',
      color: 'blue',
      kicker: 'STRENGTH 02',
      title: '몸의 자각 (알렉산더 테크닉 & 바디매핑)',
      desc: '350시간 수련 기반의 소마틱 이완과 의식적 움직임. 호흡과 신체 감각을 깨워 몸의 불필요한 긴장을 내려놓습니다.'
    },
    {
      icon: 'chat',
      color: 'brown',
      kicker: 'STRENGTH 03',
      title: '감정조율 & 소통',
      desc: '학부모·청소년·군부대·공공기관·시니어까지 10년 이상의 현장 경험을 바탕으로 대상에 꼭 맞춘 감정코칭과 관계 교육.'
    }
  ],

  /* --------------------------------------------------------------------------
     4. 메인 하단 CTA 배너
     -------------------------------------------------------------------------- */
  midCtaBanner: {
    eyebrow: 'CUSTOMIZED PROGRAM',
    headline: '우리 기관에 맞는 맞춤형 프로그램이 필요하신가요?',
    sub: '대상, 인원, 예산과 목적에 맞춰 특강부터 다회기 워크숍까지 세심하게 구성해 드립니다.',
    buttonText: '간편 문의 남기기'
  },

  /* --------------------------------------------------------------------------
     5. 강사 소개 (About — 브랜드 스토리, 교육 철학, 기안용 약력, 자격)
     -------------------------------------------------------------------------- */
  about: {
    eyebrow: 'ABOUT JIN SUMYOUNG',
    headline: '어린 시절 호두나무 가지 사이에서 느꼈던 평온함에서 시작되었습니다.',
    storyParagraphs: [
      '‘호두나무숨결명상’은 어린 시절 호두나무 아래서 숨을 고르며 느꼈던 맑고 고요한 평온함에서 시작된 진수명 선생님의 브랜드입니다.',
      '학교와 기관에서 10년 넘게 관계와 소통을 가르쳐 온 경험에 명상의 알아차림과 소마틱 신체 자각을 연결해, 스스로를 돌보고 서로의 삶을 잇는 자리를 만들고 있습니다.'
    ],
    philosophyTitle: '몸의 긴장을 내려놓고, 마음을 따뜻하게 비추며, 관계가 숨 쉬게 돕는 시간.',
    philosophyPillars: [
      {
        label: '알렉산더 테크닉 · 소마틱',
        title: '몸의 긴장을 내려놓고',
        desc: '350시간 수련 기반의 알렉산더 테크닉과 바디매핑으로 호흡과 자세, 신체 감각을 부드럽게 알아차립니다.',
        img: './assets/photos/gentle-silence.webp',
        caption: '온화한 침묵 · 몸의 감각을 알아차리기'
      },
      {
        label: '하트스마일 명상',
        title: '마음을 따뜻하게 비추며',
        desc: '김완두 소장님 사사. 판단보다 온화한 주의로 지금 이 순간의 마음을 있는 그대로 품어 줍니다.',
        img: './assets/photos/red-studio-circle.webp',
        caption: '하트스마일명상 · 온화한 주의의 수련'
      },
      {
        label: '감정코칭 · 마음챙김소통',
        title: '관계가 숨 쉬게 돕는 시간',
        desc: '부모·자녀, 교사·학생, 동료 사이의 감정을 이해하고 경청과 공감의 언어로 대화를 이어 갑니다.',
        img: './assets/photos/conversation-circle.webp',
        caption: '원을 이루어 함께하는 소통의 시간'
      }
    ],
    // ★ 기관 담당자 기안서 복사용 핵심 요약 (한눈에 확인 & 원클릭 복사)
    metrics: [
      { value: '10년+', label: '학교·기관 소통 교육 경력', note: '공공기관·학교·복지관·군부대' },
      { value: '350시간', label: '알렉산더 테크닉 & 바디매핑', note: '소마틱 이완 전문 수련' },
      { value: '박사수료', label: '동국대학교 일반대학원 선학과', note: '명상수행코칭전공 (2024.01)' }
    ],
    profileRows: [
      { label: '주요 활동', value: '하트스마일러 진수명 / ‘진수명의 호두나무숨결명상’ 대표 / 마음챙김소통연구소 대표 / 인천형 시민교수' },
      { label: '학력', value: '동국대학교 일반대학원 선학과 명상수행코칭전공 박사수료 (2024.01)\n서울불교대학원대학교 심신통합치유전공 석사 졸업 (2021.08)' },
      { label: '수련 · 전문', value: '하트스마일명상(김완두 소장님 사사) · 알렉산더 테크닉 & 바디매핑 350시간 과정 수료 · 선명상 · MBSR · 실버요가' },
      { label: '전문 분야', value: '마음챙김 명상, 소마틱 신체 이완, 감정코칭, 관계·소통 교육, 회복탄력성' },
      { label: '저술 · 연구', value: '마음챙김소통 CETA카드 및 가이드북 공동 저술 / 석사학위논문(감정코칭형 부모의 양육태도 변화 및 자기치유적 경험)' }
    ],
    timeline: [
      { year: '2012~', title: '코칭과 소통 교육', desc: '학교·기관에서 대화, 감정코칭, 관계 교육을 다루는 현장 활동.' },
      { year: '2017~', title: '마음챙김 수행과 자기돌봄', desc: '다양한 명상 및 수행 경험을 소통 교육과 연결.' },
      { year: '2021', title: '석사학위 연구', desc: '서울불교대학원대학교 심신통합치유전공 석사(감정코칭형 부모의 양육태도 변화 및 자기치유 탐구).' },
      { year: '2024.01', title: '동국대학교 박사과정 수료', desc: '일반대학원 선학과 명상수행코칭전공.' },
      { year: '2024–25', title: '명상 대중화와 교육', desc: '서울국제명상엑스포 기획 참여, 평생학습 강좌, 학교·복지관·군부대 강의.' },
      { year: '2026~', title: '관계, 명상, 몸의 통합적 탐색', desc: '하트스마일명상 집중수행, 알렉산더 테크닉·바디매핑 350시간 수련, 공공기관·학교 맞춤 교육.' }
    ],
    credentialGroups: [
      {
        title: '명상 · 몸과 마음',
        items: [
          { name: '선명상심리상담사 2급', org: '동국대학교' },
          { name: '하트스마일 명상', org: '2024.04 · 하트스마일명상연구회' },
          { name: '알렉산더 테크닉 & 바디매핑', org: '350시간 과정 수료' },
          { name: '실버요가', org: '2025.08' }
        ]
      },
      {
        title: '감정 · 관계 교육',
        items: [
          { name: '감정코칭 멘토강사', org: '2013.02 · HD행복연구소' },
          { name: '회복탄력성 강사', org: '2015.11' },
          { name: '감정응급치료사(EFA)', org: '2017.02 · HD행복연구소' },
          { name: 'EQ Schools 지도자 자격증', org: '2019.06' }
        ]
      },
      {
        title: '교육 · 공공 활동',
        items: [
          { name: '교원자격증', org: '1996 · 교육부' },
          { name: '평생교육사 2급', org: '2010.08' },
          { name: '심리사회적지지', org: '2017 · 적십자' },
          { name: '인천형 시민교수', org: '2023 · 인천시' }
        ]
      }
    ]
  },

  /* --------------------------------------------------------------------------
     6. 강의 프로그램 — 대상별 4개 카테고리 + 개별 PDF
     ★ PDF 파일을 pdfs/ 폴더에 넣은 뒤 pdfUrl을 채우면 즉시 다운로드 버튼으로 작동합니다.
     -------------------------------------------------------------------------- */
  programs: [
    {
      id: 'parents',
      tabLabel: '학부모 · 성인',
      badge: 'PARENTS & ADULTS',
      theme: 'light',
      audience: '학교 학부모회, 가족센터, 도서관',
      headline: 'AI 시대 부모를 위한 마음챙김과 소통',
      shortDesc: '온화한 주의(하트스마일 명상)와 감정코칭으로 부모 자신의 마음을 먼저 돌보고 자녀와 깊이 연결되는 시간.',
      curriculum: 'AI 시대 부모를 위한 마음챙김과 소통 / 온화한 주의(하트스마일 명상) / 감정코칭 대화법',
      duration: '1~2시간 특강 / 4회기',
      groupSize: '소그룹 ~ 대강당 특강 협의',
      img: './assets/photos/school-lecture.webp',
      pdfFileName: '학부모_성인_강의안.pdf',
      pdfUrl: '', // 파일 추가 시 './pdfs/학부모_성인_강의안.pdf' 로 입력
      inquiryAudience: '학부모',
      steps: [
        '1단계 · 부모 마음 알아차림: 양육 스트레스와 감정 신호를 부드럽게 살피기',
        '2단계 · 온화한 주의와 경청: 하트스마일 명상과 감정코칭 대화 연습',
        '3단계 · 가정 속 실천: CETA카드와 일상 루틴으로 관계 회복하기'
      ]
    },
    {
      id: 'youth',
      tabLabel: '청소년 · 학생',
      badge: 'YOUTH & STUDENTS',
      theme: 'light',
      audience: '중·고등학교, 청소년수련관',
      headline: '마음챙김 · 나전달법 · 감사편지로 만나는 나와 친구',
      shortDesc: '또래 관계와 학업 스트레스 속에서 자신의 감정을 건강하게 표현하고 친구를 존중하는 소통을 연습합니다.',
      curriculum: '마음챙김 · 나전달법(I-message) · 감사편지로 만나는 나와 친구',
      duration: '2~4회기 (학급·동아리 맞춤)',
      groupSize: '학급 단위 / 15~30명',
      img: './assets/photos/group-connection.webp',
      pdfFileName: '청소년_학생_강의안.pdf',
      pdfUrl: '', // 파일 추가 시 './pdfs/청소년_학생_강의안.pdf' 로 입력
      inquiryAudience: '청소년',
      steps: [
        '1단계 · 내 감정 이름 붙이기: 호흡과 신체 감각으로 지금 기분 알아차리기',
        '2단계 · 나전달법(I-message): 비난 없이 내 마음을 솔직하게 말하는 연습',
        '3단계 · 감사편지와 연결: 나와 친구에게 따뜻한 시선 건네기'
      ]
    },
    {
      id: 'military-work',
      tabLabel: '군부대 · 직장인',
      badge: 'MILITARY & ORGANIZATIONS',
      theme: 'dark', // ★ Apple HomeView 시그니처 블랙 포인트 카드
      audience: '군부대, 공공기관, 기업, 복지기관 종사자',
      headline: '소마틱 이완과 호흡으로 찾는 몸·마음 회복탄력성',
      shortDesc: '높은 긴장과 감정 소진을 겪는 조직 구성원을 위한 알렉산더 테크닉 기반 신체 이완과 감정조율 워크숍.',
      curriculum: '소마틱 이완과 호흡으로 찾는 몸·마음 회복탄력성 / 감정응급처치(EFA) & 소통',
      duration: '2시간 워크숍 (단회/다회 협의)',
      groupSize: '15~40명 워크숍 권장',
      img: './assets/photos/resting-practice.webp',
      pdfFileName: '군부대_기관_강의안.pdf',
      pdfUrl: '', // 파일 추가 시 './pdfs/군부대_기관_강의안.pdf' 로 입력
      inquiryAudience: '군부대 / 기관·직장인',
      steps: [
        '1단계 · 긴장 풀기(소마틱 이완): 호흡과 몸의 감각을 깨워 과각성 낮추기',
        '2단계 · 감정과 거리두기: 심장집중호흡과 마음챙김으로 스트레스 조율',
        '3단계 · 회복탄력성 루틴: 현장에서 바로 쓰는 3분 숨 고르기 습관화'
      ]
    },
    {
      id: 'senior',
      tabLabel: '시니어 · 일반',
      badge: 'SENIORS & COMMUNITY',
      theme: 'light',
      audience: '평생학습관, 복지관, 보건소, 지역 특강',
      headline: '차명상 · 먹기명상 · 소리명상으로 여는 따뜻한 일상',
      shortDesc: '오감(차·음식·한글 모음 소리)을 깨우는 친근한 명상과 부드러운 움직임으로 일상의 활력과 평온을 회복합니다.',
      curriculum: '차명상 · 먹기명상 · 소리명상(한글 모음)으로 여는 따뜻한 일상 / 실버요가 & 신체이완',
      duration: '1~2시간 (평생학습 다회기 가능)',
      groupSize: '10~25명',
      img: './assets/photos/tea-by-window.webp',
      pdfFileName: '시니어_일반_강의안.pdf',
      pdfUrl: '', // 파일 추가 시 './pdfs/시니어_일반_강의안.pdf' 로 입력
      inquiryAudience: '시니어',
      steps: [
        '1단계 · 오감 깨우기: 따뜻한 차 한 잔과 먹기명상으로 현재에 머물기',
        '2단계 · 한글 모음 소리명상: 목소리의 울림으로 가슴과 호흡 열기',
        '3단계 · 일상 속 작은 쉼: 몸을 무리 없이 살피는 부드러운 이완과 나눔'
      ]
    }
  ],

  /* --------------------------------------------------------------------------
     7. 콘텐츠 & 키트 (Contents & Kits — 차별화와 확장성)
     -------------------------------------------------------------------------- */
  contents: {
    eyebrow: 'CONTENTS & KITS',
    headline: '강의실을 넘어 일상으로 이어지는 콘텐츠와 키트.',
    sub: '공공기관·가족센터 예산 집행용 비대면 키트부터 직접 제작한 명상 음원, 학술 연구와 저술까지 한곳에 담았습니다.',
    kits: [
      {
        badge: '공공기관 · 가족센터 예산 집행용',
        title: '비대면 부모 성장 키트',
        desc: '워크북 + 대화 카드 + QR 오디오 명상 엽서로 구성되어, 대면 강의가 어려운 가정에서도 부모가 스스로 마음챙김과 감정코칭을 실천할 수 있습니다.',
        items: ['마음챙김 실천 워크북', '부모·자녀 대화 카드', 'QR 오디오 명상 엽서'],
        img: './assets/photos/shared-tea-table.webp',
        ctaLabel: '키트 도입·예산 문의하기',
        ctaHref: '#contact'
      },
      {
        badge: '공동 저술 · 교육 도구',
        title: '마음챙김소통 CETA카드 & 가이드북',
        desc: '부모와 교사를 위해 공동 저술한 마음챙김소통 활용 도구. 말로 꺼내기 어려운 감정과 욕구를 안전하게 탐색하고 대화를 엽니다.',
        items: ['부모·교사·상담 현장 활용', '감정·욕구·소통 가이드북 수록', '학술 연구(석사논문) 기반 실천 도구'],
        img: './assets/photos/nonjudgment-class.webp',
        ctaLabel: '공식 소개 확인 ›',
        ctaHref: 'https://heartsmile.org/bbs/board.php?bo_table=calendar&wr_id=182',
        external: true,
        secondaryLabel: 'RISS 석사학위논문 보기 ›',
        secondaryHref: 'https://www.riss.kr/link?id=T15879418'
      }
    ],
    // ★ 바로 재생되는 유튜브 명상 음원 & 영상 (영상 ID만 추가하면 카드가 자동 생성됩니다)
    mediaPlayers: [
      {
        eyebrow: '공개 자료 · 명상 음악',
        icon: 'music',
        color: 'blue',
        title: 'Metta 자애명상',
        desc: '진수명 선생님의 목소리와 AI가 함께 만든 명상음악. 잠시 숨을 고르며 따뜻한 자애의 마음을 느껴 보세요.',
        tags: '#명상음악 · #ai와함께 · #진수명목소리',
        embedId: 'k2qG63lSaSc',
        watchUrl: 'https://www.youtube.com/shorts/k2qG63lSaSc'
      },
      {
        eyebrow: '공개 자료 · 유튜브 명상',
        icon: 'heart',
        color: 'amber',
        title: '심장집중호흡명상',
        desc: '심장으로 호흡하며 감정과 거리두기. 가슴과 호흡에 부드럽게 주의를 머물며 몸과 마음을 안정시키는 명상 안내입니다.',
        tags: '바로 재생 · YouTube',
        embedId: '7iMdVI5GuJY',
        watchUrl: 'https://www.youtube.com/watch?v=7iMdVI5GuJY'
      }
    ],
    // ★ 칼럼 / 추천 도서 / 추후 도서·출판 확장 영역
    extraLinks: [
      {
        eyebrow: 'INSTAGRAM REELS',
        title: '인스타그램 명상 공간 기록',
        desc: '수련 공간의 햇살과 교육 현장, 일상의 알아차림 이야기를 가장 빠르게 만나보세요.',
        ctaLabel: '공개 릴스 보기 ›',
        href: 'https://www.instagram.com/sumyoungjin/reel/DheZKFKhJ-k/',
        external: true
      },
      {
        eyebrow: 'COLUMNS & BOOKS · 확장 예정',
        title: '칼럼 · 추천 도서 · 도서/출판',
        desc: '블로그·브런치 칼럼과 추천 도서, 추후 출간될 그림책·단행본 소식이 이 공간에 이어서 등록됩니다.',
        ctaLabel: '관련 문의 남기기 ›',
        href: '#contact',
        external: false
      }
    ]
  },

  /* --------------------------------------------------------------------------
     8. 생생한 한 줄 후기 (참가자 & 기관 담당자 피드백)
     ★ 실제 설문·문자·메일 후기를 받으실 때마다 아래 문장만 바꿔 넣으시면 됩니다!
     -------------------------------------------------------------------------- */
  testimonials: [
    {
      quote: '“아이를 다그치기 전에 제 숨부터 한 번 고르게 되었어요. 온화한 주의라는 말이 오래 마음에 남습니다.”',
      author: '학부모 특강 참여자',
      context: '하트스마일명상 · 학부모 감정코칭'
    },
    {
      quote: '“말로만 듣던 이완이 아니라 몸의 감각으로 직접 느끼니 2시간이 금세 지나갔습니다. 직원 교육 만족도가 가장 높았어요.”',
      author: '공공기관 교육 담당자',
      context: '소마틱 신체이완 & 호흡 워크숍'
    },
    {
      quote: '“학생들이 처음엔 쑥스러워하다가 나전달법과 감사편지 시간에 진심으로 서로의 이야기를 듣는 모습이 인상 깊었습니다.”',
      author: '중·고등학교 담당 교사',
      context: '청소년 마음챙김소통 프로그램'
    },
    {
      quote: '“차 한 잔과 한글 모음 소리명상만으로 마음이 이렇게 편안해질 수 있다는 걸 처음 알았습니다.”',
      author: '평생학습관 수강생',
      context: '시니어 · 일반 마음챙김 강좌'
    }
  ],

  /* --------------------------------------------------------------------------
     9. 활동 기록 아카이브 (13건)
     -------------------------------------------------------------------------- */
  activities: [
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
  ],

  /* --------------------------------------------------------------------------
     10. 현장 사진첩 (23장)
     -------------------------------------------------------------------------- */
  gallery: [
    { src: './assets/photos/outdoor-practice.webp', caption: '자연 속에서 수행하는 진수명', category: '명상 · 수행' },
    { src: './assets/photos/school-lecture.webp', caption: '교육 현장 · 강의 중인 진수명', category: '교육 · 소통' },
    { src: './assets/photos/group-connection.webp', caption: '함께 이야기를 나누는 명상 모임', category: '교육 · 소통' },
    { src: './assets/photos/red-studio-circle.webp', caption: '명상 공간에서 함께하는 수련', category: '명상 · 수행' },
    { src: './assets/photos/gentle-silence.webp', caption: '온화한 침묵 · 몸의 감각을 알아차리기', category: '몸과 움직임' },
    { src: './assets/photos/guided-meditation.webp', caption: '마이크를 들고 명상을 안내하는 모습', category: '명상 · 수행' },
    { src: './assets/photos/movement-learning.webp', caption: '몸과 움직임을 탐색하는 교육 현장', category: '몸과 움직임' },
    { src: './assets/photos/singing-bowl-guidance.webp', caption: '싱잉볼과 함께하는 명상 안내', category: '명상 · 수행' },
    { src: './assets/photos/temple-circle.webp', caption: '함께 둘러앉아 나누는 마음', category: '명상 · 수행' },
    { src: './assets/photos/studio-portrait.webp', caption: '명상 공간에서의 진수명', category: '쉼 · 일상', isStudioPortrait: true },
    { src: './assets/photos/nonjudgment-class.webp', caption: '2월 7일 · 마음챙김소통명상, 비판단', category: '교육 · 소통' },
    { src: './assets/photos/non-striving-class.webp', caption: '3월 21일 · 마음챙김소통명상, 애쓰지 않기', category: '교육 · 소통' },
    { src: './assets/photos/group-movement.webp', caption: '몸의 감각에 주의를 기울이는 참가자들', category: '몸과 움직임' },
    { src: './assets/photos/resting-practice.webp', caption: '누워서 진행하는 명상 수련', category: '명상 · 수행' },
    { src: './assets/photos/conversation-circle.webp', caption: '원을 이루어 함께하는 소통의 시간', category: '교육 · 소통' },
    { src: './assets/photos/body-awareness.webp', caption: '몸의 감각과 자세에 주의를 기울이는 연습', category: '몸과 움직임' },
    { src: './assets/photos/sunlit-studio.webp', caption: '햇살이 비치는 명상 공간', category: '쉼 · 일상' },
    { src: './assets/photos/prepared-mats.webp', caption: '수련을 기다리는 명상 공간', category: '쉼 · 일상' },
    { src: './assets/photos/bowl-in-light.webp', caption: '햇살과 싱잉볼', category: '쉼 · 일상' },
    { src: './assets/photos/tea-by-window.webp', caption: '창가의 찻잔', category: '쉼 · 일상' },
    { src: './assets/photos/tea-cup.webp', caption: '잠시 쉬어가는 찻잔', category: '쉼 · 일상' },
    { src: './assets/photos/shared-tea-table.webp', caption: '함께 나누기 위해 준비된 차와 간식', category: '교육 · 소통' },
    { src: './assets/photos/shared-refreshments.webp', caption: '작은 환대의 순간', category: '쉼 · 일상' }
  ]
};
