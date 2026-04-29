// Hero.jsx — Premium cinematic brand scene for AI visibility.

const HERO_AUDIT_SCENARIOS = [
  {
    id: 'visibility',
    label: 'Sample evidence snapshot',
    status: 'Anonymized sample',
    trust: 'Anonymized example · EU AI Act · Source trace',
    metrics: [
      { label: 'Visibility', value: 82, suffix: '/100', pad: 2 },
      { label: 'Risk drift', value: 3, suffix: ' findings' },
      { label: 'AI surfaces', value: 30, suffix: '+' }
    ]
  },
  {
    id: 'sources',
    label: 'Sample source trace',
    status: 'Anonymized sample',
    trust: 'Official pages · stale sources · citation gaps',
    metrics: [
      { label: 'Source quality', value: 74, suffix: '/100', pad: 2 },
      { label: 'Unsupported', value: 4, suffix: ' claims' },
      { label: 'Official pages', value: 9, suffix: '' }
    ]
  },
  {
    id: 'correction',
    label: 'Sample correction packet',
    status: 'Anonymized sample',
    trust: 'Prompts · screenshots · source diffs',
    metrics: [
      { label: 'Severity', value: 6, suffix: '/10' },
      { label: 'Owners', value: 3, suffix: ' teams' },
      { label: 'Packet', value: 18, suffix: ' items' }
    ]
  }
];

function formatHeroMetric(metric, progress) {
  const value = Math.round(metric.value * progress);
  const formatted = metric.pad ? String(value).padStart(metric.pad, '0') : String(value);
  return `${formatted}${metric.suffix}`;
}

