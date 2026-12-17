// Points on the 1440 × 810 illustration, shared by both language editions.
const skyPoints = [
  [273, 124, 12], [374, 175, 14], [471, 199, 11], [517, 64, 16], [422, 168, 11], [290, 178, 14], [480, 148, 12],
  [565, 107, 13], [599, 55, 12], [631, 204, 11], [710, 60, 17],
  [746, 145, 11], [798, 140, 23], [770, 103, 11], [855, 181, 14], [855, 132, 13], [945, 103, 15],
  [1019, 64, 13], [1088, 155, 11], [1118, 50, 20], [1188, 148, 14],
  [1284, 59, 13], [1322, 75, 17], [1373, 53, 12], [982, 136, 12], [1260, 121, 11], [1425, 124, 14]
];
const glints = skyPoints.map(([x, y, size], i) => {
  const period = [3.8, 5.1, 4.3, 5.7, 3.4][i % 5];
  const phase = (i * 1.73) % period;
  return `<i style="left:${(x / 14.4).toFixed(2)}%;top:${(y / 8.1).toFixed(2)}%;--size:${(size / 11.4).toFixed(2)}vw;animation-duration:${period}s;animation-delay:-${phase.toFixed(2)}s"></i>`;
}).join('');

// Launches in a 19-second cycle. Coordinates follow the 16:9 artwork, not the viewport.
// Each tuple holds x, y, trail length (percent), angle (degrees), delay (seconds) and peak opacity.
const flights = [
  [46, 9, 11, -24, .35, 1],
  [97, 9, 10, -20, 2.8, .96],
  [71, 8, 10, -19, 5.2, 1],
  [66, 8, 7, -22, 5.92, .82],
  [38, 10, 8, -26, 8.8, .96],
  [92, 8, 9, -21, 11.1, 1],
  [99, 12, 7, -19, 11.8, .86],
  [57, 8, 11, -18, 15.4, 1]
];
const meteors = flights.map(([x,y,length,angle,delay,light]) =>
  `<span class="meteor" style="left:${x}%;top:${y}%;width:${length}%;--angle:${angle}deg;animation-delay:${delay}s;--light:${light}"></span>`
).join('');

export function homePage({ t, url, product, pick }) {
  const details = url(product.id);
  const cta = (href,label) => `<a class="cta gold" href="${href}">${label}<span aria-hidden="true">›</span></a>`;
  return `<main id="main">
  <section id="home" class="hero" aria-labelledby="studio-title">
    <picture class="hero-art">
      <img src="/assets/media/home-starlight-1920.webp"
           srcset="/assets/media/home-starlight-840.webp 840w, /assets/media/home-starlight-1440.webp 1440w, /assets/media/home-starlight-1920.webp 1920w, /assets/media/home-starlight-2560.webp 2560w"
           sizes="100vw" width="1920" height="1080" fetchpriority="high"
           alt="${t('구름 위의 성을 배경으로 손끝에 별빛 카드를 띄운 달빛 약초사 소희','Sohee, the moonlit herbalist, conjures a starlit card across from a castle in the clouds')}">
    </picture>
    <div class="sky-motion" aria-hidden="true">
      <div class="sky-field">
        ${glints}
        <i class="card-light"></i>
        ${meteors}
      </div>
    </div>
    <div class="hero-content">
      <span class="sky-star" aria-hidden="true"></span>
      <h1 id="studio-title" aria-label="FutureSoul.Games"><span class="sky-name">FutureSoul</span> <span class="sky-games">Games</span></h1>
      <p>${t('상상하는 모든 이야기를, 게임으로.','Every story we imagine, brought to life.')}</p>
    </div>
  </section>
  <section class="capabilities" id="company" aria-label="${t('스튜디오 소개','Studio overview')}"><div class="capability-inner" id="about">
    <div class="capability"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linejoin="round" stroke-linecap="round"><path d="M7 7h10a4 4 0 0 1 4 3.4l1 5.8a3 3 0 0 1-5.1 2.6L14 16h-4l-2.9 2.8A3 3 0 0 1 2 16.2l1-5.8A4 4 0 0 1 7 7Z"/><path d="M7 10v5m-2.5-2.5h5M16 11h.01M19 14h.01"/></svg><div><strong>${t("게임 개발", "Game development")}</strong><p>${t("매력적인 캐릭터와 전략적 플레이", "Compelling characters and tactical play")}</p></div></div>
    <div class="capability"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linejoin="round" stroke-linecap="round"><circle cx="12" cy="7" r="4"/><path d="M5 22v-4a7 7 0 0 1 14 0v4H5ZM3 14a4 4 0 0 0-1 4v3m20 0v-3a4 4 0 0 0-1-4M4 4a3 3 0 0 0 0 6m16-6a3 3 0 0 1 0 6"/></svg><div><strong>${t("IP 확장", "IP development")}</strong><p>${t("캐릭터와 세계관의 확장", "Expanding characters and worlds")}</p></div></div>
    <div class="capability"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linejoin="round" stroke-linecap="round"><path d="M12 2c1.5 6 3.5 8.5 10 10-6.5 1.5-8.5 4-10 10C10.5 16 8.5 13.5 2 12 8.5 10.5 10.5 8 12 2Z"/><path d="M20 2v4m-2-2h4"/></svg><div><strong>${t("글로벌 서비스", "Global service")}</strong><p>${t("한국·일본·대만·미국·태국 출시 목표", "Planned markets: Korea, Japan, Taiwan, US, Thailand")}</p></div></div>
    <div class="capability"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linejoin="round" stroke-linecap="round"><path d="m12 2 10 6-10 6L2 8l10-6Zm-10 10 10 6 10-6M2 16l10 6 10-6"/></svg><div><strong>${t("유저와 함께", "Growing together")}</strong><p>${t("지속적인 소통과 발전", "Ongoing feedback and improvement")}</p></div></div></div></section>
  <section id="games" class="spotlight-area" aria-label="${pick(product.title)}">
    <article class="spotlight">
      <picture class="spotlight-art">
        <img src="/assets/media/home-queens-800.webp" srcset="/assets/media/home-queens-800.webp 800w, /assets/media/home-queens-1500.webp 1500w" sizes="(max-width: 760px) 95vw, (min-width: 1800px) 1030px, 57vw" alt="${t('노을 진 왕궁에서 함께한 하린, 에밀리아, 서우','Harin, Emilia and Seo-woo on a palace terrace at sunset')}" width="1500" height="611" decoding="async">
      </picture>
      <div class="spotlight-content">
        <div class="game-title">
          <img src="/assets/media/home-elysia.webp" width="600" height="389" alt="Elysia Queens Tactics" decoding="async">
          <p>${t('엘시아 퀸즈 택틱스','Android · iOS')}</p>
        </div>
        <div class="game-copy">
          <h2>${t('퀸즈와 함께하는<br>수집형 전략 턴제 카드 RPG','A turn-based<br>strategy card RPG')}</h2>
          <p>${t(`${product.cards}종의 카드에서 나만의 여섯 장을 골라<br>전략적인 전투를 펼쳐 보세요.`,`Choose six cards from ${product.cards} and build a deck for each battle.`)}</p>
          ${cta(details,t('게임 자세히 보기','Game details'))}
        </div>
      </div>
    </article>
  </section>
</main>`;
}
