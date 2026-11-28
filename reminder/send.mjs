// Sends the CCNA Ranked daily reminder. Run by .github/workflows/reminder.yml.
// Reads your progress from the private gist, checks the time in your time zone,
// and pushes a notification to every device you turned reminders on for.
import webpush from "web-push";

const { GIST_ID, GIST_TOKEN, VAPID_PRIVATE_KEY, GITHUB_REPOSITORY } = process.env;
const FORCE = process.env.FORCE === "true";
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
const text = file.truncated ? await (await fetch(file.raw_url)).text() : file.content;
const db = JSON.parse(text);
const p = db.push || {};

if (!p.on && !FORCE) { console.log("Reminders are off in the app."); process.exit(0); }
if (!p.publicKey) fail("No public key in the gist. Turn reminders on in the app first.");
const subs = Object.values(p.subs || {});
if (!subs.length) fail("No devices subscribed. Turn reminders on in the app first.");

const tz = p.tz || "Australia/Sydney";
const parts = Object.fromEntries(new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", hourCycle: "h23" })
  .formatToParts(new Date()).map(x => [x.type, x.value]));
const hour = Number(parts.hour), today = `${parts.year}-${parts.month}-${parts.day}`;
const dayXP = k => Object.values((db.days || {})[k] || {}).reduce((a, b) => a + b, 0);

if (!FORCE && hour !== Number(p.hour)) { console.log(`It's ${hour}:00 in ${tz}; reminder is set for ${p.hour}:00. Nothing to do.`); process.exit(0); }
if (!FORCE && dayXP(today) > 0) { console.log(`Already studied today (${dayXP(today)} XP). No reminder.`); process.exit(0); }

// streak up to yesterday, counted in the user's time zone
let streak = 0;
const d = new Date(`${today}T12:00:00Z`);
for (;;) {
  d.setUTCDate(d.getUTCDate() - 1);
  if (dayXP(d.toISOString().slice(0, 10)) > 0) streak++; else break;
}
const goal = (db.settings && db.settings.goal) || 50;
const body = streak > 0
  ? `🔥 ${streak}-day streak on the line. One lesson keeps it alive.`
  : `${goal} XP today gets you closer to Grand Champion. One lesson is all it takes.`;

const [owner, repo] = (GITHUB_REPOSITORY || "/").split("/");
const site = owner && repo ? `https://${owner}.github.io/${repo}/` : "https://github.com";
webpush.setVapidDetails(site, p.publicKey, VAPID_PRIVATE_KEY);

let sent = 0;
for (const s of subs) {
  try {
    await webpush.sendNotification({ endpoint: s.endpoint, keys: s.keys }, JSON.stringify({ title: FORCE ? "CCNA Ranked · test" : "CCNA Ranked", body, url: site }), { TTL: 3600 });
    sent++;
  } catch (e) {
    console.log(`Device ${s.dev || "?"}: failed with ${e.statusCode || ""} ${e.body || e.message}`);
  }
}
console.log(`Sent to ${sent} of ${subs.length} device(s).`);
if (!sent) process.exit(1);
