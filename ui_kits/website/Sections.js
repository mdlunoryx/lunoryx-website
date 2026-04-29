// Sections.jsx — Home page for AI Visibility & Brand Trust in regulated industries.

const PROVIDERS_LIST = ['openai','claude','gemini','mistral','deepseek','grok','perplexity','qwen','kimi','meta'];
const FORM_ENDPOINT = window.LUNORYX_FORM_ENDPOINT || '';

function Kicker({ children, dark }) {
  return React.createElement('span', {
    style: {
      fontSize: 11,
      fontWeight: 700,
      textTransform: 'uppercase',
      letterSpacing: '0.14em',
      color: dark ? '#71717a' : '#9ca3af',
      display: 'block',
      marginBottom: 18
    }
  }, children);
}

function SectionHead({ kicker, title, body, dark, center = false }) {
  return React.createElement('div', { style: { textAlign: center ? 'center' : 'left', marginBottom: 52 } }, [
    kicker && React.createElement(Kicker, { key: 'k', dark }, kicker),
    React.createElement('h2', { key: 'h', style: { fontSize: 'clamp(2rem,5vw,3.5rem)', fontWeight: 700, lineHeight: 1.08, color: dark ? '#fafafa' : '#111827', letterSpacing: 0, marginBottom: 20 } }, title),
    body && React.createElement('p', { key: 'b', style: { fontSize: 18, fontWeight: 300, color: dark ? '#a1a1aa' : '#4b5563', maxWidth: 720, margin: center ? '0 auto' : 0, lineHeight: 1.7 } }, body)
  ]);
}

function useScrollReveal() {
  const ref = React.useRef(null);

  React.useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const items = Array.from(root.querySelectorAll('[data-reveal]'));
    if (!items.length) return;

    if (!('IntersectionObserver' in window)) {
      items.forEach(item => item.classList.add('is-visible'));
      return;
    }

    let lastScrollY = window.scrollY || window.pageYOffset || 0;
    let scrollDirection = 'down';

    const invertLength = (value) => {
      const raw = String(value || '').trim();
      if (!raw || raw === '0' || raw === '0px') return '0px';
      if (raw.startsWith('-')) return raw.slice(1);
      return `-${raw}`;
    };

    const updateDirection = () => {
      const y = window.scrollY || window.pageYOffset || 0;
      if (Math.abs(y - lastScrollY) > 2) {
        scrollDirection = y > lastScrollY ? 'down' : 'up';
        root.dataset.revealDirection = scrollDirection;
        lastScrollY = y;
      }
    };

    window.addEventListener('scroll', updateDirection, { passive: true });
    updateDirection();

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const item = entry.target;
        const index = Number(item.dataset.revealIndex || 0);
        const order = scrollDirection === 'up' ? items.length - 1 - index : index;
        const delay = items[order]?.dataset.revealBaseDelay || item.dataset.revealBaseDelay || '0ms';
        const baseY = item.dataset.revealBaseY || '26px';

        item.style.setProperty('--reveal-active-y', scrollDirection === 'up' ? invertLength(baseY) : baseY);

        if (entry.isIntersecting) {
          item.style.setProperty('--reveal-active-delay', delay);
          item.classList.add('is-visible');
        } else {
          item.style.setProperty('--reveal-active-delay', '0ms');
          item.classList.remove('is-visible');
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });

    items.forEach((item, index) => {
      if (!item.style.getPropertyValue('--reveal-delay')) {
        item.style.setProperty('--reveal-delay', `${Math.min(index * 90, 420)}ms`);
      }
      item.dataset.revealIndex = String(index);
      item.dataset.revealBaseDelay = item.style.getPropertyValue('--reveal-delay') || `${Math.min(index * 90, 420)}ms`;
      item.dataset.revealBaseY = item.style.getPropertyValue('--reveal-y') || '26px';
      observer.observe(item);
    });

    return () => {
      window.removeEventListener('scroll', updateDirection);
      observer.disconnect();
    };
  }, []);

  return ref;
}

