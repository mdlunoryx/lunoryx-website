// Contrôles du site construit (dist/) : syntaxe des scripts, liens et fichiers référencés, réglages Cloudflare Pages.
import { test, before } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const SRC = join(ROOT, "ui_kits/website");
const DIST = join(ROOT, "dist");

before(() => {
  execFileSync(join(ROOT, "scripts/build-production.sh"), { cwd: ROOT, stdio: "pipe" });
});

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

const files = (ext) => walk(DIST).filter((p) => p.endsWith(ext));
const read = (p) => readFileSync(p, "utf8");

// Chemins servis par la Function des applications (functions/_middleware.js), absents de dist/ par nature
const DYNAMIC = /^\/(produits\/prospair|lumina)(\/|$)/;

function target(fromFile, ref) {
  const clean = ref.split("#")[0].split("?")[0];
  if (!clean) return null;
  if (/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(clean)) return null; // https:, mailto:, tel:, data:, //cdn…
  if (clean.startsWith("/") && DYNAMIC.test(clean)) return null;
  const abs = clean.startsWith("/") ? join(DIST, clean) : resolve(dirname(fromFile), clean);
  return decodeURIComponent(abs);
}

function served(abs) {
  if (existsSync(abs) && statSync(abs).isFile()) return true;
  return existsSync(join(abs, "index.html")) || existsSync(`${abs}.html`); // /dossier/ et URL sans extension
}

test("le bundle contient les fichiers attendus", () => {
  for (const f of ["index.html", "robots.txt", "sitemap.xml", "_headers", "_redirects", "_routes.json", "assets/lunoryx-display.svg", "vendor/react.production.min.js"]) {
    assert.ok(existsSync(join(DIST, f)), `dist/${f} manquant`);
  }
});

test("syntaxe de tous les scripts (site et Function Prospair)", () => {
  const scripts = [...files(".js").filter((p) => !p.includes("/vendor/")), join(ROOT, "functions/_middleware.js")];
  assert.ok(scripts.length >= 6);
  for (const s of scripts) {
    try {
      execFileSync(process.execPath, ["--check", s], { stdio: "pipe" });
    } catch (e) {
      assert.fail(`${relative(ROOT, s)} :\n${e.stderr}`);
    }
  }
});

test("les copies .jsx sont identiques aux .js publiés", () => {
  const jsx = readdirSync(SRC).filter((f) => f.endsWith(".jsx"));
  for (const f of jsx) {
    const js = f.replace(/\.jsx$/, ".js");
    assert.ok(read(join(SRC, f)) === read(join(SRC, js)), `ui_kits/website/${f} diffère de ${js} : recopier ${js} dans ${f}`);
  }
});

test("liens, images, scripts et feuilles de style des pages HTML existent", () => {
  const missing = [];
  for (const page of files(".html")) {
    const html = read(page).replace(/<!--[\s\S]*?-->/g, "");
    for (const [, ref] of html.matchAll(/\s(?:href|src|poster)\s*=\s*["']([^"']+)["']/gi)) {
      const abs = target(page, ref);
      if (abs && !served(abs)) missing.push(`${relative(DIST, page)} → ${ref}`);
    }
    for (const [, set] of html.matchAll(/\ssrcset\s*=\s*["']([^"']+)["']/gi)) {
      for (const ref of set.split(",").map((s) => s.trim().split(/\s+/)[0])) {
        const abs = target(page, ref);
        if (abs && !served(abs)) missing.push(`${relative(DIST, page)} → ${ref}`);
      }
    }
  }
  assert.deepEqual(missing, [], "références introuvables");
});

test("fichiers cités dans les scripts et les CSS existent", () => {
  const missing = [];
  for (const js of files(".js").filter((p) => !p.includes("/vendor/"))) {
    for (const [, ref] of read(js).matchAll(/["'`]((?:\/?assets|vendor)\/[^"'`${}\s]+\.[a-z0-9]+)["'`]/gi)) {
      const abs = ref.startsWith("/") ? join(DIST, ref) : join(DIST, ref); // scripts chargés depuis la racine du site
      if (!served(abs)) missing.push(`${relative(DIST, js)} → ${ref}`);
    }
  }
  for (const css of files(".css")) {
    for (const [, ref] of read(css).matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/gi)) {
      const abs = target(css, ref);
      if (abs && !served(abs)) missing.push(`${relative(DIST, css)} → ${ref}`);
    }
  }
  assert.deepEqual(missing, [], "références introuvables");
});

test("_routes.json : la Function ne sert que les applications (Prospair, Lumina) et la découverte OAuth", () => {
  const routes = JSON.parse(read(join(DIST, "_routes.json")));
  assert.equal(routes.version, 1);
  assert.ok(routes.include.length + routes.exclude.length <= 100, "Cloudflare limite à 100 règles");
  for (const r of [...routes.include, ...routes.exclude]) assert.ok(r.startsWith("/"), r);
  assert.deepEqual(routes.include.sort(), [
    "/.well-known/oauth-authorization-server/*",
    "/.well-known/oauth-protected-resource/*",
    "/lumina",
    "/lumina/*",
    "/produits/prospair",
    "/produits/prospair/*",
  ]);
});

test("chaque URL du sitemap correspond à une page publiée", () => {
  const urls = [...read(join(DIST, "sitemap.xml")).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]));
  assert.ok(urls.length > 0);
  for (const u of urls) {
    assert.equal(u.origin, "https://lunoryx.com");
    const p = u.pathname === "/" ? "index.html" : u.pathname.slice(1);
    assert.ok(served(join(DIST, p)), `${u.href} : dist/${p} absent`);
  }
  assert.match(read(join(DIST, "robots.txt")), /Sitemap: https:\/\/lunoryx\.com\/sitemap\.xml/);
});

test("pages HTML : langue, titre et viewport", (t) => {
  const noDescription = [];
  for (const page of files(".html")) {
    const html = read(page);
    const name = relative(DIST, page);
    assert.match(html, /<html[^>]*\slang=["'][a-z-]+["']/i, `${name} : attribut lang`);
    assert.match(html, /<title>[^<]{3,}<\/title>/i, `${name} : <title>`);
    assert.match(html, /<meta[^>]+name=["']viewport["']/i, `${name} : viewport`);
    if (!/<meta[^>]+name=["']description["'][^>]+content=["'][^"']{20,}/i.test(html)) noDescription.push(name);
  }
  // Signalé sans bloquer : le texte de la description relève du contenu, pas de la technique
  if (noDescription.length) t.diagnostic(`sans meta description : ${noDescription.join(", ")}`);
});
