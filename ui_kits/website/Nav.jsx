// Nav.jsx — Lunoryx website navigation

function Nav() {
  const [scrolled, setScrolled] = React.useState(false);
  const [compact, setCompact] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    const onResize = () => setCompact(window.innerWidth < 760);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    onResize();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const navBg = scrolled ? 'rgba(10,10,10,0.95)' : 'transparent';
  const navBorder = scrolled ? '1px solid rgba(255,255,255,0.08)' : 'none';
  const linkColor = scrolled ? '#a1a1aa' : '#d4d4d8';
  const links = [
    ['Report', '#sample-report'],
    ['Monitor', '#monitor'],
    ['Workflow', '#workflow'],
    ['Trust', '#trust'],
    ['Pricing', '#pricing'],
  ];

  return React.createElement('nav', {
    style: {
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
      transition: 'background 0.3s, border-color 0.3s',
      background: navBg,
      borderBottom: navBorder,
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      WebkitBackdropFilter: scrolled ? 'blur(12px)' : 'none',
    }
  }, [
    React.createElement('div', { key: 'bar', style: { height: 8, background: '#61eec2' } }),
    React.createElement('div', {
      key: 'shell',
      style: { maxWidth: 1280, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64, gap: 24 }
    }, [
      React.createElement('a', {
        key: 'logo', href: '#hero',
        style: { display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none', flexShrink: 0 }
      }, [
        React.createElement('img', { key: 'img', src: '../../assets/lunoryx-o-white.png', width: 26, height: 26, alt: 'Lunoryx', style: { width: 26, height: 'auto' } }),
        React.createElement('span', { key: 'name', style: { fontFamily: 'IBM Plex Sans', fontWeight: 700, fontSize: 17, color: '#fafafa', letterSpacing: '0.02em' } }, 'LUNORYX')
      ]),
      React.createElement('div', { key: 'links', style: { display: compact ? 'none' : 'flex', gap: 28, alignItems: 'center' } },
        links.map(([label, href]) => React.createElement('a', {
          key: label, href,
          style: { color: linkColor, fontSize: 13, textDecoration: 'none', transition: 'color 0.15s', fontFamily: 'IBM Plex Sans' },
          onMouseOver: e => e.target.style.color = '#fafafa',
          onMouseOut: e => e.target.style.color = linkColor
        }, label))
      ),
      React.createElement('a', {
        key: 'cta', href: '#cta',
        style: {
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          height: 36, padding: '0 16px', fontSize: 12, fontWeight: 700,
          textTransform: 'uppercase', letterSpacing: '0.02em',
          background: '#61eec2', color: '#0f172a', borderRadius: 2,
          textDecoration: 'none', transition: 'background 0.15s', fontFamily: 'IBM Plex Sans', whiteSpace: 'nowrap', flexShrink: 0
        },
        onMouseOver: e => e.target.style.background = '#4fe6bb',
        onMouseOut: e => e.target.style.background = '#61eec2'
      }, 'Request audit')
    ]),
    compact && React.createElement('div', {
      key: 'mobile-links',
      style: {
        borderTop: '1px solid rgba(255,255,255,0.08)',
        background: 'rgba(10,10,10,0.92)',
        overflowX: 'auto',
        WebkitOverflowScrolling: 'touch',
      }
    },
      React.createElement('div', {
        style: {
          display: 'flex', gap: 18, alignItems: 'center',
          padding: '9px 24px 10px', minWidth: 'max-content'
        }
      },
        [
          ['Report', '#sample-report'],
          ['Trust', '#trust'],
          ['Pricing', '#pricing'],
          ['Models', '#models'],
        ].map(([label, href]) => React.createElement('a', {
          key: label,
          href,
          style: { color: '#d4d4d8', fontSize: 12, textDecoration: 'none', fontFamily: 'IBM Plex Sans', whiteSpace: 'nowrap' }
        }, label))
      )
    )
  ]);
}

Object.assign(window, { Nav });
