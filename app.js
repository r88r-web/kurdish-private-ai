const $ = (id) => document.getElementById(id);
const messagesEl = $("messages"), welcomeEl = $("welcome"), input = $("messageInput"), form = $("chatForm"), sendBtn = $("sendBtn");
let history = [], busy = false;

function renderMessage(role, content) {
  welcomeEl.style.display = "none";
  const row = document.createElement("div"); row.className = `message ${role}`;
  const avatar = document.createElement("div"); avatar.className = "avatar"; avatar.textContent = role === "user" ? "تۆ" : "K";
  const bubble = document.createElement("div"); bubble.className = "bubble"; bubble.textContent = content;
  row.append(avatar, bubble); messagesEl.appendChild(row); row.scrollIntoView({ block: "end", behavior: "smooth" }); return bubble;
}
function newChat() { history = []; messagesEl.replaceChildren(); welcomeEl.style.display = ""; input.value = ""; input.focus(); }
$("newChat").addEventListener("click", newChat);
$("menuBtn").addEventListener("click", () => $("sidebar").classList.toggle("open"));
document.querySelectorAll(".suggestion").forEach(btn => btn.addEventListener("click", () => { input.value = btn.dataset.prompt; input.focus(); }));
$("ageCheck").addEventListener("change", e => $("enterBtn").disabled = !e.target.checked);
$("enterBtn").addEventListener("click", () => { if (!$("ageCheck").checked) return; sessionStorage.setItem("kpa_age_confirmed", "yes"); $("ageOverlay").classList.add("hidden"); });
if (sessionStorage.getItem("kpa_age_confirmed") === "yes") $("ageOverlay").classList.add("hidden");
input.addEventListener("input", () => { input.style.height = "auto"; input.style.height = Math.min(input.scrollHeight, 140) + "px"; });

async function sendMessage(text) {
  const clean = text.trim(); if (!clean || busy) return;
  busy = true; sendBtn.disabled = true; renderMessage("user", clean); history.push({ role: "user", content: clean });
  input.value = ""; input.style.height = "auto";
  const pending = renderMessage("assistant", "تکایە چاوەڕێ بکە..."); pending.classList.add("typing");
  try {
    const response = await fetch("/.netlify/functions/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: history }) });
    const data = await response.json(); if (!response.ok) throw new Error(data.error || "هەڵەیەک ڕوویدا");
    pending.classList.remove("typing"); pending.textContent = data.reply; history.push({ role: "assistant", content: data.reply });
  } catch (err) { pending.classList.remove("typing"); pending.textContent = `ببورە، ${err.message}`; }
  finally { busy = false; sendBtn.disabled = false; input.focus(); }
}
form.addEventListener("submit", e => { e.preventDefault(); sendMessage(input.value); });
