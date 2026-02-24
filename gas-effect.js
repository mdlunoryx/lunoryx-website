// ── Nebula gas effect (adapted from x.ai) ──
// Dual-shader WebGL: turbulent star/gas background + mouse trail
(function gasEffect() {
  var canvas = document.getElementById("gas-canvas");
  if (!canvas || !canvas.parentElement) return;

  canvas.width = canvas.parentElement.clientWidth;
  canvas.height = canvas.parentElement.clientHeight;

  var gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
  if (!gl) return;

  // ── Helpers ──
  var buffers = [], textures = [], framebuffers = [], programs = [];

  function compileShader(type, src) {
    var s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      console.error("Shader error:", gl.getShaderInfoLog(s));
      gl.deleteShader(s);
      return null;
    }
    return s;
  }

  function createProgram(vSrc, fSrc) {
    var vs = compileShader(gl.VERTEX_SHADER, vSrc);
    var fs = compileShader(gl.FRAGMENT_SHADER, fSrc);
    if (!vs || !fs) return null;
    var p = gl.createProgram();
    gl.attachShader(p, vs);
    gl.attachShader(p, fs);
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
      console.error("Link error:", gl.getProgramInfoLog(p));
      return null;
    }
    programs.push(p);
    return p;
  }

  function createRT() {
    var tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA,
      Math.floor(canvas.width * quality),
      Math.floor(canvas.height * quality),
      0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    textures.push(tex);
    return tex;
  }

  function createFB(tex) {
    var fb = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    framebuffers.push(fb);
    return fb;
  }

  function bindProgram(prog, buf) {
    gl.useProgram(prog);
    var loc = gl.getAttribLocation(prog, "aPosition");
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  }

  // ── Generate procedural noise texture ──
  function makeNoiseTexture() {
    var size = 256;
    var data = new Uint8Array(size * size * 4);
    for (var i = 0; i < size * size; i++) {
      var v = Math.random() * 255 | 0;
      data[i * 4] = v;
      data[i * 4 + 1] = v;
      data[i * 4 + 2] = v;
      data[i * 4 + 3] = 255;
    }
    var tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, size, size, 0, gl.RGBA, gl.UNSIGNED_BYTE, data);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
    textures.push(tex);
    return tex;
  }

  // ── Shaders ──
  var vertSrc = [
    "#ifdef GL_FRAGMENT_PRECISION_HIGH",
    "precision highp float;",
    "#else",
    "precision mediump float;",
    "#endif",
    "attribute vec2 aPosition;",
    "varying vec2 vUv;",
    "void main() {",
    "  vUv = 0.5 * aPosition + 0.5;",
    "  gl_Position = vec4(aPosition, 0.0, 1.0);",
    "}"
  ].join("\n");

  // Main fragment: gas/star background (logo parts stripped, colors adapted for Lunoryx)
  var fragStarSrc = [
    "#ifdef GL_FRAGMENT_PRECISION_HIGH",
    "precision highp float;",
    "#else",
    "precision mediump float;",
    "#endif",
    "",
    "varying vec2 vUv;",
    "uniform float uTime;",
    "uniform vec2 uResolution;",
    "uniform sampler2D uNoiseTexture;",
    "uniform sampler2D uTrailTexture;",
    "",
    "#define STAR 5.0",
    "#define FLARE 4.0",
    "#define COLOR vec3(0.75, 0.82, 1.0)",
    "",
    "#define STAR_NUM 12.0",
    "#define STAR_AMP 0.5",
    "#define STAR_SPEED 0.01",
    "#define STAR_VEL vec2(1.0, 0.0)",
    "#define STAR_FREQ 8.0",
    "#define STAR_EXP 1.5",
    "",
    "#define GLOW_RED vec3(0.55, 0.6, 0.8)",
    "#define GLOW_BLUE vec3(0.7, 0.8, 1.0)",
    "",
    "#define TRAIL_EXP vec3(1.4, 1.2, 1.0)",
    "#define TRAIL_STRENGTH 0.35",
    "",
    "#define DITHER 0.008",
    "#define DITHER_RES 64.0",
    "",
    "vec3 gamma_encode(vec3 lrgb) { return sqrt(lrgb); }",
    "",
    "vec2 turbulence(vec2 p, float freq, float num) {",
    "  mat2 rot = mat2(0.6, -0.8, 0.8, 0.6);",
    "  vec2 turb = vec2(0.0);",
    "  for (float i = 0.0; i < STAR_NUM; i++) {",
    "    if (i >= num) break;",
    "    vec2 pos = p + turb + STAR_SPEED * i * uTime * STAR_VEL;",
    "    float phase = freq * (pos * rot).y + STAR_SPEED * uTime * freq;",
    "    turb += rot[0] * sin(phase) / freq;",
    "    rot *= mat2(0.6, -0.8, 0.8, 0.6);",
    "    freq *= STAR_EXP;",
    "  }",
    "  return turb;",
    "}",
    "",
    "vec3 star(inout vec2 p) {",
    "  #define STAR_STRETCH 0.7",
    "  #define STAR_CURVE 0.5",
    "  vec2 suv = p * 2.0 - 1.0;",
    "  vec2 right = suv - vec2(1.0, 0.0);",
    "  right.x *= STAR_STRETCH * uResolution.x / uResolution.y;",
    "  float factor = 1.0 + 0.4 * sin(9.0 * suv.y) * sin(5.0 * (suv.x + 5.0 * uTime * STAR_SPEED));",
    "  vec2 turb = right + factor * STAR_AMP * turbulence(right, STAR_FREQ, STAR_NUM);",
    "  turb.x -= STAR_CURVE * suv.y * suv.y;",
    "  float fade = max(4.0 * suv.y * suv.y - suv.x + 1.2, 0.001);",
    "  float atten = fade * max(0.5 * turb.x, -turb.x);",
    "  float ft = 0.4 * uTime;",
    "  vec2 fp = 8.0 * (turb + 0.5 * STAR_VEL * ft);",
    "  fp *= mat2(0.4, -0.3, 0.3, 0.4);",
    "  float f = cos(fp.x) * sin(fp.y) - 0.5;",
    "  float flare = f * f + 0.5 * suv.y * suv.y - 1.5 * turb.x + 0.6 * cos(0.42 * ft + 1.6 * turb.y) * cos(0.31 * ft - turb.y);",
    "  vec3 col = 0.1 * COLOR * (STAR / (atten * atten) + FLARE / (flare * flare));",
    "  const vec3 chrom = vec3(0.0, 0.1, 0.2);",
    "  col *= exp(p.x *",
    "    cos(turb.y * 5.0 + 0.4 * (uTime + turb.x * 1.0) + chrom) *",
    "    cos(turb.y * 7.0 - 0.5 * (uTime - turb.x * 1.5) + chrom) *",
    "    cos(turb.y * 9.0 + 0.6 * (uTime + turb.x * 2.0) + chrom)",
    "  );",
    "  return col;",
    "}",
    "",
    "void main() {",
    "  vec2 duv = 0.9 * gl_FragCoord.xy / DITHER_RES * mat2(0.8, -0.6, 0.6, 0.8);",
    "  float dither = texture2D(uNoiseTexture, duv).r - 0.5;",
    "  vec2 ratio = min(uResolution.yx / uResolution.xy, 1.0);",
    "  vec4 trailTex = texture2D(uTrailTexture, vUv);",
    "  vec2 suv = vUv * 2.0 - 1.0;",
    "",
    "  vec2 starUv = vUv;",
    "  starUv = vec2(starUv.y, starUv.x);",
    "  starUv += 0.3 * (trailTex.rg - 0.5) * trailTex.b * ratio;",
    "  vec3 col = star(starUv);",
    "",
    "  float vig = 1.0 - abs(suv.x);",
    "  vig *= 0.5 + 0.5 * suv.y;",
    "  col *= vig * vig;",
    "",
    "  col /= 1.0 + col;",
    "  col = clamp(col, 0.0, 1.0);",
    "  col = gamma_encode(col);",
    "",
    "  float yy = suv.x + 0.03;",
    "  yy = max(1.0 - 1e1 * yy * yy / max(0.5 + 1.5 * suv.y, 0.1), 0.0);",
    "  float light = max(0.5 + 0.5 * suv.y, 0.0) * yy;",
    "",
    "  vec3 hue = mix(GLOW_RED, GLOW_BLUE, 1.0 + suv.y);",
    "  vec3 rim = 8.0 * light * light * light * light * (0.5 + 0.5 * suv.y) * hue;",
    "  rim /= (1.0 + rim);",
    "  col += (1.0 - col) * rim * rim;",
    "  col += TRAIL_STRENGTH * hue * pow(trailTex.aaa, TRAIL_EXP);",
    "",
    "  col += DITHER * dither;",
    "  gl_FragColor = vec4(col, 1.0);",
    "}"
  ].join("\n");

  // Trail fragment: mouse-reactive feedback loop
  var fragTrailSrc = [
    "#ifdef GL_FRAGMENT_PRECISION_HIGH",
    "precision highp float;",
    "#else",
    "precision mediump float;",
    "#endif",
    "",
    "varying vec2 vUv;",
    "uniform float uTime;",
    "uniform float uDeltaTime;",
    "uniform vec2 uMouse;",
    "uniform vec2 uMouseVelocity;",
    "uniform vec2 uResolution;",
    "uniform sampler2D uNoiseTexture;",
    "uniform sampler2D uPreviousFrame;",
    "",
    "#define TRAIL_FALLOFF 9000.0",
    "#define FADE_EXP vec4(0.02, 0.02, 0.1, 0.1)",
    "#define SCROLL_SPEED 0.0005",
    "#define DISTORT_SPEED 0.02",
    "",
    "#define TURB_NUM 8.0",
    "#define TURB_SPEED 0.5",
    "#define TURB_VEL vec2(0.1, 0.0)",
    "#define TURB_FREQ 50.0",
    "#define TURB_EXP 1.3",
    "",
    "vec2 turbulence(vec2 p) {",
    "  mat2 rot = mat2(0.6, -0.8, 0.8, 0.6);",
    "  vec2 turb = vec2(0.0);",
    "  float freq = TURB_FREQ;",
    "  for (float i = 0.0; i < TURB_NUM; i++) {",
    "    vec2 pos = p + TURB_SPEED * i * uTime * TURB_VEL;",
    "    float phase = freq * (pos * rot).y + TURB_SPEED * uTime * freq * 0.1;",
    "    turb += rot[0] * sin(phase) / freq;",
    "    rot *= mat2(0.6, -0.8, 0.8, 0.6);",
    "    freq *= TURB_EXP;",
    "  }",
    "  return turb;",
    "}",
    "",
    "void main() {",
    "  vec2 ratio = min(uResolution.yx / uResolution.xy, 1.0);",
    "  float delta = 144.0 * uDeltaTime;",
    "  vec2 scroll = SCROLL_SPEED * vec2(1.0, vUv.y - 0.5) * ratio;",
    "  vec2 turb = turbulence((vUv + scroll) / ratio);",
    "  vec2 distort = DISTORT_SPEED * turb;",
    "  vec2 distortedUv = vUv + delta * scroll + delta * distort * ratio;",
    "",
    "  vec4 prev = texture2D(uPreviousFrame, distortedUv);",
    "",
    "  vec2 trailA = vUv + 0.01 * delta * turb * ratio - uMouse;",
    "  vec2 trailB = -uMouseVelocity;",
    "  float trailD = dot(trailB, trailB);",
    "  vec2 trailDif = trailA / ratio;",
    "  float falloff = 0.0;",
    "  if (trailD > 0.0) {",
    "    float f = clamp(dot(trailA, trailB) / trailD, 0.0, 1.0);",
    "    trailDif -= f * trailB / ratio;",
    "    falloff = 1.0 / (1.0 + TRAIL_FALLOFF * dot(trailDif, trailDif));",
    "    falloff *= min(trailD / (0.001 + trailD), 1.0);",
    "  }",
    "",
    "  vec2 suv = (uMouse - uMouseVelocity) * 2.0 - 1.0;",
    "  float vig = 1.0 - abs(suv.y);",
    "  vig *= 0.5 + 0.5 * suv.x;",
    "",
    "  vec2 nuv = gl_FragCoord.xy / 64.0 + uTime * vec2(7.1, 9.1);",
    "  float noise = texture2D(uNoiseTexture, nuv).r;",
    "",
    "  vec4 fade = pow(vec4(noise), FADE_EXP);",
    "  fade = exp(-2.0 * fade * uDeltaTime);",
    "  vec4 decay = mix(vec4(0.5, 0.5, 0.0, 0.0), prev, fade);",
    "",
    "  vec4 col = decay;",
    "  vec2 vel = (-trailB) / (0.01 + length(trailB));",
    "  col.rg -= (0.5 - abs(decay.rg - 0.5)) * (falloff * vel);",
    "  col.ba += falloff * (1.0 - decay.ba) * vec2(1.0, vig * vig);",
    "  col += (noise - 0.5) / 255.0;",
    "  gl_FragColor = col;",
    "}"
  ].join("\n");

  // ── Build pipeline ──
  var quality = 1;
  var starProg = createProgram(vertSrc, fragStarSrc);
  var trailProg = createProgram(vertSrc, fragTrailSrc);
  if (!starProg || !trailProg) return;

  // Fullscreen quad
  var quadBuf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);
  buffers.push(quadBuf);
  bindProgram(starProg, quadBuf);
  bindProgram(trailProg, quadBuf);

  // Uniforms
  var starU = {
    time:         gl.getUniformLocation(starProg, "uTime"),
    resolution:   gl.getUniformLocation(starProg, "uResolution"),
    noiseTexture: gl.getUniformLocation(starProg, "uNoiseTexture"),
    trailTexture: gl.getUniformLocation(starProg, "uTrailTexture")
  };
  var trailU = {
    time:          gl.getUniformLocation(trailProg, "uTime"),
    deltaTime:     gl.getUniformLocation(trailProg, "uDeltaTime"),
    resolution:    gl.getUniformLocation(trailProg, "uResolution"),
    mouse:         gl.getUniformLocation(trailProg, "uMouse"),
    mouseVelocity: gl.getUniformLocation(trailProg, "uMouseVelocity"),
    noiseTexture:  gl.getUniformLocation(trailProg, "uNoiseTexture"),
    previousFrame: gl.getUniformLocation(trailProg, "uPreviousFrame")
  };

  // Ping-pong framebuffers
  var rtTex = [createRT(), createRT()];
  var rtFB  = [createFB(rtTex[0]), createFB(rtTex[1])];
  var pingPong = 0;

  // Noise texture
  var noiseTex = makeNoiseTexture();

  // Set initial resolution
  gl.useProgram(starProg);
  gl.uniform2f(starU.resolution, canvas.width, canvas.height);
  gl.useProgram(trailProg);
  gl.uniform2f(trailU.resolution, canvas.width, canvas.height);
  gl.viewport(0, 0, canvas.width, canvas.height);

  // ── Mouse tracking ──
  var mousePos = [0.5, 0.5];
  var smoothMouse = [0.5, 0.5];

  function onMouseMove(e) {
    var rect = canvas.getBoundingClientRect();
    mousePos[0] = (e.clientX - rect.left) / canvas.clientWidth;
    mousePos[1] = 1 - (e.clientY - rect.top) / canvas.clientHeight;
  }
  window.addEventListener("mousemove", onMouseMove, { passive: true });

  // ── Resize ──
  function onResize() {
    if (!canvas.parentElement) return;
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = canvas.parentElement.clientHeight;
    gl.useProgram(starProg);
    gl.uniform2f(starU.resolution, canvas.width, canvas.height);
    gl.useProgram(trailProg);
    gl.uniform2f(trailU.resolution, canvas.width, canvas.height);
    gl.viewport(0, 0, canvas.width, canvas.height);
    for (var i = 0; i < 2; i++) {
      gl.bindTexture(gl.TEXTURE_2D, rtTex[i]);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA,
        Math.floor(canvas.width * quality),
        Math.floor(canvas.height * quality),
        0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    }
  }
  window.addEventListener("resize", onResize);

  // ── Animation loop ──
  var prevTime = 0, dt = 0.0167;
  var frameCount = 0, fpsTime = 0, fps = 60, fpsStable = 0;

  function frame(now) {
    dt = prevTime > 0 ? Math.min((now - prevTime) * 0.001, 0.05) : 0.0167;
    prevTime = now;

    // FPS-based quality scaling
    frameCount++;
    if (now - fpsTime >= 1000) {
      fps = Math.round(1000 * frameCount / (now - fpsTime));
      fpsTime = now;
      frameCount = 0;
      if (now - fpsStable >= 2000) {
        if (fps < 30 && quality > 0.5) { quality = Math.max(0.5, quality - 0.1); onResize(); }
        else if (fps > 55 && quality < 1) { quality = Math.min(1, quality + 0.1); onResize(); }
        fpsStable = now;
      }
    }

    // Smooth mouse
    var dx = mousePos[0] - smoothMouse[0];
    var dy = mousePos[1] - smoothMouse[1];
    smoothMouse[0] += dx;
    smoothMouse[1] += dy;

    var t = now * 0.001;
    var next = (pingPong + 1) % 2;

    // Pass 1: trail shader → framebuffer
    gl.bindFramebuffer(gl.FRAMEBUFFER, rtFB[next]);
    bindProgram(trailProg, quadBuf);
    gl.uniform1f(trailU.time, t);
    gl.uniform1f(trailU.deltaTime, dt);
    gl.uniform2f(trailU.mouse, mousePos[0], mousePos[1]);
    gl.uniform2f(trailU.mouseVelocity, dx, dy);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, noiseTex);
    gl.uniform1i(trailU.noiseTexture, 0);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, rtTex[pingPong]);
    gl.uniform1i(trailU.previousFrame, 1);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

    // Pass 2: star shader → screen
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    bindProgram(starProg, quadBuf);
    gl.uniform1f(starU.time, t);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, noiseTex);
    gl.uniform1i(starU.noiseTexture, 0);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, rtTex[next]);
    gl.uniform1i(starU.trailTexture, 1);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

    pingPong = next;
    requestAnimationFrame(frame);
  }

  // ── Visibility handling ──
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) { frameCount = 0; fpsTime = 0; }
    else { prevTime = 0; fpsTime = performance.now(); fpsStable = performance.now(); }
  });

  // ── Cleanup ──
  window.addEventListener("beforeunload", function () {
    buffers.forEach(function (b) { gl.deleteBuffer(b); });
    textures.forEach(function (t) { gl.deleteTexture(t); });
    framebuffers.forEach(function (f) { gl.deleteFramebuffer(f); });
    programs.forEach(function (p) { gl.deleteProgram(p); });
  });

  requestAnimationFrame(frame);
})();
