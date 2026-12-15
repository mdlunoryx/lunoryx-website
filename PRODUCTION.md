# Lunoryx Production Guide

## Current Live Site

`https://lunoryx.com/` is currently served by GoDaddy Website Builder / Airo.

Production fingerprints observed on April 29, 2026:

- `Server: DPS/2.0.0`
- `X-SiteId: eu-central-1`
- `Set-Cookie: dps_site_id=eu-central-1`
- CSP allows GoDaddy builder frames: `frame-ancestors 'self' godaddy.com *.godaddy.com ...`
- Page content still includes GoDaddy Website Builder contact form, cookie banner, reCAPTCHA copy, and "Optimisé par".

That means the DNS/root domain still points to GoDaddy's Website Builder publishing stack. Replacing the site requires changing where `lunoryx.com` resolves, or publishing this static site through GoDaddy hosting if you want to keep the domain infrastructure there.

## Recommended Production Target

Use a static host such as Cloudflare Pages.

Current Cloudflare Pages project:

- Project: `lunoryx`
- Stable Pages URL: `https://lunoryx-d99.pages.dev`
- Latest deployment URL: `https://c93d7804.lunoryx-d99.pages.dev`
- Custom domains added: `lunoryx.com`, `www.lunoryx.com`
- Current custom-domain status: pending until DNS is changed away from GoDaddy Airo

Generate the production bundle first:

```bash
scripts/build-production.sh
```

Deploy the generated static files:

- Build command: `scripts/build-production.sh`
- Output directory: `dist`
- Production homepage: `dist/index.html`
- Production assets: `dist/assets`

For Cloudflare Pages from Git, set the output directory to `dist`. For manual upload, upload the contents of `dist`, not the folder itself.

## Local Production Check

From the repository root:

```bash
scripts/build-production.sh
python3 -m http.server 4180 --bind 127.0.0.1 --directory dist
```

Open:

```text
http://127.0.0.1:4180/
```

The site uses root-relative asset URLs (`/assets/...`), so production should serve the generated `dist` contents at the domain root.

## DNS Migration From GoDaddy Airo

1. In GoDaddy, keep the domain registration active.
2. Disable or ignore Website Builder publishing for the live site.
3. In the DNS zone, replace the current Website Builder records with the records required by the new host.
4. For Cloudflare Pages, either:
   - move nameservers to Cloudflare, then connect `lunoryx.com` and `www.lunoryx.com`, or
   - keep GoDaddy DNS and add the CNAME/TXT records Cloudflare gives during custom-domain setup.
5. Set `www.lunoryx.com` as an alias and redirect one canonical host to the other.
6. Wait for SSL certificate provisioning, then verify both:
   - `https://lunoryx.com/`
   - `https://www.lunoryx.com/`

Current DNS observed on April 29, 2026:

- Nameservers: `ns65.domaincontrol.com`, `ns66.domaincontrol.com`
- Apex A records: `13.248.243.5`, `76.223.105.230`
- `www` ultimately points back to the same GoDaddy Airo target

Recommended DNS change:

- Best path: add `lunoryx.com` to Cloudflare as a zone and replace GoDaddy nameservers with Cloudflare's assigned nameservers. Cloudflare can then flatten the apex domain cleanly for Pages.
- Minimal path: at GoDaddy, point `www` with a CNAME to `lunoryx-d99.pages.dev`; for the apex `lunoryx.com`, GoDaddy may not support a root CNAME, so this path often still needs Cloudflare DNS or provider-specific forwarding.

## Pre-Launch Checklist

- Confirm final legal/privacy/security page content.
- Configure `window.LUNORYX_FORM_ENDPOINT` in `ui_kits/website/index.html` if you want real form submission instead of the current email fallback.
- Verify `contact@lunoryx.com` receives mail.
- Verify the sample PDF downloads correctly.
- Verify favicon and provider logos load from `/assets`.
- Add analytics only after confirming GDPR/cookie requirements.
- Test desktop and mobile before switching DNS.

## Prospair sous lunoryx.com/produits/prospair

L'application Prospair (serveur Next.js, dépôt `mdlunoryx/prospair`) est servie sous `/produits/prospair` par
`functions/_middleware.js`, une Function Cloudflare Pages qui transmet ces chemins au serveur Prospair. Le reste du
site reste statique : `scripts/build-production.sh` écrit `dist/_routes.json`, qui limite la Function à :

- `/produits/prospair` et `/produits/prospair/*` ;
- `/.well-known/oauth-authorization-server/produits/prospair…` et `/.well-known/oauth-protected-resource/produits/prospair…`
  (découverte OAuth des assistants IA, réécrite vers `/produits/prospair/.well-known/…`).

