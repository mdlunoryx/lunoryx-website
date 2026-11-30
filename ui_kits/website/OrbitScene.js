const ORBIT_PROVIDERS = [
  { name: 'Meta', file: 'meta.svg', angle: 2.44, lane: 1, speed: 0.00014 },
  { name: 'OpenAI', file: 'openai.svg', angle: -2.48, lane: 1, speed: 0.00016 },
  { name: 'Claude', file: 'claude.svg', angle: -0.9, lane: 2, speed: 0.00012 },
  { name: 'Gemini', file: 'gemini.svg', angle: 1.2, lane: 2, speed: 0.00013 },
  { name: 'Mistral', file: 'mistral.svg', angle: 0.4, lane: 1, speed: 0.00015 },
  { name: 'DeepSeek', file: 'deepseek.svg', angle: 3.6, lane: 2, speed: 0.00011 },
  { name: 'Grok', file: 'grok.svg', angle: 1.9, lane: 0, speed: 0.00017 },
  { name: 'Perplexity', file: 'perplexity.svg', angle: -1.7, lane: 0, speed: 0.00018 }
];

// Lunoryx mark as vector dots [x, y, radius], measured from assets/lunoryx-o-black.png (0–1 box),
// drawn with arcs so the logo stays sharp at any size and pixel density.
const LOGO_DOTS = [[0.4788,0.0647,0.0286],[0.2831,0.1171,0.0343],[0.6891,0.1171,0.0752],[0.1229,0.2637,0.0445],[0.4834,0.2626,0.0445],[0.8380,0.2683,0.0752],[0.3071,0.3593,0.0525],[0.6641,0.3593,0.0752],[0.8880,0.4638,0.0752],[0.0786,0.4866,0.0525],[0.4913,0.4866,0.0752],[0.3071,0.5752,0.0752],[0.6641,0.5752,0.0752],[0.1309,0.6696,0.0752],[0.4913,0.6878,0.0752],[0.8381,0.6696,0.0752],[0.2877,0.8322,0.0752],[0.6892,0.8322,0.0752],[0.4913,0.8891,0.0752]];

// Scene palette — muted sage taken from the Lunoryx illustration (#aec8b8, #8da697, paper #f2f4ee).
// Change these values to re-tint the whole hero.
const SCENE = {
  paper: ['#f2f4ee', '#edf1eb'],                    // light side, behind the headline
  deep: ['#c4d8c9', '#8da697', '#4f6a5d', '#1f2d27'], // from pale sage to deep green-grey
  glow: '174,200,184',                              // blooms, halos, ring glow (#aec8b8)
  ring: '230,239,232',                              // orbit lines
  halo: '224,235,227',                              // light core of the halos
  planet: '234,241,235',                            // big luminous disc
  digitDark: '109,138,122',                         // 0/1 on the light side (#6d8a7a)
  digitLight: '208,224,213',                        // 0/1 on the dark side
  crest: '#f1f6f2',                                 // wave crests
  streak: ['174,200,184', '220,232,224'],           // light streaks
  shadow: '20,34,28',                               // tile shadows
  tile: '#eef2ec',
  sphere: ['#ffffff', '#f8faf7', '#e8efe9', '#d3e0d6'],
  ink: '#0b0f0e'
};

// Global animation speed (1 = original pace).
const SCENE_SPEED = 1.8;

