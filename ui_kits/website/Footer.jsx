// Footer.jsx — Lunoryx corporate footer

function Footer() {
  const cols = [
    ['Nos offres', [
      ['Demander un rendez-vous', '#diagnostic'],
      ['Tarification', '#pricing'],
    ]],
    ['Ressources', [
      ['Les IA suivies', '#ia-suivies'],
      ['Rapport d’exemple', 'rapport-exemple.html'],
      ['Équipes réglementées', 'equipes-reglementees.html'],
      ['Méthode', '#process'],
    ]],
    ['Entreprise', [
      ['À propos', 'mailto:contact@lunoryx.com?subject=À propos de Lunoryx'],
      ['Contact', 'mailto:contact@lunoryx.com'],
    ]],
    ['Légal', [
      ['Conditions du site', 'terms.html'],
      ['Confidentialité', 'privacy.html'],
      ['Sécurité', 'security.html'],
    ]],
  ];

  return React.createElement('footer', {
    style: { background: '#0a0c0b', borderTop: '1px solid rgba(255,255,255,0.08)', position: 'relative' }
  }, [
    // Main footer
    React.createElement('div', {
      key: 'main',
      style: { maxWidth: 1120, margin: '0 auto', padding: '48px 24px 24px' }
    }, [
      React.createElement('div', {
        key: 'grid',
        style: {
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
          gap: 32, alignItems: 'flex-start'
        }
      }, [
        // Brand column
        React.createElement('div', { key: 'brand', style: { gridColumn: 'span 1' } }, [
          React.createElement('div', {
            key: 'logo',
            style: { display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }
          }, [
            React.createElement('img', {
              key: 'img',
              src: 'assets/lunoryx-o-white.png',
              width: 24, height: 24, alt: '',
              style: { width: 24, height: 'auto' }
            }),
            React.createElement('img', { key: 'name', className: 'brand-type-light', src: 'assets/lunoryx-display.svg', alt: 'Lunoryx', width: 104, height: 15 })
          ]),
          React.createElement('p', {
            key: 'desc',
            style: { fontSize: 13, color: '#8d9693', lineHeight: 1.6, maxWidth: 200, marginBottom: 18 }
          }, "Technologies d'acquisition client. SEO, GEO et prospection intelligente."),

          // Social
          React.createElement('div', {
            key: 'social',
            style: { display: 'flex', gap: 12 }
          }, [
            React.createElement('a', {
              key: 'li',
              href: 'https://www.linkedin.com/company/lunoryx',
              target: '_blank',
              rel: 'noopener',
              'aria-label': 'LinkedIn',
              style: { color: '#6b7571', transition: 'color 0.2s' },
              onMouseOver: e => e.target.style.color = '#fafafa',
              onMouseOut: e => e.target.style.color = '#6b7571'
            },
              React.createElement('svg', { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'currentColor' },
                React.createElement('path', { d: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z' })
              )
            ),
            React.createElement('a', {
              key: 'tw',
              href: 'https://x.com/lunoryx',
              target: '_blank',
              rel: 'noopener',
              'aria-label': 'X',
              style: { color: '#6b7571', transition: 'color 0.2s' },
              onMouseOver: e => e.target.style.color = '#fafafa',
              onMouseOut: e => e.target.style.color = '#6b7571'
            },
              React.createElement('svg', { width: 16, height: 16, viewBox: '0 0 24 24', fill: 'currentColor' },
                React.createElement('path', { d: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z' })
              )
            )
          ])
        ]),

        // Link columns
        ...cols.map(([title, links]) =>
          React.createElement('nav', {
            key: title,
            style: { display: 'flex', flexDirection: 'column', gap: 10 }
          }, [
            React.createElement('h3', {
              key: 'h',
              style: {
                fontSize: 11, color: '#6b7571', textTransform: 'uppercase',
                letterSpacing: '0.12em', marginBottom: 6
              }
            }, title),
            ...links.map(([label, href]) =>
              React.createElement('a', {
                key: label,
                href,
                style: {
                  color: '#a1a1aa', fontSize: 13, textDecoration: 'none',
                  transition: 'color 0.15s'
                },
                onMouseOver: e => e.target.style.color = '#fafafa',
                onMouseOut: e => e.target.style.color = '#a1a1aa'
              }, label)
            )
          ])
        )
      ]),

      // Bottom
      React.createElement('div', {
        key: 'bottom',
        style: {
          display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between',
          gap: 16, borderTop: '1px solid rgba(255,255,255,0.06)',
          marginTop: 36, paddingTop: 20
        }
      }, [
        React.createElement('p', {
          key: 'copy',
          style: { fontSize: 12, color: '#6b7571' }
        }, '© 2026 Lunoryx. Tous droits réservés.'),
        React.createElement('p', {
          key: 'location',
          style: { fontSize: 12, color: '#6b7571' }
        }, 'France · Europe')
      ])
    ]),

    // Watermark
    React.createElement('div', {
      key: 'wm',
      style: {
        display: 'flex', justifyContent: 'center',
        height: 100, overflow: 'hidden', padding: '0 24px'
      }
    },
      React.createElement('img', { className: 'brand-type-light brand-signoff', src: 'assets/lunoryx-display.svg', alt: '' })
    )
  ]);
}

Object.assign(window, { Footer });
