const login = document.getElementById("login");
const inbox = document.getElementById("inbox");
const statusText = document.getElementById("status");
const letters = document.getElementById("letters");
const count = document.getElementById("count");
const loginButton = document.getElementById("loginButton");
const refresh = document.getElementById("refresh");
const more = document.getElementById("more");
const pageSize = 50;
let db, offset = 0, requestId = 0;
function showLogin() {
  requestId++;
  login.hidden = false;
  inbox.hidden = true;
  letters.replaceChildren();
  count.textContent = "";
  more.hidden = true;
}
function showInbox() { login.hidden = true; inbox.hidden = false; }
function makeLetter(letter) {
  const detail = document.createElement("details");
  detail.className = "letter";
  const title = document.createElement("summary");
  title.textContent = "From " + letter.sender;
  const msg = document.createElement("p"); msg.className = "message"; msg.dir = "auto"; msg.textContent = letter.message;
  const date = document.createElement("time"); date.dateTime = letter.created_at; date.textContent = new Date(letter.created_at).toLocaleString();
  detail.append(title,msg,date);
  return detail;
}
async function loadLetters(append = false) {
  const current = ++requestId;
  refresh.disabled = true; more.disabled = true;
  statusText.textContent = "Checking the owl post...";
  if (!append) { offset = 0; letters.replaceChildren(); }
  try {
    const start = offset;
    const {data,error,count:total} = await db.from("ghada_letters")
      .select("id,sender,message,created_at", {count:"exact"})
      .order("created_at",{ascending:false}).order("id",{ascending:false})
      .range(start,start+pageSize-1);
    if (current !== requestId || inbox.hidden) return;
    if (error) throw error;
    for (const letter of data) letters.append(makeLetter(letter));
    offset = start + data.length;
    count.textContent = total === 1 ? "1 letter delivered" : total + " letters delivered";
    more.hidden = offset >= total;
    statusText.textContent = total === 0 ? "No letters yet, or this account has not been allowed to read them." : "";
  } catch(error) {
    if (current === requestId) { console.error(error); statusText.textContent = "Unable to load letters. Please refresh."; }
  } finally { if (current === requestId) { refresh.disabled = false; more.disabled = false; } }
}
login.addEventListener("submit",async event => {
  event.preventDefault();
  loginButton.disabled = true;
  statusText.textContent = "Unlocking...";
  try {
    db ??= window.ghadaClient();
    if (!db) { statusText.textContent = "Ghada's database is not connected yet."; return; }
    const {error} = await db.auth.signInWithPassword({email:document.getElementById("email").value.trim(),password:document.getElementById("password").value});
    if (error) throw error;
    login.reset();
    showInbox(); await loadLetters();
  } catch(error) { console.error(error); statusText.textContent = "Unable to sign in. Please check your credentials."; }
  finally { loginButton.disabled = false; }
});
refresh.addEventListener("click",() => loadLetters());
more.addEventListener("click",() => loadLetters(true));
document.getElementById("logout").addEventListener("click",async () => {
  showLogin(); statusText.textContent = "";
  try {
    const {error} = await db.auth.signOut();
    if (error) throw error;
  } catch(error) { console.error(error); statusText.textContent = "Sign-out failed. Please try signing in and out again."; }
});
(async () => {
  try {
    db = window.ghadaClient();
    if (!db) return;
    db.auth.onAuthStateChange(event => { if (event === "SIGNED_OUT") showLogin(); });
    const {data,error} = await db.auth.getSession();
    if (error) throw error;
    if (data.session) { showInbox(); await loadLetters(); }
  } catch(error) { console.error(error); statusText.textContent = "Unable to connect. Please refresh."; }
})();