// Hero scene: glowing sphere with the Lunoryx mark, orbiting AI tiles and a wave of binary digits.
function OrbitScene({ paused }) {
  const h = React.createElement;
  const canvasRef = React.useRef(null);
  const backRef = React.useRef(null);
  const freeze = React.useRef(paused);
  const sync = React.useRef(null);
  React.useEffect(() => {
    freeze.current = paused;
    sync.current?.();
  }, [paused]);
  React.useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const back = backRef.current;
    const bctx = back.getContext('2d', { alpha: false });
    if (!ctx || !bctx) return;
    const pointer = { x: 0, y: 0 };
    let frame = 0, visible = false, disposed = false, time = 2400, last = 0, dpr = 1, backdrop = null, L = null, glyphs = null, bloomSprite = null, sphereSprite = null;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const icons = new Map();
    const sprites = new Map();
    ORBIT_PROVIDERS.forEach(({ file }) => {
      const img = new Image();
      img.onload = () => { sprites.clear(); refresh(); };
      img.src = `assets/providers/${file}`;
      icons.set(file, img);
    });
    const nodes = Array.from({ length: 9 }, (_, i) => ({ lane: i % 3, a: i * 2.13, speed: 0.00012 + (i % 4) * 0.00004 }));
    const sparks = Array.from({ length: 34 }, (_, i) => ({ lane: i % 3, a: i * 1.7, r: 0.7 + ((i * 37) % 100) / 100, speed: 0.00004 + (i % 5) * 0.00002, size: 0.5 + (i % 4) * 0.3, alpha: 0.25 + (i % 6) * 0.1 }));
    const fract = v => v - Math.floor(v);
    const hash = (a, b, c) => fract(Math.sin(a * 12.9898 + b * 78.233 + c * 37.719 + 1.41) * 43758.5453);
    const smooth = (a, b, v) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); };

    function layout(w, hgt) {
      const wide = w >= 900;
      if (!wide) {
        const coreRadius = Math.max(44, Math.min(66, w * 0.14));
        return { wide, w, h: hgt, cx: w / 2, cy: hgt * 0.38, coreRadius, orbit: coreRadius * 1.85, tile: Math.max(34, coreRadius * 0.66) };
      }
      const wrap = Math.min(1200, w - 80);
      const textRight = (w - wrap) / 2 + wrap * 0.47;
      const cx = w * 0.71, cy = hgt * 0.43;
      const orbit = Math.min((cx - textRight) / 1.5, (w - cx - 48) / 1.5, hgt * 0.32);
      const coreRadius = Math.max(62, Math.min(112, hgt * 0.15, orbit * 0.52));
      return { wide, w, h: hgt, cx, cy, coreRadius, orbit, tile: Math.max(46, Math.min(64, coreRadius * 0.6)) };
    }

    function paintBackdrop() {
      const { w, h: hgt, wide, cx, cy, coreRadius } = L;
      const off = document.createElement('canvas');
      off.width = Math.round(w * dpr); off.height = Math.round(hgt * dpr);
      const b = off.getContext('2d');
      b.scale(dpr, dpr);
      const base = wide ? b.createLinearGradient(0, 0, w, hgt * 0.25) : b.createLinearGradient(0, 0, 0, hgt);
      if (wide) {
        base.addColorStop(0, SCENE.paper[0]); base.addColorStop(0.36, SCENE.paper[1]);
        base.addColorStop(0.5, SCENE.deep[0]); base.addColorStop(0.62, SCENE.deep[1]);
        base.addColorStop(0.8, SCENE.deep[2]); base.addColorStop(1, SCENE.deep[3]);
      } else {
        base.addColorStop(0, SCENE.paper[0]); base.addColorStop(0.16, SCENE.deep[0]);
        base.addColorStop(0.42, SCENE.deep[1]); base.addColorStop(0.75, SCENE.deep[2]); base.addColorStop(1, SCENE.deep[3]);
      }
      b.fillStyle = base;
      b.fillRect(0, 0, w, hgt);
      // Large luminous disc behind the sphere, like a planet seen from orbit.
      const R = wide ? Math.min(w * 0.34, hgt * 0.95) : w * 0.78;
      const px = cx + R * 0.2, py = cy - R * 0.3;
      const planet = b.createRadialGradient(px, py, R * 0.15, px, py, R);
      planet.addColorStop(0, 'rgba(255,255,255,0.10)');
      planet.addColorStop(0.78, `rgba(${SCENE.planet},0.14)`);
      planet.addColorStop(0.965, `rgba(${SCENE.planet},0.40)`);
      planet.addColorStop(1, 'rgba(255,255,255,0)');
      b.fillStyle = planet;
      b.beginPath(); b.arc(px, py, R, 0, Math.PI * 2); b.fill();
      b.save();
      b.shadowColor = `rgba(${SCENE.glow},0.7)`; b.shadowBlur = 36;
      b.strokeStyle = `rgba(${SCENE.planet},0.45)`; b.lineWidth = 1.5;
      b.beginPath(); b.arc(px, py, R * 0.99, 0, Math.PI * 2); b.stroke();
      b.restore();
      // Halo around the sphere.
      const halo = b.createRadialGradient(cx, cy, coreRadius * 0.8, cx, cy, coreRadius * 3.6);
      halo.addColorStop(0, `rgba(${SCENE.halo},0.60)`);
      halo.addColorStop(0.35, `rgba(${SCENE.glow},0.24)`);
      halo.addColorStop(1, `rgba(${SCENE.glow},0)`);
      b.fillStyle = halo;
      b.fillRect(0, 0, w, hgt);
      return off;
    }

    function makeCanvas(w, hgt) {
      const c = document.createElement('canvas');
      c.width = Math.ceil(w * dpr); c.height = Math.ceil(hgt * dpr);
      const x = c.getContext('2d');
      x.scale(dpr, dpr);
      return [c, x];
    }

    // 0/1 glyphs rendered once per colour at 2x their largest on-screen size, then stamped with drawImage.
    function makeGlyphs() {
      const F = 40, gw = F * 0.68, gh = F * 1.05, out = {};
      const colours = { dark: `rgb(${SCENE.digitDark})`, light: `rgb(${SCENE.digitLight})`, crest: SCENE.crest };
      Object.entries(colours).forEach(([k, colour]) => ['0', '1'].forEach(bit => {
        const [c, x] = makeCanvas(gw, gh);
        x.font = `600 ${F}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
        x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = colour;
        x.fillText(bit, gw / 2, gh / 2);
        out[k + bit] = c;
      }));
      return { map: out, F, gw, gh };
    }

    function makeBloom() {
      const [c, x] = makeCanvas(64, 64);
      const g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
      g.addColorStop(0, 'rgba(255,255,255,1)');
      g.addColorStop(0.22, `rgba(${SCENE.glow},0.6)`);
      g.addColorStop(1, `rgba(${SCENE.glow},0)`);
      x.fillStyle = g; x.fillRect(0, 0, 64, 64);
      return c;
    }

    function roundRect(c, x, y, w, hgt, r) {
      c.beginPath();
      c.moveTo(x + r, y);
      c.arcTo(x + w, y, x + w, y + hgt, r);
      c.arcTo(x + w, y + hgt, x, y + hgt, r);
      c.arcTo(x, y + hgt, x, y, r);
      c.arcTo(x, y, x + w, y, r);
      c.closePath();
    }

    // Each AI tile is rendered once (shadow, bevel, crisp logo) and reused every frame.
    function sprite(file) {
      if (sprites.has(file)) return sprites.get(file);
      const size = L.tile * 1.08, pad = size * 0.55, S = size + pad * 2;
      const off = document.createElement('canvas');
      off.width = off.height = Math.ceil(S * dpr);
      const b = off.getContext('2d');
      b.scale(dpr, dpr);
      const r = size * 0.27;
      b.save();
      b.shadowColor = `rgba(${SCENE.shadow},0.38)`; b.shadowBlur = size * 0.38; b.shadowOffsetY = size * 0.16;
      const face = b.createLinearGradient(0, pad, 0, pad + size);
      face.addColorStop(0, '#ffffff'); face.addColorStop(1, SCENE.tile);
      b.fillStyle = face;
      roundRect(b, pad, pad, size, size, r); b.fill();
      b.restore();
      b.strokeStyle = 'rgba(255,255,255,0.95)'; b.lineWidth = 1.2;
      roundRect(b, pad + 0.6, pad + 0.6, size - 1.2, size - 1.2, r); b.stroke();
      const img = icons.get(file);
      if (img && img.complete && img.naturalWidth) {
        const icon = size * 0.5;
        b.drawImage(img, pad + (size - icon) / 2, pad + (size - icon) / 2, icon, icon);
      }
      const out = { canvas: off, S };
      if (img && img.complete && img.naturalWidth) sprites.set(file, out);
      return out;
    }

    function project(angle, lane, t) {
      const k = 1 + lane * 0.26;
      const tilt = -0.2 + lane * 0.13 + Math.sin(t * 0.00017 + lane * 1.7) * 0.035;
      const rx = L.orbit * k, ry = L.orbit * (0.3 + lane * 0.075);
      const ca = Math.cos(angle), sa = Math.sin(angle), ct = Math.cos(tilt), st = Math.sin(tilt);
      return { x: L.cx + ca * rx * ct - sa * ry * st + pointer.x * 10 * (lane + 1), y: L.cy + ca * rx * st + sa * ry * ct + pointer.y * 6 * (lane + 1), front: sa > 0, depth: (sa + 1) / 2 };
    }

    function drawWave(t) {
      const { w, h: hgt, wide, cx, cy, coreRadius } = L;
      const horizon = cy + coreRadius * 1.2;
      const depth = hgt - horizon;
      if (depth < 40) return;
      const rows = wide ? 24 : 17, cols = wide ? 30 : 15;
      const f = depth * 0.95, spread = wide ? w * 0.24 : w * 0.34;
      const lightFrom = wide ? w * 0.42 : -1, lightTo = wide ? w * 0.6 : 0;
      const streakRows = new Set(wide ? [2, 5, 9, 14] : [2, 6, 10]);
      const lines = [];
      ctx.save();
      const G = glyphs.map, gk = 20 / glyphs.F;
      for (let r = 0; r < rows; r++) {
        const zt = r / (rows - 1);
        const z = 1 + Math.pow(zt, 1.3) * 7.5;
        const line = streakRows.has(r) ? [] : null;
        for (let c = -cols; c <= cols; c++) {
          const X = (c / cols) * 3.3;
          const wave = 0.42 * Math.sin(X * 1.05 + z * 0.55 - t * 0.0007) + 0.26 * Math.sin(z * 0.9 + X * 0.4 + t * 0.00045) + 0.16 * X / 3.3;
          const sx = cx + X * spread / z + pointer.x * 12 / z;
          const sy = horizon + (1 - wave * 0.5) * f / z;
          if (line) line.push(sx, sy);
          const s = 0.95 / z;
          if (s * 20 < 4.5 || sx < -20 || sx > w + 20 || sy > hgt + 20) continue;
          const crest = Math.max(0, Math.min(1, (wave + 0.35) / 0.9));
          const onLight = 1 - smooth(lightFrom, lightTo, sx);
          let alpha = (0.16 + 0.7 * crest) * (0.3 + 0.7 * (1 - zt)) * Math.min(1, (hgt - sy + 30) / 60 + 0.4);
          if (wide && sx < w * 0.55) alpha *= 0.12 + 0.88 * smooth(w * 0.18, w * 0.55, sx);
          ctx.globalAlpha = Math.min(0.95, alpha);
          const tone = crest > 0.82 && onLight < 0.5 ? 'crest' : onLight > 0.5 ? 'dark' : 'light';
          const glyph = G[tone + (hash(r, c, Math.floor(t * 0.0011 + r * 0.31 + c * 0.17)) > 0.5 ? '1' : '0')];
          const gw = glyphs.gw * gk * s, gh = glyphs.gh * gk * s;
          ctx.drawImage(glyph, sx - gw / 2, sy - gh / 2, gw, gh);
        }
        if (line) lines.push({ pts: line, zt });
      }
      ctx.globalAlpha = 1;
      // Light streaks gliding along the wave.
      const streak = ctx.createLinearGradient(0, 0, w, 0);
      streak.addColorStop(0, `rgba(${SCENE.digitDark},0)`);
      streak.addColorStop(wide ? 0.35 : 0.1, `rgba(${SCENE.digitDark},0.35)`);
      streak.addColorStop(wide ? 0.6 : 0.45, `rgba(${SCENE.streak[0]},0.8)`);
      streak.addColorStop(1, `rgba(${SCENE.streak[1]},0.6)`);
      ctx.strokeStyle = streak;
      ctx.lineCap = 'round';
      lines.forEach(({ pts, zt }) => {
        ctx.beginPath();
        for (let i = 0; i < pts.length; i += 2) i ? ctx.lineTo(pts[i], pts[i + 1]) : ctx.moveTo(pts[i], pts[i + 1]);
        const a = 0.25 + 0.6 * (1 - zt), lw = 0.8 + (1 - zt) * 1.4;
        ctx.globalAlpha = a * 0.22; ctx.lineWidth = lw + 5; ctx.stroke();
        ctx.globalAlpha = a; ctx.lineWidth = lw; ctx.stroke();
      });
      ctx.restore();
    }

    function drawRings(frontPass, t) {
      ctx.save();
      ctx.lineCap = 'round';
      for (let lane = 0; lane < 3; lane++) {
        ctx.beginPath();
        let open = false;
        for (let i = 0; i <= 140; i++) {
          const p = project((Math.PI * 2 * i) / 140, lane, t);
          if (p.front !== frontPass) { open = false; continue; }
          open ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y);
          open = true;
        }
        ctx.strokeStyle = `rgba(${SCENE.glow},${frontPass ? 0.22 : 0.1})`;
        ctx.lineWidth = frontPass ? 6 : 4;
        ctx.stroke();
        ctx.strokeStyle = `rgba(${SCENE.ring},${frontPass ? 0.85 : 0.4})`;
        ctx.lineWidth = frontPass ? 1.3 : 1;
        ctx.stroke();
      }
      ctx.restore();
    }

    function drawNodes(frontPass, t) {
      nodes.forEach(node => {
        const p = project(node.a + t * node.speed, node.lane, t);
        if (p.front !== frontPass) return;
        const r = (frontPass ? 13 : 9) * (0.7 + p.depth * 0.5);
        ctx.globalAlpha = frontPass ? 1 : 0.65;
        ctx.drawImage(bloomSprite, p.x - r, p.y - r, r * 2, r * 2);
      });
      ctx.globalAlpha = 1;
    }

    function drawSparks(t) {
      ctx.fillStyle = `rgb(${SCENE.ring})`;
      sparks.forEach(sp => {
        const p = project(sp.a + t * sp.speed, sp.lane, t);
        const x = L.cx + (p.x - L.cx) * sp.r, y = L.cy + (p.y - L.cy) * sp.r * 1.4;
        ctx.globalAlpha = sp.alpha * (0.5 + 0.5 * Math.sin(t * 0.002 + sp.a * 3));
        ctx.fillRect(x - sp.size, y - sp.size, sp.size * 2, sp.size * 2);
      });
      ctx.globalAlpha = 1;
    }

    function drawTiles(frontPass, t) {
      ORBIT_PROVIDERS.forEach((provider, i) => {
        const p = project(provider.angle + t * provider.speed, provider.lane + Math.sin(t * 0.0003 + i) * 0.12, t);
        if (p.front !== frontPass) return;
        const scale = 0.82 + p.depth * 0.22;
        let alpha = frontPass ? 1 : 0.72 + p.depth * 0.28;
        if (frontPass) {
          const near = Math.hypot(p.x - L.cx, p.y - L.cy) - L.coreRadius - L.tile * 0.3;
          alpha *= Math.max(0, Math.min(1, near / (L.tile * 0.9)));
        }
        if (alpha < 0.02) return;
        const sp = sprite(provider.file);
        const S = sp.S * scale;
        ctx.globalAlpha = alpha;
        ctx.drawImage(sp.canvas, p.x - S / 2, p.y - S / 2, S, S);
        ctx.globalAlpha = 1;
      });
    }

    function makeSphere() {
      const r = L.coreRadius, S = r * 3.8, c0 = S / 2;
      const [c, x] = makeCanvas(S, S);
      const bloom = x.createRadialGradient(c0, c0, r * 0.92, c0, c0, r * 1.85);
      bloom.addColorStop(0, 'rgba(255,255,255,0.95)');
      bloom.addColorStop(0.22, `rgba(${SCENE.halo},0.55)`);
      bloom.addColorStop(1, `rgba(${SCENE.glow},0)`);
      x.fillStyle = bloom;
      x.beginPath(); x.arc(c0, c0, r * 1.85, 0, Math.PI * 2); x.fill();
      const body = x.createRadialGradient(c0 - r * 0.36, c0 - r * 0.42, r * 0.05, c0, c0, r);
      body.addColorStop(0, SCENE.sphere[0]);
      body.addColorStop(0.5, SCENE.sphere[1]);
      body.addColorStop(0.86, SCENE.sphere[2]);
      body.addColorStop(1, SCENE.sphere[3]);
      x.fillStyle = body;
      x.beginPath(); x.arc(c0, c0, r, 0, Math.PI * 2); x.fill();
      x.strokeStyle = 'rgba(255,255,255,0.9)';
      x.lineWidth = 2;
      x.beginPath(); x.arc(c0, c0, r - 1, 0, Math.PI * 2); x.stroke();
      const logo = r * 1.18;
      x.fillStyle = SCENE.ink;
      x.beginPath();
      LOGO_DOTS.forEach(([lx, ly, d]) => {
        const dx = c0 + (lx - 0.5) * logo, dy = c0 + (ly - 0.5) * logo;
        x.moveTo(dx + d * logo, dy);
        x.arc(dx, dy, d * logo, 0, Math.PI * 2);
      });
      x.fill();
      return { canvas: c, S };
    }

    function drawSphere() {
      const { canvas: c, S } = sphereSprite;
      ctx.drawImage(c, L.cx - S / 2, L.cy - S / 2, S, S);
    }

    function draw(t) {
      if (!L || !backdrop) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, L.w, L.h);
      drawWave(t);
      drawSparks(t);
      drawRings(false, t);
      drawNodes(false, t);
      drawTiles(false, t);
      drawSphere();
      drawRings(true, t);
      drawNodes(true, t);
      drawTiles(true, t);
    }

    function resize() {
      const w = canvas.clientWidth, hgt = canvas.clientHeight;
      if (!w || !hgt) return;
      dpr = Math.min(w >= 900 ? 2 : 3, window.devicePixelRatio || 1);
      canvas.width = back.width = Math.round(w * dpr);
      canvas.height = back.height = Math.round(hgt * dpr);
      ctx.imageSmoothingQuality = 'high';
      L = layout(w, hgt);
      backdrop = paintBackdrop();
      bctx.drawImage(backdrop, 0, 0);
      glyphs = makeGlyphs();
      bloomSprite = makeBloom();
      sphereSprite = makeSphere();
      sprites.clear();
      refresh();
    }
    function tick(now) {
      time += last ? Math.min(64, now - last) * SCENE_SPEED : 0;
      last = now;
      draw(time);
      frame = requestAnimationFrame(tick);
    }
    function refresh() {
      if (disposed) return;
      cancelAnimationFrame(frame);
      last = 0;
      if (!visible || document.hidden) return;
      draw(time);
      if (!reduced.matches && !freeze.current) frame = requestAnimationFrame(tick);
    }
    function point(e) {
      const rect = canvas.getBoundingClientRect();
      pointer.x = Math.max(-0.5, Math.min(0.5, (e.clientX - rect.left) / rect.width - 0.5));
      pointer.y = Math.max(-0.5, Math.min(0.5, (e.clientY - rect.top) / rect.height - 0.5));
    }
    sync.current = refresh;
    const size = new ResizeObserver(resize);
    const viewport = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; refresh(); });
    size.observe(canvas);
    viewport.observe(canvas);
    reduced.addEventListener('change', refresh);
    document.addEventListener('visibilitychange', refresh);
    window.addEventListener('pointermove', point, { passive: true });
    return () => {
      disposed = true;
      sync.current = null;
      cancelAnimationFrame(frame);
      size.disconnect();
      viewport.disconnect();
      reduced.removeEventListener('change', refresh);
      document.removeEventListener('visibilitychange', refresh);
      window.removeEventListener('pointermove', point);
    };
  }, []);
  return h('div', { className: 'orbit-stage', 'aria-hidden': true }, h('canvas', { ref: backRef }), h('canvas', { ref: canvasRef }));
}
