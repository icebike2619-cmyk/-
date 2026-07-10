import { Snack } from './types';

export const INITIAL_SNACKS: Snack[] = [
  {
    id: 'matcha-kitkat',
    name: 'Matcha Green Tea KitKat (녹차 킷캣)',
    brand: 'Nestlé',
    country: 'Japan',
    countryFlag: '🇯🇵',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQYrEbsTfSWiH74GQ0lr8JJDhQUXyq5msJ7CXJ7FwIre-LV4c7jF4tk9h0PEC7QpmxXZhXLlRxZwMunsixNlwcMOOx5P_Vyo27ZQPoP5R4wiMTA42iW2MMSVueP8pK8V6juOdwz308WhQGpY73YhvsbYLamsjuPnhR-jkhTpWYbZavcChif9ADwcQ8Quo1JSqAcNMUJRysPG377_azzvK-mO79yQ3RqFQrFhUCMApl0d-ow_J7tC_AIg',
    priceKRW: 4500,
    priceUSD: 4.99,
    category: 'Chocolate',
    description: '우지 말차를 사용한 깊고 진한 녹차 초콜릿과 바삭바삭한 웨이퍼의 클래식한 조화. 한 번 맛보면 잊을 수 없는 쌉싸름하면서도 달콤한 맛.',
    isBest: true,
    rating: 4.9,
    tags: ['Sweet', 'Matcha', 'Best'],
    comparePrices: [
      { store: '세계과자할인점 명동점', priceKRW: 4200, priceUSD: 4.50, status: 'OPEN' },
      { store: '이마트 역삼점', priceKRW: 4500, priceUSD: 4.99, status: 'OPEN' },
      { store: 'GS25 세종대로점', priceKRW: 4800, priceUSD: 5.20, status: 'OPEN' }
    ]
  },
  {
    id: 'reeses-cups',
    name: "Reese's Peanut Butter Cups (리세스 피넛버터컵)",
    brand: "Hershey's",
    country: 'USA',
    countryFlag: '🇺🇸',
    image: 'https://images.unsplash.com/photo-1621263764928-df1444c5e859?auto=format&fit=crop&q=80&w=600',
    priceKRW: 1800,
    priceUSD: 1.50,
    category: 'Chocolate',
    description: '달콤한 밀크 초콜릿 속에 부드럽고 짭조름한 피넛 버터 크림이 가득 찬 미국 대표 단짠 초콜릿. 독보적인 피넛 버터 컵 디자인.',
    isBest: true,
    rating: 4.9,
    tags: ['Sweet', 'Salty', 'Peanut Butter'],
    comparePrices: [
      { store: '세계과자할인점 명동점', priceKRW: 1600, priceUSD: 1.35, status: 'OPEN' },
      { store: 'CU 가로수길점', priceKRW: 1800, priceUSD: 1.50, status: 'OPEN' },
      { store: '세븐일레븐 역삼점', priceKRW: 2000, priceUSD: 1.70, status: 'OPEN' }
    ]
  },
  {
    id: 'pepero-almond',
    name: 'Pepero Almond (아몬드 빼빼로)',
    brand: 'Lotte',
    country: 'Korea',
    countryFlag: '🇰🇷',
    image: 'https://images.unsplash.com/photo-1612240498936-65f5101365d2?auto=format&fit=crop&q=80&w=600',
    priceKRW: 1700,
    priceUSD: 1.40,
    category: 'Chocolate',
    description: '고소한 아몬드 조각이 듬뿍 박힌 진한 초콜릿 코팅과 바삭한 스틱 비스킷의 조화. 한국인에게 가장 사랑받는 넘버원 초코 스틱.',
    rating: 4.8,
    tags: ['Sweet', 'Nutty', 'Crispy'],
    comparePrices: [
      { store: '이마트 청계천점', priceKRW: 1360, priceUSD: 1.15, status: 'OPEN' },
      { store: 'GS25 세종대로점', priceKRW: 1700, priceUSD: 1.40, status: 'OPEN' },
      { store: '이마트24 명동점', priceKRW: 1700, priceUSD: 1.40, status: 'OPEN' }
    ]
  },
  {
    id: 'classic-potato-chips',
    name: 'Classic Potato Chips (클래식 감자칩)',
    brand: 'Frito-Lay',
    country: 'USA',
    countryFlag: '🇺🇸',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBQ5VcSJ0ua3GRtqQag9f852Vc1S5yBax0YJ2OukKDzXGG9mW-CToQmHs8R2gXNiQZHbqQHVc-ApVhWoVV9XcSny5efS_Nv34GTfoQ40cZs3ZTa3sSmHORuvvA9rFNL-kiLyKfTmpUTDL2NG4BYhV6-T_2MfBZGiwVcXiOkTwZhO6R_74JKkTmndZdi0gKcinaZm4pk2Qxnu5M00-wVOTmKhdZkrN03pXYvdyP8dAUh4HhEUCa4WEWWaA',
    priceKRW: 2200,
    priceUSD: 1.99,
    category: 'Salty Snacks',
    description: '감자 본연의 고소한 맛을 그대로 살린 바삭하고 짭조름한 오리지널 감자칩. 얇고 바삭해 남녀노소 누구나 즐기기 좋습니다.',
    rating: 4.7,
    tags: ['Salty', 'Crispy'],
    comparePrices: [
      { store: '코스트코 양재점', priceKRW: 1900, priceUSD: 1.70, status: 'OPEN' },
      { store: 'CU 가로수길점', priceKRW: 2200, priceUSD: 1.99, status: 'OPEN' },
      { store: '이마트24 센트럴점', priceKRW: 2400, priceUSD: 2.15, status: 'OPEN' }
    ]
  },
  {
    id: 'doritos-nacho',
    name: 'Doritos Nacho Cheese (도리토스 나쵸치즈)',
    brand: 'Frito-Lay',
    country: 'USA',
    countryFlag: '🇺🇸',
    image: 'https://images.unsplash.com/photo-1600952841320-db92ec4047ca?auto=format&fit=crop&q=80&w=600',
    priceKRW: 3200,
    priceUSD: 2.70,
    category: 'Salty Snacks',
    description: '강렬하고 고소한 나쵸 치즈 시즈닝이 가득 버무려진 바삭한 콘칩. 입안에서 부서지는 크런치함과 깊은 치즈 풍미가 환상적입니다.',
    rating: 4.8,
    tags: ['Salty', 'Cheese', 'Crispy'],
    comparePrices: [
      { store: '이마트 청계천점', priceKRW: 2800, priceUSD: 2.35, status: 'OPEN' },
      { store: 'CU 강남역점', priceKRW: 3200, priceUSD: 2.70, status: 'OPEN' },
      { store: '세계과자할인점 명동점', priceKRW: 3100, priceUSD: 2.60, status: 'OPEN' }
    ]
  },
  {
    id: 'biscoff-caramelized',
    name: 'Biscoff Caramelized Cookies (로투스 비스코프)',
    brand: 'Lotus',
    country: 'Belgium',
    countryFlag: '🇧🇪',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD02meqJvi4Hyd8najsdo6Af_FKtm1ERZ9bNS_1cg0fB8f01uQPqkeEQIb-guBNbshipQ03TQgywnRmaFPv-BXJ_hn8RkRfqrXLmxqF5p_vHy2hWOpfGgc5CGdUriVVThO1T3fphXUA_rBYnFLC4ML4r8t0-lCuycvVSvxMLs3qxgIg0l_jutAlQg93KbFgv_CqNmnuyJfX5EtEVD-hxK0UtNFBrLyGdGH93wLOduUSAJOqF7oc3f3EBQ',
    priceKRW: 3800,
    priceUSD: 3.20,
    category: 'Candy Bars',
    description: '은은한 시나몬 향과 달콤한 카라멜 풍미가 어우러진 벨기에 전통 비스킷. 에스프레소나 밀크 티와 완벽한 조화를 자랑합니다.',
    rating: 4.8,
    tags: ['Sweet', 'Caramelized'],
    comparePrices: [
      { store: '노브랜드 신촌점', priceKRW: 3400, priceUSD: 2.90, status: 'OPEN' },
      { store: '홈플러스 월드컵점', priceKRW: 3800, priceUSD: 3.20, status: 'OPEN' },
      { store: '메가커피 대흥점', priceKRW: 4000, priceUSD: 3.40, status: 'OPEN' }
    ]
  },
  {
    id: 'honey-butter-chip',
    name: 'Honey Butter Chip (허니버터칩)',
    brand: 'Haitai',
    country: 'Korea',
    countryFlag: '🇰🇷',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAZPmD-WexmZ-W6P9S3wU_wGZOcuU5GUM6_igi_ZFvqvWBAFu6f4m2MlOmbbXlA5_adkomp6NpNSRlner1FSNInIAnm8yO9Orrt65PlZldrqlxZTXLnZWGxxw1W7GszMdZiBAw3zHNxcA4Gr_uIj50fB9DKcqbyHUGmSrroH3LLxI_KNJfmGc1nt92P5sh6GA8i5L0aWskNVOudIHRh5bVTrq_YH4JBsxyoTNkpMMEIzNby4cOUsrEZxg',
    priceKRW: 1500,
    priceUSD: 1.30,
    category: 'Salty Snacks',
    description: '달콤한 아카시아 벌꿀과 프랑스 고메 버터의 풍부한 풍미가 어우러져 대한민국에 허니 버터 신드롬을 몰고 온 소문의 그 감자칩!',
    rating: 4.6,
    tags: ['Salty', 'Sweet', 'Butter'],
    comparePrices: [
      { store: '이마트24 명동점', priceKRW: 1500, priceUSD: 1.30, status: 'OPEN' },
      { store: '세븐일레븐 홍대점', priceKRW: 1700, priceUSD: 1.50, status: 'OPEN' },
      { store: '롯데슈퍼 신당점', priceKRW: 1450, priceUSD: 1.25, status: 'OPEN' }
    ]
  },
  {
    id: 'choco-pie',
    name: 'Choco Pie (초코파이)',
    brand: 'Orion',
    country: 'Korea',
    countryFlag: '🇰🇷',
    image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&q=80&w=600',
    priceKRW: 1200,
    priceUSD: 1.00,
    category: 'Chocolate',
    description: '폭신폭신한 촉촉 마시멜로우를 부드러운 초코 케이크 시트로 감싸 초콜릿 코팅을 입힌 한국의 국민 정(情) 스낵.',
    rating: 4.7,
    tags: ['Sweet', 'Chocolate', 'Soft'],
    comparePrices: [
      { store: '롯데슈퍼 신당점', priceKRW: 1100, priceUSD: 0.90, status: 'OPEN' },
      { store: 'GS25 세종대로점', priceKRW: 1200, priceUSD: 1.00, status: 'OPEN' },
      { store: '이마트 역삼점', priceKRW: 1050, priceUSD: 0.88, status: 'OPEN' }
    ]
  },
  {
    id: 'saewookkang',
    name: 'Saewookkang (새우깡)',
    brand: 'Nongshim',
    country: 'Korea',
    countryFlag: '🇰🇷',
    image: 'https://images.unsplash.com/photo-1599490659213-e2b9527bb087?auto=format&fit=crop&q=80&w=600',
    priceKRW: 1400,
    priceUSD: 1.20,
    category: 'Salty Snacks',
    description: '손이 가요 손이 가~ 서해안 생새우를 직접 갈아 넣어 바삭하고 입안 가득 새우의 풍미가 은은히 퍼지는 한국 최초의 스낵이자 스테디셀러.',
    rating: 4.8,
    tags: ['Salty', 'Seafood', 'Crispy'],
    comparePrices: [
      { store: '이마트24 명동점', priceKRW: 1400, priceUSD: 1.20, status: 'OPEN' },
      { store: '롯데슈퍼 신당점', priceKRW: 1300, priceUSD: 1.10, status: 'OPEN' },
      { store: 'GS수퍼 서초점', priceKRW: 1350, priceUSD: 1.15, status: 'OPEN' }
    ]
  },
  {
    id: 'flamin-hot-crunchy',
    name: "Cheetos Flamin' Hot Crunchy (치토스 매운맛)",
    brand: 'Cheetos',
    country: 'USA',
    countryFlag: '🇺🇸',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAhnOtTRdfHHnOcg5A3MZ2R5qR7MF0EyFB1ZxNuiMokvzNHkmPAiSOpkSsHQQuYRTc7q9vbyL6xG5ouMCUtQCaB0OM6tHEiLzAoqGvbl5-AWRJONfKaNHUc6okvtRzyms6-Q934qoxTv5dkj761dQpCBKjGHMasaXUwolWEDZN4RFCybFkSPC09g-Fr-Lwvh1-hNJJI5xHxej5y8_3irfRKY2LjPs4jfPyFk5l7vb3gP3s1rSFZrB2kJQ',
    priceKRW: 2900,
    priceUSD: 2.50,
    category: 'Salty Snacks',
    description: '눈이 번쩍 뜨이는 강렬한 매콤함과 바삭바삭 소리까지 즐거운 크런치 치토스. 매콤한 자극을 즐기는 매니아층을 위한 최고의 안주이자 간식.',
    rating: 4.8,
    tags: ['Salty', 'Spicy'],
    comparePrices: [
      { store: 'CU 강남역점', priceKRW: 2900, priceUSD: 2.50, status: 'OPEN' },
      { store: '수입과자 직구몰', priceKRW: 2700, priceUSD: 2.30, status: 'CLOSING_SOON' },
      { store: '세계과자 백화점', priceKRW: 3000, priceUSD: 2.65, status: 'OPEN' }
    ]
  },
  {
    id: 'jolly-rancher',
    name: 'Jolly Rancher Hard Candy (졸리랜처)',
    brand: "Hershey's",
    country: 'USA',
    countryFlag: '🇺🇸',
    image: 'https://images.unsplash.com/photo-1581798459219-318e76aecc7b?auto=format&fit=crop&q=80&w=600',
    priceKRW: 2500,
    priceUSD: 2.10,
    category: 'Jelly & Gummies',
    description: '블루 라즈베리, 애플, 수박 등 강렬하고 상큼한 천연 과일 향이 가득한 미국 국민 하드 캔디. 입안 가득 오랫동안 지속되는 달콤한 활력.',
    rating: 4.6,
    tags: ['Sweet', 'Fruity'],
    comparePrices: [
      { store: '세계과자할인점 명동점', priceKRW: 2200, priceUSD: 1.85, status: 'OPEN' },
      { store: '올리브영 명동본점', priceKRW: 2500, priceUSD: 2.10, status: 'OPEN' },
      { store: '세븐일레븐 홍대점', priceKRW: 2700, priceUSD: 2.25, status: 'OPEN' }
    ]
  },
  {
    id: 'my-gummy',
    name: 'My Gummy Grape (마이구미 포도)',
    brand: 'Orion',
    country: 'Korea',
    countryFlag: '🇰🇷',
    image: 'https://images.unsplash.com/photo-1581798459219-318e76aecc7b?auto=format&fit=crop&q=80&w=600',
    priceKRW: 1200,
    priceUSD: 1.00,
    category: 'Jelly & Gummies',
    description: '리얼 포도즙이 가득 들어 있어 말랑말랑한 식감과 새콤달콤한 포도 본연의 맛이 살아있는 한국의 대표 과일 젤리.',
    rating: 4.7,
    tags: ['Sweet', 'Fruity', 'Chewy'],
    comparePrices: [
      { store: 'GS25 세종대로점', priceKRW: 1200, priceUSD: 1.00, status: 'OPEN' },
      { store: '이마트24 명동점', priceKRW: 1200, priceUSD: 1.00, status: 'OPEN' },
      { store: '롯데슈퍼 신당점', priceKRW: 1000, priceUSD: 0.85, status: 'OPEN' }
    ]
  },
  {
    id: 'pulparindo',
    name: 'Pulparindo (풀파린도)',
    brand: 'De La Rosa',
    country: 'Mexico',
    countryFlag: '🇲🇽',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBHZND0_9T9fnwEPe2JVnLIZb3ZYcJDW0Q1NNJET_Y8KZozSL6MHc5t_x395ne1rSht9pW0g0qKaZZiOpIVNlri8JHcWmaVe81cHKUf77YvaBpQ7m8pOV1qti_iBCVzLpoHONXJcqL9PWQddH1OWUSVjczmU6bjRG5e4t4qqK_e9gCxy26kG15Jj-OBsVRCS7xtKSEJiVYnZd9FK8hJAOyI6Mjdr7VAuzohm2ptjuzsbKWchy0jCCpwoQ',
    priceKRW: 1200,
    priceUSD: 1.00,
    category: 'Jelly & Gummies',
    description: '멕시코 전통 타마린드 열매의 새콤달콤한 맛에 알싸한 멕시코 고춧가루가 더해져 매우 이국적이면서 중독성 강한 하이브리드 맛.',
    rating: 4.4,
    tags: ['Sweet', 'Spicy', 'Salty'],
    comparePrices: [
      { store: '남대문 수입상가 4호', priceKRW: 1000, priceUSD: 0.90, status: 'OPEN' },
      { store: '타코마트 이태원점', priceKRW: 1200, priceUSD: 1.00, status: 'OPEN' },
      { store: '멕시코 가야 스트리트', priceKRW: 1100, priceUSD: 0.95, status: 'CLOSING_SOON' }
    ]
  },
  {
    id: 'yakgwa',
    name: 'Yakgwa Honey Cookie (약과)',
    brand: 'Samlip',
    country: 'Korea',
    countryFlag: '🇰🇷',
    image: 'https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&q=80&w=600',
    priceKRW: 2000,
    priceUSD: 1.70,
    category: 'Candy Bars',
    description: '찹쌀과 밀가루에 꿀과 참기름을 반죽하여 기름에 지진 후 집청 시럽에 절인 전통 약과. 겉은 쫀득하고 속은 촉촉하여 세계적으로 인기를 끌고 있는 한국 전통 디저트.',
    rating: 4.8,
    tags: ['Sweet', 'Honey', 'Chewy'],
    comparePrices: [
      { store: '이마트 청계천점', priceKRW: 1600, priceUSD: 1.35, status: 'OPEN' },
      { store: 'CU 가로수길점', priceKRW: 2000, priceUSD: 1.70, status: 'OPEN' },
      { store: '이마트24 명동점', priceKRW: 2000, priceUSD: 1.70, status: 'OPEN' }
    ]
  },
  {
    id: 'pringles-sourcream',
    name: 'Pringles Sour Cream & Onion (프링글스 사워크림 어니언)',
    brand: "Kellogg's",
    country: 'USA',
    countryFlag: '🇺🇸',
    image: 'https://images.unsplash.com/photo-1566478431375-7385be0b26c8?auto=format&fit=crop&q=80&w=600',
    priceKRW: 3500,
    priceUSD: 2.99,
    category: 'Salty Snacks',
    description: '새콤한 사워크림 풍미와 향긋한 어니언 시즈닝이 감자칩에 고루 묻어 중독성 넘치는 원통형 감자칩의 대명사.',
    rating: 4.8,
    tags: ['Salty', 'Creamy', 'Crispy'],
    comparePrices: [
      { store: '이마트 역삼점', priceKRW: 2980, priceUSD: 2.50, status: 'OPEN' },
      { store: 'GS25 세종대로점', priceKRW: 3500, priceUSD: 2.99, status: 'OPEN' },
      { store: '세븐일레븐 홍대점', priceKRW: 3500, priceUSD: 2.99, status: 'OPEN' }
    ]
  },
  {
    id: 'tim-tam-original',
    name: 'Tim Tam Original (팀탐 오리지널)',
    brand: "Arnott's",
    country: 'Australia',
    countryFlag: '🇦🇺',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD6o2lYRWLxSwZt4si2bHwVUobBtwdW6goLtYxC7mKhSaGRYCAedOmo-40CGL_Md9ADCn8s-Ygrkg32KVdbO7NJLMRp5H8sEe5nNogXryRc9lhCJP-wO0ZlnoSQb_gipG2wn_IWgPrWzKGoZL49zE32DVsZ62hkGv-PZn6mq08d59DswW_nKeeVsfDd00eBmoTaDBjqJqAkflMpx80bUVheWKcEDyJnsRQTjP2urNc1U8DW0zP225fk5g',
    priceKRW: 5500,
    priceUSD: 4.80,
    category: 'Chocolate',
    description: '초콜릿 크림이 샌드된 바삭한 비스킷을 진한 밀크 초콜릿으로 가득 코팅한 호주 대표 악마의 과자. 커피 한 잔과 극강의 달콤함을 즐겨보세요.',
    rating: 4.9,
    tags: ['Sweet', 'Chocolate'],
    comparePrices: [
      { store: 'GS수퍼 서초점', priceKRW: 5200, priceUSD: 4.50, status: 'OPEN' },
      { store: '수입과자나라 대학로점', priceKRW: 5500, priceUSD: 4.80, status: 'OPEN' },
      { store: '롯데백화점 본점', priceKRW: 6000, priceUSD: 5.20, status: 'OPEN' }
    ]
  },
  {
    id: 'lu-petit-beurre',
    name: 'Lu Petit Beurre (루 쁘띠 베르)',
    brand: 'Lu',
    country: 'France',
    countryFlag: '🇫🇷',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAO7jJk9l52Q3tvJnsPu2olZ347A_uKp-CbnP1KY3MdEx_b113xQGuRaIMryDIDQF6gPyEnsce3vpH4U4FPPCj8txUyimjo01DceAJTiiJoy1t7jIOpsgYygRTvJoVZSKuvt7aV_VozttBETP8fPn3RV4kfSa3DxQdrFEcnGxZq5eJ3FEAXwX_80xcRAHLaclDtsz4Dhw_fz4nMn2p52OljY7-Ni5ZuVxyMe9iSM4gnhJ5uifNSc9IUJg',
    priceKRW: 3200,
    priceUSD: 2.80,
    category: 'Candy Bars',
    description: '1886년부터 이어져 온 프랑스 전통 레시피로 만든 버터 과자. 바삭한 이빨 모양 디자인과 버터 함량이 높아 풍부한 풍미를 선사합니다.',
    rating: 4.5,
    tags: ['Sweet', 'Butter'],
    comparePrices: [
      { store: '이마트 청계천점', priceKRW: 3000, priceUSD: 2.60, status: 'OPEN' },
      { store: '현대백화점 압구정점', priceKRW: 3500, priceUSD: 3.10, status: 'OPEN' },
      { store: '올리브영 명동본점', priceKRW: 3200, priceUSD: 2.80, status: 'OPEN' }
    ]
  },
  {
    id: 'chocobi',
    name: 'Shin Chan Choco Bi (짱구 초코비)',
    brand: 'Tohato',
    country: 'Japan',
    countryFlag: '🇯🇵',
    image: 'https://images.unsplash.com/photo-1612240498936-65f5101365d2?auto=format&fit=crop&q=80&w=600',
    priceKRW: 3000,
    priceUSD: 2.50,
    category: 'Chocolate',
    description: '짱구가 사랑하는 바로 그 별 모양 초코 과자! 바삭바삭하고 입안에서 사르르 녹는 달콤한 초코 별과 함께 귀여운 랜덤 짱구 스티커가 동봉되어 있습니다.',
    rating: 4.7,
    tags: ['Sweet', 'Chocolate', 'Crispy'],
    comparePrices: [
      { store: '세계과자할인점 명동점', priceKRW: 2500, priceUSD: 2.10, status: 'OPEN' },
      { store: 'GS25 세종대로점', priceKRW: 3000, priceUSD: 2.50, status: 'OPEN' },
      { store: '이마트24 명동점', priceKRW: 3000, priceUSD: 2.50, status: 'OPEN' }
    ]
  },
  {
    id: 'pretz-tom-yum',
    name: 'Pretz Tom Yum Stick (프레츠 똠얌)',
    brand: 'Glico',
    country: 'Thailand',
    countryFlag: '🇹🇭',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD6mvXxpNS645Ag4F91fYGqq_S4R5V7RcjOoXW8h1p15Rs43znaNK8EHsKyEcZVp6URiFG4T7FEnB_wQmSfo4ecemi4e_RxPCpuqTQv2j5xEb5UR6YnNbGe-n0LLjqTEize6fSwUU5ncDQFM_nSboP7B7LzDjLE25Au3wBXEhYlUHsAtFBAab6KoWXXJ9FdBfdk1C7zNcg-CPtY1lY7RMwYg1hKS5SV_LLojzw5pD-b4ldapfbw3M1FQQ',
    priceKRW: 1200,
    priceUSD: 0.99,
    category: 'Salty Snacks',
    description: '태국 전통 수프인 똠얌꿍의 매콤새콤하고 향긋한 레몬그라스 풍미를 프레첼 스틱 과자에 그대로 담았습니다. 맥주 안주로 극찬받는 세계의 이색 맛.',
    rating: 4.5,
    tags: ['Salty', 'Spicy'],
    comparePrices: [
      { store: '아시안마트 창신동', priceKRW: 1000, priceUSD: 0.85, status: 'OPEN' },
      { store: 'CU 이태원점', priceKRW: 1200, priceUSD: 0.99, status: 'OPEN' },
      { store: '수입마트 대림역점', priceKRW: 1100, priceUSD: 0.92, status: 'OPEN' }
    ]
  },
  {
    id: 'cheese-onion',
    name: 'Cheese & Onion Crisps (치즈 앤 어니언 감자칩)',
    brand: 'Walkers',
    country: 'UK',
    countryFlag: '🇬🇧',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQpAzVczhXXeCa6K7RDUUIBfv-kd0XkXSRe2ohF7JsPqrBrkM-K1Jhu6TKMsDSKF27xoVVKzrE0VZjPdMhRvZk2lm1Gc6eMSmjwfD4JL7fHviGOECJrFLqyQrBLklU95yc_9gdiBJTQM_cx5xt12kQd9naqu8b02Pn7rbJG2AApFnjVVObdGEl_EQLxIlf0kkPDNgwXd3qlNckeH7-vw1X2-pviUTuE2O_vzQd6FP_rUGSyfO1phnwWw',
    priceKRW: 2800,
    priceUSD: 2.40,
    category: 'Salty Snacks',
    description: '영국 넘버원 감자칩 브랜드 워커스의 베스트셀러. 진하고 풍부한 체다 치즈 맛과 알싸하게 퍼지는 구운 양파 향이 조화로워 자꾸 손이 갑니다.',
    rating: 4.7,
    tags: ['Salty', 'Cheese'],
    comparePrices: [
      { store: '신세계 쓱푸드마켓', priceKRW: 2600, priceUSD: 2.20, status: 'OPEN' },
      { store: '롭스 명동점', priceKRW: 2800, priceUSD: 2.40, status: 'OPEN' },
      { store: '수입식품 강남점', priceKRW: 3000, priceUSD: 2.60, status: 'OPEN' }
    ]
  },
  {
    id: 'turtle-chips-choco',
    name: 'Turtle Chips Choco Churros (꼬북칩 초코츄러스)',
    brand: 'Orion',
    country: 'Korea',
    countryFlag: '🇰🇷',
    image: 'https://images.unsplash.com/photo-1600952841320-db92ec4047ca?auto=format&fit=crop&q=80&w=600',
    priceKRW: 1500,
    priceUSD: 1.25,
    category: 'Chocolate',
    description: '4겹의 칩 구조가 선사하는 유니크하고 깊은 바삭함! 진하고 풍부한 초콜릿 코팅 위에 카카오닙스와 달콤한 시나몬 슈가를 솔솔 뿌려 바삭한 초코 츄러스 맛을 극대화했습니다.',
    isBest: true,
    rating: 4.9,
    tags: ['Sweet', 'Chocolate', 'Crispy'],
    comparePrices: [
      { store: '이마트 청계천점', priceKRW: 1200, priceUSD: 1.00, status: 'OPEN' },
      { store: 'GS25 세종대로점', priceKRW: 1500, priceUSD: 1.25, status: 'OPEN' },
      { store: '세계과자할인점 명동점', priceKRW: 1400, priceUSD: 1.15, status: 'OPEN' }
    ]
  },
  {
    id: 'goldfish-cheddar',
    name: 'Goldfish Cheddar Crackers (골드피쉬 체다)',
    brand: 'Pepperidge Farm',
    country: 'USA',
    countryFlag: '🇺🇸',
    image: 'https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&q=80&w=600',
    priceKRW: 4200,
    priceUSD: 3.50,
    category: 'Salty Snacks',
    description: '귀여운 아기 물고기 모양에 100% 리얼 체다 치즈가 오븐에 구워져 깊은 풍미를 풍기는 미국의 국민 영양 간식 스낵.',
    rating: 4.8,
    tags: ['Salty', 'Cheese', 'Crispy'],
    comparePrices: [
      { store: '세계과자할인점 명동점', priceKRW: 3800, priceUSD: 3.15, status: 'OPEN' },
      { store: '올리브영 명동본점', priceKRW: 4200, priceUSD: 3.50, status: 'OPEN' },
      { store: '코스트코 양재점', priceKRW: 3500, priceUSD: 2.90, status: 'OPEN' }
    ]
  },
  {
    id: 'trolli-worms',
    name: 'Trolli Sour Brite Crawlers (트로리 지렁이 젤리)',
    brand: 'Trolli',
    country: 'USA',
    countryFlag: '🇺🇸',
    image: 'https://images.unsplash.com/photo-1505576399279-565b52d4ac71?auto=format&fit=crop&q=80&w=600',
    priceKRW: 2400,
    priceUSD: 2.00,
    category: 'Jelly & Gummies',
    description: '자꾸만 생각나는 새콤한 파우더가 듬뿍! 두 가지 과일 맛이 화려하게 어우러진 알록달록한 지렁이 모양의 새콤달콤 쫄깃한 젤리.',
    rating: 4.7,
    tags: ['Sour', 'Sweet', 'Chewy'],
    comparePrices: [
      { store: '세계과자할인점 명동점', priceKRW: 1900, priceUSD: 1.60, status: 'OPEN' },
      { store: 'GS25 세종대로점', priceKRW: 2400, priceUSD: 2.00, status: 'OPEN' },
      { store: '이마트24 명동점', priceKRW: 2400, priceUSD: 2.00, status: 'OPEN' }
    ]
  },
  {
    id: 'goraebab',
    name: 'Goraebab Stir-fried Sauce (고래밥 볶음양념맛)',
    brand: 'Orion',
    country: 'Korea',
    countryFlag: '🇰🇷',
    image: 'https://images.unsplash.com/photo-1599490659213-e2b9527bb087?auto=format&fit=crop&q=80&w=600',
    priceKRW: 1000,
    priceUSD: 0.85,
    category: 'Salty Snacks',
    description: '고래, 상어, 거북이 등 귀여운 아홉 가지 바다 동물 모양 과자! 속이 비어 있어 바삭하고 달콤 짭조름한 볶음양념 맛이 일품.',
    rating: 4.6,
    tags: ['Salty', 'Crispy'],
    comparePrices: [
      { store: '롯데슈퍼 신당점', priceKRW: 900, priceUSD: 0.75, status: 'OPEN' },
      { store: 'CU 가로수길점', priceKRW: 1000, priceUSD: 0.85, status: 'OPEN' },
      { store: 'GS25 세종대로점', priceKRW: 1000, priceUSD: 0.85, status: 'OPEN' }
    ]
  },
  {
    id: 'french-pie',
    name: 'French Pie Apple (프렌치파이 사과)',
    brand: 'Haitai',
    country: 'Korea',
    countryFlag: '🇰🇷',
    image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&q=80&w=600',
    priceKRW: 2500,
    priceUSD: 2.10,
    category: 'Candy Bars',
    description: '64겹의 얇고 바삭한 패스츄리 파이 위에 상큼하고 달콤한 국산 사과잼이 아낌없이 올라가 입안 가득 향긋함을 전해주는 전통 고급 파이.',
    rating: 4.7,
    tags: ['Sweet', 'Fruity', 'Crispy'],
    comparePrices: [
      { store: '이마트 청계천점', priceKRW: 2100, priceUSD: 1.75, status: 'OPEN' },
      { store: '이마트24 명동점', priceKRW: 2500, priceUSD: 2.10, status: 'OPEN' },
      { store: '세븐일레븐 역삼점', priceKRW: 2500, priceUSD: 2.10, status: 'OPEN' }
    ]
  },
  {
    id: 'cheez-it',
    name: 'Cheez-It Original Baked Crackers (치즈잇 오리지널)',
    brand: 'Sunshine',
    country: 'USA',
    countryFlag: '🇺🇸',
    image: 'https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&q=80&w=600',
    priceKRW: 4800,
    priceUSD: 3.99,
    category: 'Salty Snacks',
    description: '네모나고 짭짤한 미국 크래커의 끝판왕! 실제 숙성 체다 치즈로 반죽하여 오븐에 바삭하게 구워내 한 번 먹기 시작하면 멈출 수 없는 맥주 안주.',
    isBest: true,
    rating: 4.8,
    tags: ['Salty', 'Cheese', 'Crispy'],
    comparePrices: [
      { store: '세계과자할인점 명동점', priceKRW: 4300, priceUSD: 3.60, status: 'OPEN' },
      { store: '신세계 쓱푸드마켓', priceKRW: 4800, priceUSD: 3.99, status: 'OPEN' },
      { store: '올리브영 명동본점', priceKRW: 4800, priceUSD: 3.99, status: 'OPEN' }
    ]
  },
  {
    id: 'ghana-mild',
    name: 'Ghana Mild Chocolate (가나 마일드 초콜릿)',
    brand: 'Lotte',
    country: 'Korea',
    countryFlag: '🇰🇷',
    image: 'https://images.unsplash.com/photo-1621263764928-df1444c5e859?auto=format&fit=crop&q=80&w=600',
    priceKRW: 1200,
    priceUSD: 1.00,
    category: 'Chocolate',
    description: '1975년부터 오랜 사랑을 받아온 한국 대표 초콜릿. 특유의 마일드하고 부드러운 밀크 초콜릿 풍미가 입안에서 사르르 녹아내립니다.',
    rating: 4.6,
    tags: ['Sweet', 'Chocolate'],
    comparePrices: [
      { store: '롯데슈퍼 신당점', priceKRW: 980, priceUSD: 0.80, status: 'OPEN' },
      { store: 'GS25 세종대로점', priceKRW: 1200, priceUSD: 1.00, status: 'OPEN' },
      { store: 'CU 가로수길점', priceKRW: 1200, priceUSD: 1.00, status: 'OPEN' }
    ]
  },
  {
    id: 'poptarts-strawberry',
    name: 'Pop-Tarts Frosted Strawberry (팝타르트 딸기)',
    brand: "Kellogg's",
    country: 'USA',
    countryFlag: '🇺🇸',
    image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&q=80&w=600',
    priceKRW: 5800,
    priceUSD: 4.90,
    category: 'Candy Bars',
    description: '달콤한 딸기 필링과 화려한 프로스팅, 알록달록한 스프링클이 올라간 바삭한 토스터 파이. 바쁜 아침 든든한 에너지 충전 및 달콤한 간식.',
    rating: 4.5,
    tags: ['Sweet', 'Fruity'],
    comparePrices: [
      { store: '세계과자할인점 명동점', priceKRW: 5200, priceUSD: 4.30, status: 'OPEN' },
      { store: '현대백화점 압구정점', priceKRW: 5800, priceUSD: 4.90, status: 'OPEN' },
      { store: '수입마트 대림역점', priceKRW: 5600, priceUSD: 4.70, status: 'OPEN' }
    ]
  },
  {
    id: 'sour-patch-kids',
    name: 'Sour Patch Kids Original (사우어 패치 키즈)',
    brand: 'Mondelēz',
    country: 'USA',
    countryFlag: '🇺🇸',
    image: 'https://images.unsplash.com/photo-1581798459219-318e76aecc7b?auto=format&fit=crop&q=80&w=600',
    priceKRW: 3200,
    priceUSD: 2.70,
    category: 'Jelly & Gummies',
    description: '처음에는 짜릿하고 강렬한 신맛이 혀끝을 자극하다가, 점점 부드럽고 달콤한 과일 본연의 단맛으로 변하는 미국의 레전더리 새콤 젤리.',
    isBest: true,
    rating: 4.9,
    tags: ['Sour', 'Sweet', 'Chewy'],
    comparePrices: [
      { store: '세계과자할인점 명동점', priceKRW: 2800, priceUSD: 2.35, status: 'OPEN' },
      { store: '올리브영 명동본점', priceKRW: 3200, priceUSD: 2.70, status: 'OPEN' },
      { store: '세븐일레븐 역삼점', priceKRW: 3500, priceUSD: 2.95, status: 'OPEN' }
    ]
  },
  {
    id: 'my-gummy-peach',
    name: 'My Gummy Peach (마이구미 복숭아)',
    brand: 'Orion',
    country: 'Korea',
    countryFlag: '🇰🇷',
    image: 'https://images.unsplash.com/photo-1505576399279-565b52d4ac71?auto=format&fit=crop&q=80&w=600',
    priceKRW: 1200,
    priceUSD: 1.00,
    category: 'Jelly & Gummies',
    description: '사랑스러운 하트 모양 젤리 속에 국산 복숭아 과즙을 듬뿍 짜넣어 입안 가득 향긋하고 달콤한 복숭아 향이 상큼하게 퍼지는 과일 젤리.',
    rating: 4.8,
    tags: ['Sweet', 'Fruity', 'Chewy'],
    comparePrices: [
      { store: 'GS25 세종대로점', priceKRW: 1200, priceUSD: 1.00, status: 'OPEN' },
      { store: '이마트24 명동점', priceKRW: 1200, priceUSD: 1.00, status: 'OPEN' },
      { store: '롯데슈퍼 신당점', priceKRW: 1000, priceUSD: 0.85, status: 'OPEN' }
    ]
  },
  {
    id: 'kancho',
    name: 'Kancho Choco Biscuit (칸쵸 초코)',
    brand: 'Lotte',
    country: 'Korea',
    countryFlag: '🇰🇷',
    image: 'https://images.unsplash.com/photo-1612240498936-65f5101365d2?auto=format&fit=crop&q=80&w=600',
    priceKRW: 1200,
    priceUSD: 1.00,
    category: 'Chocolate',
    description: '동글동글하고 귀여운 비스킷 속에 진한 초코 크림이 꽉 채워진 핑거 스낵. 비스킷 겉면의 캐릭터 디자인을 찾아보는 재미가 가득합니다.',
    rating: 4.7,
    tags: ['Sweet', 'Chocolate', 'Crispy'],
    comparePrices: [
      { store: '롯데슈퍼 신당점', priceKRW: 990, priceUSD: 0.82, status: 'OPEN' },
      { store: 'CU 가로수길점', priceKRW: 1200, priceUSD: 1.00, status: 'OPEN' },
      { store: 'GS25 세종대로점', priceKRW: 1200, priceUSD: 1.00, status: 'OPEN' }
    ]
  },
  {
    id: 'matdongsan',
    name: 'Matdongsan Peanut Crunch (맛동산)',
    brand: 'Haitai',
    country: 'Korea',
    countryFlag: '🇰🇷',
    image: 'https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&q=80&w=600',
    priceKRW: 2400,
    priceUSD: 2.00,
    category: 'Salty Snacks',
    description: '국산 유산균을 가미한 반죽을 정성껏 발효시켜 고소한 땅콩 조각과 달콤한 물엿 시럽을 두텁게 입힌 한국의 50년 전통 바삭 한과 스낵.',
    rating: 4.6,
    tags: ['Sweet', 'Nutty', 'Crispy'],
    comparePrices: [
      { store: '이마트 청계천점', priceKRW: 1980, priceUSD: 1.65, status: 'OPEN' },
      { store: '이마트24 명동점', priceKRW: 2400, priceUSD: 2.00, status: 'OPEN' },
      { store: 'GS수퍼 서초점', priceKRW: 2200, priceUSD: 1.85, status: 'OPEN' }
    ]
  },
  {
    id: 'banana-kick',
    name: 'Banana Kick (바나나킥)',
    brand: 'Nongshim',
    country: 'Korea',
    countryFlag: '🇰🇷',
    image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&q=80&w=600',
    priceKRW: 1400,
    priceUSD: 1.15,
    category: 'Salty Snacks',
    description: '입안에 넣자마자 사르르 녹아내리는 부드럽고 달콤한 바나나 풍미의 콘스낵. 어린이부터 어른까지 한결같이 사랑하는 달콤 바삭함.',
    rating: 4.8,
    tags: ['Sweet', 'Banana', 'Soft'],
    comparePrices: [
      { store: 'GS25 세종대로점', priceKRW: 1400, priceUSD: 1.15, status: 'OPEN' },
      { store: 'CU 가로수길점', priceKRW: 1400, priceUSD: 1.15, status: 'OPEN' },
      { store: '롯데슈퍼 신당점', priceKRW: 1200, priceUSD: 1.00, status: 'OPEN' }
    ]
  },
  {
    id: 'ggogalkon',
    name: 'Ggogalkon Roasted Corn (꼬깔콘 고소한맛)',
    brand: 'Lotte',
    country: 'Korea',
    countryFlag: '🇰🇷',
    image: 'https://images.unsplash.com/photo-1551754625-702917c3ae9d?auto=format&fit=crop&q=80&w=600',
    priceKRW: 1500,
    priceUSD: 1.25,
    category: 'Salty Snacks',
    description: '손가락에 끼워 먹어야 제맛! 고소하고 짭조름한 옥수수 본연의 풍미를 살려 구워낸 고깔 모양의 한국 대표 콘스낵.',
    rating: 4.7,
    tags: ['Salty', 'Savory', 'Crispy'],
    comparePrices: [
      { store: '이마트 청계천점', priceKRW: 1300, priceUSD: 1.10, status: 'OPEN' },
      { store: '이마트24 명동점', priceKRW: 1500, priceUSD: 1.25, status: 'OPEN' },
      { store: '세븐일레븐 역삼점', priceKRW: 1500, priceUSD: 1.25, status: 'OPEN' }
    ]
  },
  {
    id: 'honey-twist',
    name: 'Honey Twist (Kkul Gwangbaegee) (꿀꽈배기)',
    brand: 'Nongshim',
    country: 'Korea',
    countryFlag: '🇰🇷',
    image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=600',
    priceKRW: 1500,
    priceUSD: 1.25,
    category: 'Salty Snacks',
    description: '아카시아 꿀을 아낌없이 발라 은은하고 깊은 단맛과 꽈배기 모양 특유의 기분 좋은 바삭함을 동시에 선사하는 고소한 스낵.',
    rating: 4.8,
    tags: ['Sweet', 'Honey', 'Crispy'],
    comparePrices: [
      { store: 'GS25 세종대로점', priceKRW: 1500, priceUSD: 1.25, status: 'OPEN' },
      { store: '이마트24 명동점', priceKRW: 1500, priceUSD: 1.25, status: 'OPEN' },
      { store: '롯데슈퍼 신당점', priceKRW: 1350, priceUSD: 1.12, status: 'OPEN' }
    ]
  },
  {
    id: 'gogumakkang',
    name: 'Gogumakkang (Sweet Potato) (고구마깡)',
    brand: 'Nongshim',
    country: 'Korea',
    countryFlag: '🇰🇷',
    image: 'https://images.unsplash.com/photo-1596097561432-13c6d740f9e5?auto=format&fit=crop&q=80&w=600',
    priceKRW: 1500,
    priceUSD: 1.25,
    category: 'Salty Snacks',
    description: '달콤한 국산 고구마와 고소한 검은깨가 가득 뿌려져 씹을수록 깊고 은은한 고구마 풍미가 우러나는 정겨운 모양의 스낵.',
    rating: 4.6,
    tags: ['Sweet', 'Sweet Potato', 'Crispy'],
    comparePrices: [
      { store: 'CU 가로수길점', priceKRW: 1500, priceUSD: 1.25, status: 'OPEN' },
      { store: '세븐일레븐 홍대점', priceKRW: 1500, priceUSD: 1.25, status: 'OPEN' },
      { store: '이마트 역삼점', priceKRW: 1300, priceUSD: 1.10, status: 'OPEN' }
    ]
  },
  {
    id: 'homerunball',
    name: 'Homerun Ball Choco (홈런볼 초코)',
    brand: 'Haitai',
    country: 'Korea',
    countryFlag: '🇰🇷',
    image: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?auto=format&fit=crop&q=80&w=600',
    priceKRW: 1800,
    priceUSD: 1.50,
    category: 'Chocolate',
    description: '사르르 녹는 부드러운 슈크림 퍼프 속에 진한 달콤 초콜릿 크림이 가득! 야구장 응원 필수품이자 에어프라이어에 구워 먹으면 천상의 맛을 자랑합니다.',
    isBest: true,
    rating: 4.9,
    tags: ['Sweet', 'Chocolate', 'Soft'],
    comparePrices: [
      { store: '이마트 청계천점', priceKRW: 1580, priceUSD: 1.30, status: 'OPEN' },
      { store: 'GS25 세종대로점', priceKRW: 1800, priceUSD: 1.50, status: 'OPEN' },
      { store: 'CU 가로수길점', priceKRW: 1800, priceUSD: 1.50, status: 'OPEN' }
    ]
  },
  {
    id: 'pocachip-original',
    name: 'Pocachip Original (포카칩 오리지널)',
    brand: 'Orion',
    country: 'Korea',
    countryFlag: '🇰🇷',
    image: 'https://images.unsplash.com/photo-1566478431375-7385be0b26c8?auto=format&fit=crop&q=80&w=600',
    priceKRW: 1700,
    priceUSD: 1.40,
    category: 'Salty Snacks',
    description: '100% 생감자를 얇게 썰어 아주 맑은 기름에 튀겨낸 극상의 바삭함. 고소하고 은은하게 짭조름한 한국의 독보적 No.1 생감자칩.',
    rating: 4.8,
    tags: ['Salty', 'Potato', 'Crispy'],
    comparePrices: [
      { store: '롯데슈퍼 신당점', priceKRW: 1450, priceUSD: 1.20, status: 'OPEN' },
      { store: 'CU 가로수길점', priceKRW: 1700, priceUSD: 1.40, status: 'OPEN' },
      { store: 'GS25 세종대로점', priceKRW: 1700, priceUSD: 1.40, status: 'OPEN' }
    ]
  },
  {
    id: 'squid-peanut',
    name: 'Squid Peanut (Ojinguh Ttangkong) (오징어땅콩)',
    brand: 'Orion',
    country: 'Korea',
    countryFlag: '🇰🇷',
    image: 'https://images.unsplash.com/photo-1569562211093-4ed0d0758f12?auto=format&fit=crop&q=80&w=600',
    priceKRW: 2200,
    priceUSD: 1.85,
    category: 'Salty Snacks',
    description: '바삭하고 짭조름한 진짜 오징어 채 반죽볼 속에 고소하게 구워진 통땅콩이 꽉! 28겹의 섬세한 크런치 질감이 빚어낸 한국 최고의 안주 스낵.',
    rating: 4.7,
    tags: ['Salty', 'Nutty', 'Crispy'],
    comparePrices: [
      { store: '이마트 청계천점', priceKRW: 1850, priceUSD: 1.55, status: 'OPEN' },
      { store: 'GS25 세종대로점', priceKRW: 2200, priceUSD: 1.85, status: 'OPEN' },
      { store: '이마트24 명동점', priceKRW: 2200, priceUSD: 1.85, status: 'OPEN' }
    ]
  },
  {
    id: 'couque-d-asse',
    name: "Couque d'Asse White (쿠쿠다스 화이트)",
    brand: 'Crown',
    country: 'Korea',
    countryFlag: '🇰🇷',
    image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&q=80&w=600',
    priceKRW: 3000,
    priceUSD: 2.50,
    category: 'Candy Bars',
    description: '프랑스 쿠키의 정수를 담아 입안에서 사르르 흩어지는 얇고 극도로 부드러운 화이트 멜트 비스킷. 부드럽고 진한 마스카포네 치즈와 우유의 하모니.',
    rating: 4.8,
    tags: ['Sweet', 'Creamy', 'Soft'],
    comparePrices: [
      { store: '롯데슈퍼 신당점', priceKRW: 2600, priceUSD: 2.15, status: 'OPEN' },
      { store: '세븐일레븐 역삼점', priceKRW: 3000, priceUSD: 2.50, status: 'OPEN' },
      { store: 'CU 가로수길점', priceKRW: 3000, priceUSD: 2.50, status: 'OPEN' }
    ]
  },
  {
    id: 'margaret',
    name: 'Margaret Butter & Peanut (마가렛트)',
    brand: 'Lotte',
    country: 'Korea',
    countryFlag: '🇰🇷',
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&q=80&w=600',
    priceKRW: 3800,
    priceUSD: 3.20,
    category: 'Candy Bars',
    description: '오븐에 갓 구워낸 듯 부드럽고 촉촉한 홈메이드 스타일 소프트 비스킷. 땅콩 조각이 콕콕 박혀 씹을수록 담백하고 깊은 고소함이 전해집니다.',
    rating: 4.7,
    tags: ['Sweet', 'Nutty', 'Soft'],
    comparePrices: [
      { store: '이마트 청계천점', priceKRW: 3200, priceUSD: 2.70, status: 'OPEN' },
      { store: 'GS25 세종대로점', priceKRW: 3800, priceUSD: 3.20, status: 'OPEN' },
      { store: '이마트24 명동점', priceKRW: 3800, priceUSD: 3.20, status: 'OPEN' }
    ]
  },
  {
    id: 'custard',
    name: 'Custard Soft Cake (카스타드)',
    brand: 'Lotte',
    country: 'Korea',
    countryFlag: '🇰🇷',
    image: 'https://images.unsplash.com/photo-1511018556340-d16986a1c194?auto=format&fit=crop&q=80&w=600',
    priceKRW: 3500,
    priceUSD: 2.95,
    category: 'Candy Bars',
    description: '계란을 듬뿍 넣어 촉촉하고 폭신폭신한 미니 스폰지케이크 속에 부드러운 슈크림 커스터드가 스며들어 있어 우유와 함께 먹을 때 극강의 조화를 보여줍니다.',
    rating: 4.8,
    tags: ['Sweet', 'Custard', 'Soft'],
    comparePrices: [
      { store: '롯데슈퍼 신당점', priceKRW: 2980, priceUSD: 2.50, status: 'OPEN' },
      { store: 'CU 가로수길점', priceKRW: 3500, priceUSD: 2.95, status: 'OPEN' },
      { store: 'GS25 세종대로점', priceKRW: 3500, priceUSD: 2.95, status: 'OPEN' }
    ]
  },
  {
    id: 'oh-yes',
    name: 'Oh Yes Chocolate Cake (오예스)',
    brand: 'Haitai',
    country: 'Korea',
    countryFlag: '🇰🇷',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=600',
    priceKRW: 3600,
    priceUSD: 3.00,
    category: 'Chocolate',
    description: '수분 함량이 높아 압도적으로 촉촉한 정사각 프리미엄 초코 케이크. 두 시트 사이 가득 찬 크림과 진한 초코 코팅이 완벽한 디저트 타임을 선사합니다.',
    rating: 4.8,
    tags: ['Sweet', 'Chocolate', 'Soft'],
    comparePrices: [
      { store: '이마트 청계천점', priceKRW: 3100, priceUSD: 2.60, status: 'OPEN' },
      { store: '이마트24 명동점', priceKRW: 3600, priceUSD: 3.00, status: 'OPEN' },
      { store: '세븐일레븐 역삼점', priceKRW: 3600, priceUSD: 3.00, status: 'OPEN' }
    ]
  },
  {
    id: 'onion-ring',
    name: 'Onion Rings (양파링)',
    brand: 'Nongshim',
    country: 'Korea',
    countryFlag: '🇰🇷',
    image: 'https://images.unsplash.com/photo-1639024471283-2bc7b3c6a267?auto=format&fit=crop&q=80&w=600',
    priceKRW: 1500,
    priceUSD: 1.25,
    category: 'Salty Snacks',
    description: '풍부한 양파 풍미가 은은하게 도는 바삭한 링 모양 스낵. 식이섬유가 가미되어 영양을 높였으며 고소하고 깔끔한 맛이 자꾸 손이 가도록 만듭니다.',
    rating: 4.7,
    tags: ['Salty', 'Onion', 'Crispy'],
    comparePrices: [
      { store: 'GS25 세종대로점', priceKRW: 1500, priceUSD: 1.25, status: 'OPEN' },
      { store: 'CU 가로수길점', priceKRW: 1500, priceUSD: 1.25, status: 'OPEN' },
      { store: '롯데슈퍼 신당점', priceKRW: 1250, priceUSD: 1.05, status: 'OPEN' }
    ]
  }
];
