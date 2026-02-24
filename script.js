const menuToggle = document.getElementById("menu-toggle");
const siteNav = document.getElementById("site-nav");

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const themeButtons = document.querySelectorAll("[data-theme-target]");
const themeMetaTag = document.querySelector('meta[name="theme-color"]');
const THEME_STORAGE_KEY = "lunoryx-theme";
const VALID_THEMES = new Set(["light", "night"]);
const THEME_META_COLORS = {
  light: "#f4f7fb",
  night: "#05070d",
};

function getSystemTheme() {
  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "night";
}

function normalizeTheme(theme) {
  if (theme === "dark") return "night";
  return VALID_THEMES.has(theme) ? theme : "night";
}

function applyTheme(theme, persist = false) {
  const safeTheme = normalizeTheme(theme);
  document.body.dataset.theme = safeTheme;

  themeButtons.forEach((button) => {
    const isActive = button.dataset.themeTarget === safeTheme;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  if (themeMetaTag) {
    themeMetaTag.setAttribute("content", THEME_META_COLORS[safeTheme] || "#05070d");
  }

  if (persist) {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, safeTheme);
    } catch {
      // Ignore storage access failures.
    }
  }
}

let savedTheme = "";
try {
  savedTheme = localStorage.getItem(THEME_STORAGE_KEY) || "";
} catch {
  savedTheme = "";
}

applyTheme(savedTheme || "light", false);

themeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    applyTheme(button.dataset.themeTarget || "night", true);
  });
});

const colorSchemeQuery = window.matchMedia("(prefers-color-scheme: light)");

function syncSystemTheme() {
  let persistedTheme = "";

  try {
    persistedTheme = localStorage.getItem(THEME_STORAGE_KEY) || "";
  } catch {
    persistedTheme = "";
  }

  if (!persistedTheme) {
    applyTheme("light", false);
  }
}

if (typeof colorSchemeQuery.addEventListener === "function") {
  colorSchemeQuery.addEventListener("change", syncSystemTheme);
} else if (typeof colorSchemeQuery.addListener === "function") {
  colorSchemeQuery.addListener(syncSystemTheme);
}

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      });
    },
    {
      threshold: 0.18,
      rootMargin: "0px 0px -40px 0px",
    }
  );

  revealElements.forEach((el) => revealObserver.observe(el));
} else {
  revealElements.forEach((el) => el.classList.add("visible"));
}

const counters = document.querySelectorAll("[data-counter]");

function animateCounter(el) {
  const target = Number(el.dataset.counter || 0);
  const suffix = el.dataset.suffix || "";
  const duration = 1200;
  const start = performance.now();

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = Math.round(target * eased);
    el.textContent = `${value}${suffix}`;

    if (progress < 1) requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}

if ("IntersectionObserver" in window) {
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.42 }
  );

  counters.forEach((counter) => counterObserver.observe(counter));
} else {
  counters.forEach(animateCounter);
}

const form = document.getElementById("contact-form");
const feedback = document.getElementById("form-feedback");

if (form && feedback) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    feedback.textContent = "Merci. Audit recu, retour sous 24h ouvrables.";
    form.reset();
  });
}