function RevealStyles() {
  return React.createElement('style', null, `
    [data-reveal] {
      opacity: 0;
      transform: translate3d(var(--reveal-x, 0), var(--reveal-active-y, var(--reveal-y, 26px)), 0) scale(var(--reveal-scale, 1));
      transition:
        opacity 780ms cubic-bezier(0.2, 0, 0, 1),
        transform 780ms cubic-bezier(0.2, 0, 0, 1),
        border-color 780ms ease,
        background 780ms ease;
      transition-delay: var(--reveal-active-delay, var(--reveal-delay, 0ms));
      will-change: opacity, transform;
    }

    [data-reveal].is-visible {
      opacity: 1;
      transform: translate3d(0, 0, 0) scale(1);
    }

    .reveal-monitor-card::before {
      content: "";
      position: absolute;
      inset: -1px;
      pointer-events: none;
      background: linear-gradient(105deg, transparent 0%, rgba(97,238,194,0.0) 28%, rgba(97,238,194,0.22) 48%, rgba(255,255,255,0.06) 54%, transparent 72%);
      transform: translateX(-115%);
      opacity: 0;
    }

    .reveal-monitor-card.is-visible::before {
      animation: lunoryx-monitor-scan 1150ms cubic-bezier(0.2, 0, 0, 1) calc(var(--reveal-active-delay, var(--reveal-delay, 0ms)) + 140ms) both;
    }

    .reveal-monitor-card.is-visible {
      border-color: rgba(97,238,194,0.18) !important;
    }

    .reveal-workflow-step .workflow-badge {
      transition:
        transform 760ms cubic-bezier(0.2, 0, 0, 1),
        background 760ms ease,
        color 760ms ease;
      transition-delay: calc(var(--reveal-active-delay, var(--reveal-delay, 0ms)) + 120ms);
      transform: scale(0.72) rotate(-5deg);
    }

    .reveal-workflow-step.is-visible .workflow-badge {
      transform: scale(1) rotate(0deg);
    }

    .reveal-workflow-step::after {
      content: "";
      position: absolute;
      left: 0;
      right: 100%;
      bottom: 0;
      height: 2px;
      background: #61eec2;
      transition: right 900ms cubic-bezier(0.2, 0, 0, 1);
      transition-delay: calc(var(--reveal-active-delay, var(--reveal-delay, 0ms)) + 170ms);
    }

    .reveal-workflow-step.is-visible::after {
      right: 0;
    }

    .reveal-usecase-card {
      transition-duration: 860ms;
    }

    .reveal-usecase-card li {
      opacity: 0;
      transform: translateX(-10px);
      transition:
        opacity 520ms ease,
        transform 520ms cubic-bezier(0.2, 0, 0, 1);
    }

    .reveal-usecase-card.is-visible li {
      opacity: 1;
      transform: translateX(0);
    }

    .reveal-usecase-card.is-visible li:nth-child(1) { transition-delay: calc(var(--reveal-active-delay, var(--reveal-delay, 0ms)) + 120ms); }
    .reveal-usecase-card.is-visible li:nth-child(2) { transition-delay: calc(var(--reveal-active-delay, var(--reveal-delay, 0ms)) + 210ms); }
    .reveal-usecase-card.is-visible li:nth-child(3) { transition-delay: calc(var(--reveal-active-delay, var(--reveal-delay, 0ms)) + 300ms); }

    .reveal-usecase-card a {
      transition: transform 220ms ease, color 220ms ease;
      display: inline-flex;
    }

    .reveal-usecase-card a:hover {
      transform: translateX(4px);
      color: #0f766e !important;
    }

    @keyframes lunoryx-monitor-scan {
      0% { opacity: 0; transform: translateX(-115%); }
      16% { opacity: 1; }
      100% { opacity: 0; transform: translateX(115%); }
    }

    @media (prefers-reduced-motion: reduce) {
      [data-reveal],
      [data-reveal] *,
      .reveal-monitor-card::before {
        animation: none !important;
        transition: none !important;
        opacity: 1 !important;
        transform: none !important;
      }
    }
  `);
}

