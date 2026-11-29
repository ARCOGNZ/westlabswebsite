(() => {
  'use strict';
  const dialog = document.querySelector('.video-preview-dialog');
  if (dialog && typeof dialog.showModal === 'function') {
    const frameSlot = dialog.querySelector('[data-video-slot]');
    const title = dialog.querySelector('h2');
    const fallback = dialog.querySelector('[data-watch-on-youtube]');
    let opener;
    document.addEventListener('click', event => {
      const trigger = event.target.closest('a[data-youtube-id]');
      if (!trigger || event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const id = trigger.dataset.youtubeId;
      if (!/^[A-Za-z0-9_-]{11}$/.test(id)) return;
      event.preventDefault();
      opener = trigger;
      title.textContent = trigger.dataset.videoTitle;
      fallback.href = trigger.href;
      const frame = document.createElement('iframe');
      frame.className = 'video-preview-frame';
      frame.title = trigger.dataset.videoTitle;
      frame.allow = 'encrypted-media; picture-in-picture; fullscreen';
      frame.allowFullscreen = true;
      frame.referrerPolicy = 'strict-origin-when-cross-origin';
      const url = new URL('https://www.youtube-nocookie.com/embed/' + id);
      url.searchParams.set('playsinline', '1');
      if (trigger.dataset.start) url.searchParams.set('start', trigger.dataset.start);
      frame.src = url.href;
      frameSlot.replaceChildren(frame);
      dialog.showModal();
    });
    dialog.addEventListener('close', () => {
      frameSlot.replaceChildren();
      if (opener) opener.focus();
    });
  }

  const stage = document.querySelector('.hero-native-video');
  const toggle = document.querySelector('.hero-video-pause');
  if (!stage || !stage.dataset.src || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const video = stage.querySelector('video');
  video.muted = true;
  video.defaultMuted = true;
  video.src = stage.dataset.src;
  video.addEventListener('playing', () => {
    stage.classList.add('is-playing');
    if (toggle) toggle.hidden = false;
    if (toggle) toggle.textContent = 'Pause background video';
  });
  video.addEventListener('error', () => {
    stage.classList.remove('is-playing');
    if (toggle) toggle.hidden = true;
  });
  toggle?.addEventListener('click', () => {
    if (video.paused) {
      video.play().catch(() => stage.classList.remove('is-playing'));
    } else {
      video.pause();
      if (toggle) toggle.textContent = 'Play background video';
      stage.classList.remove('is-playing');
    }
  });
  video.play().catch(() => stage.classList.remove('is-playing'));
})();