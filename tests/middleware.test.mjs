// Aiguillage functions/_middleware.js : lunoryx.com/produits/prospair → serveur Prospair, lunoryx.com/lumina → serveur Lumina.
// Le serveur d'origine est simulé (fetch remplacé) : aucun appel réseau.
import { test, afterEach } from "node:test";
import assert from "node:assert/strict";
import { onRequest } from "../functions/_middleware.js";

const ORIGIN = "https://origine.example.invalid";
const realFetch = globalThis.fetch;
afterEach(() => { globalThis.fetch = realFetch; });

function origin(respond) {
  const calls = [];
  globalThis.fetch = async (url, init) => {
    calls.push({ url: String(url), init });
    return respond(String(url), init);
  };
  return calls;
}

function call(path, { env = { PROSPAIR_ORIGIN: ORIGIN }, headers = {}, method = "GET", body } = {}) {
  let nextCalled = false;
  const request = new Request(`https://lunoryx.com${path}`, { method, headers, body });
  const next = async () => { nextCalled = true; return new Response("statique"); };
  return onRequest({ request, env, next }).then((res) => ({ res, nextCalled: () => nextCalled }));
}

test("le reste du site n'est pas touché", async () => {
  const calls = origin(() => new Response("ne doit pas être appelé"));
  for (const path of ["/", "/produits", "/produits/prospairx", "/luminax", "/produits/lumina", "/.well-known/oauth-authorization-server", "/.well-known/oauth-protected-resource/autre"]) {
    const { res, nextCalled } = await call(path);
    assert.ok(nextCalled(), path);
    assert.equal(await res.text(), "statique");
  }
  assert.equal(calls.length, 0);
});

test("sans PROSPAIR_ORIGIN : page « bientôt disponible » en 503", async () => {
  const { res } = await call("/produits/prospair", { env: {} });
  assert.equal(res.status, 503);
  assert.equal(res.headers.get("retry-after"), "3600");
  assert.equal(res.headers.get("cache-control"), "no-store");
  assert.match(await res.text(), /Prospair arrive ici très bientôt/);
});

test("transmet chemin, requête et méthode au serveur Prospair", async () => {
  const calls = origin(() => new Response("ok", { status: 200, headers: { "x-app": "prospair" } }));
  const { res } = await call("/produits/prospair/app/leads?page=2", { env: { PROSPAIR_ORIGIN: `${ORIGIN}/` } });
  assert.equal(res.status, 200);
  assert.equal(res.headers.get("x-app"), "prospair");
  assert.equal(calls[0].url, `${ORIGIN}/produits/prospair/app/leads?page=2`);
  assert.equal(calls[0].init.method, "GET");
  assert.equal(calls[0].init.redirect, "manual");
  assert.equal(calls[0].init.body, undefined);

  const post = await call("/produits/prospair/api/auth/login", { method: "POST", body: '{"a":1}', headers: { "content-type": "application/json" } });
  assert.equal(post.res.status, 200);
  assert.equal(calls[1].init.method, "POST");
  assert.ok(calls[1].init.body, "le corps de la requête est transmis");
});

test("adresse du visiteur : jamais celle envoyée par le client, seulement celle de Cloudflare avec le secret", async () => {
  const calls = origin(() => new Response("ok"));
  const spoof = { "x-client-ip": "6.6.6.6", "x-proxy-secret": "devine", "cf-connecting-ip": "203.0.113.7", connection: "keep-alive" };

  await call("/produits/prospair/api/health", { headers: spoof, env: { PROSPAIR_ORIGIN: ORIGIN, PROXY_SECRET: "partagé" } });
  let sent = calls[0].init.headers;
  assert.equal(sent.get("x-client-ip"), "203.0.113.7");
  assert.equal(sent.get("x-proxy-secret"), "partagé");
  assert.equal(sent.get("x-forwarded-host"), "lunoryx.com");
  assert.equal(sent.get("x-forwarded-proto"), "https");
  assert.equal(sent.get("host"), null);
  assert.equal(sent.get("connection"), null);

  await call("/produits/prospair/api/health", { headers: spoof });
  sent = calls[1].init.headers;
  assert.equal(sent.get("x-client-ip"), null, "sans secret partagé, aucune adresse transmise");
  assert.equal(sent.get("x-proxy-secret"), null);
});