function TrustBar() {
  const stats = [
    ['30+', 'AI surfaces monitored'],
    ['10', 'model providers covered'],
    ['4', 'risk dimensions scored'],
    ['EU', 'data residency by default'],
  ];

  return React.createElement('section', { id: 'trust-bar', style: { background: '#070908', borderTop: '1px solid rgba(97,238,194,0.08)', borderBottom: '1px solid rgba(255,255,255,0.08)', padding: '52px 0' } },
    React.createElement('div', { style: { maxWidth: 1152, margin: '0 auto', padding: '0 24px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,300px),1fr))', gap: 28, alignItems: 'center' } }, [
      React.createElement('div', { key: 'copy' }, [
        React.createElement('p', { key: 'k', style: { fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.14em', color: '#61eec2', marginBottom: 10 } }, 'Designed with regulated teams'),
        React.createElement('p', { key: 'p', style: { fontSize: 17, color: '#dce4e1', lineHeight: 1.55 } }, 'Built for compliance, legal, brand, and security teams in healthcare, finance, and regulated B2B.')
      ]),
      React.createElement('div', { key: 'stats', style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,150px),1fr))', gap: 14, minWidth: 0 } },
        stats.map(([num, label]) => React.createElement('div', { key: label, style: { border: '1px solid rgba(255,255,255,0.10)', padding: 22, background: 'linear-gradient(145deg, rgba(255,255,255,0.06), rgba(255,255,255,0.018))' } }, [
          React.createElement('strong', { key: 'n', style: { display: 'block', fontSize: 34, color: '#f8faf9', lineHeight: 1, marginBottom: 8 } }, num),
          React.createElement('span', { key: 'l', style: { fontSize: 13, color: '#8d9693', lineHeight: 1.45 } }, label)
        ]))
      )
    ])
  );
}

function EraSection() {
  return React.createElement('section', { id: 'problem', style: { background: '#0d100f', padding: '112px 0 104px', borderBottom: '1px solid rgba(255,255,255,0.08)' } },
    React.createElement('div', { style: { maxWidth: 980, margin: '0 auto', padding: '0 32px' } }, [
      React.createElement(Kicker, { key: 'kicker', dark: true }, 'Why this matters now'),
      React.createElement('h2', { key: 'h', style: { fontSize: 'clamp(2.2rem,5vw,3.75rem)', fontWeight: 700, lineHeight: 1.08, color: '#f8faf9', letterSpacing: 0, marginBottom: 34 } }, [
        'AI models already answer questions about your company.',
        React.createElement('br', { key: 'br' }),
        React.createElement('span', { key: 's', style: { color: '#75807c', fontWeight: 300 } }, 'Most teams never see the answer.')
      ]),
      React.createElement('p', { key: 'body', style: { fontSize: 18, fontWeight: 300, color: '#aeb8b4', lineHeight: 1.78, maxWidth: 760, marginBottom: 28 } },
        'By August 2026, the EU AI Act enters a major phase for high-risk obligations. By then, prospects, regulators, journalists, and partners will already be using AI to summarize who you are, what you sell, and whether you can be trusted.'
      ),
      React.createElement('div', { key: 'stat', style: { borderLeft: '3px solid #61eec2', background: 'rgba(255,255,255,0.04)', padding: '20px 24px', maxWidth: 760, boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.06)' } }, [
        React.createElement('strong', { key: 's', style: { display: 'block', fontSize: 16, color: '#f8faf9', marginBottom: 6 } }, 'Example audit finding'),
        React.createElement('p', { key: 'p', style: { fontSize: 15, color: '#aeb8b4', lineHeight: 1.65 } }, 'In a recent sample audit, 3 out of 4 leading model answers used outdated, unsupported, or third-party sources when asked about a monitored company’s compliance posture.')
      ])
    ])
  );
}

function MonitorSection() {
  const revealRef = useScrollReveal();
  const checks = [
    ['Visibility score', 'One score for whether AI systems describe the company with accurate, current, approved information.'],
    ['Source provenance', 'Official pages, stale third-party articles, fabricated citations, and missing source trails separated clearly.'],
    ['Compliance drift', 'EU AI Act, GDPR, certification, and buyer-facing risk language checked across selected AI surfaces.'],
    ['Correction packet', 'Screenshots, prompts, source diffs, owners, and next actions prepared for legal and brand review.'],
  ];

  return React.createElement('section', { id: 'monitor', ref: revealRef, style: { background: '#111114', padding: '104px 0' } },
    React.createElement('div', { style: { maxWidth: 1152, margin: '0 auto', padding: '0 24px' } }, [
      React.createElement(RevealStyles, { key: 'reveal-styles' }),
      React.createElement(SectionHead, {
        key: 'head',
        dark: true,
        kicker: 'What we monitor',
        title: 'A visibility layer for the answers your buyers already trust.',
        body: 'Lunoryx continuously checks high-impact questions across leading AI systems and turns model behavior into reviewable evidence.'
      }),
      React.createElement('div', { key: 'grid', style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,420px),1fr))', gap: 18 } },
        checks.map(([title, body], i) => React.createElement('div', { key: title, className: 'reveal-monitor-card', 'data-reveal': 'monitor-card', style: { '--reveal-delay': `${i * 110}ms`, '--reveal-y': i % 2 ? '34px' : '22px', border: '1px solid rgba(255,255,255,.10)', background: 'linear-gradient(145deg, rgba(255,255,255,.06), rgba(255,255,255,.022))', padding: 34, minHeight: 210, position: 'relative', overflow: 'hidden' } }, [
          React.createElement('div', { key: 'glow', 'aria-hidden': true, style: { position: 'absolute', top: -80, right: -70, width: 190, height: 190, borderRadius: '50%', background: i === 0 ? 'rgba(97,238,194,0.14)' : 'rgba(255,255,255,0.04)', filter: 'blur(34px)' } }),
          React.createElement('div', { key: 'n', style: { fontSize: 12, color: '#61eec2', fontFamily: 'JetBrains Mono, monospace', marginBottom: 34 } }, `0${i + 1}`),
          React.createElement('h3', { key: 'h', style: { fontSize: 26, fontWeight: 700, color: '#fafafa', marginBottom: 12, lineHeight: 1.1 } }, title),
          React.createElement('p', { key: 'p', style: { fontSize: 15, color: '#a1a1aa', lineHeight: 1.7, maxWidth: 460 } }, body)
        ]))
      )
    ])
  );
}

