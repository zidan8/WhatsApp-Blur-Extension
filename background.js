let isToggling = false;

function drawDynamicIcon(isOn) {
  const size = 128;
  const canvas = new OffscreenCanvas(size, size);
  const ctx = canvas.getContext('2d');

  // 1. Warna gradasi: Hijau saat ON, Abu-abu saat OFF
  const grad = ctx.createLinearGradient(0, 0, size, size);
  if (isOn) {
    grad.addColorStop(0, '#00d29d');
    grad.addColorStop(1, '#008069');
  } else {
    grad.addColorStop(0, '#8696a0');
    grad.addColorStop(1, '#54656f');
  }

  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.roundRect(4, 4, 120, 120, 28);
  ctx.fill();

  // 2. Gelembung chat putih
  ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
  ctx.beginPath();
  ctx.arc(64, 62, 36, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(36, 82);
  ctx.lineTo(28, 98);
  ctx.lineTo(48, 90);
  ctx.closePath();
  ctx.fill();

  // 3. Ikon mata privasi
  ctx.strokeStyle = isOn ? '#008069' : '#54656f';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(64, 58, 16, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();

  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.moveTo(64, 74); ctx.lineTo(64, 81);
  ctx.moveTo(52, 70); ctx.lineTo(48, 76);
  ctx.moveTo(76, 70); ctx.lineTo(80, 76);
  ctx.stroke();

  // Terapkan gambar dinamis ke ikon toolbar Chrome
  const imageData = ctx.getImageData(0, 0, size, size);
  chrome.action.setIcon({ imageData: { 128: imageData } });
}

function updateExtensionState(isOn) {
  drawDynamicIcon(isOn);
  // Kosongkan teks badge agar hanya warna ikon yang berubah
  chrome.action.setBadgeText({ text: '' });
}

chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.get(['master'], (data) => {
    updateExtensionState(data.master !== false);
  });
});

chrome.runtime.onStartup.addListener(() => {
  chrome.storage.local.get(['master'], (data) => {
    updateExtensionState(data.master !== false);
  });
});

chrome.storage.onChanged.addListener((changes) => {
  if (changes.master) {
    updateExtensionState(changes.master.newValue !== false);
  }
});

chrome.commands.onCommand.addListener((command) => {
  if (command !== 'toggle-blur' || isToggling) return;
  isToggling = true;
  chrome.storage.local.get(['master'], (data) => {
    const nextState = !(data.master !== false);
    chrome.storage.local.set({ master: nextState }, () => {
      isToggling = false;
    });
  });
});
