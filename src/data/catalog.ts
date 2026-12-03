export type Lang = 'ko' | 'en';

export type SlotTone = 'sage' | 'apricot' | 'rose';

export type SlotId =
  | 'site-logo'
  | 'hs-visual'
  | 'hb-hero'
  | 'hb-life-1'
  | 'hb-life-2'
  | 'hb-world-sun'
  | 'bs-hero'
  | 'bs-sun-shield'
  | 'bs-fresh-foam'
  | 'bs-seed-tok'
  | 'bs-hand-cream'
  | 'bs-set-group';

export type ProductId =
  | 'hb-world-sun'
  | 'bs-sun-shield'
  | 'bs-fresh-foam'
  | 'bs-seed-tok'
  | 'bs-hand-cream'
  | 'bs-daily-set';

export interface SlotMeta {
  id: SlotId;
  tag: string;
  label: Record<Lang, string>;
  caption: Record<Lang, string>;
  tone: SlotTone;
  imageUrl?: string;
}

export interface ProductItem {
  id: ProductId;
  brand: Record<Lang, string>;
  brandTheme: 'hanbyeol' | 'berrysoom';
  slotId: SlotId;
  step: string;
  enName: string;
  localName: Record<Lang, string>;
  volume: string;
  spec: Record<Lang, string>;
  price: Record<Lang, string>;
  shortDesc: Record<Lang, string>;
  description: Record<Lang, string>;
  points: Record<Lang, string[]>;
  usage: Record<Lang, string>;
  defaultUrl: string;
}

