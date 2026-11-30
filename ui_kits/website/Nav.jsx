// Applications Lunoryx, présentées dans le menu « Apps » de la navigation.
const LUNORYX_APPS = [
  {
    name: 'Prospair', status: 'Accès privé', icon: 'assets/prospair-mark.svg',
    text: 'Aller chercher vos clients : un agent IA qui prospecte sur LinkedIn, relance et décroche vos rendez-vous.',
    href: 'mailto:contact@lunoryx.com?subject=Acc%C3%A8s%20Prospair', cta: 'Demander un accès'
  },
  {
    name: 'Lumina', status: 'En construction', soon: true,
    text: 'Être trouvé : votre visibilité sur Google et dans les réponses des IA, suivie et améliorée.'
  }
];

function AppsMenu({ open, setOpen }) {
  const h = React.createElement;
  const root = React.useRef(null);
  const timer = React.useRef(0);
  React.useEffect(() => {
    if (!open) return;
    const onKey = e => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      root.current?.querySelector('.apps-trigger')?.focus();
    };
    const onDown = e => { if (!root.current?.contains(e.target)) setOpen(false); };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onDown);
    };
  }, [open, setOpen]);
  React.useEffect(() => () => clearTimeout(timer.current), []);
  // Survol à la souris (comme Apple) ; au toucher et au clavier, le bouton ouvre et ferme.
  const hover = wanted => e => {
    if (e.pointerType !== 'mouse') return;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(wanted), wanted ? 90 : 200);
  };
  const card = app => {
    const body = [
      app.icon
        ? h('img', { key: 'i', className: 'app-icon', src: app.icon, alt: '', width: 44, height: 44 })
        : h('span', { key: 'i', className: 'app-icon app-icon-lumina', 'aria-hidden': true }, '✳'),
      h('span', { key: 't', className: 'app-copy' },
        h('span', { className: 'app-head' }, h('strong', null, app.name), h('span', { className: 'app-status' + (app.soon ? ' is-soon' : '') }, app.status)),
        h('span', { className: 'app-text' }, app.text),
        app.cta && h('span', { className: 'app-cta' }, app.cta, h('span', { 'aria-hidden': true }, ' →')))
    ];
    return h('li', { key: app.name },
      app.href
        ? h('a', { className: 'app-card', href: app.href, onClick: () => setOpen(false) }, body)
        : h('div', { className: 'app-card is-static' }, body));
  };
  return h('div', {
    className: 'apps-menu', ref: root, 'data-open': open,
    onPointerEnter: hover(true), onPointerLeave: hover(false),
    onBlur: e => { if (!root.current?.contains(e.relatedTarget)) setOpen(false); }
  },
    h('button', { type: 'button', className: 'apps-trigger', 'aria-expanded': open, 'aria-controls': 'apps-panel', onClick: () => setOpen(!open) },
      'Apps',
      h('svg', { viewBox: '0 0 12 12', width: 12, height: 12, 'aria-hidden': true }, h('path', { d: 'M2.5 4.5 6 8l3.5-3.5', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' }))),
    h('div', { id: 'apps-panel', className: 'apps-panel', role: 'region', 'aria-label': 'Applications Lunoryx' },
      h('p', { className: 'apps-label' }, 'Applications Lunoryx'),
      h('ul', null, LUNORYX_APPS.map(card))));
}

function Nav({ setOffer }) {
  const h = React.createElement;
  const [appsOpen, setAppsOpen] = React.useState(false);
  const [navBottom, setNavBottom] = React.useState(0);
  const navRef = React.useRef(null);
  React.useEffect(() => {
    if (appsOpen) setNavBottom(Math.max(0, navRef.current?.getBoundingClientRect().bottom || 0));
  }, [appsOpen]);
  return h('nav', { className: 'acq-nav', 'aria-label': 'Navigation principale', ref: navRef },
    h('div', { className: 'acq-nav-inner' },
      h('a', { className: 'acq-brand', href: '#hero' },
        h('img', { src: 'assets/lunoryx-o-black.png', alt: '', width: 31, height: 31 }), h('img', { className: 'brand-type', src: 'assets/lunoryx-display.svg', alt: 'Lunoryx', width: 114, height: 15 })),
      h('div', { className: 'acq-links' },
        [['Rapport', '#preuves'], ['Méthode', '#process'], ['Tarifs', '#pricing']].map(
          ([name, href]) => h('a', { key: href, href }, name)),
        h(AppsMenu, { open: appsOpen, setOpen: setAppsOpen })),
      h('a', { className: 'acq-contact', href: '#diagnostic', onClick: () => setOffer('Diagnostic découverte') }, 'Diagnostic gratuit', h('span', { 'aria-hidden': true }, ' ↗'))),
    h('div', { className: 'apps-backdrop', 'data-open': appsOpen, style: { top: navBottom }, 'aria-hidden': true, onClick: () => setAppsOpen(false) }));
}
