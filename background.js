let replyCount = 0;

chrome.storage.local.get(["replyCount"], (res) => {
  replyCount = res.replyCount || 0;
  updateBadge();
});

chrome.runtime.onMessage.addListener((msg) => {
  if (msg.type === "INCREMENT_REPLY") {
    replyCount++;
    chrome.storage.local.set({ replyCount });
    updateBadge();
    sendUIUpdate();
  }

  if (msg.type === "RESET_REPLY_COUNT") {
    replyCount = 0;
    chrome.storage.local.set({ replyCount });
    updateBadge();
    sendUIUpdate();
  }
});

function sendUIUpdate() {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (tabs[0]) {
      chrome.tabs.sendMessage(tabs[0].id, {
        type: "UPDATE_UI",
        count: replyCount,
      });
    }
  });
}

function updateBadge() {
  chrome.action.setBadgeText({
    text: replyCount.toString(),
  });

  chrome.action.setBadgeBackgroundColor({
    color: "#1DA1F2",
  });
}
