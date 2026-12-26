{
const $ = id => document.getElementById(id);
const GODS = {orrumak: "Rumble", shrezzo: "Shred", oonwick: "Wick", gubbintock: "Tock", mirrowen: "Mira"};

$("nav").innerHTML = TOPICS.map(([id, god, , c, name]) =>
  `<a href="#${id}" style="--c:${c}"><img src="img/${god}.webp" width="256" height="256" alt="">${name}</a>`).join("");
$("answers").innerHTML = TOPICS.map(([id, god, line, c, name, list]) =>
  `<section class="topic" id="${id}" style="--c:${c}"><div><h2>${name}</h2><figure><img src="img/${god}.webp" width="256" height="256" alt=""><figcaption>“${line}”<br>${GODS[god]}</figcaption></figure></div>
  <div>${list.map(([q, a]) => `<details><summary>${q}</summary><div>${a}</div></details>`).join("")}</div></section>`).join("");

// search: every word has to be in the topic name, question or answer
const plain = s => s.toLowerCase().replace(/[’‘]/g, "'").replace(/[“”]/g, '"');
const ALSO = {lag: "slow or choppy", laggy: "slow or choppy", fps: "slow or choppy", stutter: "slow or choppy", freeze: "crash", gamepad: "controller", keys: "controls", keybinds: "controls", coop: "playing with friends", "co-op": "playing with friends", multiplayer: "playing with friends", revive: "is down", launch: "won't open", merge: "fuse", combine: "fuse", fusion: "fuse", fusions: "fuse", altar: "horned table", minigame: "horned table", levels: "maps", stages: "maps"};
function search() {
  const typed = plain($("q").value).trim();
  const words = typed.split(/\s+/).filter(Boolean);
  let hits = 0;
  for (const sec of document.querySelectorAll(".topic")) {
    let here = 0;
    const head = plain(sec.querySelector("h2").textContent);
    for (const d of sec.querySelectorAll("details")) {
      const t = head + " " + plain(d.textContent);
      const ok = words.every(w => t.includes(w) || (ALSO[w] && t.includes(ALSO[w])));
      d.hidden = !ok;
      if (ok) here++;
    }
    sec.hidden = !here;
    hits += here;
  }
  const open = words.length > 0 && hits <= 3;
  for (const d of document.querySelectorAll("details")) d.open = open && !d.hidden;
  $("nav").hidden = words.length > 0;
  $("none").hidden = hits > 0;
}
$("q").addEventListener("input", search);
$("find").addEventListener("submit", e => {
  e.preventDefault();
  $("q").blur();
  ($("none").hidden ? $("answers") : $("none")).scrollIntoView();
});

// the message
const said = t => { $("said").textContent = t; };
const subject = () => "Godpicked: " + $("kind").value;
const body = () => $("what").value.trim() + "\n\nGame version: " + ($("ver").value.trim() || "not sure") + "\nPC: " + ($("pc").value.trim() || "not sure");
const LOG_MAX = 20000;      // the end of a log is where the crash is
async function log() {
  const f = $("log").files[0];
  if (!f) return "";
  const t = await f.slice(-LOG_MAX).text();
  return "\n\n" + f.name + (f.size > LOG_MAX ? " (the last part)" : "") + ":\n" + t;
}
const mailto = document.createElement("a");
mailto.href = "mailto:" + SUPPORT_EMAIL;
mailto.textContent = SUPPORT_EMAIL;
$("addr").append("You can also write to ", mailto, ".");

$("mail").addEventListener("submit", async e => {
  e.preventDefault();
  if ($("send").disabled) return;
  $("send").disabled = true;
  said("Sending...");
  const stop = new AbortController();
  const timer = setTimeout(() => stop.abort(), 20000);
  try {
    const r = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {"Content-Type": "application/json", Accept: "application/json"},
      body: JSON.stringify({access_key: SEND_KEY, subject: subject(), from_name: "Godpicked support", email: $("from").value.trim(), message: body() + await log()}),
      signal: stop.signal,
    });
    const back = await r.json().catch(() => ({}));
    if (!r.ok || back.success === false) throw new Error(back.message || r.status);
    $("mail").reset();
    $("copy").hidden = true;
    said("Sent. Thank you! We’ll answer by email.");
  } catch (err) {
    console.warn("send failed:", err);
    $("copy").hidden = false;
    said("That didn’t go through. Try again in a moment, or copy the message and email it to " + SUPPORT_EMAIL + ". (" + (err.name === "AbortError" ? "timed out" : err.message) + ")");
  }
  clearTimeout(timer);
  $("send").disabled = false;
});
$("copy").addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(subject() + "\n\n" + body() + await log()); said("Copied. Paste it into an email to " + SUPPORT_EMAIL + "."); }
  catch { said("Your browser blocked copying. Select the text and copy it by hand."); }
});
for (const b of document.querySelectorAll("[data-copy]")) b.addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = "Copied"; setTimeout(() => { b.textContent = "Copy"; }, 2000); }
  catch { b.textContent = "Copy it by hand"; }
});
// links straight to a topic, now that the topics exist
if (location.hash.length > 1) $(location.hash.slice(1))?.scrollIntoView();
}