function Hero() {
  const canvasRef = React.useRef(null);
  const panelRef = React.useRef(null);
  const animRef = React.useRef(null);
  const pointerRef = React.useRef({ x: 0, y: 0 });
  const [panelLive, setPanelLive] = React.useState(false);
  const [panelScenario, setPanelScenario] = React.useState(() => {
    try {
      const stored = Number(window.localStorage.getItem('lunoryx-panel-scenario') || '-1');
      return (stored + 1) % HERO_AUDIT_SCENARIOS.length;
    } catch (_) {
      return 0;
    }
  });
  const [metricProgress, setMetricProgress] = React.useState(0);

  React.useEffect(() => {
    try {
      window.localStorage.setItem('lunoryx-panel-scenario', String(panelScenario));
    } catch (_) {}
  }, [panelScenario]);

  React.useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;

    if (!('IntersectionObserver' in window)) {
      setPanelLive(true);
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) setPanelLive(true);
        else setPanelLive(false);
      });
    }, { threshold: 0.32 });

    observer.observe(panel);

    return () => {
      observer.disconnect();
    };
  }, []);

  React.useEffect(() => {
    if (!panelLive) return undefined;
    const interval = window.setInterval(() => {
      setPanelScenario(index => (index + 1) % HERO_AUDIT_SCENARIOS.length);
    }, 6200);
    return () => window.clearInterval(interval);
  }, [panelLive]);

  React.useEffect(() => {
    if (!panelLive) return undefined;
    let raf = null;
    const start = performance.now();
    const duration = 980;
    setMetricProgress(0);

    const tick = (now) => {
      const raw = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - raw, 3);
      setMetricProgress(eased);
      if (raw < 1) raf = requestAnimationFrame(tick);
      else setMetricProgress(1);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [panelLive, panelScenario]);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const nodes = [];
    const particles = [];
    const logoImg = new Image();
    logoImg.src = '../../assets/lunoryx-o-white.png';
    const providerOrbit = [
      { name: 'OpenAI', file: 'openai.svg', angle: -2.48, lane: 1, speed: 0.00128 },
      { name: 'Claude', file: 'claude.svg', angle: -3.08, lane: 1, speed: 0.00118 },
      { name: 'Gemini', file: 'gemini.svg', angle: 2.76, lane: 2, speed: 0.00112 },
      { name: 'Perplexity', file: 'perplexity.svg', angle: 2.04, lane: 2, speed: 0.00104 },
      { name: 'Mistral', file: 'mistral.svg', angle: 0.86, lane: 1, speed: 0.00122 },
      { name: 'DeepSeek', file: 'deepseek.svg', angle: 0.16, lane: 2, speed: 0.00098 },
      { name: 'Grok', file: 'grok.svg', angle: 1.44, lane: 0, speed: 0.00116 },
      { name: 'Qwen', file: 'qwen.svg', angle: -0.62, lane: 2, speed: 0.00108 },
      { name: 'Kimi', file: 'kimi.svg', angle: -1.24, lane: 1, speed: 0.0012 },
      { name: 'Meta', file: 'meta.svg', angle: 2.44, lane: 1, speed: 0.00114 }
    ];
    const providerImages = new Map();
    providerOrbit.forEach(({ file }) => {
      const img = new Image();
      img.src = `../../assets/providers/${file}?v=brand-logos-3`;
      providerImages.set(file, img);
    });
    let dpr = 1;
    let active = true;
    let resizeTimer = null;
    let resizeFrame = null;

    function resize() {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      canvas.width = Math.floor(rect.width * dpr);
      canvas.height = Math.floor(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      seed();
    }

    function scheduleResize() {
      cancelAnimationFrame(resizeFrame);
      clearTimeout(resizeTimer);
      resizeFrame = requestAnimationFrame(() => {
        resize();
        resizeTimer = setTimeout(resize, 120);
      });
    }

    function seed() {
      const rect = canvas.getBoundingClientRect();
      nodes.length = 0;
      particles.length = 0;
      const count = rect.width < 700 ? 12 : 22;
      for (let i = 0; i < count; i++) {
        nodes.push({
          a: Math.random() * Math.PI * 2,
          r: 0.34 + Math.random() * 0.56,
          lane: i % 4,
          z: 0.18 + Math.random() * 0.82,
          speed: 0.00018 + Math.random() * 0.00034,
          label: ['ChatGPT', 'Claude', 'Gemini', 'Perplexity', 'Source', 'Risk'][i % 6]
        });
      }
      const particleCount = rect.width < 700 ? 18 : 36;
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          a: Math.random() * Math.PI * 2,
          r: 0.58 + Math.random() * 1.95,
          lane: i % 4,
          size: 0.35 + Math.random() * 1.05,
          alpha: 0.08 + Math.random() * 0.24,
          speed: 0.00009 + Math.random() * 0.00014
        });
      }
    }

    function drawGrid(w, h, time, px, py, coreX, coreY, coreRadius) {
      const horizon = Math.min(h * 0.63, coreY + coreRadius * 0.18) + py * 4;
      const vanishing = coreX + px * 8;
      ctx.save();
      ctx.lineWidth = 1;
      for (let i = -14; i <= 14; i++) {
        const x = w * 0.5 + i * 58 + px * 18;
        const centerWeight = 1 - Math.min(1, Math.abs(i) / 14);
        const lineAlpha = 0.018 + centerWeight * 0.05;
        const start = 0;
        const startX = vanishing + (x - vanishing) * start;
        const startY = horizon + Math.pow(start, 1.75) * (h * 0.42);
        const lineGradient = ctx.createLinearGradient(startX, startY, x, h + 70);
        lineGradient.addColorStop(0, 'rgba(97,238,194,0)');
        lineGradient.addColorStop(0.018, `rgba(97,238,194,${(lineAlpha * 0.12).toFixed(3)})`);
        lineGradient.addColorStop(0.12, `rgba(97,238,194,${(lineAlpha * 0.62).toFixed(3)})`);
        lineGradient.addColorStop(1, `rgba(97,238,194,${lineAlpha.toFixed(3)})`);
        ctx.strokeStyle = lineGradient;
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(x, h + 70);
        ctx.stroke();
      }
      ctx.strokeStyle = 'rgba(97,238,194,0.12)';
      for (let i = 3; i < 18; i++) {
        const t = i / 18;
        const y = horizon + Math.pow(t, 1.75) * (h * 0.42);
        ctx.globalAlpha = 0.01 + t * 0.18;
        ctx.beginPath();
        ctx.moveTo(0, y + Math.sin(time * 0.001 + i) * 1.4);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
      const intersectionMask = ctx.createRadialGradient(vanishing, horizon, 0, vanishing, horizon, Math.max(42, coreRadius * 0.42));
      intersectionMask.addColorStop(0, 'rgba(3,5,4,0.72)');
      intersectionMask.addColorStop(0.34, 'rgba(3,5,4,0.26)');
      intersectionMask.addColorStop(1, 'rgba(3,5,4,0)');
      ctx.globalAlpha = 1;
      ctx.fillStyle = intersectionMask;
      ctx.fillRect(vanishing - coreRadius, horizon - coreRadius, coreRadius * 2, coreRadius * 2);
      const reflectionY = horizon + coreRadius * 0.52;
      const reflection = ctx.createRadialGradient(coreX, reflectionY, coreRadius * 0.48, coreX, reflectionY, coreRadius * 2.8);
      reflection.addColorStop(0, 'rgba(97,238,194,0.014)');
      reflection.addColorStop(0.42, 'rgba(97,238,194,0.008)');
      reflection.addColorStop(1, 'rgba(97,238,194,0)');
      ctx.globalAlpha = 1;
      ctx.fillStyle = reflection;
      ctx.fillRect(0, 0, w, h);

      if (w >= 760) {
        ctx.save();
        ctx.font = '12px JetBrains Mono, monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const streams = 26;
        const fract = v => v - Math.floor(v);
        const bitHash = (a, b, c) => fract(Math.sin(a * 12.9898 + b * 78.233 + c * 37.719 + 1.41) * 43758.5453);
        const bitsPerStream = 14;
        for (let col = 0; col < streams; col++) {
          const u = streams === 1 ? 0 : col / (streams - 1) - 0.5;
          const colSpeed = 0.00022 + bitHash(col, 1, 0) * 0.00045;
          const colOffset = bitHash(col, 2, 0);
          const phase = (time * colSpeed + colOffset) % 1;
          const headLit = bitHash(col, 3, 0) > 0.42;
          for (let bitIndex = 0; bitIndex < bitsPerStream; bitIndex++) {
            const rawT = (phase + bitIndex / bitsPerStream) % 1;
            const t = 0.025 + rawT * 0.975;
            const y = horizon + Math.pow(t, 1.34) * (h * 0.4);
            const spread = 80 + t * w * 0.56;
            const x = vanishing + u * spread;
            const tb = Math.floor(time * 0.0014 + col * 0.13 + bitIndex * 0.41);
            const bit = bitHash(col, bitIndex, tb) > 0.5 ? '1' : '0';
            const edgeFade = 1 - Math.min(0.78, Math.abs(u) * 1.18);
            const trailFade = Math.max(0.16, 1 - bitIndex * 0.062);
            const depthFade = 0.55 + t * 0.58;
            const brightness = 0.55 + bitHash(col, bitIndex, 6) * 0.7;
            const alpha = Math.min(0.46, (0.11 + t * 0.15) * edgeFade * trailFade * depthFade * brightness);
            if (bitIndex === 0 && headLit) {
              ctx.shadowColor = 'rgba(182,255,224,0.42)';
              ctx.shadowBlur = 8;
              ctx.fillStyle = `rgba(220,255,238,${Math.min(0.52, alpha * 1.55).toFixed(3)})`;
            } else {
              ctx.shadowBlur = 0;
              ctx.fillStyle = `rgba(97,238,194,${alpha.toFixed(3)})`;
            }
            ctx.fillText(bit, x, y);
          }
        }
        ctx.shadowBlur = 0;
        ctx.restore();
      }
      ctx.restore();
    }

    function draw(time) {
      if (!active) return;
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      if (!w || !h) {
        animRef.current = requestAnimationFrame(draw);
        return;
      }
      const px = Math.max(-1, Math.min(1, pointerRef.current.x || 0));
      const py = Math.max(-1, Math.min(1, pointerRef.current.y || 0));
      ctx.clearRect(0, 0, w, h);

      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#030504');
      bg.addColorStop(0.48, '#070909');
      bg.addColorStop(1, '#101312');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      const visualCenterX = w < 760 ? w * 0.5 : w * 0.57;
      const visualCenterY = w < 760 ? h * 0.5 : h * 0.52;
      const glow = ctx.createRadialGradient(visualCenterX + px * 28, visualCenterY + py * 18, 20, visualCenterX, visualCenterY, Math.max(w, h) * 0.58);
      glow.addColorStop(0, 'rgba(97,238,194,0.13)');
      glow.addColorStop(0.3, 'rgba(97,238,194,0.045)');
      glow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      const cx = visualCenterX + px * 22;
      const cy = visualCenterY + py * 12;
      const radius = Math.min(w, h) * (w < 700 ? 0.155 : 0.205);
      const orbitTilt = -0.18;
      const calmZone = w < 760 ? null : { x: w * 0.56, y: h * 0.22, w: w * 0.38, h: h * 0.32 };

      drawGrid(w, h, time, px, py, cx, cy, radius);

      function calmFactor(x, y) {
        if (!calmZone) return 1;
        const pad = 90;
        const dx = Math.max(calmZone.x - x, x - (calmZone.x + calmZone.w), 0);
        const dy = Math.max(calmZone.y - y, y - (calmZone.y + calmZone.h), 0);
        const dist = Math.hypot(dx, dy);
        const t = Math.min(1, dist / pad);
        return 0.42 + (t * t * (3 - 2 * t)) * 0.58;
      }

      function textQuietFactor(x, y) {
        if (w < 900) return 1;
        const dx = Math.max(0, x - w * 0.5);
        const dyTop = Math.max(0, h * 0.12 - y);
        const dyBot = Math.max(0, y - h * 0.62);
        const dist = Math.hypot(dx, Math.max(dyTop, dyBot));
        const pad = 130;
        const t = Math.min(1, dist / pad);
        return 0.045 + (t * t * (3 - 2 * t)) * 0.955;
      }

      function angleDistance(a, b) {
        return Math.atan2(Math.sin(a - b), Math.cos(a - b));
      }

      function projectOrbit(angle, lane, scale = 1) {
        const laneIndex = Math.max(0, Math.min(3, lane));
        const laneScale = (1.2 + laneIndex * 0.29 + Math.sin(time * 0.00022 + laneIndex * 2.1) * 0.035) * scale;
        const tilt = orbitTilt + laneIndex * 0.48 + Math.sin(time * 0.00018 + laneIndex * 1.7) * 0.08;
        const rx = radius * laneScale;
        const ry = radius * (0.36 + laneIndex * 0.055 + Math.cos(time * 0.00016 + laneIndex) * 0.018) * scale;
        const ca = Math.cos(angle);
        const sa = Math.sin(angle);
        const ct = Math.cos(tilt);
        const st = Math.sin(tilt);
        return {
          x: cx + ca * rx * ct - sa * ry * st,
          y: cy + ca * rx * st + sa * ry * ct,
          front: sa > -0.08,
          depth: (sa + 1) / 2
        };
      }

      function getProviderState(provider, i) {
        const orbitLane = provider.lane + Math.sin(time * 0.00034 + i * 0.84) * 0.22;
        const orbitScale = 0.96 + Math.cos(time * 0.00026 + i) * 0.035;
        const angle = provider.angle + time * provider.speed;
        return {
          provider,
          index: i,
          angle,
          orbitLane,
          orbitScale,
          p: projectOrbit(angle, orbitLane, orbitScale)
        };
      }

      function drawOrbitLane(lane, frontPass, providerStates) {
        const segments = 88;
        ctx.save();
        ctx.lineCap = 'round';
        for (let i = 0; i < segments; i++) {
          const a1 = (Math.PI * 2 * i) / segments;
          const a2 = (Math.PI * 2 * (i + 1)) / segments;
          const am = (a1 + a2) * 0.5;
          const p1 = projectOrbit(a1, lane);
          const p2 = projectOrbit(a2, lane);
          const isFront = p1.front && p2.front;
          if (frontPass !== isFront) continue;
          let influence = 0;
          providerStates.forEach((state) => {
            const laneDistance = Math.abs(state.orbitLane - lane);
            if (laneDistance > 0.86) return;
            const proximity = Math.max(0, 1 - Math.abs(angleDistance(am, state.angle)) / 0.88);
            const tail = Math.max(0, 1 - Math.abs(angleDistance(am, state.angle - 0.32)) / 1.18);
            const laneWeight = Math.max(0, 1 - laneDistance * 0.68);
            influence = Math.max(influence, (Math.pow(proximity, 2.2) * 0.94 + Math.pow(tail, 2.8) * 0.38) * laneWeight);
          });
          if (influence < 0.015) continue;
          const calm = Math.min(calmFactor(p1.x, p1.y), calmFactor(p2.x, p2.y));
          const quiet = Math.min(textQuietFactor(p1.x, p1.y), textQuietFactor(p2.x, p2.y));
          const base = isFront ? 0.018 : 0.011;
          const dynamic = isFront ? 0.175 : 0.075;
          const alpha = (base + dynamic * influence) * calm * quiet;
          ctx.strokeStyle = `rgba(97,238,194,${alpha.toFixed(3)})`;
          ctx.lineWidth = (isFront ? 0.58 : 0.38) + influence * (isFront ? 0.72 : 0.36);
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
        ctx.restore();
      }

      function drawProviderLogos(providerStates, frontPass) {
        if (w < 720) return;
        providerStates.forEach((state) => {
          const { provider, p } = state;
          if (p.front !== frontPass) return;
          const localCalm = textQuietFactor(p.x, p.y);
          const chip = 13 + p.depth * 5;
          const alpha = (0.68 + p.depth * 0.2) * localCalm;
          const img = providerImages.get(provider.file);
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.shadowColor = 'rgba(97,238,194,0.34)';
          ctx.shadowBlur = 7;
          ctx.fillStyle = 'rgba(246,255,252,0.92)';
          ctx.strokeStyle = 'rgba(97,238,194,0.34)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(p.x, p.y, chip, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.shadowBlur = 0;
          if (img && img.complete && img.naturalWidth) {
            const icon = chip * 1.28;
            ctx.drawImage(img, p.x - icon / 2, p.y - icon / 2, icon, icon);
          } else {
            ctx.fillStyle = '#07100d';
            ctx.font = `${Math.max(8, chip * 0.82)}px JetBrains Mono, monospace`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(provider.name[0], p.x, p.y + 0.5);
          }
          ctx.restore();
        });
      }

      function drawCoreResonance(providerStates) {
        ctx.save();
        ctx.lineCap = 'round';
        providerStates.forEach((state, i) => {
          const { p } = state;
          const dx = p.x - cx;
          const dy = p.y - cy;
          const distance = Math.hypot(dx, dy);
          const nearBand = Math.max(0, 1 - Math.abs(distance - radius * 1.18) / (radius * 1.35));
          const alpha = nearBand * (0.055 + p.depth * 0.075) * calmFactor(p.x, p.y);
          if (alpha < 0.012) return;
          const a = Math.atan2(dy, dx);
          const arcRadius = coreRadius * (1.03 + (i % 3) * 0.035);
          const arcSpan = 0.075 + nearBand * 0.055;
          ctx.strokeStyle = `rgba(97,238,194,${alpha.toFixed(3)})`;
          ctx.lineWidth = 0.75 + nearBand * 0.45;
          ctx.beginPath();
          ctx.arc(cx, cy, arcRadius, a - arcSpan, a + arcSpan);
          ctx.stroke();
        });
        ctx.restore();
      }

      const providerStates = providerOrbit.map(getProviderState);

      ctx.save();
      for (let lane = 0; lane < 3; lane++) drawOrbitLane(lane, false, providerStates);
      ctx.restore();

      particles.forEach((particle, i) => {
        const p = projectOrbit(particle.a + time * particle.speed, particle.lane, particle.r);
        const localCalm = calmFactor(p.x, p.y);
        const coreBias = 1 - Math.min(0.72, Math.hypot(p.x - cx, p.y - cy) / (radius * 4.2));
        const alpha = (particle.alpha * 0.72 + coreBias * 0.065) * localCalm;
        if (alpha < 0.018) return;
        ctx.fillStyle = i % 11 === 0 ? `rgba(232,255,250,${alpha.toFixed(3)})` : `rgba(97,238,194,${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, particle.size * (0.55 + p.depth * 0.28), 0, Math.PI * 2);
        ctx.fill();
      });

      nodes.forEach((node, i) => {
        const p = projectOrbit(node.a + time * node.speed * 1.85, node.lane, node.r);
        if (!p.front) return;
        const depth = 0.65 + p.depth * 0.9;
        const localCalm = calmFactor(p.x, p.y);
        const alpha = (0.2 + p.depth * 0.28) * localCalm;
        if (i % 4 === 0 && localCalm > 0.4) {
          ctx.strokeStyle = `rgba(97,238,194,${(alpha * 0.13).toFixed(3)})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(p.x, p.y);
          ctx.stroke();
        }
        ctx.save();
        ctx.fillStyle = `rgba(97,238,194,${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.25 * depth, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      drawProviderLogos(providerStates, false);

      const coreRadius = radius * 0.72;
      const coreAura = ctx.createRadialGradient(cx, cy, coreRadius * 0.3, cx, cy, radius * 1.08);
      coreAura.addColorStop(0, 'rgba(97,238,194,0.045)');
      coreAura.addColorStop(0.46, 'rgba(97,238,194,0.018)');
      coreAura.addColorStop(1, 'rgba(97,238,194,0)');
      ctx.fillStyle = coreAura;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.08, 0, Math.PI * 2);
      ctx.fill();

      const core = ctx.createRadialGradient(cx - coreRadius * 0.18, cy - coreRadius * 0.2, coreRadius * 0.08, cx, cy, coreRadius);
      core.addColorStop(0, 'rgba(16,26,23,0.98)');
      core.addColorStop(0.54, 'rgba(5,8,8,0.99)');
      core.addColorStop(1, 'rgba(0,0,0,1)');
      ctx.fillStyle = core;
      ctx.beginPath();
      ctx.arc(cx, cy, coreRadius, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.strokeStyle = 'rgba(97,238,194,0.12)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, coreRadius * 1.02, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,0.045)';
      ctx.beginPath();
      ctx.arc(cx, cy, coreRadius * 0.48, 0, Math.PI * 2);
      ctx.stroke();
      for (let i = 0; i < 24; i++) {
        const a = (Math.PI * 2 * i) / 24;
        const inner = coreRadius * 1.06;
        const outer = coreRadius * (i % 4 === 0 ? 1.12 : 1.09);
        ctx.strokeStyle = `rgba(97,238,194,${i % 4 === 0 ? 0.16 : 0.055})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * inner, cy + Math.sin(a) * inner);
        ctx.lineTo(cx + Math.cos(a) * outer, cy + Math.sin(a) * outer);
        ctx.stroke();
      }
      ctx.restore();

      drawCoreResonance(providerStates);

      ctx.save();
      ctx.globalAlpha = 0.9;
      const logoSize = Math.max(42, Math.min(82, coreRadius * 0.66));
      ctx.fillStyle = 'rgba(255,255,255,0.035)';
      ctx.beginPath();
      ctx.arc(cx, cy, logoSize * 0.72, 0, Math.PI * 2);
      ctx.fill();
      if (logoImg.complete && logoImg.naturalWidth) {
        ctx.drawImage(logoImg, cx - logoSize / 2, cy - logoSize / 2, logoSize, logoSize);
      } else {
        ctx.fillStyle = 'rgba(248,250,249,0.84)';
        ctx.font = `${Math.round(logoSize * 0.42)}px JetBrains Mono, monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('L', cx, cy);
      }
      ctx.restore();

      ctx.save();
      for (let lane = 0; lane < 3; lane++) drawOrbitLane(lane, true, providerStates);
      ctx.restore();

      drawProviderLogos(providerStates, true);

      ctx.fillStyle = 'rgba(250,250,250,0.42)';
      ctx.font = `${w < 700 ? 11 : 13}px JetBrains Mono, monospace`;
      ctx.textAlign = 'center';
      ctx.fillText('LUNORYX', cx, cy + radius + 34);

      const vignette = ctx.createRadialGradient(w * 0.5, h * 0.52, h * 0.08, w * 0.5, h * 0.52, Math.max(w, h) * 0.72);
      vignette.addColorStop(0, 'rgba(0,0,0,0)');
      vignette.addColorStop(1, 'rgba(0,0,0,0.72)');
      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, w, h);

      animRef.current = requestAnimationFrame(draw);
    }

    function startAnimation() {
      active = true;
      cancelAnimationFrame(animRef.current);
      animRef.current = requestAnimationFrame(draw);
    }

    function stopAnimation() {
      active = false;
      cancelAnimationFrame(animRef.current);
    }

    function restoreScene() {
      active = true;
      pointerRef.current = { x: 0, y: 0 };
      resize();
      scheduleResize();
      startAnimation();
    }

    function onVisibilityChange() {
      if (document.hidden) stopAnimation();
      else restoreScene();
    }

    function onPointer(e) {
      const rect = canvas.getBoundingClientRect();
      const visible = rect.bottom > 0 && rect.top < window.innerHeight && rect.right > 0 && rect.left < window.innerWidth;
      const inside = e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom;
      if (!visible || !inside) {
        pointerRef.current = { x: 0, y: 0 };
        return;
      }
      pointerRef.current = {
        x: Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width - 0.5) * 2)),
        y: Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height - 0.5) * 2))
      };
    }

    function resetPointerWhenHidden() {
      const rect = canvas.getBoundingClientRect();
      if (rect.bottom <= 0 || rect.top >= window.innerHeight) {
        pointerRef.current = { x: 0, y: 0 };
      }
    }

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('orientationchange', scheduleResize);
    window.addEventListener('pageshow', restoreScene);
    window.addEventListener('pointermove', onPointer);
    window.addEventListener('scroll', resetPointerWhenHidden, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(scheduleResize);
    startAnimation();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('orientationchange', scheduleResize);
      window.removeEventListener('pageshow', restoreScene);
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('scroll', resetPointerWhenHidden);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      clearTimeout(resizeTimer);
      cancelAnimationFrame(resizeFrame);
      stopAnimation();
    };
  }, []);

  const scenario = HERO_AUDIT_SCENARIOS[panelScenario];
  const metrics = scenario.metrics.map(metric => [metric.label, formatHeroMetric(metric, metricProgress)]);

  return React.createElement('section', {
    id: 'hero',
    style: { position: 'relative', height: '100svh', minHeight: 720, overflow: 'hidden', background: '#030504', borderBottom: '1px solid rgba(97,238,194,0.10)' }
  }, [
    React.createElement('style', { key: 'layout-style' }, `
      .hero-live-panel {
        justify-self: end;
        width: min(380px, 100%);
        position: relative;
        overflow: hidden;
        isolation: isolate;
      }
      .hero-live-panel::before {
        content: "";
        position: absolute;
        inset: 0;
        z-index: -1;
        pointer-events: none;
        background: linear-gradient(90deg, transparent 0%, rgba(97,238,194,0.10) 48%, rgba(255,255,255,0.05) 52%, transparent 70%);
        opacity: 0;
        transform: translateX(-115%);
      }
      .hero-live-panel::after {
        content: "";
        position: absolute;
        inset: 0;
        z-index: -1;
        pointer-events: none;
        border: 1px solid rgba(97,238,194,0);
        box-shadow: inset 0 0 0 rgba(97,238,194,0), 0 0 0 rgba(97,238,194,0);
        transition: border-color 700ms ease, box-shadow 700ms ease;
      }
      .hero-live-panel.is-live::before {
        animation: lunoryx-live-scan 6.6s cubic-bezier(0.2, 0, 0, 1) 620ms infinite;
      }
      .hero-live-panel.is-live::after {
        border-color: rgba(97,238,194,0.10);
        box-shadow: inset 0 0 34px rgba(97,238,194,0.035), 0 0 42px rgba(97,238,194,0.045);
      }
      .hero-live-status {
        display: inline-flex;
        align-items: center;
        gap: 8px;
      }
      .hero-live-status::before {
        content: "";
        width: 5px;
        height: 5px;
        border-radius: 999px;
        background: #61eec2;
        box-shadow: 0 0 12px rgba(97,238,194,0.58);
        opacity: 0.7;
        animation: lunoryx-signal-pulse 3.8s ease-in-out infinite;
      }
      .hero-live-row {
        opacity: 0;
        transform: translateY(10px);
        transition:
          opacity 620ms cubic-bezier(0.2, 0, 0, 1),
          transform 620ms cubic-bezier(0.2, 0, 0, 1),
          border-color 620ms ease;
        transition-delay: var(--row-delay, 0ms);
      }
      .hero-live-panel.is-live .hero-live-row {
        opacity: 1;
        transform: translateY(0);
      }
      .hero-live-value {
        font-variant-numeric: tabular-nums;
        transition: text-shadow 620ms ease, color 620ms ease;
      }
      .hero-live-panel.is-live .hero-live-value {
        text-shadow: 0 0 22px rgba(97,238,194,0.12);
      }
      .hero-live-stack {
        animation: lunoryx-panel-content-in 680ms cubic-bezier(0.2, 0, 0, 1) both;
      }
      @keyframes lunoryx-live-scan {
        0% { opacity: 0; transform: translateX(-115%); }
        8% { opacity: 0.78; }
        24% { opacity: 0; transform: translateX(115%); }
        100% { opacity: 0; transform: translateX(115%); }
      }
      @keyframes lunoryx-signal-pulse {
        0%, 100% { opacity: 0.48; transform: scale(0.86); }
        48% { opacity: 1; transform: scale(1.18); }
      }
      @keyframes lunoryx-panel-content-in {
        0% { opacity: 0.42; transform: translateY(6px); }
        100% { opacity: 1; transform: translateY(0); }
      }
      @media (prefers-reduced-motion: reduce) {
        .hero-live-panel::before,
        .hero-live-status::before,
        .hero-live-stack {
          animation: none !important;
        }
        .hero-live-row {
          opacity: 1 !important;
          transform: none !important;
          transition: none !important;
        }
      }
      @media (min-width: 980px) {
        .hero-live-panel {
          position: absolute;
          top: clamp(92px, 13svh, 132px);
          right: max(24px, calc((100vw - 1120px) / 2));
          width: min(340px, 28vw);
        }
      }
    `),
    React.createElement('canvas', { key: 'scene', ref: canvasRef, 'aria-hidden': true, style: { position: 'absolute', inset: 0, width: '100%', height: '100%', zIndex: 0, pointerEvents: 'none' } }),
    React.createElement('div', { key: 'grain', 'aria-hidden': true, style: { position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none', opacity: 0.18, backgroundImage: 'linear-gradient(rgba(255,255,255,.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.025) 1px, transparent 1px)', backgroundSize: '52px 52px' } }),
    React.createElement('div', { key: 'content', style: { position: 'relative', zIndex: 2, height: '100%', display: 'grid', gridTemplateRows: '1fr auto', alignItems: 'center', padding: 'clamp(84px, 12svh, 112px) 24px clamp(24px, 4svh, 34px)' } }, [
      React.createElement('div', { key: 'main', style: { width: 'min(1120px,100%)', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,420px),1fr))', gap: 36, alignItems: 'center' } }, [
        React.createElement('div', { key: 'copy', style: { maxWidth: 620 } }, [
          React.createElement('p', { key: 'eyebrow', style: { fontSize: 12, fontWeight: 700, color: '#61eec2', textTransform: 'uppercase', letterSpacing: '0.18em', marginBottom: 'clamp(16px, 2.4svh, 24px)' } }, 'AI visibility for legal, healthcare & finance'),
          React.createElement('h1', { key: 'h1', style: {
            fontSize: 'clamp(3.1rem, min(6.8vw, 10svh), 6.45rem)',
            fontWeight: 700,
            lineHeight: 0.92,
            color: '#f8faf9',
            letterSpacing: 0,
            marginBottom: 'clamp(18px, 3svh, 28px)',
          } }, 'Audit what AI says about your brand.'),
          React.createElement('p', { key: 'sub', style: {
            fontSize: 'clamp(1.02rem, 1.55vw, 1.22rem)',
            fontWeight: 300,
            color: '#b8bebc',
            lineHeight: 1.62,
            margin: '0 0 clamp(26px, 4svh, 38px)',
            maxWidth: 560,
          } }, 'Lunoryx gives regulated teams a live evidence layer for how AI systems describe, source, and risk-score their company.'),
          React.createElement('div', { key: 'actions', style: { display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' } }, [
            React.createElement('a', { key: 'primary',
              href: '#cta',
              style: {
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                minHeight: 48, padding: '0 28px',
                fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.10em',
                background: '#61eec2', color: '#04100d', borderRadius: 2,
                textDecoration: 'none', boxShadow: '0 0 42px rgba(97,238,194,0.24)', whiteSpace: 'nowrap',
              }
            }, 'Request audit'),
            React.createElement('a', { key: 'secondary',
              href: '#sample-report',
              style: {
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                minHeight: 48, padding: '0 20px',
                fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.10em',
                color: '#f8faf9', border: '1px solid rgba(248,250,249,0.16)', borderRadius: 2,
                background: 'rgba(255,255,255,0.025)', backdropFilter: 'blur(12px)',
                textDecoration: 'none', whiteSpace: 'nowrap',
              }
            }, 'See evidence')
          ]),
        ]),
        React.createElement('div', { key: 'panel', ref: panelRef, className: `hero-live-panel${panelLive ? ' is-live' : ''}`, style: { border: '1px solid rgba(255,255,255,0.11)', background: 'linear-gradient(145deg, rgba(15,22,20,0.66), rgba(8,11,10,0.50))', boxShadow: '0 28px 80px rgba(0,0,0,0.42)', backdropFilter: 'blur(10px)', padding: 14 } }, [
          React.createElement('div', { key: 'label', style: { display: 'flex', justifyContent: 'space-between', gap: 12, marginBottom: 22, color: '#77807d', fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.16em', fontFamily: 'JetBrains Mono, monospace' } }, [
            React.createElement('span', { key: 'l' }, scenario.label),
            React.createElement('span', { key: 'r', className: 'hero-live-status', style: { color: '#61eec2' } }, scenario.status)
          ]),
          React.createElement('div', { key: scenario.id, className: 'hero-live-stack', style: { display: 'grid', gap: 10 } },
            metrics.map(([label, value], i) => React.createElement('div', { key: label, className: 'hero-live-row', style: { '--row-delay': `${180 + i * 120}ms`, display: 'grid', gridTemplateColumns: '1fr auto', alignItems: 'center', gap: 18, borderTop: '1px solid rgba(255,255,255,0.09)', paddingTop: 12 } }, [
              React.createElement('span', { key: 'l', style: { color: '#8d9693', fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.12em' } }, label),
              React.createElement('strong', { key: 'v', className: 'hero-live-value', style: { color: '#f8faf9', fontSize: 18, lineHeight: 1 } }, value)
            ]))
          ),
          React.createElement('p', { key: 'trust', style: { marginTop: 12, color: '#8d9693', fontSize: 11, lineHeight: 1.5 } }, scenario.trust)
        ])
      ]),
      React.createElement('div', { key: 'bottom', style: { width: 'min(1120px,100%)', margin: 'clamp(28px, 5svh, 54px) auto 0', display: 'flex', justifyContent: 'space-between', gap: 18, flexWrap: 'wrap', color: '#6f7774', fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.14em' } }, [
        React.createElement('span', { key: 'a' }, 'Precision audit'),
        React.createElement('span', { key: 'b' }, 'Evidence trail'),
        React.createElement('span', { key: 'c' }, 'Correction workflow')
      ])
    ])
  ]);
}

Object.assign(window, { Hero });
