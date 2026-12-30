chrome.commands.onCommand.addListener((command) => {
  if (command === 'toggle-blur') {
    chrome.storage.local.get(['master'], (data) => {
      const current = data.master !== undefined ? data.master : true;
      chrome.storage.local.set({ master: !current });
    });
  }
});
