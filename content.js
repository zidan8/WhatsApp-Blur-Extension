const DEFAULTS = { master: true, text: true, inputBox: false, name: true, media: true, hover: true, intensity: 6 };

function applySettings(raw) {
  const s = { ...DEFAULTS, ...raw };
  const root = document.documentElement;
  if (!root) return;

  root.style.setProperty('--wa-blur-size', `${s.intensity}px`);
  root.style.setProperty('--wa-media-blur-size', `${s.intensity * 2}px`);

  root.classList.toggle('wa-blur-master', s.master);
  root.classList.toggle('wa-blur-text', s.master && s.text);
  root.classList.toggle('wa-blur-input', s.master && s.inputBox);
  root.classList.toggle('wa-blur-name', s.master && s.name);
  root.classList.toggle('wa-blur-media', s.master && s.media);
  root.classList.toggle('wa-unblur-hover', s.hover);
}

chrome.storage.local.get(Object.keys(DEFAULTS), applySettings);
chrome.storage.onChanged.addListener(() => {
  chrome.storage.local.get(Object.keys(DEFAULTS), applySettings);
});
