const toggles = ['text', 'name', 'media', 'hover'];
const masterEl = document.getElementById('master');
const intensityEl = document.getElementById('intensity');
const intensityVal = document.getElementById('intensity-val');

function updateUIState(isMasterOn) {
  document.querySelectorAll('.sub-option').forEach((row) => {
    row.classList.toggle('disabled', !isMasterOn);
  });
}

chrome.storage.local.get(['master', ...toggles, 'intensity'], (data) => {
  const isMasterOn = data.master !== undefined ? data.master : true;
  masterEl.checked = isMasterOn;

  toggles.forEach((key) => {
    document.getElementById(key).checked = data[key] !== undefined ? data[key] : true;
  });

  const savedIntensity = data.intensity || 6;
  intensityEl.value = savedIntensity;
  intensityVal.textContent = `${savedIntensity}px`;

  updateUIState(isMasterOn);
});

masterEl.addEventListener('change', (e) => {
  const isMasterOn = e.target.checked;
  updateUIState(isMasterOn);
  chrome.storage.local.set({ master: isMasterOn });
});

toggles.forEach((key) => {
  document.getElementById(key).addEventListener('change', (e) => {
    chrome.storage.local.set({ [key]: e.target.checked });
  });
});

intensityEl.addEventListener('input', (e) => {
  const val = e.target.value;
  intensityVal.textContent = `${val}px`;
  chrome.storage.local.set({ intensity: Number(val) });
});
