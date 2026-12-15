#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
DIST_DIR="$ROOT_DIR/dist"

rm -rf "$DIST_DIR"
mkdir -p "$DIST_DIR"

rsync -a --exclude='/assets' "$ROOT_DIR/ui_kits/website/" "$DIST_DIR/"
cp -R "$ROOT_DIR/assets" "$DIST_DIR/assets"

cat > "$DIST_DIR/robots.txt" <<'EOF'
User-agent: *
Allow: /

Sitemap: https://lunoryx.com/sitemap.xml
EOF

cat > "$DIST_DIR/sitemap.xml" <<'EOF'
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://lunoryx.com/</loc></url>
  <url><loc>https://lunoryx.com/security.html</loc></url>
  <url><loc>https://lunoryx.com/privacy.html</loc></url>
  <url><loc>https://lunoryx.com/terms.html</loc></url>
  <url><loc>https://lunoryx.com/sample-ai-visibility-report.html</loc></url>
  <url><loc>https://lunoryx.com/rapport-exemple.html</loc></url>
  <url><loc>https://lunoryx.com/equipes-reglementees.html</loc></url>
</urlset>
EOF

cat > "$DIST_DIR/_headers" <<'EOF'
/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()

/assets/*
  Cache-Control: public, max-age=31536000, immutable

/*.html
  Cache-Control: public, max-age=300
EOF

cat > "$DIST_DIR/_redirects" <<'EOF'
/home / 301
EOF

# Seuls les chemins des applications (Prospair, Lumina) passent par functions/_middleware.js (aiguillage vers leur serveur) ;
# le reste du site est servi en statique, sans invoquer de fonction.
cat > "$DIST_DIR/_routes.json" <<'EOF'
{
  "version": 1,
  "include": [
    "/produits/prospair",
    "/produits/prospair/*",
    "/lumina",
    "/lumina/*",
    "/.well-known/oauth-authorization-server/*",
    "/.well-known/oauth-protected-resource/*"
  ],
  "exclude": []
}
EOF

echo "Production bundle ready in dist/"