export const SLOTS: Record<SlotId, SlotMeta> = {
  'site-logo': {
    id: 'site-logo',
    tag: 'Brand Logo',
    label: { ko: 'HANSOL 브랜드 로고', en: 'HANSOL Brand Logo' },
    caption: { ko: 'HANSOL Corporate Identity', en: 'HANSOL Corporate Identity' },
    tone: 'sage',
  },
  'hs-visual': {
    id: 'hs-visual',
    tag: 'HANSOL Story',
    label: {
      ko: '한솔 기업 R&D · 브랜드 기획 스튜디오',
      en: 'HANSOL Corporate R&D & Brand Studio',
    },
    caption: {
      ko: '사람과 기술을 잇는 한솔의 연구·기획 현장',
      en: 'HANSOL research and planning studio connecting people and technology',
    },
    tone: 'sage',
    imageUrl: '/assets/aistudio/_______f639c426.png',
  },
  'hb-hero': {
    id: 'hb-hero',
    tag: 'HANBYEOL Hero',
    label: { ko: '한별 메인 캠페인 비주얼', en: 'HANBYEOL Main Campaign Visual' },
    caption: {
      ko: '태양 아래 자유롭게 빛나는 액티브 선케어 무드',
      en: 'Active sun care mood shining freely under the sun',
    },
    tone: 'apricot',
    imageUrl: '/assets/aistudio/7d2c2fbe-3401-4640-826e-5fa31288804f_27271cd6.png',
  },
  'hb-life-1': {
    id: 'hb-life-1',
    tag: '01 · Shine',
    label: { ko: '한별 라이프스타일 01', en: 'HANBYEOL Lifestyle 01' },
    caption: {
      ko: '필드 위 골프 · 아웃도어 스포츠의 일상',
      en: 'Golf on the course & everyday outdoor sports',
    },
    tone: 'apricot',
    imageUrl: '/assets/aistudio/39976f39-d5cd-4eea-b8c6-87e045edcf08_f58352b7.png',
  },
  'hb-life-2': {
    id: 'hb-life-2',
    tag: '02 · Freedom',
    label: { ko: '한별 라이프스타일 02', en: 'HANBYEOL Lifestyle 02' },
    caption: {
      ko: '테니스 코트 위 태양 아래 자유로운 순간',
      en: 'Free moments under the sun on the tennis court',
    },
    tone: 'apricot',
    imageUrl: '/assets/aistudio/image_7_d3bddf4d.png',
  },
  'hb-world-sun': {
    id: 'hb-world-sun',
    tag: 'HANBYEOL Main',
    label: { ko: '스포츠 파워 월드선', en: 'SPORTS POWER WORLD SUN' },
    caption: {
      ko: 'SPF50+ PA++++ · 스웨트프루프 액티브 선크림',
      en: 'SPF50+ PA++++ · Sweatproof Active Sun Cream',
    },
    tone: 'apricot',
    imageUrl: '/assets/aistudio/4325ad20-cae1-4546-89ef-8f7a817ab551_07b5ed05.png',
  },
  'bs-hero': {
    id: 'bs-hero',
    tag: 'Berrysoom Hero',
    label: { ko: '베리숨 캠페인 비주얼', en: 'Berrysoom Campaign Visual' },
    caption: {
      ko: '로맨틱 빈티지 무드 · 논산 딸기 스킨케어',
      en: 'Romantic vintage mood · Nonsan strawberry skincare',
    },
    tone: 'rose',
    imageUrl: '/assets/aistudio/_______57099dcd.png',
  },
  'bs-sun-shield': {
    id: 'bs-sun-shield',
    tag: 'Berrysoom Main',
    label: { ko: '선 쉴드 (SUN Shield)', en: 'Berrysoom SUN Shield' },
    caption: {
      ko: '논산딸기 300ppm · 데일리 선케어 50mL',
      en: 'Nonsan Strawberry 300ppm · Daily Sun Care 50mL',
    },
    tone: 'rose',
    imageUrl: '/assets/aistudio/_______8b6aebe1.png',
  },
  'bs-fresh-foam': {
    id: 'bs-fresh-foam',
    tag: 'Berrysoom 02',
    label: { ko: '프레시 폼 (Fresh FOAM)', en: 'Berrysoom Fresh FOAM' },
    caption: {
      ko: '논산딸기 300ppm · 데일리 클렌징 폼 120mL',
      en: 'Nonsan Strawberry 300ppm · Daily Cleansing Foam 120mL',
    },
    tone: 'rose',
    imageUrl: '/assets/aistudio/________64da0af4.png',
  },
  'bs-seed-tok': {
    id: 'bs-seed-tok',
    tag: 'Berrysoom 03',
    label: { ko: '시드 톡 크림 (Seed Tok CREAM)', en: 'Berrysoom Seed Tok CREAM' },
    caption: {
      ko: '논산딸기 300ppm · 수분 보습 크림 50mL',
      en: 'Nonsan Strawberry 300ppm · Moisture Cream 50mL',
    },
    tone: 'rose',
    imageUrl: '/assets/aistudio/________4cd831db.png',
  },
  'bs-hand-cream': {
    id: 'bs-hand-cream',
    tag: 'Berrysoom 04',
    label: { ko: '쥬시 핸드크림 (JUICY hand cream)', en: 'Berrysoom JUICY hand cream' },
    caption: {
      ko: '논산딸기 300ppm · 보습 핸드크림 40mL',
      en: 'Nonsan Strawberry 300ppm · Hydrating Hand Cream 40mL',
    },
    tone: 'rose',
    imageUrl: '/assets/aistudio/________83d6708c.png',
  },
  'bs-set-group': {
    id: 'bs-set-group',
    tag: '4-Step Set',
    label: { ko: '베리숨 데일리 4종 컬렉션', en: 'Berrysoom Daily 4-Step Collection' },
    caption: {
      ko: '선 쉴드 · 프레시 폼 · 시드 톡 크림 · 쥬시 핸드크림',
      en: 'SUN Shield · Fresh FOAM · Seed Tok CREAM · Juicy Hand Cream',
    },
    tone: 'rose',
    imageUrl: '/assets/aistudio/____4______812ed72b.png',
  },
};

