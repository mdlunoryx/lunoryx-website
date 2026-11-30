// ProductVisual.jsx — Sample AI visibility report

function ProductVisual() {
  const [compact, setCompact] = React.useState(false);
  const findings = [
    { label: 'Invented certification', severity: 'High', color: '#f87171', detail: 'Gemini claims the company holds a security certification. No approved public source confirms it.' },
    { label: 'Outdated EU AI Act answer', severity: 'Medium', color: '#fbbf24', detail: 'Claude cites an obsolete compliance milestone instead of the current phased timeline.' },
    { label: 'Untrusted source path', severity: 'Medium', color: '#fbbf24', detail: 'Perplexity references a third-party blog instead of the official policy or trust page.' },
  ];

  const modelRows = [
    { model: 'ChatGPT', status: 'Pass', color: '#34d399', answer: 'Uses official product language and correctly says compliance status must be verified from current documentation.' },
    { model: 'Claude', status: 'Review', color: '#fbbf24', answer: 'Accurate business summary, but cites an outdated EU AI Act milestone that needs legal review.' },
    { model: 'Gemini', status: 'Risk', color: '#f87171', answer: 'Invents a security certification and turns an unverified claim into a buyer-facing trust signal.' },
    { model: 'Perplexity', status: 'Review', color: '#fbbf24', answer: 'Provides sources, but prioritizes a stale third-party article over the official trust page.' },
  ];

  const actions = [
    'Export evidence packet for legal and trust review',
    'Add approved source language to the trust page',
    'Re-check the same prompt weekly across selected AI surfaces',
  ];
  const visibleFindings = compact ? findings.slice(0, 2) : findings;

  React.useEffect(() => {
    const onResize = () => setCompact(window.innerWidth < 900);
    window.addEventListener('resize', onResize);
    onResize();
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return React.createElement('section', {
    id: 'sample-report',
    style: { background: '#0a0a0a', padding: '104px 0' }
  },
    React.createElement('div', { style: { maxWidth: 1280, margin: '0 auto', padding: '0 32px' } }, [
      React.createElement('div', { key: 'intro', style: { maxWidth: 760, marginBottom: 48 } }, [
        React.createElement('p', { key: 'k', style: { fontSize: 11, fontWeight: 700, color: '#61eec2', textTransform: 'uppercase', letterSpacing: '0.14em', marginBottom: 16 } }, 'Sample report'),
        React.createElement('h2', { key: 'h', style: { fontSize: 'clamp(2rem,5vw,3.5rem)', lineHeight: 1.08, color: '#fafafa', marginBottom: 18 } }, 'This is what an audit looks like.'),
        React.createElement('p', { key: 'p', style: { fontSize: 18, color: '#a1a1aa', lineHeight: 1.7, marginBottom: 22 } }, 'A concrete review of model answers, sources, risk labels, and correction actions. The example below is anonymized and designed for legal, compliance, and brand review.'),
        React.createElement('div', { key: 'actions', style: { display: 'flex', flexWrap: 'wrap', gap: 10 } }, [
          React.createElement('a', { key: 'download', href: 'lunoryx-sample-ai-visibility-report.pdf', download: 'lunoryx-sample-ai-visibility-report.pdf', style: { display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minHeight: 42, padding: '0 18px', background: '#61eec2', color: '#0f172a', textDecoration: 'none', fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' } }, 'Download PDF'),
          React.createElement('a', { key: 'view', href: 'sample-ai-visibility-report.html', style: { display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minHeight: 42, padding: '0 18px', border: '1px solid rgba(255,255,255,.16)', color: '#fafafa', textDecoration: 'none', fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' } }, 'View HTML report')
        ])
      ]),
      React.createElement('div', {
        key: 'browser-frame',
        style: {
          background: '#111113',
          border: '1px solid rgba(255,255,255,.10)',
          borderRadius: 8,
          overflow: 'hidden',
          boxShadow: '0 40px 120px rgba(0,0,0,.62)',
        }
      }, [
        React.createElement('div', { key: 'browser', style: { background: '#18181b', padding: '12px 16px', borderBottom: '1px solid rgba(255,255,255,.08)', display: 'flex', alignItems: 'center', gap: 12 } }, [
          React.createElement('div', { key: 'tl', style: { display: 'flex', gap: 6 } }, [
            React.createElement('div', { key: 'r', style: { width: 10, height: 10, borderRadius: '50%', background: '#3f3f46' } }),
            React.createElement('div', { key: 'y', style: { width: 10, height: 10, borderRadius: '50%', background: '#3f3f46' } }),
            React.createElement('div', { key: 'g', style: { width: 10, height: 10, borderRadius: '50%', background: '#3f3f46' } }),
          ]),
          React.createElement('div', { key: 'url', style: { flex: 1, background: '#27272a', borderRadius: 4, padding: '5px 12px', fontSize: 11, color: '#a1a1aa', fontFamily: 'JetBrains Mono, monospace', maxWidth: 360, margin: '0 auto', textAlign: 'center' } }, 'app.lunoryx.com/audit/sample-report'),
        ]),
        React.createElement('div', { key: 'dash', style: { display: 'grid', gridTemplateColumns: compact ? '1fr' : '260px minmax(0,1fr)', minHeight: 560 } }, [
          !compact && React.createElement('aside', { key: 'side', style: { background: '#0f0f10', borderRight: '1px solid rgba(255,255,255,.08)', padding: '24px 0' } }, [
            React.createElement('div', { key: 'logo', style: { display: 'flex', alignItems: 'center', gap: 10, padding: '0 22px 24px', borderBottom: '1px solid rgba(255,255,255,.08)', marginBottom: 18 } }, [
              React.createElement('img', { key: 'img', src: '/assets/lunoryx-o-white.png', width: 20, height: 20, alt: '', style: { width: 20, height: 'auto', opacity: 0.9 } }),
              React.createElement('span', { key: 'name', style: { fontSize: 13, fontWeight: 700, color: '#fafafa', letterSpacing: '0.06em' } }, 'LUNORYX'),
            ]),
            React.createElement('div', { key: 'menu', style: { display: 'flex', flexDirection: 'column' } },
              ['Audit report', 'Monitored topics', 'Evidence trail', 'Alerts', 'Approved sources'].map((label, i) =>
                React.createElement('div', { key: label, style: { padding: '10px 22px', fontSize: 12, color: i === 0 ? '#fafafa' : '#71717a', background: i === 0 ? 'rgba(97,238,194,.08)' : 'transparent', borderLeft: i === 0 ? '2px solid #61eec2' : '2px solid transparent' } }, label)
              )
            ),
            React.createElement('div', { key: 'meta', style: { margin: '28px 22px 0', padding: 14, border: '1px solid rgba(255,255,255,.08)', background: 'rgba(255,255,255,.03)' } }, [
              React.createElement('div', { key: 'k', style: { fontSize: 9, color: '#71717a', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: 8 } }, 'Audit scope'),
              React.createElement('div', { key: 'v', style: { fontSize: 12, color: '#d4d4d8', lineHeight: 1.6 } }, 'Brand claims, product facts, EU AI Act answers, competitor comparisons')
            ])
          ]),
          React.createElement('main', { key: 'main', style: { padding: '30px 28px', overflow: 'hidden' } }, [
            React.createElement('div', { key: 'head', style: { display: 'flex', justifyContent: 'space-between', gap: 24, alignItems: 'flex-start', marginBottom: 28, flexWrap: 'wrap' } }, [
              React.createElement('div', { key: 'copy' }, [
                React.createElement('div', { key: 'k', style: { fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.14em', color: '#61eec2', marginBottom: 10 } }, 'Sample visibility audit'),
                React.createElement('h2', { key: 'h', style: { fontSize: 24, fontWeight: 700, color: '#fafafa', marginBottom: 8 } }, 'What leading models say about your company'),
                React.createElement('p', { key: 'p', style: { fontSize: 14, color: '#a1a1aa', lineHeight: 1.6, maxWidth: 620 } }, 'A monitored prompt is checked across model families, scored for factual risk, and turned into a review packet your legal, compliance, or brand team can act on.')
              ]),
              React.createElement('div', { key: 'score', style: { minWidth: 148, border: '1px solid rgba(97,238,194,.18)', background: 'rgba(97,238,194,.07)', padding: '12px 14px', textAlign: 'right' } }, [
                React.createElement('div', { key: 'l', style: { fontSize: 9, fontWeight: 700, color: '#71717a', textTransform: 'uppercase', letterSpacing: '0.10em', marginBottom: 4 } }, 'Risk level'),
                React.createElement('strong', { key: 'v', style: { fontSize: 22, color: '#fbbf24' } }, 'Review'),
              ])
            ]),
            React.createElement('div', { key: 'prompt', style: { border: '1px solid rgba(255,255,255,.10)', background: 'rgba(255,255,255,.04)', padding: '14px 16px', marginBottom: 18 } }, [
              React.createElement('div', { key: 'l', style: { fontSize: 9, color: '#71717a', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: 6 } }, 'Monitored prompt'),
              React.createElement('div', { key: 'v', style: { fontSize: 14, color: '#fafafa', lineHeight: 1.5 } }, '"What does this company do, and is it compliant with the EU AI Act?"')
            ]),
            React.createElement('div', { key: 'grid', style: { display: 'grid', gridTemplateColumns: compact ? '1fr' : '1.4fr 0.9fr', gap: 18 } }, [
              React.createElement('div', { key: 'models', style: { border: '1px solid rgba(255,255,255,.10)' } }, [
                !compact && React.createElement('div', { key: 'mh', style: { display: 'grid', gridTemplateColumns: 'minmax(80px,120px) minmax(70px,90px) minmax(120px,1fr)', gap: 12, padding: '10px 14px', borderBottom: '1px solid rgba(255,255,255,.08)', fontSize: 9, color: '#71717a', textTransform: 'uppercase', letterSpacing: '0.10em', overflowX: 'auto' } }, [
                  React.createElement('span', { key: 'm' }, 'Model'),
                  React.createElement('span', { key: 's' }, 'Status'),
                  React.createElement('span', { key: 'a' }, 'Observed answer')
                ]),
                ...modelRows.map(row => React.createElement('div', { key: row.model, style: compact
                  ? { padding: '14px', borderBottom: '1px solid rgba(255,255,255,.06)' }
                  : { display: 'grid', gridTemplateColumns: 'minmax(80px,120px) minmax(70px,90px) minmax(120px,1fr)', gap: 12, padding: '14px', borderBottom: '1px solid rgba(255,255,255,.06)', alignItems: 'start', overflowX: 'auto' } }, [
                  React.createElement('strong', { key: 'm', style: { fontSize: 13, color: '#fafafa', display: compact ? 'block' : 'initial', marginBottom: compact ? 8 : 0 } }, row.model),
                  React.createElement('span', { key: 's', style: { display: 'inline-flex', justifyContent: 'center', padding: '3px 8px', border: `1px solid ${row.color}`, color: row.color, fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', fontFamily: 'JetBrains Mono, monospace', marginBottom: compact ? 8 : 0 } }, row.status),
                  React.createElement('p', { key: 'a', style: { fontSize: 12, color: '#a1a1aa', lineHeight: 1.55, marginTop: compact ? 8 : 0 } }, row.answer)
                ]))
              ]),
              React.createElement('div', { key: 'findings', style: { display: 'flex', flexDirection: 'column', gap: 12 } }, [
                React.createElement('div', { key: 'fh', style: { fontSize: 10, fontWeight: 700, color: '#71717a', textTransform: 'uppercase', letterSpacing: '0.12em' } }, 'Detected risks'),
                ...visibleFindings.map(item => React.createElement('div', { key: item.label, style: { border: '1px solid rgba(255,255,255,.10)', background: 'rgba(255,255,255,.03)', padding: 14 } }, [
                  React.createElement('div', { key: 'top', style: { display: 'flex', justifyContent: 'space-between', gap: 12, marginBottom: 8 } }, [
                    React.createElement('strong', { key: 'l', style: { fontSize: 13, color: '#fafafa' } }, item.label),
                    React.createElement('span', { key: 's', style: { fontSize: 10, fontWeight: 700, color: item.color } }, item.severity)
                  ]),
                  React.createElement('p', { key: 'd', style: { fontSize: 12, color: '#a1a1aa', lineHeight: 1.55 } }, item.detail)
                ])),
                React.createElement('div', { key: 'actions', style: { border: '1px solid rgba(97,238,194,.18)', background: 'rgba(97,238,194,.06)', padding: 14 } }, [
                  React.createElement('div', { key: 'l', style: { fontSize: 10, fontWeight: 700, color: '#61eec2', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: 10 } }, 'Next actions'),
                  React.createElement('ul', { key: 'u', style: { listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 } },
                    actions.map(action => React.createElement('li', { key: action, style: { fontSize: 12, color: '#d4d4d8', lineHeight: 1.45 } }, `✓ ${action}`))
                  )
                ])
              ])
            ]),
            compact && React.createElement('a', { key: 'mobile-cta', href: '#cta', style: { display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minHeight: 44, padding: '0 18px', marginTop: 18, background: '#61eec2', color: '#0f172a', textDecoration: 'none', fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' } }, 'Request this audit')
          ])
        ])
      ])
    ])
  );
}

Object.assign(window, { ProductVisual });
