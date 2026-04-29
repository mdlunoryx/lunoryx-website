// Footer.jsx — Rich B2B footer for regulated buyers

function Footer() {
  const cols = [
    ['Product', [
      ['Visibility audits', '#sample-report'],
      ['Monitoring', '#monitor'],
      ['Sample report', 'sample-ai-visibility-report.html'],
      ['Pricing', '#pricing'],
    ]],
    ['Use Cases', [
      ['Legal & Compliance', '#use-cases'],
      ['Healthcare', '#use-cases'],
      ['Finance', '#use-cases'],
      ['Brand Trust', '#use-cases'],
    ]],
    ['Company', [
      ['About', 'mailto:contact@lunoryx.com?subject=About%20Lunoryx'],
      ['Contact', 'mailto:contact@lunoryx.com'],
      ['Design partners', '#testimonials'],
      ['Models monitored', '#models'],
    ]],
    ['Trust', [
      ['Security', 'security.html'],
      ['Privacy', 'privacy.html'],
      ['GDPR', 'security.html#gdpr'],
      ['EU AI Act stance', 'security.html#eu-ai-act'],
    ]],
  ];

  return React.createElement('footer', {
    style: { background: '#fff', borderTop: '1px solid #f3f4f6', position: 'relative', overflow: 'hidden' }
  }, [
    React.createElement('div', { key: 'inner', style: { maxWidth: 1152, margin: '0 auto', padding: '56px 24px 26px' } }, [
      React.createElement('div', { key: 'grid', style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(150px,1fr))', gap: 28, alignItems: 'flex-start' } }, [
        React.createElement('div', { key: 'brand' }, [
          React.createElement('div', { key: 'name', style: { fontSize: 22, fontWeight: 700, color: '#111827', marginBottom: 10 } }, 'LUNORYX'),
          React.createElement('p', { key: 'copy', style: { fontSize: 13, color: '#4b5563', lineHeight: 1.6, maxWidth: 220 } }, 'AI visibility audits for regulated teams that need evidence, source quality, and correction workflows.'),
          React.createElement('div', { key: 'social', style: { display: 'flex', gap: 14, alignItems: 'center', marginTop: 18 } }, [
            React.createElement('a', { key: 'li', href: 'https://www.linkedin.com/company/lunoryx', target: '_blank', rel: 'noopener', 'aria-label': 'Lunoryx on LinkedIn', style: { color: '#9ca3af' } },
              React.createElement('svg', { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'currentColor' },
                React.createElement('path', { d: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z' })
              )
            ),
            React.createElement('a', { key: 'tw', href: 'https://x.com/lunoryx', target: '_blank', rel: 'noopener', 'aria-label': 'Lunoryx on X', style: { color: '#9ca3af' } },
              React.createElement('svg', { width: 16, height: 16, viewBox: '0 0 24 24', fill: 'currentColor' },
                React.createElement('path', { d: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z' })
              )
            )
          ])
        ]),
        ...cols.map(([title, links]) => React.createElement('nav', { key: title, style: { display: 'flex', flexDirection: 'column', gap: 10 } }, [
          React.createElement('h3', { key: 'h', style: { fontSize: 11, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.14em', marginBottom: 4 } }, title),
          ...links.map(([label, href]) => React.createElement('a', { key: label, href, style: { color: '#111827', fontSize: 14, textDecoration: 'none' } }, label))
        ]))
      ]),
      React.createElement('div', { key: 'bottom', style: { display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 16, borderTop: '1px solid #f3f4f6', marginTop: 42, paddingTop: 20 } }, [
        React.createElement('p', { key: 'copy', style: { fontSize: 12, color: '#4b5563' } }, '© 2026 Lunoryx. All rights reserved.'),
        React.createElement('div', { key: 'legal', style: { display: 'flex', flexWrap: 'wrap', gap: 14 } }, [
          React.createElement('a', { key: 'privacy', href: 'privacy.html', style: { fontSize: 12, color: '#9ca3af', textDecoration: 'none' } }, 'Privacy'),
          React.createElement('a', { key: 'terms', href: 'terms.html', style: { fontSize: 12, color: '#9ca3af', textDecoration: 'none' } }, 'Terms'),
          React.createElement('a', { key: 'dpa', href: 'security.html#dpa', style: { fontSize: 12, color: '#9ca3af', textDecoration: 'none' } }, 'DPA'),
          React.createElement('a', { key: 'sub', href: 'security.html#subprocessors', style: { fontSize: 12, color: '#9ca3af', textDecoration: 'none' } }, 'Subprocessors')
        ])
      ])
    ]),
    React.createElement('div', { key: 'wm', style: { display: 'flex', justifyContent: 'center', height: 140, overflow: 'hidden', padding: '0 24px' } },
      React.createElement('span', { 'aria-hidden': true, style: { fontSize: 'clamp(80px,12vw,180px)', fontWeight: 700, lineHeight: 1, letterSpacing: '0.04em', background: 'linear-gradient(to bottom, rgba(0,0,0,0.12), rgba(0,0,0,0.02))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', transform: 'translateY(18%)', userSelect: 'none', whiteSpace: 'nowrap' } }, 'LUNORYX')
    )
  ]);
}

Object.assign(window, { Footer });
