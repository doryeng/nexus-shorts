// ── 글로벌 채널 데이터 (150개) ────────────────────────────────────────────────

export const REGIONS = ['전체', '북미', '유럽', '동남아', '일본/한국', '중동', '남미'];
export const CATEGORIES = ['전체', '전자기기', '뷰티/헬스', '주방/생활', '패션/잡화', '스포츠', '문구/사무', '식품', '반려동물'];
export const PLATFORMS_F = ['전체', 'YouTube', 'Instagram', 'TikTok'];

const generateChannels = () => {
  const data = [
    { id:1,  name:'GadgetHunterUS',  region:'북미',    platform:'YouTube',   subs:'2.3M', lang:'EN', category:'전자기기',  topProduct:'RGB 게이밍 마우스',      productPrice:45000,  views:'4.2M', ctr:'9.1%',  commRate:'6.7%', estRevenue:18200000, trend:'🔥', viralScore:94, lastActive:'2시간 전',  tags:['게이밍','전자기기','RGB'] },
    { id:2,  name:'DailyDealsAmerica',region:'북미',   platform:'YouTube',   subs:'890K', lang:'EN', category:'주방/생활', topProduct:'자동 세척 물병',          productPrice:28000,  views:'1.8M', ctr:'7.4%',  commRate:'6.7%', estRevenue:9400000,  trend:'📈', viralScore:81, lastActive:'5시간 전',  tags:['주방','생활','친환경'] },
    { id:3,  name:'TechDrops_CA',    region:'북미',    platform:'Instagram', subs:'1.1M', lang:'EN', category:'전자기기',  topProduct:'무선 충전 패드 3in1',    productPrice:52000,  views:'3.1M', ctr:'11.2%', commRate:'13%',  estRevenue:31000000, trend:'🔥', viralScore:97, lastActive:'1시간 전',  tags:['무선충전','Apple','갤럭시'] },
    { id:4,  name:'HomeHackQueen',   region:'북미',    platform:'TikTok',    subs:'4.5M', lang:'EN', category:'주방/생활', topProduct:'접이식 실리콘 용기',      productPrice:18000,  views:'8.9M', ctr:'6.8%',  commRate:'6.7%', estRevenue:12600000, trend:'🔥', viralScore:92, lastActive:'30분 전',   tags:['주방','정리','미니멀'] },
    { id:5,  name:'TechEuropa_DE',   region:'유럽',    platform:'YouTube',   subs:'1.8M', lang:'DE', category:'전자기기',  topProduct:'노이즈캔슬링 이어폰',    productPrice:89000,  views:'3.4M', ctr:'8.9%',  commRate:'13%',  estRevenue:41200000, trend:'🔥', viralScore:96, lastActive:'3시간 전',  tags:['이어폰','ANC','독일'] },
    { id:6,  name:'BeautySecretsFR', region:'유럽',    platform:'Instagram', subs:'2.1M', lang:'FR', category:'뷰티/헬스', topProduct:'LED 마사지 롤러',         productPrice:35000,  views:'5.2M', ctr:'12.1%', commRate:'13%',  estRevenue:44000000, trend:'🔥', viralScore:98, lastActive:'45분 전',   tags:['뷰티','마사지','LED'] },
    { id:7,  name:'SportsGearUK',    region:'유럽',    platform:'YouTube',   subs:'670K', lang:'EN', category:'스포츠',    topProduct:'초경량 러닝화',           productPrice:72000,  views:'1.2M', ctr:'5.8%',  commRate:'6.7%', estRevenue:8900000,  trend:'📈', viralScore:74, lastActive:'8시간 전',  tags:['러닝','스포츠','경량'] },
    { id:8,  name:'KitchenMagicIT',  region:'유럽',    platform:'TikTok',    subs:'990K', lang:'IT', category:'주방/생활', topProduct:'전동 파스타 메이커',      productPrice:42000,  views:'2.7M', ctr:'9.3%',  commRate:'13%',  estRevenue:22400000, trend:'📈', viralScore:85, lastActive:'4시간 전',  tags:['주방','이탈리아','파스타'] },
    { id:9,  name:'ShopeeTrends_TH', region:'동남아',  platform:'TikTok',    subs:'3.8M', lang:'TH', category:'뷰티/헬스', topProduct:'콜라겐 부스터 세럼',     productPrice:22000,  views:'9.1M', ctr:'14.2%', commRate:'13%',  estRevenue:56000000, trend:'🔥', viralScore:99, lastActive:'15분 전',   tags:['뷰티','콜라겐','세럼'] },
    { id:10, name:'GadgetVN_Official',region:'동남아', platform:'YouTube',   subs:'1.5M', lang:'VI', category:'전자기기',  topProduct:'스마트 도어락',           productPrice:95000,  views:'2.3M', ctr:'7.6%',  commRate:'13%',  estRevenue:38500000, trend:'🔥', viralScore:91, lastActive:'2시간 전',  tags:['스마트홈','보안','도어락'] },
    { id:11, name:'BeautyQueenPH',   region:'동남아',  platform:'Instagram', subs:'2.8M', lang:'EN', category:'뷰티/헬스', topProduct:'미백 선크림 SPF50',       productPrice:18000,  views:'6.4M', ctr:'13.8%', commRate:'13%',  estRevenue:51000000, trend:'🔥', viralScore:97, lastActive:'1시간 전',  tags:['선크림','미백','뷰티'] },
    { id:12, name:'HomeDecorSG',     region:'동남아',  platform:'YouTube',   subs:'540K', lang:'EN', category:'주방/생활', topProduct:'아로마 디퓨저',           productPrice:32000,  views:'980K', ctr:'8.1%',  commRate:'6.7%', estRevenue:7200000,  trend:'📈', viralScore:72, lastActive:'6시간 전',  tags:['인테리어','아로마','디퓨저'] },
    { id:13, name:'일본잡화채널_JP',  region:'일본/한국',platform:'YouTube',  subs:'3.2M', lang:'JP', category:'문구/사무', topProduct:'마찰열 지우개 볼펜',     productPrice:8000,   views:'4.1M', ctr:'6.3%',  commRate:'13%',  estRevenue:18000000, trend:'🔥', viralScore:93, lastActive:'1시간 전',  tags:['볼펜','문구','일본잡화'] },
    { id:14, name:'K뷰티리뷰어',     region:'일본/한국',platform:'Instagram',subs:'1.9M', lang:'KO', category:'뷰티/헬스', topProduct:'시카 진정 앰플',          productPrice:25000,  views:'3.8M', ctr:'15.2%', commRate:'13%',  estRevenue:62000000, trend:'🔥', viralScore:99, lastActive:'20분 전',   tags:['K뷰티','시카','앰플'] },
    { id:15, name:'생활의달인템',     region:'일본/한국',platform:'YouTube',  subs:'780K', lang:'KO', category:'주방/생활', topProduct:'압축 진공 팩',            productPrice:15000,  views:'2.1M', ctr:'8.7%',  commRate:'6.7%', estRevenue:11600000, trend:'📈', viralScore:82, lastActive:'3시간 전',  tags:['수납','진공','정리'] },
    { id:16, name:'KitchenHackJP',   region:'일본/한국',platform:'TikTok',   subs:'5.1M', lang:'JP', category:'주방/생활', topProduct:'계란 슬라이서 5in1',     productPrice:12000,  views:'11.2M',ctr:'7.9%',  commRate:'13%',  estRevenue:38000000, trend:'🔥', viralScore:98, lastActive:'10분 전',   tags:['주방','계란','다기능'] },
    { id:17, name:'TechArabia_SA',   region:'중동',    platform:'YouTube',   subs:'2.4M', lang:'AR', category:'전자기기',  topProduct:'스마트 워치 울트라',      productPrice:125000, views:'5.1M', ctr:'8.4%',  commRate:'13%',  estRevenue:76000000, trend:'🔥', viralScore:96, lastActive:'2시간 전',  tags:['스마트워치','사우디','전자기기'] },
    { id:18, name:'BeautyArabic_AE', region:'중동',    platform:'Instagram', subs:'3.1M', lang:'AR', category:'뷰티/헬스', topProduct:'아르간오일 헤어팩',       productPrice:38000,  views:'7.8M', ctr:'16.1%', commRate:'13%',  estRevenue:89000000, trend:'🔥', viralScore:99, lastActive:'5분 전',    tags:['헤어','아르간','뷰티'] },
    { id:19, name:'TechBrasileiro',  region:'남미',    platform:'YouTube',   subs:'1.3M', lang:'PT', category:'전자기기',  topProduct:'포터블 블루투스 스피커', productPrice:35000,  views:'2.8M', ctr:'7.2%',  commRate:'13%',  estRevenue:21000000, trend:'📈', viralScore:79, lastActive:'5시간 전',  tags:['블루투스','스피커','브라질'] },
    { id:20, name:'FashionLatina_MX',region:'남미',    platform:'TikTok',    subs:'2.7M', lang:'ES', category:'패션/잡화', topProduct:'UV차단 접이식 우산',     productPrice:22000,  views:'6.3M', ctr:'9.8%',  commRate:'13%',  estRevenue:42000000, trend:'🔥', viralScore:90, lastActive:'1시간 전',  tags:['우산','UV','패션'] },
    { id:21, name:'PetLoversUS',     region:'북미',    platform:'YouTube',   subs:'1.6M', lang:'EN', category:'반려동물',  topProduct:'자동 급수기 스마트',      productPrice:45000,  views:'3.2M', ctr:'10.4%', commRate:'6.7%', estRevenue:22500000, trend:'🔥', viralScore:88, lastActive:'4시간 전',  tags:['반려동물','자동급수','스마트'] },
    { id:22, name:'FoodHackAsia',    region:'동남아',  platform:'TikTok',    subs:'8.2M', lang:'EN', category:'식품',      topProduct:'타이거 너트 스낵',        productPrice:12000,  views:'15.4M',ctr:'5.2%',  commRate:'13%',  estRevenue:34000000, trend:'🔥', viralScore:95, lastActive:'30분 전',   tags:['식품','스낵','건강'] },
    { id:23, name:'StyleGuruIN',     region:'동남아',  platform:'Instagram', subs:'4.4M', lang:'HI', category:'패션/잡화', topProduct:'실크 스카프 멀티웨이',    productPrice:28000,  views:'8.9M', ctr:'11.6%', commRate:'13%',  estRevenue:61000000, trend:'🔥', viralScore:97, lastActive:'45분 전',   tags:['패션','스카프','인도'] },
    { id:24, name:'HealthLifeDE',    region:'유럽',    platform:'YouTube',   subs:'920K', lang:'DE', category:'뷰티/헬스', topProduct:'EMS 복근 자극기',         productPrice:58000,  views:'2.1M', ctr:'9.7%',  commRate:'13%',  estRevenue:36000000, trend:'📈', viralScore:84, lastActive:'6시간 전',  tags:['헬스','EMS','다이어트'] },
    { id:25, name:'MiniGadgetKR',    region:'일본/한국',platform:'YouTube',  subs:'2.1M', lang:'KO', category:'전자기기',  topProduct:'미니 빔프로젝터 200안시', productPrice:89000,  views:'4.8M', ctr:'10.1%', commRate:'6.7%', estRevenue:38000000, trend:'🔥', viralScore:95, lastActive:'1시간 전',  tags:['프로젝터','미니빔','전자기기'] },
  ];

  // 나머지 125개 자동 생성
  const rNames = ['ShopFinderAU','DealHunterFR','ProdReviewBR','BargainKingAE','MustBuyPH','TrendSetterTH','ValuePickJP','SmartShopIT','BestBuysSG','TopPicksVN'];
  const rRegions = REGIONS.slice(1);
  const rCats = CATEGORIES.slice(1);
  const rPlats = PLATFORMS_F.slice(1);

  for (let i = 26; i <= 150; i++) {
    const cat = rCats[(i * 3) % rCats.length];
    const rev = Math.round((Math.random() * 50 + 5) * 1000000);
    data.push({
      id: i,
      name: `${rNames[i % rNames.length]}_${String(i).padStart(3, '0')}`,
      region: rRegions[i % rRegions.length],
      platform: rPlats[i % rPlats.length],
      subs: `${(Math.random() * 3 + 0.1).toFixed(1)}M`,
      lang: ['EN','JP','KO','TH','AR','DE','FR','ES','PT','VI'][i % 10],
      category: cat,
      topProduct: `${cat} 인기상품 #${i}`,
      productPrice: Math.round((Math.random() * 100 + 10) * 1000),
      views: `${(Math.random() * 8 + 0.5).toFixed(1)}M`,
      ctr: `${(Math.random() * 10 + 4).toFixed(1)}%`,
      commRate: Math.random() > 0.5 ? '13%' : '6.7%',
      estRevenue: rev,
      trend: Math.random() > 0.4 ? '🔥' : '📈',
      viralScore: Math.round(Math.random() * 35 + 60),
      lastActive: `${Math.round(Math.random() * 23 + 1)}시간 전`,
      tags: [cat, '쇼츠', '글로벌'],
    });
  }
  return data;
};

export const ALL_CHANNELS = generateChannels();
