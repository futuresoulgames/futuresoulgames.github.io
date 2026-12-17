// Ordinary links remain usable when JavaScript is disabled.
const english = document.documentElement.lang === 'en';

for (const link of document.querySelectorAll('[data-fullscreen]')) {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !window.HTMLDialogElement) return;
    event.preventDefault();
    const dialog = document.createElement('dialog');
    const bar = document.createElement('div');
    const caption = document.createElement('p');
    const close = document.createElement('button');
    const image = document.createElement('img');
    const group = link.closest('.screens, .art-grid, .workspace');
    const links = Array.from((group || link.parentNode).querySelectorAll('[data-fullscreen]'));
    let index = links.indexOf(link);
    function show(offset) {
      index = (index + offset + links.length) % links.length;
      const next = links[index];
      caption.textContent = next.closest('figure').querySelector('figcaption').textContent;
      dialog.setAttribute('aria-label', caption.textContent);
      image.src = next.href;
      image.alt = next.querySelector('img').alt;
    }
    caption.setAttribute('aria-live','polite');
    bar.append(caption);
    if (links.length > 1) {
      for (const [offset, icon, label] of [[-1,'←',english ? 'Previous image' : '이전 이미지'],[1,'→',english ? 'Next image' : '다음 이미지']]) {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = icon;
        button.setAttribute('aria-label',label);
        button.addEventListener('click',()=>show(offset));
        bar.append(button);
      }
      dialog.addEventListener('keydown',e => {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          e.preventDefault();
          show(e.key === 'ArrowLeft' ? -1 : 1);
        }
      });
    }
    show(0);
    close.type = 'button';
    close.textContent = english ? 'Close' : '닫기';
    close.autofocus = true;
    bar.className = 'viewer-top';
    bar.append(close);
    dialog.append(bar, image);
    document.body.append(dialog);
    close.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener('close', () => { dialog.remove(); link.focus({preventScroll:true}); }, {once:true});
    dialog.showModal();
  });
}

for (const slot of document.querySelectorAll('[data-video]')) {
  // Without an HTTP referrer the embedded player can fail. Keep the direct link in offline previews.
  if (location.protocol === 'file:') continue;
  const link = slot.querySelector('[data-play]');
  const source = new URL(link.href);
  const id = source.hostname === 'youtu.be' ? source.pathname.slice(1) : source.searchParams.get('v');
  if (!id || !/^[\w-]{11}$/.test(id)) continue;
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const frame = document.createElement('iframe');
    frame.title = english ? 'Official gameplay video' : '공식 게임 플레이 영상';
    frame.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&playsinline=1';
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    slot.replaceChildren(frame);
    frame.focus();
  });
}