Variables du projet Pages `lunoryx` (Réglages > Variables et secrets, environnement Production) :

| Variable | Valeur |
| --- | --- |
| `PROSPAIR_ORIGIN` | Adresse du serveur Prospair, ex. `https://prospair-origin.lunoryx.com` |
| `LUMINA_ORIGIN` | Adresse du serveur Lumina : `https://lumina.ithri.ai` (voir ci-dessous) |
| `PROXY_SECRET` | Secret aléatoire, identique au secret `PROXY_SECRET` de Prospair et de Lumina (transmet l'adresse du visiteur) |

Sans `PROSPAIR_ORIGIN`, ou si le serveur ne répond pas, la Function sert une page « Prospair arrive ici très bientôt »
(503) au lieu d'une erreur.

Côté Prospair (variables GitHub de l'environnement `production`) : `BASE_PATH=/produits/prospair`,
`APP_URL=https://lunoryx.com/produits/prospair`, `APP_HOST=<nom du serveur d'origine>` et le secret `PROXY_SECRET`.
Adresses de retour à déclarer : `https://lunoryx.com/produits/prospair/api/linkedin/callback` (LinkedIn) et
`https://lunoryx.com/produits/prospair/api/auth/google/callback` (Google).

Publier depuis la racine du dépôt, pour que `functions/` soit envoyé avec `dist/` :

```bash
scripts/build-production.sh
npx wrangler pages deploy dist --project-name lunoryx --branch main
```

Essai en local (Prospair construit avec `NEXT_PUBLIC_BASE_PATH=/produits/prospair` et lancé sur le port 3205) :

```bash
npx wrangler pages dev dist --port 8788 --binding PROSPAIR_ORIGIN=http://127.0.0.1:3205 --binding PROXY_SECRET=essai
```

## Lumina sous lunoryx.com/lumina

L'application Lumina (SEO et GEO, dépôt `mdlunoryx/lumina`) passe par la même Function, sous `/lumina` et `/lumina/*`,
avec sa découverte OAuth (`/.well-known/oauth-*/lumina…`). Son serveur d'origine est la pile `lumina-prod` de la VM,
joignable par le tunnel Cloudflare à `https://lumina.ithri.ai` ; voir `deploy/prod/README.md` dans le dépôt Lumina.
Sans `LUMINA_ORIGIN`, `/lumina` sert « Lumina arrive ici très bientôt » (503).

## Pipeline (GitHub Actions)

`.github/workflows/pipeline.yml` publie le site à chaque push sur `main` :

| Étape | Quand | Ce qu'elle fait |
| --- | --- | --- |
| Vérifications | chaque push et pull request | `npm test` : syntaxe des scripts, liens et fichiers référencés, `_routes.json`, sitemap, copies `.jsx`, aiguillage Prospair (serveur simulé) · `npm run check:browser` : site servi par `wrangler pages dev`, ouvert dans Chrome en largeur ordinateur et mobile (console, images, scène du hero, menu Apps, débordement) |
| Déploiement production | push sur `main` (ou lancement manuel) | `wrangler pages deploy` vers le projet `lunoryx`, contrôle de l'adresse du déploiement, puis vérification que `https://lunoryx.com` sert bien les nouveaux fichiers |
| Aperçu | pull request ouverte depuis ce dépôt | même publication sur une branche `pr-<numéro>` : adresse `https://pr-<numéro>.lunoryx-d99.pages.dev`, lunoryx.com n'est pas touché |

Sans les deux secrets ci-dessous, les vérifications tournent et la publication est ignorée (avertissement dans le résumé du run).

Secrets du dépôt (Settings > Secrets and variables > Actions) :

| Secret | Valeur |
| --- | --- |
| `CLOUDFLARE_API_TOKEN` | Jeton Cloudflare : My Profile > API Tokens > Create Token > Custom token, permission **Account › Cloudflare Pages › Edit**, limité au compte Lunoryx |
| `CLOUDFLARE_ACCOUNT_ID` | Identifiant du compte (tableau de bord Cloudflare, colonne de droite de Workers & Pages) |

```bash
gh secret set CLOUDFLARE_API_TOKEN -R mdlunoryx/lunoryx-website
gh secret set CLOUDFLARE_ACCOUNT_ID -R mdlunoryx/lunoryx-website
```

Pour exiger une validation avant chaque mise en production : Settings > Environments > `production` > Required reviewers.

Mêmes contrôles en local :

```bash
npm ci
npm test
npm run check:browser   # utilise le Chrome installé (ou CHROME_PATH)
```