export const PRODUCTS: Record<ProductId, ProductItem> = {
  'hb-world-sun': {
    id: 'hb-world-sun',
    brand: { ko: '한별 HANBYEOL', en: 'HANBYEOL' },
    brandTheme: 'hanbyeol',
    slotId: 'hb-world-sun',
    step: 'Flagship Active Sun Care',
    enName: 'SPORTS POWER WORLD SUN',
    localName: { ko: '스포츠 파워 월드선', en: 'Active Daily & Sports Sunscreen' },
    volume: '50 mL / 1.69 fl. oz.',
    spec: {
      ko: 'SPF50+ PA++++ · 스웨트프루프',
      en: 'SPF50+ PA++++ · Sweatproof',
    },
    price: { ko: '28,000원', en: '28,000 KRW' },
    shortDesc: {
      ko: '땀과 열기에도 무너지지 않는 백탁 없는 액티브 데일리 선크림',
      en: 'Zero white-cast active daily sunscreen that stays strong through sweat and heat',
    },
    description: {
      ko: '“Own the sun. Own your life.” 야외 러닝, 테니스, 골프, 서핑 등 태양 아래 모든 움직임을 위해 탄생한 한별의 대표 선케어. 강력한 자외선 차단력과 함께 땀에도 눈 시림 없이 가볍게 밀착됩니다.',
      en: '“Own the sun. Own your life.” HANBYEOL’s flagship sun care created for every movement under the sun—from outdoor running and tennis to golf and surfing. Delivers powerful UV protection while adhering lightly without eye irritation or sweat breakdown.',
    },
    points: {
      ko: [
        'SPF50+ PA++++ 강력 자외선 차단 & 워터/스웨트프루프',
        '땀 흘리는 야외 활동에도 눈 시림·백탁 없는 산뜻한 밀착',
        '자외선으로 열 오른 피부를 진정시키는 데일리 쿨링 수분감',
      ],
      en: [
        'SPF50+ PA++++ high UV protection & water/sweatproof formula',
        'Zero eye sting and zero white cast during sweaty outdoor activities',
        'Daily cooling hydration that soothes skin heated by UV exposure',
      ],
    },
    usage: {
      ko: '출근길 데일리부터 러닝, 테니스, 골프 등 모든 아웃도어 활동 15분 전 얼굴과 목에 고르게 펴 발라줍니다.',
      en: 'Apply evenly to face and neck 15 minutes before daily commutes or outdoor sports such as running, tennis, and golf.',
    },
    defaultUrl: 'https://smartstore.naver.com/',
  },
  'bs-sun-shield': {
    id: 'bs-sun-shield',
    brand: { ko: '베리숨 Berrysoom', en: 'Berrysoom' },
    brandTheme: 'berrysoom',
    slotId: 'bs-sun-shield',
    step: 'Main Sun Care · Berrysoom 01',
    enName: 'Berrysoom SUN Shield',
    localName: { ko: '베리숨 선 쉴드', en: 'Daily Strawberry Sun Care' },
    volume: '50 mL / 1.69 fl. oz.',
    spec: {
      ko: 'SPF50+ PA++++ · 논산딸기 300ppm 함유',
      en: 'SPF50+ PA++++ · Nonsan Strawberry 300ppm',
    },
    price: { ko: '22,000원', en: '22,000 KRW' },
    shortDesc: {
      ko: '논산딸기 300ppm의 생기와 피부 보호 케어를 결합해 햇빛으로부터 피부를 지켜주는 데일리 선케어',
      en: 'Daily sun care combining 300ppm Nonsan strawberry vitality with gentle UV defense',
    },
    description: {
      ko: '딸기의 생기(Berry)와 피부가 편안하게 숨 쉬는 느낌(Soom)을 담은 베리숨이 햇빛으로부터 피부를 지켜주는 보호막(Sun Shield)을 선사합니다. 논산딸기 300ppm의 생기와 피부 보호 케어를 결합한 데일리 선케어입니다.',
      en: 'Berrysoom—uniting the vitality of berries with skin breathing comfortably (Soom)—offers a gentle Sun Shield that protects skin from sunlight. A daily sun care formula combining 300ppm Nonsan strawberry extract with protective skincare.',
    },
    points: {
      ko: [
        '논산딸기(Fragaria Ananassa) 추출물 300ppm의 생기 케어',
        '햇빛으로부터 피부를 편안하게 지켜주는 Sun Shield 보호막',
        '백탁과 답답함 없이 피부가 숨 쉬는 듯 가벼운 데일리 선케어',
      ],
      en: [
        'Vitality care enriched with 300ppm Nonsan Strawberry (Fragaria Ananassa) extract',
        'Comfortable Sun Shield barrier that defends skin from harsh sunlight',
        'Weightless daily finish with zero white cast so skin breathes easily',
      ],
    },
    usage: {
      ko: '기초 스킨케어 마지막 단계에서 피부 결을 따라 부드럽게 펴 발라 흡수시켜 줍니다.',
      en: 'At the final step of basic skincare, spread smoothly along skin texture until absorbed.',
    },
    defaultUrl: 'https://smartstore.naver.com/',
  },
  'bs-fresh-foam': {
    id: 'bs-fresh-foam',
    brand: { ko: '베리숨 Berrysoom', en: 'Berrysoom' },
    brandTheme: 'berrysoom',
    slotId: 'bs-fresh-foam',
    step: 'Daily Cleansing · Berrysoom 02',
    enName: 'Berrysoom Fresh FOAM',
    localName: { ko: '베리숨 프레시 폼', en: 'Daily Strawberry Cleansing Foam' },
    volume: '120 mL / 4.05 fl. oz.',
    spec: {
      ko: '산뜻 데일리 클렌징 · 논산딸기 300ppm 함유',
      en: 'Refreshing Daily Cleansing · Nonsan Strawberry 300ppm',
    },
    price: { ko: '18,000원', en: '18,000 KRW' },
    shortDesc: {
      ko: '논산딸기 300ppm의 상큼한 생기와 상쾌한 거품으로 피부를 깨끗하게 씻어내는 데일리 클렌징 폼',
      en: 'Daily cleansing foam that purifies skin with refreshing lather and 300ppm Nonsan strawberry vitality',
    },
    description: {
      ko: '상큼하고 생기 있는 딸기의 느낌과 편안하게 숨 쉬는 피부(Berrysoom)에 산뜻하고 상쾌한 거품(Fresh Foam)을 더했습니다. 논산딸기 300ppm을 담아 피부를 산뜻하고 깨끗하게 씻어내는 데일리 클렌징 폼입니다.',
      en: 'Adding crisp, refreshing lather (Fresh Foam) to the vibrant berry energy and breathable comfort of Berrysoom. Formulated with 300ppm Nonsan strawberry extract to leave skin clean and refreshed every day.',
    },
    points: {
      ko: [
        '논산딸기(Fragaria Ananassa) 추출물 300ppm 함유',
        '산뜻하고 상쾌한 거품(Fresh Foam)으로 말끔한 데일리 세안',
        '세안 후에도 피부가 편안하게 숨 쉬는 듯 촉촉한 마무리',
      ],
      en: [
        'Contains 300ppm Nonsan Strawberry (Fragaria Ananassa) extract',
        'Crisp, refreshing lather (Fresh Foam) for a thorough daily cleanse',
        'Moist, comfortable finish that leaves skin breathing cleanly after rinsing',
      ],
    },
    usage: {
      ko: '젖은 손에 적당량을 덜어 충분히 거품을 낸 뒤 얼굴을 부드럽게 마사지하고 미온수로 깨끗이 헹구어 냅니다.',
      en: 'Dispense an appropriate amount onto wet hands, work into a rich lather, gently massage over face, and rinse thoroughly with lukewarm water.',
    },
    defaultUrl: 'https://smartstore.naver.com/',
  },
  'bs-seed-tok': {
    id: 'bs-seed-tok',
    brand: { ko: '베리숨 Berrysoom', en: 'Berrysoom' },
    brandTheme: 'berrysoom',
    slotId: 'bs-seed-tok',
    step: 'Moisture & Vitality · Berrysoom 03',
    enName: 'Berrysoom Seed Tok CREAM',
    localName: { ko: '베리숨 시드 톡 크림', en: 'Strawberry Seed Moisture Cream' },
    volume: '50 mL / 1.69 fl. oz.',
    spec: {
      ko: '생기 & 보습 케어 · 논산딸기 300ppm 함유',
      en: 'Vitality & Moisture Care · Nonsan Strawberry 300ppm',
    },
    price: { ko: '26,000원', en: '26,000 KRW' },
    shortDesc: {
      ko: '작은 씨앗의 생명력과 톡 스며드는 산뜻함으로 피부에 생기와 촉촉한 보습 에너지를 전하는 크림',
      en: 'Cream delivering vitality and hydrated moisture energy with seed-derived life and a light tapping touch',
    },
    description: {
      ko: '베리숨(Berrysoom)의 생기와 편안함에 작은 씨앗(Seed)에서 시작된 생명력과 가볍게 톡 건드리듯 산뜻하게 스며드는 느낌(Tok)을 담았습니다. 논산딸기 300ppm과 함께 피부에 생기와 촉촉한 보습 에너지를 전하는 크림입니다.',
      en: 'Combining Berrysoom’s radiance and ease with the life force of a tiny Seed and a light, refreshing absorption touch (Tok). Enriched with 300ppm Nonsan strawberry extract to infuse skin with vitality and lasting hydration.',
    },
    points: {
      ko: [
        '논산딸기(Fragaria Ananassa) 추출물 300ppm 함유',
        '작은 씨앗(Seed)의 생명력과 산뜻하게 스며드는 텍스처(Tok)',
        '피부에 생기와 촉촉한 보습 에너지를 전하는 데일리 크림',
      ],
      en: [
        'Contains 300ppm Nonsan Strawberry (Fragaria Ananassa) extract',
        'Vitality of tiny Seeds paired with a light, fast-absorbing texture (Tok)',
        'Daily cream delivering fresh radiance and supple moisture energy',
      ],
    },
    usage: {
      ko: '세안 후 기초 단계에서 적당량을 덜어 얼굴 전체 또는 건조한 부위에 가볍게 두드리듯 흡수시켜 줍니다.',
      en: 'After cleansing and toning, apply an appropriate amount to the face or dry areas and gently tap until absorbed.',
    },
    defaultUrl: 'https://smartstore.naver.com/',
  },
  'bs-hand-cream': {
    id: 'bs-hand-cream',
    brand: { ko: '베리숨 Berrysoom', en: 'Berrysoom' },
    brandTheme: 'berrysoom',
    slotId: 'bs-hand-cream',
    step: 'Hand Care · Berrysoom 04',
    enName: 'Berrysoom JUICY hand cream',
    localName: { ko: '베리숨 쥬시 핸드크림', en: 'Juicy Strawberry Hand Cream' },
    volume: '40 mL / 1.35 fl. oz.',
    spec: {
      ko: '싱그러운 보습 · 논산딸기 300ppm 함유',
      en: 'Fresh Hydration · Nonsan Strawberry 300ppm',
    },
    price: { ko: '14,000원', en: '14,000 KRW' },
    shortDesc: {
      ko: '수분감 있고 생기가 넘치는 촉촉함으로 베리처럼 싱그럽고 촉촉한 손 피부를 가꿔주는 핸드크림',
      en: 'Hand cream that keeps hands soft and hydrated like fresh berries with juicy moisture',
    },
    description: {
      ko: '싱그러운 베리(Berry)와 편안한 숨(Soom)에 수분감 있고 생기가 넘치는 촉촉함(Juicy)을 더해, 논산딸기 300ppm과 함께 베리처럼 싱그럽고 촉촉한 손 피부를 가꿔주는 핸드크림입니다.',
      en: 'Infusing fresh Berry vitality and breathable comfort (Soom) with Juicy, moisture-rich hydration. Formulated with 300ppm Nonsan strawberry extract to keep hands supple, smooth, and dewy.',
    },
    points: {
      ko: [
        '논산딸기(Fragaria Ananassa) 추출물 300ppm 함유',
        '수분감 있고 생기가 넘치는 촉촉함(Juicy) 전달',
        '베리처럼 싱그럽고 부드러운 손 피부를 위한 데일리 케어',
      ],
      en: [
        'Contains 300ppm Nonsan Strawberry (Fragaria Ananassa) extract',
        'Delivers Juicy, moisture-rich vitality without heaviness',
        'Daily care for berry-fresh, soft, and comfortable hands',
      ],
    },
    usage: {
      ko: '손이 건조할 때마다 수시로 손등과 손톱 주변까지 고르게 펴 발라 흡수시켜 줍니다.',
      en: 'Apply evenly to the backs of hands and around cuticles whenever hands feel dry.',
    },
    defaultUrl: 'https://smartstore.naver.com/',
  },
  'bs-daily-set': {
    id: 'bs-daily-set',
    brand: { ko: '베리숨 Berrysoom', en: 'Berrysoom' },
    brandTheme: 'berrysoom',
    slotId: 'bs-set-group',
    step: 'Complete 4-Step Set',
    enName: 'Berrysoom Daily 4-Step Collection',
    localName: {
      ko: '베리숨 논산딸기 300ppm 4종 세트',
      en: 'Nonsan Strawberry 300ppm 4-Piece Set',
    },
    volume: 'SUN Shield 50mL + Fresh FOAM 120mL + Seed Tok Cream 50mL + Juicy Hand Cream 40mL',
    spec: {
      ko: '논산딸기 300ppm 스킨케어 4종 풀 구성',
      en: 'Full 4-Piece Nonsan Strawberry 300ppm Skincare Set',
    },
    price: { ko: '74,000원', en: '74,000 KRW' },
    shortDesc: {
      ko: '딸기의 싱그러움과 촉촉함, 생기라는 하나의 브랜드 스토리로 이어지는 베리숨 4종 라인업',
      en: 'The complete Berrysoom 4-piece lineup united by freshness, hydration, and vitality',
    },
    description: {
      ko: '햇빛으로부터 피부를 보호하는 선 쉴드(Sun Shield), 산뜻하고 깨끗한 세안을 돕는 프레시 폼(Fresh Foam), 피부에 생기와 보습을 더하는 시드 톡 크림(Seed Tok Cream), 손 피부를 촉촉하고 부드럽게 케어하는 쥬시 핸드크림(Juicy Hand Cream)까지—논산딸기 300ppm의 싱그러움과 촉촉함, 생기라는 하나의 브랜드 스토리로 이어지는 베리숨 라인업입니다.',
      en: 'From Sun Shield that protects skin against UV rays, Fresh Foam for a crisp and clean wash, and Seed Tok Cream that infuses vitality and hydration, to Juicy Hand Cream for soft, nourished hands—the Berrysoom lineup is united by one brand story of 300ppm Nonsan strawberry freshness, moisture, and radiance.',
    },
    points: {
      ko: [
        '전 제품 논산딸기 추출물 300ppm 함유',
        '선 쉴드 + 프레시 폼 + 시드 톡 크림 + 쥬시 핸드크림 4종 풀 구성',
        '세안부터 보습, 자외선 차단, 핸드 케어까지 하나의 스토리로 완성되는 데일리 루틴',
      ],
      en: [
        'All 4 products infused with 300ppm Nonsan strawberry extract',
        'Complete 4-step set: SUN Shield + Fresh FOAM + Seed Tok Cream + Juicy Hand Cream',
        'A cohesive daily ritual from cleansing and hydration to UV protection and hand care',
      ],
    },
    usage: {
      ko: '프레시 폼으로 깨끗하게 세안한 뒤, 시드 톡 크림으로 생기와 보습을 채우고 선 쉴드로 햇빛으로부터 피부를 보호하며 쥬시 핸드크림으로 손 피부까지 촉촉하게 케어하세요.',
      en: 'Cleanse gently with Fresh FOAM, replenish hydration with Seed Tok Cream, shield skin from sunlight with SUN Shield, and nourish hands with Juicy Hand Cream.',
    },
    defaultUrl: 'https://smartstore.naver.com/',
  },
};

export const BERRYSOOM_LINEUP_IDS: ProductId[] = [
  'bs-sun-shield',
  'bs-fresh-foam',
  'bs-seed-tok',
  'bs-hand-cream',
];
