const DEFAULTS = { master: true, text: true, inputBox: false, name: true, media: true, hover: true, intensity: 6 };
const subToggles = ['text', 'inputBox', 'name', 'media', 'hover'];

function render(data) {
  const state = { ...DEFAULTS, ...data };
  document.getElementById('master').checked = state.master;

  subToggles.forEach((key) => {
    const el = document.getElementById(key);
    el.checked = state[key];
    el.disabled = !state.master;
    el.closest('.sub-option').classList.toggle('disabled', !state.master);
  });

  const slider = document.getElementById('intensity');
  slider.value = state.intensity;
  slider.disabled = !state.master;
  slider.closest('.sub-option').classList.toggle('disabled', !state.master);
  document.getElementById('intensity-val').textContent = `${state.intensity}px`;
}

chrome.storage.local.get(Object.keys(DEFAULTS), render);
chrome.storage.onChanged.addListener(() => {
  chrome.storage.local.get(Object.keys(DEFAULTS), render);
});

document.getElementById('master').addEventListener('change', (e) => {
  chrome.storage.local.set({ master: e.target.checked });
});

subToggles.forEach((key) => {
  document.getElementById(key).addEventListener('change', (e) => {
    chrome.storage.local.set({ [key]: e.target.checked });
  });
});

document.getElementById('intensity').addEventListener('input', (e) => {
  const val = Number(e.target.value);
  document.getElementById('intensity-val').textContent = `${val}px`;
  chrome.storage.local.set({ intensity: val });
});

document.getElementById('resetBtn').addEventListener('click', () => {
  chrome.storage.local.set(DEFAULTS);
});
