// The owner's list. The key comes in once after the # (which browsers never send anywhere) and stays on this device.
// Everything in a report was typed by a stranger: it is only ever put on the page as plain text.
const HOW_BAD = ["Game-breaking", "Major", "Minor", "Looks or sounds wrong"], STATES = { new: "New", doing: "Working on it", fixed: "Fixed" };
const el = (id) => document.getElementById(id);
const PARTS = Object.fromEntries([...el("part").options].filter((o) => o.value !== "*").map((o) => [o.value, o.textContent]));
const make = (tag, text, cls) => { const n = document.createElement(tag); if (text !== undefined) n.textContent = text; if (cls) n.className = cls; return n; };
const given = location.hash.match(/key=([0-9a-f]{64})/);
if (given) { localStorage.setItem("ashbell-reports", given[1]); history.replaceState(null, "", location.pathname); }
const key = localStorage.getItem("ashbell-reports");
let at = "", bugs = [];
async function ask(method, path, body) {
  const r = await fetch(at + path, { method, cache: "no-store", headers: { authorization: "Bearer " + key, "content-type": "application/json" }, body: body ? JSON.stringify(body) : undefined });
  const a = await r.json();
  if (!r.ok) throw new Error(a.msg);
  return a;
}
function choose(options, now, name, then) {
  const s = make("select"); s.setAttribute("aria-label", name);
  for (const [v, t] of options) { const o = make("option", t); o.value = v; o.selected = String(v) === String(now); s.append(o); }
  s.addEventListener("change", () => then(s.value));
  return s;
}
async function change(b, what) {
  try { await ask("PUT", "/bugs/" + b.id, what); Object.assign(b, what); show(); } catch (e) { el("top").textContent = e.message; }
}
function show() {
  const open = bugs.filter((b) => b.state !== "fixed");
  el("top").textContent = open.length ? HOW_BAD.map((h, i) => [open.filter((b) => b.bad === i).length, h.toLowerCase()]).filter(([n]) => n).map(([n, h]) => `${n} ${h}`).join(", ") : "Nothing open.";
  const list = el("list"); list.replaceChildren();
  const seen = bugs.filter((b) => (el("part").value === "*" || b.part === el("part").value) && (el("state").value === "*" || (b.state === "fixed") === (el("state").value === "fixed")));
  HOW_BAD.forEach((h, i) => {
    const mine = seen.filter((b) => b.bad === i).sort((a, b) => a.part.localeCompare(b.part) || b.made - a.made);
    if (!mine.length) return;
    list.append(make("h2", `${h} (${mine.length})`));
    for (const b of mine) {
      const c = make("article", undefined, "bugrep b" + i);
      c.append(make("h3", b.title), make("p", `${PARTS[b.part] || b.part}. Report ${b.id}, ${new Date(b.made * 1000).toLocaleString()}. ${b.version}, ${b.device}.${b.raised ? " Moved up: it mentions a crash or a lost save." : ""}`, "when"), make("p", b.what));
      if (b.steps) c.append(make("p", "Before that: " + b.steps));
      const row = make("div", undefined, "row"), bin = make("button", "Delete");
      bin.addEventListener("click", async () => { if (confirm(`Delete report ${b.id} for good?`)) try { await ask("DELETE", "/bugs/" + b.id); bugs = bugs.filter((x) => x !== b); show(); } catch (e) { el("top").textContent = e.message; } });
      row.append(choose(Object.entries(STATES), b.state, "State", (v) => change(b, { state: v })), choose(HOW_BAD.map((h, i) => [i, h]), b.bad, "How bad", (v) => change(b, { bad: Number(v) })), choose(Object.entries(PARTS), b.part, "About", (v) => change(b, { part: v })), bin);
      c.append(row); list.append(c);
    }
  });
  if (!seen.length) list.append(make("p", "Nothing here."));
}
// ------------------------------------------------------------------ reports about players
const WHY = { words: "Foul or hateful words", voice: "Something said out loud", cheating: "Cheating", wrecking: "Wrecking what others built", scam: "Cheated somebody in a trade", other: "Something else" };
const LOOKED = { new: "New", looking: "Looking into it", settled: "Settled" }, HOW_LONG = [["warn", "Warn them"], [1, "Ban for a day"], [7, "Ban for a week"], [30, "Ban for a month"], [0, "Ban for good"]];
let tells = [], barred = [];
const day = (s) => new Date(s * 1000).toLocaleString();
async function decide(path, method, body, then) {
  try { const a = await ask(method, path, body); if (then) then(a); ({ tells, barred } = await ask("GET", "/tells")); people(); } catch (e) { el("ptop").textContent = e.message; }
}
function people() {
  const open = tells.filter((t) => t.state !== "settled"), list = el("plist"); list.replaceChildren();
  el("ptop").textContent = open.length ? `${open.length} waiting for you.` : tells.length ? "Everything is settled." : "Nobody has been reported.";
  for (const t of [...tells].sort((a, b) => (a.state === "settled") - (b.state === "settled") || b.made - a.made)) {
    if (t.state === "settled" && !el("pold").checked) continue;
    const c = make("article", undefined, "bugrep b" + (t.state === "settled" ? 3 : 1)), before = tells.filter((x) => x.badge === t.badge && x.id !== t.id).length;
    c.append(make("h3", `${t.name}: ${WHY[t.why] || t.why}`), make("p", `Reported by ${t.by_name || "somebody"}, ${day(t.made)}${t.world ? ", in " + t.world : ""}.${before ? ` ${before} other report${before > 1 ? "s" : ""} about them.` : ""}`, "when"));
    if (t.what) c.append(make("p", t.what));
    if (t.lines.length) { c.append(make("p", "What they wrote:", "when")); const q = make("blockquote"); for (const l of t.lines) q.append(make("p", l.t)); c.append(q); }
    const note = make("input"); note.value = t.note || ""; note.placeholder = "A note to yourself"; note.maxLength = 300; note.setAttribute("aria-label", "A note to yourself");
    note.addEventListener("change", () => decide("/tells/" + t.id, "PUT", { note: note.value }));
    const words = make("input"); words.placeholder = "What to tell them (they will see this)"; words.maxLength = 200; words.setAttribute("aria-label", "What to tell them");
    const how = choose([["", "Decide..."], ...HOW_LONG], "", "Decide", async (v) => {
      if (v === "") return;
      const kind = v === "warn" ? "warn" : "ban", said = HOW_LONG.find(([x]) => String(x) === v)[1].toLowerCase();
      if (!confirm(`${t.name}: ${said}?`)) { how.value = ""; return; }
      await decide("/barred", "POST", { badge: t.badge, name: t.name, kind, days: kind === "warn" ? 30 : Number(v), words: words.value });
      decide("/tells/" + t.id, "PUT", { state: "settled" });
    });
    const row = make("div", undefined, "row"), bin = make("button", "Delete");
    bin.addEventListener("click", () => { if (confirm("Delete this report for good?")) decide("/tells/" + t.id, "DELETE"); });
    row.append(choose(Object.entries(LOOKED), t.state, "State", (v) => decide("/tells/" + t.id, "PUT", { state: v })), words, how, note, bin);
    c.append(row); list.append(c);
  }
  const out = el("barred"); out.replaceChildren();
  for (const b of barred) {
    const li = make("li", `${b.name || b.badge}: ${b.kind === "ban" ? "banned" : "warned"} ${b.until ? "until " + day(b.until) : "for good"}. ${b.words || ""} `), lift = make("button", "Take it back");
    lift.addEventListener("click", () => decide("/barred/" + encodeURIComponent(b.badge), "DELETE"));
    li.append(lift); out.append(li);
  }
  if (!barred.length) out.append(make("li", "Nobody."));
}
el("pold").addEventListener("change", people);
(async () => {
  if (!key) { el("top").textContent = "This page needs your private link."; return; }
  try {
    at = (await (await fetch("cloud.json", { cache: "no-store" })).json()).saves;
    bugs = (await ask("GET", "/bugs")).bugs;
    ask("GET", "/tells").then((a) => { ({ tells, barred } = a); people(); }).catch((e) => { el("ptop").textContent = e.message; });
    el("filter").hidden = false;
    for (const f of ["part", "state"]) el(f).addEventListener("change", show);
    show();
  } catch (e) { el("top").textContent = e instanceof TypeError || e instanceof SyntaxError ? "Can't reach the reports just now." : e.message; }
})();
