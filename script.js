const timestampEl = document.getElementById("timestamp");
const pingBtn = document.getElementById("ping-btn");
const pingMsg = document.getElementById("ping-msg");

function updateTime() {
  const now = new Date();
  timestampEl.textContent = now.toLocaleTimeString();
}

updateTime();

pingBtn.addEventListener("click", () => {
  updateTime();
  pingMsg.textContent = "Site is responding smoothly and serving the latest build.";
});
