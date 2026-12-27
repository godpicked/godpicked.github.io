{
const $ = id => document.getElementById(id);
const plain = s => s.toLowerCase().replace(/[’‘']/g, "");
const q = $("find"), box = $("hits");
let all = null;
const load = () => all ??= fetch("find.json?v=" + document.body.dataset.v).then(r => r.ok ? r.json() : Promise.reject(r.status));

// search everything, from any page: names first, then descriptions
async function look() {
  const typed = plain(q.value).trim();
  if (!typed) { box.hidden = true; return; }
  let list;
  try { list = await load(); } catch { all = null; box.replaceChildren(note("Search didn’t load. Check your connection and try again.")); box.hidden = false; return; }
  if (plain(q.value).trim() !== typed) return;
  const words = typed.split(/\s+/);
  const hits = [];
  for (const e of list) {
    const name = plain(e[0]), rest = name + " " + plain(e[1] + " " + e[3]);
    if (!words.every(w => rest.includes(w))) continue;
    hits.push([name === typed ? 0 : name.startsWith(typed) ? 1 : words.every(w => name.includes(w)) ? 2 : 3, e]);
  }
  hits.sort((a, b) => a[0] - b[0]);
  box.replaceChildren(...hits.slice(0, 12).map(([, [name, kind, url]]) => {
    const li = document.createElement("li"), a = document.createElement("a"), s = document.createElement("small");
    a.href = url; a.textContent = name; s.textContent = kind; a.append(s); li.append(a);
    return li;
  }), ...(hits.length ? [] : [note("Nothing matches that. Try a shorter word.")]), ...(hits.length > 12 ? [note("And " + (hits.length - 12) + " more. Add a word to narrow it down.")] : []));
  box.hidden = false;
}
function note(t) { const li = document.createElement("li"), p = document.createElement("p"); p.textContent = t; li.append(p); return li; }
q.addEventListener("input", look);
q.addEventListener("focus", () => { load().catch(() => { all = null; }); if (q.value) look(); });
$("look").addEventListener("submit", async e => { e.preventDefault(); await look(); box.querySelector("a")?.click(); });
box.addEventListener("click", e => { if (e.target.closest("a")) box.hidden = true; });
document.addEventListener("click", e => { if (!e.target.closest(".find")) box.hidden = true; });
$("look").addEventListener("keydown", e => {
  if (e.key === "Escape") { box.hidden = true; q.focus(); box.hidden = true; }
  if (e.key !== "ArrowDown" && e.key !== "ArrowUp" || box.hidden) return;
  const a = [q, ...box.querySelectorAll("a")], i = a.indexOf(document.activeElement);
  e.preventDefault();
  a[Math.max(0, Math.min(a.length - 1, i + (e.key === "ArrowDown" ? 1 : -1)))].focus();
});

// buttons that show only some of a page. Each group of buttons looks at one data- attribute
const picks = [...document.querySelectorAll(".pick")];
function sift() {
  const want = picks.map(p => [p.dataset.by, p.querySelector("[aria-pressed=true]").dataset.is]);
  for (const li of document.querySelectorAll("[data-sift]")) li.hidden = want.some(([by, is]) => is && li.dataset[by] !== is);
  for (const s of document.querySelectorAll("section[data-group]")) s.hidden = !s.querySelector("[data-sift]:not([hidden])");
}
for (const p of picks) p.addEventListener("click", e => {
  const b = e.target.closest("button");
  if (!b) return;
  for (const o of p.querySelectorAll("button")) o.setAttribute("aria-pressed", o === b);
  sift();
});
document.querySelector(".tabs [aria-current]")?.scrollIntoView({block: "nearest", inline: "center"});
if (location.hash.length > 1) $(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
}