function ProtectSection() {
  const revealRef = useScrollReveal();
  const steps = [
    ['Detect', 'Find hallucinations, unsupported claims, stale sources, and answers that create legal or reputational risk.'],
    ['Prioritize', 'Classify each issue by severity, affected model, topic, evidence quality, and business owner.'],
    ['Prepare', 'Generate a correction packet with screenshots, prompt history, source diffs, and recommended next actions.'],
    ['Track', 'Monitor whether the answer changes after source updates, outreach, or approved content changes.'],
  ];

  return React.createElement('section', { id: 'workflow', ref: revealRef, style: { background: '#fff', padding: '104px 0' } },
    React.createElement('div', { style: { maxWidth: 1152, margin: '0 auto', padding: '0 24px' } }, [
      React.createElement(SectionHead, {
        key: 'head',
        kicker: 'Correction workflow',
        title: 'From AI risk to corrected answer in 4 steps.',
        body: 'The product is designed for teams that need to prove what happened, decide who owns it, and reduce the chance that the same bad answer keeps resurfacing.'
      }),
      React.createElement('div', { key: 'steps', style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', border: '1px solid #e5e7eb' } },
        steps.map(([title, body], i) => React.createElement('div', { key: title, className: 'reveal-workflow-step', 'data-reveal': 'workflow-step', style: { '--reveal-delay': `${i * 125}ms`, '--reveal-x': `${(i - 1.5) * 18}px`, '--reveal-y': '28px', '--reveal-scale': '0.985', padding: 28, borderRight: i < steps.length - 1 ? '1px solid #e5e7eb' : 'none', background: i % 2 ? '#fff' : '#f9fafb', position: 'relative', overflow: 'hidden' } }, [
          React.createElement('div', { key: 'n', className: 'workflow-badge', style: { width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#111827', color: '#61eec2', fontSize: 13, fontWeight: 700, marginBottom: 22 } }, `0${i + 1}`),
          React.createElement('h3', { key: 'h', style: { fontSize: 20, fontWeight: 700, color: '#111827', marginBottom: 10 } }, title),
          React.createElement('p', { key: 'p', style: { fontSize: 14, color: '#4b5563', lineHeight: 1.7 } }, body)
        ]))
      )
    ])
  );
}

function UseCasesSection() {
  const revealRef = useScrollReveal();
  const cases = [
    ['For Legal & Compliance', ['EU AI Act readiness audits', 'GDPR claim verification', 'Regulator-facing answer review']],
    ['For Brand & Marketing', ['Hallucination tracking', 'Competitive misrepresentation', 'Executive search safety']],
    ['For Security & IT', ['Source provenance', 'Audit trail export', 'Workflow and access controls']],
  ];

  return React.createElement('section', { id: 'use-cases', ref: revealRef, style: { background: '#fff', padding: '104px 0 88px' } },
    React.createElement('div', { style: { maxWidth: 1152, margin: '0 auto', padding: '0 24px' } }, [
      React.createElement(SectionHead, {
        key: 'head',
        kicker: 'Use cases',
        title: 'Three doors into the same AI trust problem.',
        body: 'The same AI answer can create legal, brand, and security risk. Lunoryx gives each team a shared evidence trail with the language they need.'
      }),
      React.createElement('div', { key: 'grid', style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 22 } },
        cases.map(([title, bullets], i) => React.createElement('div', { key: title, className: 'reveal-usecase-card', 'data-reveal': 'usecase-card', style: { '--reveal-delay': `${i * 120}ms`, '--reveal-x': i === 0 ? '-32px' : i === 2 ? '32px' : '0px', '--reveal-y': i === 1 ? '30px' : '18px', background: '#f9fafb', border: '1px solid #e5e7eb', padding: 32 } }, [
          React.createElement('h3', { key: 'h', style: { fontSize: 20, fontWeight: 700, color: '#111827', marginBottom: 18, lineHeight: 1.25 } }, title),
          React.createElement('ul', { key: 'ul', style: { listStyle: 'none', display: 'grid', gap: 10, marginBottom: 22 } },
            bullets.map(b => React.createElement('li', { key: b, style: { fontSize: 14, color: '#4b5563', lineHeight: 1.55 } }, `✓ ${b}`))
          ),
          React.createElement('a', { key: 'a', href: '#cta', style: { fontSize: 12, fontWeight: 700, color: '#111827', textTransform: 'uppercase', letterSpacing: '0.06em', textDecoration: 'none' } }, 'Request use case →')
        ]))
      )
    ])
  );
}

function TrustCenterSection() {
  const badges = ['GDPR-aligned', 'EU data residency', 'Security posture on request', 'SOC 2 roadmap'];
  const items = [
    ['Data sovereignty', 'EU-first data residency for audit work, with private deployment paths for stricter environments.'],
    ['Evidence trail', 'Every prompt, model, answer, source, reviewer note, and resolution event can be exported.'],
    ['Access control', 'Workspace permissions for legal, compliance, brand, security, and executive stakeholders.'],
  ];

  return React.createElement('section', { id: 'trust', style: { background: '#111114', padding: '104px 0' } },
    React.createElement('div', { style: { maxWidth: 1152, margin: '0 auto', padding: '0 24px' } }, [
      React.createElement(SectionHead, {
        key: 'head',
        dark: true,
        kicker: 'Built on enterprise trust',
        title: 'Your data, your audit trail, your sovereignty.',
        body: 'Give brand, legal, compliance, and security teams a shared evidence trail for every high-risk AI answer.'
      }),
      React.createElement('div', { key: 'badges', style: { display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 28 } },
        badges.map(b => React.createElement('span', { key: b, style: { border: '1px solid rgba(97,238,194,.28)', color: '#61eec2', padding: '7px 12px', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' } }, b))
      ),
      React.createElement('div', { key: 'grid', style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(250px,1fr))', border: '1px solid rgba(255,255,255,.10)' } },
        items.map(([title, body], i) => React.createElement('div', { key: title, style: { padding: 28, borderRight: i < items.length - 1 ? '1px solid rgba(255,255,255,.08)' : 'none', background: 'rgba(255,255,255,.035)' } }, [
          React.createElement('h3', { key: 'h', style: { fontSize: 18, fontWeight: 700, color: '#fafafa', marginBottom: 10 } }, title),
          React.createElement('p', { key: 'p', style: { fontSize: 14, color: '#a1a1aa', lineHeight: 1.7 } }, body)
        ]))
      ),
      React.createElement('a', { key: 'link', href: 'security.html', style: { display: 'inline-flex', marginTop: 24, color: '#fafafa', textDecoration: 'none', fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' } }, 'Read security & privacy posture →')
    ])
  );
}

function TestimonialsSection() {
  const quotes = [
    ['Lunoryx is the first audit framework I have seen that maps AI answers to actual compliance evidence, not just sentiment.', 'AI governance advisor', 'European regulated technology group'],
    ['The useful part is the evidence packet. It gives legal and brand teams the same view of what the model said, why it is risky, and what needs to change.', 'Compliance lead', 'Design partner, financial services'],
    ['Most AI monitoring tools stop at visibility. Lunoryx turns the answer into an owner, a source review, and a follow-up check.', 'Brand trust operator', 'B2B healthcare platform'],
  ];

  return React.createElement('section', { id: 'testimonials', style: { background: '#fff', padding: '104px 0' } },
    React.createElement('div', { style: { maxWidth: 1152, margin: '0 auto', padding: '0 24px' } }, [
      React.createElement(SectionHead, { key: 'head', kicker: 'Design partner feedback', title: 'Built with the people who own AI answer risk.', body: 'Early reviews focus on the evidence trail, source review, and handoff between legal, compliance, and brand teams.' }),
      React.createElement('div', { key: 'grid', style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 22 } },
        quotes.map(([quote, role, org]) => React.createElement('figure', { key: quote, style: { border: '1px solid #e5e7eb', padding: 28, background: '#f9fafb' } }, [
          React.createElement('blockquote', { key: 'q', style: { fontSize: 18, color: '#111827', lineHeight: 1.55, marginBottom: 22 } }, `“${quote}”`),
          React.createElement('figcaption', { key: 'c', style: { fontSize: 13, color: '#4b5563', lineHeight: 1.5 } }, [
            React.createElement('strong', { key: 'r', style: { display: 'block', color: '#111827' } }, role),
            org
          ])
        ]))
      )
    ])
  );
}

function PricingSection() {
  const plans = [
    ['AI Visibility Audit', '€2,900', 'Fixed 2-week audit. 100% credited toward monitoring within 45 days.', ['10 monitored prompts', '8 selected AI surfaces', 'Risk report + evidence packet', 'Monitoring recommendation'], 'Request audit'],
    ['Monitoring', 'from €3,900/mo', 'Recurring monitoring once the risk surface is proven.', ['25 monitored prompts', 'Weekly drift checks', 'Unlimited reviewer seats', 'Monthly executive summary'], 'Scope monitoring'],
    ['Enterprise', 'Custom', 'For multi-brand, private deployment, or strict EU sovereignty requirements.', ['Daily cadence available', 'SSO and custom access controls', 'Private deployment paths', 'Dedicated compliance review'], 'Talk to sales'],
  ];

  return React.createElement('section', { id: 'pricing', style: { background: '#fff', padding: '96px 0 104px' } },
    React.createElement('div', { style: { maxWidth: 1152, margin: '0 auto', padding: '0 24px' } }, [
      React.createElement(SectionHead, { key: 'head', kicker: 'Pricing', title: 'Start with an audit. Scale when the risk is proven.', body: 'The first purchase is fixed and scoped. Larger teams can move into recurring monitoring or custom enterprise deployment.' }),
      React.createElement('div', { key: 'plans', style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 18 } },
        plans.map(([name, price, desc, features, cta], i) => React.createElement('div', { key: name, style: { border: i === 0 ? '1px solid #111827' : '1px solid #e5e7eb', background: i === 1 ? '#f9fafb' : '#fff', padding: 32 } }, [
          React.createElement('h3', { key: 'h', style: { fontSize: 26, color: '#111827', marginBottom: 10 } }, name),
          React.createElement('div', { key: 'price', style: { fontSize: 34, fontWeight: 700, color: '#111827', marginBottom: 8 } }, price),
          React.createElement('p', { key: 'd', style: { fontSize: 14, color: '#4b5563', lineHeight: 1.6, minHeight: 68, marginBottom: 20 } }, desc),
          React.createElement('ul', { key: 'ul', style: { listStyle: 'none', display: 'grid', gap: 10, marginBottom: 26 } },
            features.map(f => React.createElement('li', { key: f, style: { fontSize: 13, color: '#4b5563', lineHeight: 1.45 } }, `✓ ${f}`))
          ),
          React.createElement('a', { key: 'a', href: '#cta', style: { display: 'inline-flex', minHeight: 42, alignItems: 'center', justifyContent: 'center', padding: '0 18px', background: i === 0 ? '#111827' : '#fff', border: '1px solid #111827', color: i === 0 ? '#fff' : '#111827', textDecoration: 'none', fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' } }, cta)
        ]))
      ),
      React.createElement('p', { key: 'trust', style: { marginTop: 20, fontSize: 13, color: '#6b7280' } }, 'GDPR-aligned · EU data residency by default · Security posture available on request · SOC 2 roadmap')
    ])
  );
}

function CTASection() {
  const [domain, setDomain] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [feedback, setFeedback] = React.useState('');
  const [error, setError] = React.useState('');
  const [submitting, setSubmitting] = React.useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setFeedback('');
    const cleanDomain = domain.trim();
    const cleanEmail = email.trim();
    if (!cleanDomain || !cleanEmail) {
      setError('Please enter your work email and company domain.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError('Please enter a valid work email.');
      return;
    }

    const payload = { domain: cleanDomain, email: cleanEmail, offer: 'AI Visibility Audit - EUR 2,900 credited toward monitoring', source: 'lunoryx_website' };
    if (window.dataLayer && Array.isArray(window.dataLayer)) window.dataLayer.push({ event: 'audit_request_submit', domain: cleanDomain });

    setSubmitting(true);
    try {
      if (FORM_ENDPOINT) {
        const res = await fetch(FORM_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
        if (!res.ok) throw new Error('Form endpoint failed');
      } else {
        const subject = encodeURIComponent(`AI Visibility Audit request - ${cleanDomain}`);
        const body = encodeURIComponent(`Hello Lunoryx,\n\nI would like to request an AI Visibility Audit.\n\nCompany domain: ${cleanDomain}\nWork email: ${cleanEmail}\n\nOffer referenced: €2,900 fixed-scope audit, credited toward monitoring.`);
        window.location.href = `mailto:contact@lunoryx.com?subject=${subject}&body=${body}`;
      }
      setFeedback(`Audit request prepared for ${cleanDomain}. We reply within one business day with scope and a proposed kickoff date.`);
    } catch (err) {
      setError('Something went wrong while submitting. You can email contact@lunoryx.com directly.');
    } finally {
      setSubmitting(false);
    }
  }

  return React.createElement('section', { id: 'cta', style: { background: '#f5f5f5', padding: '104px 0' } },
    React.createElement('div', { style: { maxWidth: 820, margin: '0 auto', padding: '0 24px', textAlign: 'center' } }, [
      React.createElement('h2', { key: 'h', style: { fontSize: 'clamp(2.1rem,5vw,3.6rem)', fontWeight: 700, color: '#111827', marginBottom: 18, lineHeight: 1.08 } }, 'Request your AI Visibility Audit'),
      React.createElement('p', { key: 'p', style: { fontSize: 18, color: '#4b5563', fontWeight: 300, lineHeight: 1.7, margin: '0 auto 34px', maxWidth: 640 } }, '€2,900 fixed-scope audit. 100% credited toward monitoring. We reply within one business day with the audit scope and a proposed kickoff date.'),
      React.createElement('form', { key: 'form', onSubmit: handleSubmit, noValidate: true, style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,220px),1fr))', gap: 10, maxWidth: 680, margin: '0 auto' } }, [
        React.createElement('input', { key: 'email', name: 'email', type: 'email', autoComplete: 'email', value: email, onChange: e => setEmail(e.target.value), placeholder: 'work email', 'aria-label': 'Work email', required: true, style: { minWidth: 0, height: 46, padding: '0 13px', fontSize: 14, border: error && !email.trim() ? '1px solid #ef4444' : '1px solid #e5e7eb', background: '#fff', fontFamily: 'IBM Plex Sans', outline: 'none' } }),
        React.createElement('input', { key: 'domain', name: 'company_domain', type: 'text', autoComplete: 'organization', inputMode: 'url', autoCapitalize: 'none', spellCheck: false, value: domain, onChange: e => setDomain(e.target.value), placeholder: 'company.com', 'aria-label': 'Company domain', required: true, style: { minWidth: 0, height: 46, padding: '0 13px', fontSize: 14, border: error && !domain.trim() ? '1px solid #ef4444' : '1px solid #e5e7eb', background: '#fff', fontFamily: 'IBM Plex Sans', outline: 'none' } }),
        React.createElement('button', { key: 'btn', type: 'submit', disabled: submitting, style: { minHeight: 46, padding: '0 24px', fontSize: 13, fontWeight: 700, textTransform: 'uppercase', background: submitting ? '#a7f3d0' : '#61eec2', color: '#0f172a', border: 'none', cursor: submitting ? 'wait' : 'pointer', fontFamily: 'IBM Plex Sans', whiteSpace: 'nowrap' } }, submitting ? 'Preparing' : 'Request audit')
      ]),
      error ? React.createElement('p', { key: 'err', role: 'alert', style: { marginTop: 16, fontSize: 14, color: '#dc2626' } }, error) : null,
      feedback ? React.createElement('p', { key: 'fb', role: 'status', style: { marginTop: 16, fontSize: 14, color: '#0d9488' } }, feedback)
               : React.createElement('p', { key: 'fb', style: { marginTop: 16, fontSize: 13, color: '#6b7280' } }, 'No demo loop. We send the audit scope and a proposed kickoff date in our first reply.')
    ])
  );
}

function ProviderRail() {
  const movingProviders = PROVIDERS_LIST.concat(PROVIDERS_LIST);

  return React.createElement('section', { id: 'models', style: { background: '#fff', borderTop: '1px solid #f3f4f6', borderBottom: '1px solid #f3f4f6', padding: '54px 20px 60px', overflow: 'hidden' } }, [
    React.createElement('p', { key: 'label', style: { textAlign: 'center', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', color: '#9ca3af', marginBottom: 30 } }, 'AI surfaces we monitor'),
    React.createElement('style', { key: 'style' }, `
      @keyframes lunoryx-provider-rail {
        from { transform: translateX(-50%); }
        to { transform: translateX(0); }
      }
      .lunoryx-provider-track {
        animation: lunoryx-provider-rail 56s linear infinite;
        will-change: transform;
      }
      .lunoryx-provider-viewport:hover .lunoryx-provider-track,
      .lunoryx-provider-viewport:focus-within .lunoryx-provider-track {
        animation-play-state: paused;
      }
      .lunoryx-provider-logo {
        transition: transform 280ms cubic-bezier(0.2, 0, 0, 1), filter 280ms ease, opacity 280ms ease;
        transform-origin: center center;
        opacity: 0.86;
      }
      .lunoryx-provider-viewport:hover .lunoryx-provider-logo { opacity: 0.5; }
      .lunoryx-provider-logo:hover,
      .lunoryx-provider-logo:focus-visible {
        transform: scale(1.7);
        filter: drop-shadow(0 8px 18px rgba(15,23,42,0.22));
        opacity: 1;
        outline: none;
        z-index: 2;
      }
      @media (prefers-reduced-motion: reduce) {
        .lunoryx-provider-track { animation: none !important; transform: translateX(0) !important; }
      }
    `),
    React.createElement('div', { key: 'viewport', className: 'lunoryx-provider-viewport', style: { width: 'min(980px,100%)', margin: '0 auto', height: 72, overflow: 'hidden', WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 9%, #000 91%, transparent)', maskImage: 'linear-gradient(90deg, transparent, #000 9%, #000 91%, transparent)' } },
      React.createElement('div', { key: 'track', className: 'lunoryx-provider-track', style: { display: 'flex', width: 'max-content', alignItems: 'center', gap: 68, height: '100%' } },
        movingProviders.map((p, i) => React.createElement('div', { key: `${p}-${i}`, className: 'lunoryx-provider-logo', tabIndex: 0, 'aria-label': p, style: { flex: '0 0 auto', width: 56, height: 38, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' } },
        React.createElement('img', { src: `../../assets/providers/${p}.svg?v=brand-logos-3`, alt: p, style: { maxHeight: 30, maxWidth: 40, objectFit: 'contain', display: 'block', pointerEvents: 'none' }, onError: e => { e.target.style.display = 'none'; } })
        ))
      )
    )
  ]);
}

Object.assign(window, { TrustBar, EraSection, MonitorSection, ProtectSection, UseCasesSection, TrustCenterSection, TestimonialsSection, PricingSection, CTASection, ProviderRail });
