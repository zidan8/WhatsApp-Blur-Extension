let isToggling = false;

function updateBadge(isOn) {
  chrome.action.setBadgeText({ text: isOn ? 'ON' : 'OFF' });
  chrome.action.setBadgeBackgroundColor({ color: isOn ? '#00a884' : '#667781' });
}

chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.get(['master'], (data) => {
    updateBadge(data.master !== false);
  });
});

chrome.storage.onChanged.addListener((changes) => {
  if (changes.master) {
    updateBadge(changes.master.newValue !== false);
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
