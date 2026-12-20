const form = document.getElementById("letterForm");
const trigger = document.getElementById("openLetter");
const statusText = document.getElementById("status");
const send = document.getElementById("send");
let db;
trigger.addEventListener("click", () => {
  form.hidden = false;
  trigger.hidden = true;
  trigger.setAttribute("aria-expanded", "true");
  document.getElementById("sender").focus();
});
form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const sender = document.getElementById("sender").value.trim();
  const message = document.getElementById("message").value.trim();
  if (!sender || !message) { statusText.textContent = "Please write your name and your letter."; return; }
  send.disabled = true;
  statusText.textContent = "Sending your owl...";
  try {
    db ??= window.ghadaClient();
    if (!db) { statusText.textContent = "The owl post is not connected yet. Set up Ghada's database first."; return; }
    const { error } = await db.from("ghada_letters").insert({sender,message});
    if (error) throw error;
    form.reset();
    statusText.textContent = "Your letter has been sent! ✦";
  } catch (error) {
    console.error(error);
    statusText.textContent = "The owl could not deliver your letter. Please try again.";
  } finally { send.disabled = false; }
});
