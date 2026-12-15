// Aiguillage des applications de la plateforme Lunoryx vers leurs serveurs :
//   lunoryx.com/produits/prospair → serveur Prospair (PROSPAIR_ORIGIN)
//   lunoryx.com/lumina            → serveur Lumina (LUMINA_ORIGIN)
// Le reste du site reste statique : dist/_routes.json ne fait passer par ici que les chemins de ces applications
// et la découverte OAuth des assistants IA (/.well-known/oauth-*/<chemin de l'application>…, RFC 8414 et 9728).
//
// Variables du projet Cloudflare Pages (Réglages > Variables et secrets) :
//   PROSPAIR_ORIGIN  adresse du serveur Prospair, ex. https://prospair.ithri.ai (sans barre finale)
//   LUMINA_ORIGIN    adresse du serveur Lumina, ex. https://lumina.ithri.ai (sans barre finale)
//   PROXY_SECRET     secret partagé avec les applications (même valeur des deux côtés) : transmet l'adresse du visiteur
// Sans l'adresse d'une application, ou si son serveur ne répond pas, une page « bientôt disponible » est servie.

const APPS = [
  {
    base: "/produits/prospair",
    origin: "PROSPAIR_ORIGIN",
    name: "Prospair",
    mark: "/assets/prospair-mark.svg",
    pitch: "L'agent IA qui prospecte sur LinkedIn, relance et décroche vos rendez-vous est en accès privé.",
  },
  {
    base: "/lumina",
    origin: "LUMINA_ORIGIN",
    name: "Lumina",
    mark: null,
    pitch: "Le suivi SEO et GEO qui vous fait trouver sur Google et citer par les IA est en accès privé.",
  },
];
const WELL_KNOWN = /^\/\.well-known\/(oauth-authorization-server|oauth-protected-resource)(\/.*)$/;
const HOP_BY_HOP = ["connection", "keep-alive", "proxy-connection", "transfer-encoding", "upgrade", "te", "trailer"];

const within = (path, base) => path === base || path.startsWith(`${base}/`);

// L'application d'un chemin, et le chemin à demander à son serveur
function route(pathname) {
  const wk = pathname.match(WELL_KNOWN);
  if (wk) {
    const app = APPS.find((a) => within(wk[2], a.base));
    return app ? { app, path: `${app.base}/.well-known/${wk[1]}${wk[2].slice(app.base.length)}` } : null;
  }
  const app = APPS.find((a) => within(pathname, a.base));
  return app ? { app, path: pathname } : null;
}

export async function onRequest({ request, env, next }) {
  const url = new URL(request.url);
  const r = route(url.pathname);
  if (!r) return next();
  const { app, path } = r;

  const origin = (env[app.origin] || "").replace(/\/+$/, "");
  if (!origin) return unavailable(app);
  const target = new URL(path + url.search, origin);

  const headers = new Headers(request.headers);
  HOP_BY_HOP.forEach((h) => headers.delete(h));
  headers.delete("host");
  // Jamais ceux envoyés par le visiteur : seul l'aiguillage les pose, avec le secret partagé
  headers.delete("x-client-ip");
  headers.delete("x-proxy-secret");
  const ip = request.headers.get("cf-connecting-ip");
  if (ip && env.PROXY_SECRET) {
    headers.set("x-client-ip", ip);
    headers.set("x-proxy-secret", env.PROXY_SECRET);
  }
  headers.set("x-forwarded-host", url.host);
  headers.set("x-forwarded-proto", url.protocol.slice(0, -1));

  let res;
  try {
    res = await fetch(target, {
      method: request.method,
      headers,
      body: request.method === "GET" || request.method === "HEAD" ? undefined : request.body,
      redirect: "manual",
    });
  } catch {
    return unavailable(app);
  }
  if (res.status === 502 || res.status === 504) return unavailable(app);

  // Une redirection vers le serveur d'origine repasse par lunoryx.com
  const out = new Response(res.body, res);
  const location = res.headers.get("location");
  if (location) {
    const l = new URL(location, target);
    if (l.origin === target.origin) out.headers.set("location", `${url.origin}${l.pathname}${l.search}${l.hash}`);
  }
  return out;
}

function unavailable(app) {
  const html = `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>${app.name} · Bientôt disponible</title>
<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #f2f4ee; color: #17211d; font: 16px/1.55 -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; }
  main { max-width: 440px; padding: 32px 24px; text-align: center; }
  img { width: 56px; height: 56px; border-radius: 14px; }
  h1 { margin: 18px 0 8px; font-size: 26px; }
  p { margin: 0 0 18px; color: #49554e; }
  a { color: #17211d; font-weight: 600; }
  .back { display: inline-block; margin-top: 8px; font-size: 14px; }
</style>
</head>
<body>
<main>
  ${app.mark ? `<img src="${app.mark}" alt="">` : ""}
  <h1>${app.name} arrive ici très bientôt</h1>
  <p>${app.pitch}</p>
  <p><a href="mailto:contact@lunoryx.com?subject=${encodeURIComponent(`Accès ${app.name}`)}">Demander un accès</a></p>
  <a class="back" href="/">← Retour à Lunoryx</a>
</main>
</body>
</html>`;
  return new Response(html, { status: 503, headers: { "content-type": "text/html; charset=utf-8", "retry-after": "3600", "cache-control": "no-store" } });
}
