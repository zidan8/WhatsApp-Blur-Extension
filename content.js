const keys = ['master', 'text', 'name', 'media', 'hover', 'intensity'];

function applySettings(settings) {
  const root = document.documentElement;
  if (!root) return;

  const isMasterOn = settings.master !== false;
  const intensity = settings.intensity || 6;

  root.style.setProperty('--wa-blur-size', `${intensity}px`);
  root.style.setProperty('--wa-media-blur-size', `${intensity * 2}px`);

  root.classList.toggle('wa-blur-master', isMasterOn);
  root.classList.toggle('wa-blur-text', isMasterOn && settings.text !== false);
  root.classList.toggle('wa-blur-name', isMasterOn && settings.name !== false);
  root.classList.toggle('wa-blur-media', isMasterOn && settings.media !== false);
  root.classList.toggle('wa-unblur-hover', settings.hover !== false);
}

function sync() {
  chrome.storage.local.get(keys, applySettings);
}

sync();
chrome.storage.onChanged.addListener(sync);
