import {email, lounge} from './content.mjs';

export function sitePage({ t, en, url, active, page, main }) {
  const brand = `<a class="brand" href="${url('home')}"><img src="/assets/media/home-wordmark.webp" width="730" height="80" alt="FutureSoul.Games"></a>`;
  const links = [
    [url('home'), t('홈','Home')],
    [url('studio'), t('회사 소개','Studio')],
    [url('games'), t('게임','Games')],
    [url('gallery'), t('갤러리','Gallery')],
    [url('news'), t('소식','News')],
    [url('contact'), t('문의','Contact')]
  ];
  const menu = links.map(([href,label]) => `<a href="${href}"${href === url(active) ? ' aria-current="page"' : ''}>${label}</a>`).join('');
  const languages = ['ko','en'].map(lang=>`<a href="${page === '404' ? url('home',lang) : url(page,lang)}" lang="${lang}" hreflang="${lang}" aria-label="${lang === 'ko' ? '한국어' : 'English'}"${lang === (en ? 'en' : 'ko') ? ' aria-current="true"' : ''}>${lang.toUpperCase()}</a>`).join('<span aria-hidden="true">/</span>');
  return `<header class="site-header">
  <div class="header-inner">
    ${brand}
    <nav class="desktop-nav" aria-label="${t('주 메뉴','Main navigation')}">${menu}</nav>
    <div class="header-actions">
      <div class="languages" role="group" aria-label="${t('언어 선택','Language')}">${languages}</div>
      <a class="lounge" href="${lounge}">${t('게임 라운지','Community')} <span aria-hidden="true">↗</span></a>
      <details class="mobile-nav">
        <summary aria-label="${t('메뉴','Menu')}"><span></span></summary>
        <nav aria-label="${t('주 메뉴','Main navigation')}">${menu}<a href="${lounge}">${t('게임 라운지','Community')} ↗</a></nav>
      </details>
    </div>
  </div>
</header>
${main}
<footer id="contact">
  <div class="content-wrap footer-inner">
    <div>${brand}<p>${t('꿈모아(DreamMoa) · 대표 오영진','DreamMoa · Oh Young-jin, Founder')}<br>© 2026 FutureSoul.Games</p></div>
    <div class="footer-links">
      <a href="${url('studio')}">${t('회사 소개','Studio')}</a>
      <a href="${url('news')}">${t('소식','News')}</a>
      <a href="${url('contact')}">${t('문의','Contact')}</a>
      <a href="${lounge}">${t('공식 라운지','Community')}</a>
      <a href="${en ? '/en/privacy/' : '/privacy.html'}">${t('개인정보처리방침','Privacy policy')}</a>
      <a href="mailto:${email}">${email}</a>
    </div>
  </div>
</footer>`;
}
