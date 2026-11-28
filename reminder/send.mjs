// Sends CCNA Ranked notifications. Run hourly by .github/workflows/reminder.yml.
//  1. Study reminder: once a day at your chosen hour, only if you haven't studied yet.
//  2. Term of the day: every 5 hours from your chosen start time until 10 pm. The same term
//     is sent all day: the first send teaches it, the later ones check you remember it.
// The two are independent and switched on and off separately in the app.
import webpush from "web-push";
import fs from "node:fs";
import vm from "node:vm";

const { GIST_ID, GIST_TOKEN, VAPID_PRIVATE_KEY, GITHUB_REPOSITORY } = process.env;
const TEST = (process.env.TEST || "").trim();          // "study" or "term" when run by hand from the Actions tab
const FILE = "ccna-progress.json";

function fail(msg) { console.error(msg); process.exit(1); }
if (!GIST_ID || !GIST_TOKEN || !VAPID_PRIVATE_KEY) fail("Missing secret: GIST_ID, GIST_TOKEN and VAPID_PRIVATE_KEY are all required.");

const res = await fetch(`https://api.github.com/gists/${GIST_ID}`, {
  headers: { Authorization: `Bearer ${GIST_TOKEN}`, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" }
});
if (!res.ok) fail(`Gist read failed: HTTP ${res.status}`);
const gist = await res.json();
const file = gist.files && gist.files[FILE];
if (!file) fail(`No ${FILE} in that gist.`);
const db = JSON.parse(file.truncated ? await (await fetch(file.raw_url)).text() : file.content);
const p = db.push || {};
const subs = Object.values(p.subs || {});
if (!p.publicKey || !subs.length) { console.log("No devices subscribed yet. Turn notifications on in the app first."); process.exit(TEST ? 1 : 0); }

const tz = p.tz || "Australia/Sydney";
const parts = Object.fromEntries(new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", hourCycle: "h23" })
  .formatToParts(new Date()).map(x => [x.type, x.value]));
const hour = Number(parts.hour), today = `${parts.year}-${parts.month}-${parts.day}`;
const dayXP = k => Object.values((db.days || {})[k] || {}).reduce((a, b) => a + b, 0);

const [owner, repo] = (GITHUB_REPOSITORY || "/").split("/");
const site = owner && repo ? `https://${owner}.github.io/${repo}/` : "https://github.com";
webpush.setVapidDetails(site, p.publicKey, VAPID_PRIVATE_KEY);

async function sendAll(msg) {
  let sent = 0;
  for (const s of subs) {
    try { await webpush.sendNotification({ endpoint: s.endpoint, keys: s.keys }, JSON.stringify(msg), { TTL: 3600 }); sent++; }
    catch (e) { console.log(`Device ${s.dev || "?"}: failed with ${e.statusCode || ""} ${e.body || e.message}`); }
  }
  console.log(`"${msg.title}" sent to ${sent} of ${subs.length} device(s).`);
  return sent;
}
let anyFailed = false;

/* ---------- 1. study reminder ---------- */
if (TEST === "study" || (!TEST && p.on && hour === Number(p.hour) && dayXP(today) === 0)) {
  let streak = 0;
  const d = new Date(`${today}T12:00:00Z`);
  for (;;) { d.setUTCDate(d.getUTCDate() - 1); if (dayXP(d.toISOString().slice(0, 10)) > 0) streak++; else break; }
  const goal = (db.settings && db.settings.goal) || 50;
  const body = streak > 0 ? `🔥 ${streak}-day streak on the line. One lesson keeps it alive.` : `${goal} XP today gets you closer to Grand Champion. One lesson is all it takes.`;
  if (!(await sendAll({ title: TEST ? "CCNA Ranked · test" : "CCNA Ranked", body, url: site, tag: "ccna-daily" }))) anyFailed = true;
} else console.log("Study reminder: nothing to send this hour.");

/* ---------- 2. term of the day ---------- */
const tod = p.tod || {};
const start = Number(tod.start ?? 8), end = Number(tod.end ?? 22), slots = [];
for (let h = start; h <= end; h += 5) slots.push(h);
if (TEST === "term" || (!TEST && tod.on && slots.includes(hour))) {
  // load the app's own content and glossary
  const ctx = { window: {} };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(new URL("../content.js", import.meta.url), "utf8"), ctx);
  vm.runInContext(fs.readFileSync(new URL("../terms.js", import.meta.url), "utf8"), ctx);
  const C = ctx.window.CCNA, TERMS = (ctx.window.CCNA_TERMS || {}).list || [];

  // which skills are unlocked, using the same rule as the app
  const order = C.units.flatMap(u => u.skills);
  const crowns = id => ((db.skills || {})[id] || {}).c || 0;
  const unlocked = new Set();
  order.forEach((id, i) => { if (crowns(id) || (db.settings || {}).unlockAll || order.slice(0, i).every(crowns)) unlocked.add(id); });
  let pool = TERMS.filter(t => unlocked.has(t.sk));
  if (!pool.length) pool = TERMS.filter(t => t.sk === order[0]);
  const missed = pool.filter(t => (((db.q || {})["t:" + t.id] || {}).h || "").endsWith("0"));
  if (missed.length) pool = missed;
  pool.sort((a, b) => a.id.localeCompare(b.id));

  // the same term all day, a different one tomorrow
  let seed = 0; for (const ch of today) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
  const t = pool[seed % pool.length];
  const slot = TEST ? 0 : slots.indexOf(hour);
  const msg = slot === 0
    ? { title: `Term of the day: ${t.t}`, body: (t.x ? `${t.x}. ` : "") + t.s }
    : { title: `Term check: ${t.t}`, body: slot === slots.length - 1 ? "Last check today. Can you explain it in one sentence? Tap to see." : "Still remember what it means? Tap to check yourself." };
  if (TEST) msg.title += " (test)";
  if (!(await sendAll({ ...msg, url: `${site}#term=${t.id}`, tag: "ccna-term" }))) anyFailed = true;
} else console.log(`Term of the day: nothing to send this hour (${hour}:00 in ${tz}).`);

if (TEST && anyFailed) process.exit(1);