// ── Hero: model icons fly into center, whole hub reacts, gauge random ──
(function heroAnimation() {
  var CX = 360, CY = 180;
  var icons = document.querySelectorAll(".hero-fly-icon");
  var gauge = document.getElementById("hero-gauge");
  var hub = document.getElementById("hero-hub");
  if (!icons.length || !gauge || !hub) return;

  var spawns = [
    { x: 60,  y: 40  },
    { x: 660, y: 40  },
    { x: 10,  y: 180 },
    { x: 710, y: 180 },
    { x: 90,  y: 320 },
    { x: 630, y: 320 },
    { x: 360, y: 350 },
    { x: 200, y: 20  },
    { x: 520, y: 20  },
    { x: 150, y: 330 },
    { x: 570, y: 330 },
    { x: 360, y: 10  },
    { x: 700, y: 300 },
  ];

  var gaugeValue = 0;
  var gaugeTarget = 0;
  var animatingGauge = false;

  icons.forEach(function (icon, i) {
    var sp = spawns[i % spawns.length];
    icon.setAttribute("transform", "translate(" + sp.x + "," + sp.y + ")");
    icon.style.opacity = "0";
  });

  function gaugeColor(val) {
    var t = Math.min(Math.abs(val) / 0.95, 1);
    var r, g, b;
    if (t < 0.4) {
      var p = t / 0.4;
      r = Math.round(97  + (245 - 97)  * p);
      g = Math.round(238 + (158 - 238) * p);
      b = Math.round(194 + (11  - 194) * p);
    } else {
      var p = (t - 0.4) / 0.6;
      r = Math.round(245 + (220 - 245) * p);
      g = Math.round(158 + (30  - 158) * p);
      b = Math.round(11  + (30  - 11)  * p);
    }
    return "rgb(" + r + "," + g + "," + b + ")";
  }

  function renderGauge(val) {
    var clamped = Math.max(0, Math.min(val, 0.95));
    gauge.setAttribute("stroke-dasharray", clamped + " 1");
    gauge.setAttribute("stroke", gaugeColor(clamped));
  }

  // Smoothly animate gauge from current to target
  function animateGaugeTo(target) {
    gaugeTarget = Math.max(0, Math.min(target, 0.95));
    if (animatingGauge) return;
    animatingGauge = true;
    var from = gaugeValue;
    var dur = 350;
    var t0 = null;
    function tick(now) {
      if (!t0) t0 = now;
      var p = Math.min((now - t0) / dur, 1);
      var e = p * p * (3 - 2 * p);
      gaugeValue = from + (gaugeTarget - from) * e;
      renderGauge(gaugeValue);
      if (p < 1) {
        requestAnimationFrame(tick);
      } else {
        gaugeValue = gaugeTarget;
        animatingGauge = false;
      }
    }
    requestAnimationFrame(tick);
  }

  // Heartbeat: scale the entire hub group (circle + gauge + logo) at once
  function impactPulse() {
    var dur = 380;
    var t0 = null;
    function tick(now) {
      if (!t0) t0 = now;
      var p = Math.min((now - t0) / dur, 1);
      // Sharp bounce: quick up, slow settle
      var bounce = p < 0.2 ? p / 0.2 : 1 - (p - 0.2) / 0.8;
      var s = 1 + bounce * 0.13;
      hub.style.transform = "scale(" + s + ")";
      if (p < 1) {
        requestAnimationFrame(tick);
      } else {
        hub.style.transform = "scale(1)";
      }
    }
    requestAnimationFrame(tick);
  }

  var BATCH_SIZE = 3;
  var STAGGER_DELAY = 280;
  var BATCH_PAUSE = 600;

  function flyIcon(index, onLand) {
    var icon = icons[index % icons.length];
    var sp = spawns[index % spawns.length];
    var startX = sp.x, startY = sp.y;
    var duration = 950;
    var t0 = null;

    icon.style.opacity = "1";
    icon.setAttribute("transform", "translate(" + startX + "," + startY + ") scale(1)");

    function tick(now) {
      if (!t0) t0 = now;
      var p = Math.min((now - t0) / duration, 1);
      var e = p * p * (3 - 2 * p);

      var x = startX + (CX - startX) * e;
      var y = startY + (CY - startY) * e;
      var o = p < 0.6 ? 1 : 1 - (p - 0.6) / 0.4;

      icon.setAttribute("transform", "translate(" + x + "," + y + ")");
      icon.style.opacity = String(Math.max(0, o));

      if (p < 1) {
        requestAnimationFrame(tick);
      } else {
        icon.style.opacity = "0";

        var rand = Math.random();
        var step;
        if (rand < 0.35) {
          step = -(0.15 + Math.random() * 0.25);
        } else {
          step = 0.12 + Math.random() * 0.28;
        }

        animateGaugeTo(gaugeValue + step);
        impactPulse();
        if (onLand) onLand();
      }
    }
    requestAnimationFrame(tick);
  }

  function launchBatch(startIndex) {
    var batchCount = Math.min(BATCH_SIZE, icons.length);
    var landed = 0;

    for (var b = 0; b < batchCount; b++) {
      (function (offset) {
        setTimeout(function () {
          flyIcon(startIndex + offset, function () {
            landed++;
            if (landed === batchCount) {
              setTimeout(function () {
                launchBatch(startIndex + batchCount);
              }, BATCH_PAUSE);
            }
          });
        }, offset * STAGGER_DELAY);
      })(b);
    }
  }

  setTimeout(function () { launchBatch(0); }, 500);
})();
