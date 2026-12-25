{
const $ = id => document.getElementById(id);
const GODS = {orrumak: "Orrumak", shrezzo: "Shrezzo", oonwick: "Oonwick", gubbintock: "Gubbintock", mirrowen: "Mirrowen"};

$("nav").innerHTML = TOPICS.map(([id, god, , c, name]) =>
  `<a href="#${id}" style="--c:${c}"><img src="img/${god}.webp" width="256" height="256" alt="">${name}</a>`).join("");
$("answers").innerHTML = TOPICS.map(([id, god, line, c, name, list]) =>
  `<section class="topic" id="${id}" style="--c:${c}"><div><h2>${name}</h2><figure><img src="img/${god}.webp" width="256" height="256" alt=""><figcaption>“${line}”<br>${GODS[god]}</figcaption></figure></div>
  <div>${list.map(([q, a]) => `<details><summary>${q}</summary><div>${a}</div></details>`).join("")}</div></section>`).join("");

// search: every word has to be in the topic name, question or answer
const plain = s => s.toLowerCase().replace(/[’‘]/g, "'").replace(/[“”]/g, '"');
const ALSO = {lag: "slow or choppy", laggy: "slow or choppy", fps: "slow or choppy", stutter: "slow or choppy", freeze: "crash", gamepad: "controller", keys: "controls", keybinds: "controls", coop: "playing with friends", "co-op": "playing with friends", multiplayer: "playing with friends", revive: "is down", launch: "won't open"};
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
const body = () => $("what").value.trim() + "\n\nGame version: " + ($("ver").value.trim() || "not sure") + "\nPC: " + ($("pc").value.trim() || "not sure") + "\n";
const ready = () => $("mail").reportValidity();
async function copy(text, done) {
  try { await navigator.clipboard.writeText(text); said(done); }
  catch { said("Your browser blocked copying. Select the text and copy it by hand."); }
}
if (SUPPORT_EMAIL) {
  const a = document.createElement("a");
  a.href = "mailto:" + SUPPORT_EMAIL;
  a.textContent = SUPPORT_EMAIL;
  $("addr").append("Or write straight to ", a, ".");
} else {
  $("addr").textContent = "Our support email is being set up, so sending is switched off for now.";
  $("send").disabled = $("gmail").disabled = true;
}
$("mail").addEventListener("submit", e => {
  e.preventDefault();
  if (!SUPPORT_EMAIL) return;
  location.href = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject())}&body=${encodeURIComponent(body())}`;
  said("Your email app should open with the message. If nothing happened, use one of the other buttons.");
});
$("gmail").addEventListener("click", () => {
  if (ready()) window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(SUPPORT_EMAIL)}&su=${encodeURIComponent(subject())}&body=${encodeURIComponent(body())}`, "_blank", "noopener");
});
$("copy").addEventListener("click", () => {
  if (ready()) copy((SUPPORT_EMAIL ? "To: " + SUPPORT_EMAIL + "\n" : "") + "Subject: " + subject() + "\n\n" + body(), SUPPORT_EMAIL ? "Copied. Paste it into an email to " + SUPPORT_EMAIL + "." : "Copied.");
});
for (const b of document.querySelectorAll("[data-copy]")) b.addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = "Copied"; setTimeout(() => { b.textContent = "Copy"; }, 2000); }
  catch { b.textContent = "Copy it by hand"; }
});
// links straight to a topic, now that the topics exist
if (location.hash.length > 1) $(location.hash.slice(1))?.scrollIntoView();
}