test("découverte OAuth des assistants IA (RFC 8414 et 9728) réécrite sous /produits/prospair", async () => {
  const calls = origin(() => Response.json({ issuer: "https://lunoryx.com/produits/prospair" }));
  await call("/.well-known/oauth-authorization-server/produits/prospair");
  await call("/.well-known/oauth-protected-resource/produits/prospair/api/mcp");
  assert.deepEqual(calls.map((c) => c.url), [
    `${ORIGIN}/produits/prospair/.well-known/oauth-authorization-server`,
    `${ORIGIN}/produits/prospair/.well-known/oauth-protected-resource/api/mcp`,
  ]);
});

test("les redirections vers le serveur d'origine repassent par lunoryx.com", async () => {
  origin(() => new Response(null, { status: 307, headers: { location: `${ORIGIN}/produits/prospair/login?next=%2Fapp#x` } }));
  let { res } = await call("/produits/prospair/app");
  assert.equal(res.status, 307);
  assert.equal(res.headers.get("location"), "https://lunoryx.com/produits/prospair/login?next=%2Fapp#x");

  origin(() => new Response(null, { status: 302, headers: { location: "https://www.linkedin.com/oauth/v2/authorization?x=1" } }));
  ({ res } = await call("/produits/prospair/api/linkedin/connect"));
  assert.equal(res.headers.get("location"), "https://www.linkedin.com/oauth/v2/authorization?x=1", "redirection externe inchangée");
});

test("serveur Prospair injoignable ou en erreur de passerelle : page « bientôt disponible »", async () => {
  origin(() => { throw new TypeError("connexion refusée"); });
  assert.equal((await call("/produits/prospair")).res.status, 503);
  for (const status of [502, 504]) {
    origin(() => new Response("passerelle", { status }));
    const { res } = await call("/produits/prospair/app");
    assert.equal(res.status, 503);
    assert.match(await res.text(), /bientôt/);
  }
  origin(() => new Response("introuvable", { status: 404 }));
  assert.equal((await call("/produits/prospair/inconnu")).res.status, 404, "les autres erreurs de l'application passent telles quelles");
});

// ---------- Lumina ----------

const LUMINA = "https://lumina-origine.example.invalid";

test("Lumina : sans LUMINA_ORIGIN, sa propre page « bientôt disponible », même si Prospair est configuré", async () => {
  const { res } = await call("/lumina", { env: { PROSPAIR_ORIGIN: ORIGIN } });
  assert.equal(res.status, 503);
  const html = await res.text();
  assert.match(html, /Lumina arrive ici très bientôt/);
  assert.match(html, /<title>Lumina · Bientôt disponible<\/title>/);
  assert.match(html, /subject=Acc%C3%A8s%20Lumina/);
});

test("Lumina : chemins, découverte OAuth et redirections vers son propre serveur, avec le secret partagé", async () => {
  const calls = origin((url) => (url.endsWith("/lumina/app") ? new Response(null, { status: 307, headers: { location: `${LUMINA}/lumina/login` } }) : new Response("ok")));
  const env = { PROSPAIR_ORIGIN: ORIGIN, LUMINA_ORIGIN: `${LUMINA}/`, PROXY_SECRET: "partagé" };
  await call("/lumina/api/sites?x=1", { env, headers: { "cf-connecting-ip": "203.0.113.9" } });
  await call("/.well-known/oauth-protected-resource/lumina/api/mcp", { env });
  const { res } = await call("/lumina/app", { env });
  await call("/produits/prospair/app", { env });
  assert.deepEqual(calls.map((c) => c.url), [
    `${LUMINA}/lumina/api/sites?x=1`,
    `${LUMINA}/lumina/.well-known/oauth-protected-resource/api/mcp`,
    `${LUMINA}/lumina/app`,
    `${ORIGIN}/produits/prospair/app`,
  ]);
  assert.equal(calls[0].init.headers.get("x-client-ip"), "203.0.113.9");
  assert.equal(calls[0].init.headers.get("x-proxy-secret"), "partagé");
  assert.equal(res.headers.get("location"), "https://lunoryx.com/lumina/login");
});
