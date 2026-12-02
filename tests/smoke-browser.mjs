// Essai du site construit dans Chrome, servi par `wrangler pages dev` comme en production :
// _headers, _redirects, _routes.json et la Function Prospair (sans PROSPAIR_ORIGIN → page « bientôt »).
//   npm run build && npm run check:browser
// Chrome : celui installé sur la machine (channel « chrome »), ou CHROME_PATH.
import { spawn } from "node:child_process";
import { mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const PORT = Number(process.env.SMOKE_PORT || 8799);
const BASE = `http://127.0.0.1:${PORT}`;
const OUT = join(ROOT, "test-results");
mkdirSync(OUT, { recursive: true });

const problems = [];
const fail = (msg) => { problems.push(msg); console.log(`  ✖ ${msg}`); };
const ok = (msg) => console.log(`  ✔ ${msg}`);
const check = (cond, msg) => (cond ? ok(msg) : fail(msg));

async function waitForServer(server) {
  const deadline = Date.now() + 60_000;
  while (Date.now() < deadline) {
    if (server.exitCode !== null) throw new Error(`wrangler s'est arrêté (code ${server.exitCode})`);
    try {
      const r = await fetch(`${BASE}/robots.txt`);
      if (r.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error("wrangler pages dev n'a pas répondu en 60 s");
}

function watch(page, label) {
  const seen = { console: [], failed: [] };
  page.on("console", (m) => { if (m.type() === "error") seen.console.push(m.text().slice(0, 200)); });
  page.on("pageerror", (e) => seen.console.push(`exception : ${e.message.slice(0, 200)}`));
  page.on("response", (r) => {
    if (r.url().startsWith(BASE) && r.status() >= 400 && !r.url().includes("/produits/prospair")) seen.failed.push(`${r.status()} ${r.url().slice(BASE.length)}`);
  });
  page.on("requestfailed", (r) => { if (r.url().startsWith(BASE)) seen.failed.push(`échec ${r.url().slice(BASE.length)}`); });
  return () => {
    check(seen.console.length === 0, `${label} : aucune erreur dans la console${seen.console.length ? ` (${seen.console.join(" | ")})` : ""}`);
    check(seen.failed.length === 0, `${label} : aucune ressource en erreur${seen.failed.length ? ` (${[...new Set(seen.failed)].join(", ")})` : ""}`);
  };
}

const brokenImages = (page) => page.evaluate(() => [...document.images].filter((i) => i.complete && i.naturalWidth === 0 && i.getAttribute("src")).map((i) => i.getAttribute("src")));

async function home(browser, { width, height, label }) {
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  const report = watch(page, label);
  const res = await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
  check(res.status() === 200, `${label} : page d'accueil en 200`);
  check((await page.textContent("#hero-title"))?.includes("Diagnostic de"), `${label} : titre du hero affiché`);

  // Scène animée : les deux calques sont dessinés
  await page.waitForTimeout(800);
  const painted = await page.evaluate(() => [...document.querySelectorAll(".orbit-stage canvas")].map((c) => {
    if (!c.width || !c.height) return 0;
    const d = c.getContext("2d").getImageData(0, 0, c.width, c.height).data;
    let n = 0;
    for (let i = 3; i < d.length; i += 4 * 97) if (d[i] > 0) n++;
    return n;
  }));
  check(painted.length === 2 && painted.every((n) => n > 50), `${label} : scène du hero dessinée (${painted.join(" / ")} points échantillonnés)`);

  // Bandeau des IA suivies
  const logos = await page.locator("#ia-suivies .ai-track li").count();
  check(logos >= 8, `${label} : bandeau des IA suivies (${logos} logos)`);

  // Menu Apps
  await page.click(".apps-trigger");
  await page.waitForTimeout(350);
  const menu = await page.evaluate(() => ({
    expanded: document.querySelector(".apps-trigger")?.getAttribute("aria-expanded"),
    visible: (() => { const p = document.querySelector(".apps-panel"); const r = p?.getBoundingClientRect(); return !!r && r.width > 0 && r.height > 0 && getComputedStyle(p).visibility !== "hidden"; })(),
    href: document.querySelector(".app-card")?.getAttribute("href"),
    insideViewport: (() => { const r = document.querySelector(".apps-panel")?.getBoundingClientRect(); return !!r && r.left >= 0 && r.right <= innerWidth; })(),
  }));
  check(menu.expanded === "true" && menu.visible, `${label} : menu Apps ouvert au clic`);
  check(menu.insideViewport, `${label} : menu Apps entièrement visible à l'écran`);
  check(menu.href === "/produits/prospair", `${label} : carte Prospair → /produits/prospair`);
  await page.keyboard.press("Escape");
  await page.waitForTimeout(250);
  check(await page.getAttribute(".apps-trigger", "aria-expanded") === "false", `${label} : Échap ferme le menu`);

  // Toute la page : images, débordement horizontal
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += innerHeight * 0.8) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); }
    scrollTo(0, 0);
  });
  await page.waitForLoadState("networkidle");
  const broken = await brokenImages(page);
  check(broken.length === 0, `${label} : toutes les images se chargent${broken.length ? ` (${broken.join(", ")})` : ""}`);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  check(overflow <= 1, `${label} : pas de défilement horizontal${overflow > 1 ? ` (${overflow}px de trop)` : ""}`);

  await page.screenshot({ path: join(OUT, `accueil-${width}.png`) });
  report();
  await ctx.close();
}

