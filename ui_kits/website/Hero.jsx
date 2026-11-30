function Hero({ company, setCompany, setOffer }) {
  const h = React.createElement;
  function continueDiagnostic(e) {
    e.preventDefault();
    setOffer('Diagnostic découverte');
    window.location.hash = 'diagnostic';
    document.getElementById('diagnostic-email')?.focus({ preventScroll: true });
  }
  return h('section', { id: 'hero', className: 'studio-hero', 'aria-labelledby': 'hero-title' },
    h('div', { className: 'studio-wrap hero-inner' },
      h('div', { className: 'hero-copy' },
        h('p', { className: 'folio' }, 'Lunoryx · Conseil & technologie'),
        h('h1', { id: 'hero-title' }, 'Diagnostic de ', h('em', null, 'visibilité ', h('span', { className: 'hero-ia' }, 'IA.'))),
        h('p', { className: 'hero-text' }, 'Que dit l’IA de votre entreprise ? Identifiez les sources qui influencent les réponses de Google et des assistants IA, puis les pages à corriger en priorité.'),
        h('ul', { className: 'hero-badges' },
          h('li', null, h('span', { className: 'badge-icon', 'aria-hidden': true },
            h('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' },
              h('path', { d: 'M4 5h16v11H10l-5 4v-4H4z' }), h('path', { d: 'M12 7.6l.9 1.9 1.9.9-1.9.9-.9 1.9-.9-1.9-1.9-.9 1.9-.9z' }))),
            h('span', null, 'Analyse des', h('br'), 'réponses IA')),
          h('li', null, h('span', { className: 'badge-icon', 'aria-hidden': true },
            h('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' },
              h('circle', { cx: 11, cy: 13, r: 7.5 }), h('circle', { cx: 11, cy: 13, r: 3.5 }), h('path', { d: 'M11 13l8.5-8.5M16 4.5h3.5V8' }))),
            h('span', null, 'Recommandations', h('br'), 'priorisées'))),
        h('form', { className: 'acq-start', onSubmit: continueDiagnostic },
          h('label', { htmlFor: 'hero-company' }, 'Votre entreprise ', h('small', null, '(facultatif)')),
          h('div', { className: 'audit-request' },
            h('input', { id: 'hero-company', autoComplete: 'organization', placeholder: 'Ex. Atelier Nova', value: company, onChange: e => setCompany(e.target.value) }),
            h('button', { type: 'submit' }, 'Diagnostic gratuit →'))),
        h('a', { className: 'evidence-link', href: '#preuves' }, 'Voir un extrait du rapport ↓'))),
    h('div', { className: 'hero-visual' }, h(OrbitScene, {})));
}

// Bande des IA suivies : défilement continu, pause et zoom au survol (repris de lunoryx.com).
function AiSurfaces() {
  const h = React.createElement;
  const logo = ({ name, file }, copy) => h('li', { key: copy + file, className: 'ai-logo', tabIndex: copy ? -1 : 0, title: copy ? undefined : name },
    h('img', { src: 'assets/providers/' + file, alt: copy ? '' : name, width: 40, height: 30 }));
  return h('section', { id: 'ia-suivies', className: 'ai-surfaces', 'aria-labelledby': 'ai-title' },
    h('h2', { id: 'ai-title' }, 'Les IA suivies par Lunoryx'),
    h('div', { className: 'ai-rail' },
      h('div', { className: 'ai-track' },
        h('ul', null, ORBIT_PROVIDERS.map(p => logo(p, ''))),
        h('ul', { 'aria-hidden': true }, ORBIT_PROVIDERS.map(p => logo(p, 'b-'))))));
}

function EvidenceExcerpt() {
  const h = React.createElement;
  return h('section', { id: 'preuves', className: 'proof-section', 'aria-labelledby': 'proof-title' },
    h('div', { className: 'studio-wrap' },
      h('p', { className: 'folio' }, 'Extrait du rapport · Cas fictif'),
      h('h2', { id: 'proof-title' }, 'Une certification annoncée, mais pas de justificatif.'),
      h('div', { className: 'proof-trail' }, [
        ['01', 'Réponse de Gemini', '« Atelier Nova détient une certification de sécurité. »'],
        ['02', 'Source vérifiée', 'La page Sécurité décrit les contrôles d’accès. Elle ne mentionne aucune certification. Son absence ne prouve pas qu’il n’existe pas.'],
        ['03', 'Correction proposée', 'Faire confirmer le statut par le responsable sécurité, publier la formulation validée, puis reposer la même question.']
      ].map(([n, title, copy]) => h('div', { key: n }, h('small', null, n), h('h3', null, title), h('p', null, copy)))),
      h('div', { className: 'proof-links' }, h('a', { href: 'rapport-exemple.html' }, 'Lire le rapport en français ↗'),
        h('a', { href: 'rapport-exemple.pdf', download: true }, 'Télécharger le PDF'),
        h('a', { href: 'equipes-reglementees.html' }, 'Pour les équipes réglementées ↗'))));
}
