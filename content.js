let locked = false;

// -------- CLICK ON SEND BUTTON --------
document.addEventListener("click", (e) => {
  const sendBtn = e.target.closest('[data-testid="tweetButtonInline"]');

  if (!sendBtn || locked) return;

  increment();
});

// -------- CTRL + ENTER --------
document.addEventListener("keydown", (e) => {
  if (!(e.ctrlKey && e.key === "Enter")) return;

  const composerOpen = document.querySelector(
    '[data-testid="tweetTextarea_0"]'
  );

  if (!composerOpen || locked) return;

  increment();
});

// -------- SHARED FUNCTION --------
function increment() {
  locked = true;
  chrome.runtime.sendMessage({ type: "INCREMENT_REPLY" });
  setTimeout(() => (locked = false), 1200);
}

// floating counter
const counterBox = document.createElement("div");
Object.assign(counterBox.style, {
  position: "fixed",
  bottom: "20px",
  right: "20px",
  background: "#1DA1F2",
  color: "white",
  padding: "8px 12px",
  borderRadius: "8px",
  zIndex: "999999",
  fontSize: "14px",
});

counterBox.innerText = "Replies: 0";
document.body.appendChild(counterBox);

const resetBtn = document.createElement("button");
resetBtn.innerText = "Reset";
Object.assign(resetBtn.style, {
  position: "fixed",
  bottom: "60px",
  right: "20px",
  background: "#ff4d4d",
  color: "white",
  border: "none",
  borderRadius: "8px",
  padding: "6px 10px",
  cursor: "pointer",
  zIndex: "999999",
  fontSize: "12px",
});

document.body.appendChild(resetBtn);

resetBtn.onclick = () => {
  chrome.runtime.sendMessage({ type: "RESET_REPLY_COUNT" });
};

chrome.storage.local.get(["replyCount"], (res) => {
  counterBox.innerText = `Replies: ${res.replyCount || 0}`;
});

chrome.runtime.onMessage.addListener((msg) => {
  if (msg.type === "UPDATE_UI") {
    counterBox.innerText = `Replies: ${msg.count}`;
  }
});