async function documents(browser) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 860 } });
  for (const path of ["/privacy.html", "/terms.html", "/security.html", "/rapport-exemple.html", "/sample-ai-visibility-report.html", "/equipes-reglementees.html"]) {
    const page = await ctx.newPage();
    const report = watch(page, path);
    const res = await page.goto(`${BASE}${path}`, { waitUntil: "networkidle" });
    check(res.status() === 200, `${path} : 200`);
    const broken = await brokenImages(page);
    check(broken.length === 0, `${path} : images chargées${broken.length ? ` (${broken.join(", ")})` : ""}`);
    report();
    await page.close();
  }
  await ctx.close();
}

async function platform() {
  const root = await fetch(`${BASE}/`);
  check(root.headers.get("x-content-type-options") === "nosniff", "_headers appliqué (X-Content-Type-Options)");
  const home = await fetch(`${BASE}/home`, { redirect: "manual" });
  check(home.status === 301 && new URL(home.headers.get("location"), BASE).pathname === "/", "_redirects : /home → / (301)");
  const prospair = await fetch(`${BASE}/produits/prospair`);
  check(prospair.status === 503 && (await prospair.text()).includes("Prospair arrive ici très bientôt"), "Function Prospair active : page « bientôt » sans serveur d'origine");
  const sitemap = await fetch(`${BASE}/sitemap.xml`);
  check(sitemap.ok && (await sitemap.text()).includes("<urlset"), "sitemap.xml servi");
}

const server = spawn(join(ROOT, "node_modules/.bin/wrangler"), ["pages", "dev", "dist", "--port", String(PORT), "--ip", "127.0.0.1"], {
  cwd: ROOT,
  env: { ...process.env, WRANGLER_SEND_METRICS: "false", CI: "true" },
  stdio: ["ignore", "pipe", "pipe"],
  detached: true, // groupe de processus à part : wrangler et ses workerd sont arrêtés ensemble
});

async function stopServer() {
  if (server.exitCode !== null) return;
  const exited = new Promise((r) => server.once("exit", r));
  try { process.kill(-server.pid, "SIGTERM"); } catch {}
  const timer = setTimeout(() => { try { process.kill(-server.pid, "SIGKILL"); } catch {} }, 5000);
  await exited;
  clearTimeout(timer);
}
let serverLog = "";
server.stdout.on("data", (d) => { serverLog += d; });
server.stderr.on("data", (d) => { serverLog += d; });

let browser;
try {
  await waitForServer(server);
  console.log(`Site servi par wrangler pages dev sur ${BASE}`);
  browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: "chrome" });
  console.log("Plateforme Cloudflare Pages");
  await platform();
  console.log("Accueil, ordinateur");
  await home(browser, { width: 1440, height: 900, label: "ordinateur" });
  console.log("Accueil, mobile");
  await home(browser, { width: 390, height: 844, label: "mobile" });
  console.log("Pages annexes");
  await documents(browser);
} catch (e) {
  fail(`essai interrompu : ${e.message}`);
  if (serverLog) console.log(serverLog.slice(-3000));
} finally {
  await browser?.close();
  await stopServer();
}

console.log(problems.length ? `\n${problems.length} problème(s). Captures : test-results/` : "\nTout est bon. Captures : test-results/");
process.exit(problems.length ? 1 : 0);
