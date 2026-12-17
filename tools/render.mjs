import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { origin, email, lounge, routes, games, showOneStoreBetaPlan, betaFacts, gameplaySections, readiness } from './content.mjs';
import { screenshots } from './screenshots.mjs';

import {homePage} from './home.mjs';
import { sitePage } from './layout.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const verify = process.argv.includes('--check');
const product = games.find(game => game.id === 'elysia-queens-tactics');
const policies = {};
const founderLetters = {};
for (const lang of ['ko','en']) {
  founderLetters[lang] = (await readFile(path.join(root,'tools','founder-'+lang+'.html'),'utf8')).replaceAll('\r\n','\n').trim().replaceAll('\n','\n        ');
  policies[lang] = (await readFile(path.join(root,'tools','policy-'+lang+'.html'),'utf8')).replaceAll('\r\n','\n').trim();
}
const escape = value => String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const base = '/assets/media/';
const verification = '<!-- SEARCH_CONSOLE_VERIFICATION -->\n  <meta name="google-site-verification" content="snJGRO5HhZDJZV8TxJEwstwvUQok6x0NwFNLcMkHjxc">';
const mediaSizes = {
  'queens-key-art': [720,1400,1650,953], 'card-collection': [720,1300,1672,941],
  'crimson-court': [800,1450,2172,724], 'studio-logo': [680,680,1672,941],
  'studio-sigil': [800,1600,1600,900], 'founder-desk': [840,1600,1600,900],
  'queens-deck': [760,1600,1600,900], 'queens-terrace': [840,1680,1680,945],
  ...Object.fromEntries(product.art.map(([key])=>[key,[720,1600,1600,900]]))
};
function photo(key, alt, sizes = '100vw', priority = false) {
  const [small,large,w,h] = mediaSizes[key];
  return `<img src="${base}${key}-${small}.webp" ${small === large ? '' : `srcset="${base}${key}-${small}.webp ${small}w, ${base}${key}-${large}.webp ${large}w" sizes="${sizes}"`} width="${w}" height="${h}" alt="${escape(alt)}" ${priority ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}
function edition(lang, page) {
  const en = lang === 'en';
  const t = (ko, english) => en ? english : ko;
  const pick = pair => pair[en ? 1 : 0];
  const url = (key, language = lang) => {
    if (key === 'privacy') return language === 'en' ? '/en/privacy/' : '/privacy.html';
    if (key === '404') return '/404.html';
    return '/' + (language === 'en' ? 'en/' : '') + routes[key];
  };
  const game = games.find(item => item.id === page);
  const menu = game ? 'games' : page;
  const mail = `<a class="mail" href="mailto:${email}">${email}</a>`;
  const link = (key,label,kind = 'text-link') => `<a class="${kind}" href="${url(key)}">${label}</a>`;
  const btn = (href,label,secondary = false) => `<a class="btn${secondary ? ' ghost' : ''}" href="${href}">${label}</a>`;
  const eyebrow = text => `<p class="eyebrow">${text}</p>`;
  const head = (kicker,title,extra = '') => `<div class="section-heading"><div>${eyebrow(kicker)}<h2>${title}</h2></div>${extra}</div>`;
  const rows = items => `<dl class="facts">${items.map(([k,v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
  const status = t('출시 준비 중','Preparing for release');
  const details = t('게임 자세히 보기','Explore the game');
  const studioLabel = t('스튜디오 소개','About the studio');
  const newsDescription = t('엘시아 퀸즈 택틱스의 개발 소식과 공지사항은 공식 라운지에서 확인하실 수 있습니다.', 'Visit our official community for Elysia Queens Tactics development updates and announcements.');
  const betaTitle = t('원스토어 베타게임존 참여 계획','ONE store Beta Game Zone plans');
  const betaDescription = t('엘시아 퀸즈 택틱스로 원스토어 베타게임존 참여를 신청하는 단계입니다. 선정 여부와 실제 일정은 추후 공식 라운지에서 안내합니다.', 'The studio is applying to the ONE store Beta Game Zone with Elysia Queens Tactics. Selection and dates are pending. Updates will be shared in the official lounge.');
  const beta = () => `<article class="beta-panel" id="beta"><div>${eyebrow('ONE STORE · BETA GAME ZONE')}<h2>${betaTitle}</h2><p>${betaDescription}</p><p>${t('선정 시 공식 라운지에서 전투 난이도, 성장 속도, 접속 안정성에 관한 피드백을 모아 개선에 반영할 계획입니다.', 'If selected, the studio will collect feedback in the official lounge and use it to improve battle difficulty, progression and connection stability.')}</p><a class="text-link" href="${lounge}">${t('네이버 공식 게임 라운지','Official NAVER Game Lounge')}</a></div>${rows(betaFacts.map(([k,e,a,b])=>[t(k,e),t(a,b)]))}</article>`;
  const libraryCard = (item,priority = false) => `<article class="game-card"><a class="card-image" aria-label="${pick(item.title)}" href="${url(item.id)}">${photo(item.libraryArt || item.keyArt,pick(item.libraryAlt || item.keyAlt),'(min-width: 850px) 58vw, 100vw',priority)}</a><div class="card-content">${eyebrow('MOBILE RPG')}<h3>${link(item.id,pick(item.title),'plain')}</h3><p>${pick(item.genre)}</p><div class="pills"><span>${item.platform}</span><span>${status}</span></div>${link(item.id,details)}</div></article>`;
  const infoColumns = (items) => `<div class="columns">${items.map(([k,e,a,b])=>`<article><h3>${t(k,e)}</h3><p>${t(a,b)}</p></article>`).join('')}</div>`;
  function studio() {
    return `<section class="intro studio-intro">
      <div class="wrap intro-body">
        <div class="intro-text">${eyebrow('OUR STUDIO')}
          <h1>${t('회사 소개','Our studio')}</h1>
          <p>${t('FutureSoul.Games는 오영진 대표가 운영하는 개인사업자 꿈모아(DreamMoa)의 모바일 게임 개발·서비스 브랜드입니다.', 'FutureSoul.Games is the mobile game development and service brand of DreamMoa, a South Korean sole proprietorship run by Oh Young-jin.')}</p>
          <div class="intro-links"><a href="#founder">${t('대표 인사말','From the founder')} <span>↓</span></a><a href="#record">${t('개발 실적','Development record')} <span>↓</span></a></div>
        </div>
        <figure>${photo('studio-sigil', t('별빛을 담은 FutureSoul.Games 심벌', 'FutureSoul.Games star emblem'),'(max-width: 760px) 100vw, 60vw',true)}</figure>
      </div>
    </section>
    <div class="wrap profile section">
      <section>${head('PROFILE',t('스튜디오 정보','Studio profile'))}
      ${rows([[t('사업자 상호','Business name'),'꿈모아 (DreamMoa)'],[t('대표자','Representative'),t('오영진','Oh Young-jin (오영진)')],[t('개발 인원','Team size'),t('1명 · 대표자 단독 개발','1 developer · owner-operated')],[t('사업 분야','Business'),t('모바일 게임 개발 및 서비스','Mobile game development and service')],[t('공식 이메일','Email'),mail]])}</section>
      <section>${head('VISION & EXPERTISE',t('개발 비전과 역량','Vision & expertise'))}
        ${infoColumns([
          ['개발 비전','Creative vision','마음에 드는 퀸을 만난 뒤에는 그 퀸과 잘 맞는 동료를 찾고, 새로운 전술을 시도하는 재미가 이어지도록 게임을 만듭니다.','We want finding a favorite Queen to be the start of a longer adventure, discovering teammates and trying new tactics.'],
          ['IT 소프트웨어 개발 경험','Software development experience','대표자는 약 20년간 IT 소프트웨어 개발과 프로젝트 수행 경험을 쌓았습니다. 엘시아 퀸즈 택틱스가 첫 게임 개발 작품입니다.','Our founder has about 20 years of experience in IT software development and project delivery. Elysia Queens Tactics is his first game.'],
          ['Unity 모바일 게임 개발','Unity development','게임 기획과 시스템 설계, Unity 클라이언트 및 서버 개발을 직접 맡아 턴제 전투와 카드 성장, 클라우드 저장을 구현했습니다.','The founder handles game planning, systems design, the Unity client and server development, including turn-based combat, card progression and cloud saves.']
        ])}
      </section>
    </div>
    <article class="founder wrap" id="founder">
      <div class="letter-heading">${eyebrow('FROM THE FOUNDER')}<h2>${t('대표 인사말','From the founder')}</h2></div>
      <figure class="workspace">
        <a href="${base}founder-desk-1600.webp" data-fullscreen aria-label="${t('개발 작업실 사진 크게 보기','Enlarge the studio photograph')}">
          ${photo('founder-desk', t('모니터와 개발용 노트북이 놓인 오영진 대표의 작업 공간','Oh Young-jin’s desk with a monitor and development laptop'),'(max-width: 760px) 94vw, (max-width: 1350px) 90vw, 1200px')}
        </a>
        <figcaption>FutureSoul.Games · ${t('엘시아 퀸즈 택틱스 개발 작업실','The making of Elysia Queens Tactics')}</figcaption>
      </figure>
      <div class="letter">
        ${founderLetters[lang]}
      </div>
    </article>
    <section class="wrap section top-rule" id="record">${head('DEVELOPMENT RECORD',t('주요 작품과 개발 실적','Development record'))}
      <p class="section-lead">${t('현재 정식 출시작은 0종입니다. 첫 작품 엘시아 퀸즈 택틱스는 Android와 iOS 출시를 준비하고 있습니다.', 'The studio has no commercially released games to date. Our first title, Elysia Queens Tactics, is being prepared for Android and iOS.')}</p>
      ${libraryCard(product)}
    </section>`;
  }

  const portraits = product.art;
  function artwork(items) {
    return `<div class="art-grid">${items.map(([key,ko,english])=>{
      const label=t(ko,english);
      return `<figure><a href="${base}${key}-1600.webp" data-fullscreen>${photo(key,label,'(max-width: 660px) 94vw, (max-width: 980px) 45vw, 30vw')}</a><figcaption>${label}</figcaption></figure>`;
    }).join('')}</div>`;
  }
  function gallery() {
    return `<div class="wrap gallery-top">${eyebrow(pick(product.title))}<h1>${t('갤러리','Gallery')}</h1>
       <div class="intro-links"><a href="#artwork">${t('캐릭터 원화','Character illustrations')} <span>↓</span></a><a href="#screenshots">${t('실제 플레이 화면','Gameplay screenshots')} <span>↓</span></a></div></div>
       <section class="wrap gallery-section" id="artwork">${head('ILLUSTRATIONS',t('캐릭터 원화','Character illustrations'))}${artwork(portraits)}</section>
       ${mediaGallery()}
       <div class="wrap news-foot">${link(product.id,t('게임 소개 보기','Explore the game'))}</div>`;
  }
  function invitation(kicker,title,desc,image,alt,extra = ''){
    return `<section class="intro illustrated"><div class="wrap intro-body">
      <div class="intro-text">${eyebrow(kicker)}<h1>${title}</h1><p>${desc}</p>${extra}</div>
      <figure><img src="${base}${image}-1200.webp" width="1200" height="675" alt="${escape(alt)}" fetchpriority="high" decoding="async"></figure>
    </div></section>`;
  }

  function gamesPage() {
    return `<div class="wrap library-heading">${eyebrow('OUR GAMES')}<h1>${t('게임','Games')}</h1></div>
    <section class="wrap games-list">${games.map(item=>libraryCard(item,true)).join('')}</section>
    <section class="wrap section top-rule">${head('ART GALLERY',t('퀸즈를 만나보세요','Meet the Queens'),link('gallery',t('갤러리 전체 보기','Full gallery')))}${artwork(portraits.slice(0,3))}</section>`;
  }
  function gameProfile(item) {
    return `<section class="title-scene">
      <figure>${photo(item.keyArt, pick(item.keyAlt),'(max-width:920px) 100vw, 65vw',true)}<figcaption>${t('공식 홍보 원화','Promotional artwork')}</figcaption></figure>
      <div class="wrap"><div class="game-lockup">
        <img src="${base}home-elysia.webp" width="600" height="389" alt="Elysia Queens Tactics">
        <h1>${pick(item.title)}</h1><p>${pick(item.pitch)}</p>
        <div class="actions">${btn('#screenshots',t('실제 화면 보기','View gameplay'))}${btn(item.communityUrl,t('공식 라운지','Official lounge'),true)}</div>
      </div></div>
    </section>`;
  }
  function news() {
    if (!showOneStoreBetaPlan) {
      const links = `<div class="intro-links"><a href="${lounge}">${t('네이버 공식 라운지','Official NAVER Game Lounge')} ↗</a>${link(product.id,t('엘시아 퀸즈 택틱스 소개 보기','Explore Elysia Queens Tactics'))}</div>`;
      return invitation('NEWS',t('스튜디오 소식','Studio news'),newsDescription,'harin',t('달빛 아래 순찰하는 하린','Harin in the moonlight'),links);
    }
    return `${invitation('NEWS',t('스튜디오 소식','Studio news'),t('첫 작품 엘시아 퀸즈 택틱스의 개발 소식과 테스트 계획을 전합니다.', 'Development updates and playtest plans for Elysia Queens Tactics.'),'harin',t('달빛 아래 순찰하는 하린','Harin in the moonlight'))}
    <div class="wrap updates">${beta()}<div class="news-foot">${link(product.id,t('엘시아 퀸즈 택틱스 소개 보기','Explore Elysia Queens Tactics'))}</div></div>`;
  }
  function contact() {
    return `${invitation('CONTACT',t('문의 및 제휴','Get in touch'),t('게임 소개자료 요청과 스토어 입점, 제휴에 관한 문의는 이메일로 보내 주세요.', 'For press materials, store listings and partnerships, email the studio.'),'seo-woo',t('천문대에서 지도를 살피는 항로 관측관 서우','Seo-woo in the observatory'))}
    <section class="wrap contact-layout section"><article>${eyebrow('STUDIO EMAIL')}
      <h2>${t('공식 이메일','Studio email')}</h2>${mail}<p>${t('꿈모아(DreamMoa) · 대표 오영진','DreamMoa · Oh Young-jin, founder')}</p></article>
      <article>${eyebrow('COMMUNITY')}<h2>${t('공식 커뮤니티','Official community')}</h2>
      <p>${t('엘시아 퀸즈 택틱스의 소식을 확인하거나 플레이 의견을 남겨 주세요.','Read Elysia Queens Tactics announcements and share feedback on your experience.')}</p><a class="text-link" href="${lounge}">${t('네이버 게임 라운지','NAVER Game Lounge')}</a></article></section>`;
  }

  function mediaGallery() {
    return `<section class="wrap section top-rule" id="screenshots">${head('IN-GAME GALLERY',t('실제 플레이 화면','Gameplay screenshots'))}<p class="section-lead">${t('실제 게임 화면을 선택하면 전체 크기로 볼 수 있습니다.', 'Select a gameplay capture to view the full screen in detail.')}</p><div class="screens">
      ${screenshots.map(s=>`<figure><a href="${base}${s.file}.webp" data-fullscreen><img width="${s.width}" height="${s.height}" src="${base}${s.file}-thumb.webp" loading="lazy" decoding="async" alt="${escape(pick(s.alt))}"></a><figcaption>${pick(s.caption)}</figcaption></figure>`).join('\n      ')}
    </div></section>`;
  }
  function video(item) {
    const videoUrl = escape(item.gameplayVideoUrl);
    if (!videoUrl) {
      return `<section class="wrap section top-rule" id="gameplay-video">${head('GAMEPLAY VIDEO',t('플레이 영상','Gameplay video'))}<div class="video-slot"><div class="film-icon" aria-hidden="true"></div><div><h3>${t('실제 플레이 영상 준비 중','Gameplay footage in preparation')}</h3><p>${t('공식 영상이 준비되면 이곳에 공개합니다.','The official recording will be available here once it is ready.')}</p></div></div></section>`;
    }
    const direct = `<a class="text-link" href="${videoUrl}" target="_blank" rel="noopener">${t('YouTube에서 보기','Watch on YouTube')}</a>`;
    return `<section class="wrap section top-rule" id="gameplay-video">
      ${head('GAMEPLAY VIDEO',t('공식 플레이 영상','Official gameplay video'),direct)}
      <div class="video-slot" data-video="${videoUrl}">
        <a class="video-cover" data-play href="${videoUrl}" aria-label="${pick(item.title)} · ${t('YouTube 영상 재생','Play YouTube video')}">
          ${photo(item.libraryArt || item.keyArt,'','(max-width: 1066px) 90vw, 960px')}
          <span>${t('YouTube 영상 재생','Play YouTube video')}</span>
        </a>
      </div>
    </section>`;
  }
  function detail(item) {
    const hero = item.id === product.id ? gameProfile(item) : `<div class="wrap breadcrumb">${link('games','GAMES','plain')}<span>/</span>${pick(item.title)}</div><section class="wrap detail-hero"><div>${eyebrow('GAME PROFILE')}<h1>${pick(item.title)}</h1><p class="native-title" lang="${t('en','ko')}">${t(item.title[1],item.title[0])}</p><p>${pick(item.pitch)}</p><div class="actions">${item.communityUrl ? btn(item.communityUrl,t('공식 라운지','Official lounge'),true) : ''}</div></div><figure>${photo(item.keyArt,pick(item.keyAlt),'(min-width: 850px) 53vw, 100vw',true)}<figcaption>${t('공식 홍보 이미지','Official promotional artwork')}</figcaption></figure></section>`;
    // Other titles can opt into their own profile without inheriting the debut game's metrics or beta plans.
    if (item.id !== product.id) return hero;
    return hero + `<div class="jumpbar"><nav class="wrap" aria-label="${t('게임 소개 목차','Game profile sections')}">${[['overview',t('게임 정보','Overview')],['collection',t('카드 원화','Card art')],['screenshots',t('실제 플레이','Screenshots')],['gameplay-video',t('영상','Video')],...(showOneStoreBetaPlan ? [['beta',t('베타 계획','Beta plans')]] : []),['readiness','QA']].map(([id,s])=>`<a href="#${id}">${s}</a>`).join('')}</nav></div>
    <section class="wrap section overview" id="overview"><div>${eyebrow('OVERVIEW')}<h2>${t('게임 정보','Game overview')}</h2></div>${rows([[t('장르','Genre'),pick(item.genre)],[t('개발사','Developer'),'FutureSoul.Games'],[t('플랫폼','Platforms'),item.platform+' · '+status],[t('지원 언어','Game languages'),t('한국어, 영어, 일본어, 중국어 번체','Korean, English, Japanese, Traditional Chinese')],[t('출시 예정 국가','Planned markets'),t('한국, 미국, 일본, 대만, 태국','South Korea, United States, Japan, Taiwan, Thailand')]])}</section>
    <section class="collection-block" id="collection"><div class="wrap section">${head('THE COLLECTION',t('퀸즈와 카드 원화','Queens & card art'),link('gallery',t('갤러리 전체 보기','Full gallery')))}<div class="stats">${[[item.cards,t('수집 카드 전체','collectible cards')],[item.ordinary,t('일반 카드','regular cards')],[item.platinum,t('플래티넘 카드','Platinum cards')]].map(([n,k])=>`<div><strong>${n}</strong><span>${k}</span></div>`).join('')}</div><p class="section-lead">${t(`카드마다 전용 기본 원화가 한 장씩 있어 총 ${item.illustrations}장을 수집할 수 있습니다. 플래티넘에는 보석으로 교환하는 148종과 튜토리얼 보상 아리아 1종이 포함됩니다.`,`Each collectible card has its own illustration, for a total of ${item.illustrations} base illustrations. The Platinum collection includes 148 gem-exchange cards and Aria, the tutorial reward.`)}</p>${artwork(portraits.slice(3))}</div></section>
    <section class="wrap section">${head('GAMEPLAY',t('여섯 장으로 만드는 전략','A strategy built from six cards'))}${infoColumns(gameplaySections)}</section>${mediaGallery()}${video(item)}${showOneStoreBetaPlan ? `<div class="wrap">${beta()}</div>` : ''}<section class="wrap section" id="readiness">${head('DEVELOPMENT',t('테스트와 서비스 준비 현황','Testing & service preparation'))}${infoColumns(readiness)}</section>`;
  }
  const pages = {studio, games:gamesPage, news, contact, gallery};
  const main = page === 'home' ? homePage({t,url,product,pick}) :
    page === 'privacy' ? policies[lang] :
    page === '404' ? `<main id="main" class="wrap missing section">${eyebrow('FUTURESOUL.GAMES / 404')}<h1>페이지를 찾을 수 없습니다</h1><p lang="en">This page could not be found.</p><div class="actions">${btn('/','한국어 홈')}${btn('/en/','English home',true)}</div></main>` :
    `<main id="main">${game ? detail(game) : pages[page]()}</main>`;
  const names = {gallery:t('갤러리','Gallery'),privacy:t('개인정보처리방침','Website privacy policy'),'404':'페이지를 찾을 수 없습니다',home:t('공식 홈페이지','Official website'),studio:studioLabel,games:t('게임','Games'),news:t('새 소식','News'),contact:t('문의 및 제휴','Contact')};
  const descriptions = {gallery:t('엘시아 퀸즈 택틱스의 캐릭터 원화와 실제 플레이 화면을 살펴보세요.','Explore the character artwork and in-game screenshots of Elysia Queens Tactics.'),privacy:t('FutureSoul.Games 공식 홈페이지 개인정보처리방침입니다.','Privacy policy for the FutureSoul.Games website.'),'404':'FutureSoul.Games 홈페이지로 돌아가기',home:t('꿈모아의 1인 모바일 게임 개발 스튜디오 FutureSoul.Games와 첫 작품 엘시아 퀸즈 택틱스를 소개합니다.', 'Meet DreamMoa’s independent mobile game studio and its debut title Elysia Queens Tactics.'),studio:t('꿈모아의 대표자, 개발 인원, IT 소프트웨어 개발 경험과 첫 게임 개발 실적을 소개합니다.', 'Meet the founder and discover the studio’s software experience and development record.'),games:pick(product.genre),news:showOneStoreBetaPlan ? betaDescription : newsDescription,contact:t('꿈모아 공식 이메일과 엘시아 퀸즈 택틱스 공식 커뮤니티 안내.','Official studio email and the Elysia Queens Tactics community.')};
  const title = (game ? pick(game.title) : names[page]) + ' | FutureSoul.Games';
  const description = game ? pick(game.pitch) : descriptions[page];
  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escape(title)}</title>
  <meta name="description" content="${escape(description)}">
  <meta name="theme-color" content="#0c1429">
  ${page === 'home' && !en ? verification : ''}
  <link rel="canonical" href="${origin}${url(page)}">
  ${['ko','en','x-default'].map(l=>`<link rel="alternate" hreflang="${l}" href="${origin}${url(page,l)}">`).join('\n  ')}
  <meta property="og:title" content="${escape(title)}">
  <meta property="og:description" content="${escape(description)}">
  <meta property="og:type" content="website">
  <meta property="og:url" content="${origin}${url(page)}">
  <meta property="og:image" content="${origin}${base}${page === 'studio' ? 'studio-sigil-1600' : game || page==='games' ? 'queens-deck-1600' : page === 'gallery' || page === 'news' ? 'harin-1600' : page==='contact' ? 'seo-woo-1600' : 'home-starlight-1920'}.webp">
  <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="/assets/home.css">
  ${page==='home' ? '' : '<link rel="stylesheet" href="/assets/site.css">'}
  ${game || ['studio','gallery','games'].includes(page) ? '<script src="/assets/media-viewer.js" defer></script>' : ''}
</head>
<body>
<a class="skip" href="#main">${t('본문 바로가기','Skip to content')}</a>
${sitePage({t,en,url,active:menu,page,main})}
</body></html>\n`;
}
for (const lang of ['ko','en']) {
  const editions = {...routes,privacy:'privacy/', ...(lang==='ko' ? {'404':'404/'} : {})};
  for (const [key,route] of Object.entries(editions)) {
    const file = key === '404' ? path.join(root,'404.html') :
      key === 'privacy' && lang === 'ko' ? path.join(root,'privacy.html') :
        path.join(root,lang === 'en' ? 'en' : '',route,'index.html');
    const html = edition(lang,key).replace(/^[ \t]+$/gm,'');
    if (verify) {
      if ((await readFile(file,'utf8')).replaceAll('\r\n','\n') !== html) throw new Error('Regenerate ' + file);
    } else {
      await mkdir(path.dirname(file),{recursive:true});
      await writeFile(file,html);
    }
  }
}
