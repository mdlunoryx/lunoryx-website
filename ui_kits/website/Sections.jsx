// Sections.jsx — Lunoryx corporate site: AI-powered client acquisition platform

const FORM_ENDPOINT = window.LUNORYX_FORM_ENDPOINT || '';

function Kicker({ children, dark }) {
  return React.createElement('span', {
    style: {
      fontSize: 11, fontWeight: 700, textTransform: 'uppercase',
      letterSpacing: '0.14em', color: dark ? '#e4f9f2' : '#40534a',
      display: 'block', marginBottom: 16
    }
  }, children);
}

function SectionHead({ kicker, title, body, dark, center = false }) {
  return React.createElement('div', { style: { textAlign: center ? 'center' : 'left', marginBottom: 48 } }, [
    kicker && React.createElement(Kicker, { key: 'k', dark }, kicker),
    React.createElement('h2', {
      key: 'h',
      style: {
        fontSize: 'clamp(2rem, 4.5vw, 3.2rem)', fontWeight: 700,
        lineHeight: 1.1, color: dark ? '#fafafa' : '#111827',
        letterSpacing: '-0.01em', marginBottom: 18
      }
    }, title),
    body && React.createElement('p', {
      key: 'b',
      style: {
        fontSize: 17, fontWeight: 300, color: dark ? '#a1a1aa' : '#4b5563',
        maxWidth: 680, margin: center ? '0 auto' : 0, lineHeight: 1.7
      }
    }, body)
  ]);
}

function ProcessSection() {
  const h = React.createElement;
  const steps = [
    ['Diagnostic', 'Nous examinons votre présence sur Google et dans les réponses des IA. Lors du rendez-vous, nous parcourons les premières pistes avec vous.'],
    ['Priorités', 'Vous recevez une feuille de route qui précise les pages à corriger, les contenus à publier ou les entreprises à contacter.'],
    ['Accompagnement', 'Notre équipe vous accompagne sur les corrections de visibilité ou prépare avec vous une campagne de prospection adaptée à votre cible.'],
    ['Suivi', 'Nous vérifions les réponses aux mêmes questions, suivons les performances et ajustons les actions au fil des bilans.']
  ];
  return h('section', { id: 'process', className: 'audit-method' },
    h('div', { className: 'audit-method-inner' },
      h('div', null, h('h2', null, 'Du diagnostic aux actions.'),
        h('p', null, 'Une lecture des résultats avec votre équipe, puis un plan de travail partagé.')),
      h('div', { className: 'method-steps' }, steps.map(([title, description], index) =>
        h('details', { key: title, open: index === 0 || undefined },
          h('summary', null, h('span', { className: 'method-number' }, '0' + (index + 1)), title),
          h('p', null, description))))));
}

// === PRICING ===
function PricingSection({ setOffer }) {
  const audits = [
    {
      name: 'Diagnostic découverte',
      price: 'Gratuit',
      desc: "Nous examinons ensemble une question que posent vos acheteurs.",
      features: ['Une question sur votre entreprise', 'Une première piste en rendez-vous', 'Sans rapport écrit ni abonnement'],
      cta: 'Demander',
      primary: false
    },
    {
      name: 'Audit express',
      price: '249 € HT',
      desc: 'Un rapport écrit pour un site, sans abonnement.',
      features: ['5 questions sur 3 assistants IA', 'Vérification des sources citées', '3 corrections prioritaires'],
      cta: 'Demander un audit',
      primary: true
    },
    {
      name: 'Audit stratégique',
      price: 'Sur devis',
      desc: 'Pour les sites multilingues ou les analyses concurrentielles approfondies.',
      features: ['Périmètre défini ensemble', 'Analyse concurrentielle', 'Feuille de route'],
      cta: 'Demander un devis',
      primary: false
    }
  ];

  const subscriptions = [
    { name: 'Veille', price: '29 €', desc: '1 site, 3 questions suivies sur 2 assistants IA. Relevé mensuel des mentions et des sources.' },
    { name: 'Analyse', price: '59 €', desc: '1 site, 5 questions sur 3 assistants IA. Relevé mensuel et une recommandation prioritaire.' },
    { name: 'Comparatif', price: '99 €', desc: '1 site et 1 concurrent, 10 questions sur 3 assistants IA. Comparaison mensuelle des mentions et 3 recommandations.' }
  ];

  return React.createElement('section', {
    id: 'pricing',
    style: { background: '#fff', padding: '100px 0' }
  },
    React.createElement('div', { style: { maxWidth: 1120, margin: '0 auto', padding: '0 24px' } }, [
      React.createElement(SectionHead, {
        key: 'head',
        center: true,
        kicker: 'Tarification',
        title: 'Commencez par un diagnostic',
        body: "Pas d'engagement initial. Découvrez vos opportunités avant de vous engager."
      }),

      // Audits
      React.createElement('div', {
        key: 'audits',
        style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: 18, marginBottom: 48 }
      }, audits.map((audit, i) =>
        React.createElement('div', {
          key: audit.name,
          style: {
            border: audit.primary ? '2px solid #111827' : '1px solid #e5e7eb',
            background: audit.primary ? '#fafafa' : '#fff',
            padding: 28,
            position: 'relative'
          }
        }, [
          audit.primary && React.createElement('span', {
            key: 'badge',
            style: {
              position: 'absolute', top: -12, left: 20,
              background: '#111827', color: '#fff',
              fontSize: 10, fontWeight: 700, textTransform: 'uppercase',
              letterSpacing: '0.08em', padding: '5px 12px'
            }
          }, 'Populaire'),

          React.createElement('h3', {
            key: 'name',
            style: { fontSize: 20, fontWeight: 700, color: '#111827', marginBottom: 8 }
          }, audit.name),
          React.createElement('div', {
            key: 'price',
            style: { fontSize: 28, fontWeight: 700, color: '#111827', marginBottom: 12 }
          }, audit.price),
          React.createElement('p', {
            key: 'desc',
            style: { fontSize: 14, color: '#4b5563', lineHeight: 1.6, marginBottom: 20, minHeight: 44 }
          }, audit.desc),
          React.createElement('ul', {
            key: 'features',
            style: { listStyle: 'none', display: 'grid', gap: 8, marginBottom: 24 }
          }, audit.features.map(f =>
            React.createElement('li', {
              key: f,
              style: { fontSize: 13, color: '#374151' }
            }, `✓ ${f}`)
          )),
          React.createElement('a', {
            key: 'cta',
            href: '#diagnostic',
            onClick: () => setOffer(audit.name),
            style: {
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              minHeight: 44, padding: '0 20px',
              background: audit.primary ? '#111827' : '#fff',
              color: audit.primary ? '#fff' : '#111827',
              border: '1px solid #111827',
              fontSize: 13, fontWeight: 700, textTransform: 'uppercase',
              letterSpacing: '0.04em', textDecoration: 'none'
            }
          }, audit.cta)
        ])
      )),

      // Subscriptions
      React.createElement('div', {
        key: 'subs-label',
        style: { textAlign: 'center', marginBottom: 24 }
      }, [
        React.createElement('h3', {
          key: 'h',
          style: { fontSize: 22, fontWeight: 700, color: '#111827', marginBottom: 8 }
        }, 'Accompagnement mensuel'),
        React.createElement('p', {
          key: 'p',
          style: { fontSize: 15, color: '#4b5563' }
        }, "Pour une croissance continue après l'audit initial.")
      ]),

      React.createElement('div', {
        key: 'subs',
        style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 2 }
      }, subscriptions.map(sub =>
        React.createElement('div', {
          key: sub.name,
          style: {
            background: '#f9fafb', padding: 24, textAlign: 'center',
            border: '1px solid #e5e7eb'
          }
        }, [
          React.createElement('h4', {
            key: 'name',
            style: { fontSize: 18, fontWeight: 700, color: '#111827', marginBottom: 6 }
          }, sub.name),
          React.createElement('div', {
            key: 'price',
            style: { fontSize: 24, fontWeight: 700, color: '#17211d', marginBottom: 8 }
          }, [sub.price, sub.price !== 'Sur devis' && React.createElement('span', { key: 's', style: { fontSize: 14, color: '#6b7280', fontWeight: 400 } }, ' HT/mois')]),
          React.createElement('p', {
            key: 'desc',
            style: { fontSize: 13, color: '#4b5563', lineHeight: 1.5 }
          }, sub.desc)
        ])
      ))
    ])
  );
}

// === CTA SECTION ===
function CTASection({ company, setCompany, offer, setOffer }) {
  const [email, setEmail] = React.useState('');
  const [feedback, setFeedback] = React.useState('');
  const [error, setError] = React.useState('');
  const [submitting, setSubmitting] = React.useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setFeedback('');

    if (!email.trim() || !company.trim()) {
      setError("Merci de renseigner votre email et le nom de votre entreprise.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Merci d'entrer une adresse email valide.");
      return;
    }

    setSubmitting(true);
    try {
      if (FORM_ENDPOINT) {
        const response = await fetch(FORM_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ company: company.trim(), email: email.trim(), offer }) });
        if (!response.ok) throw new Error('Request rejected');
        setFeedback('Votre demande a bien été transmise.');
        return;
      }
      const subject = encodeURIComponent(`${offer} - ${company.trim()}`);
      const body = encodeURIComponent(`Bonjour,\n\nMa demande : ${offer}.\nEntreprise : ${company.trim()}\nEmail : ${email.trim()}`);
      window.location.href = `mailto:contact@lunoryx.com?subject=${subject}&body=${body}`;
      setFeedback("Votre brouillon est prêt dans votre messagerie. Envoyez-le pour demander votre diagnostic.");
    } catch (err) {
      setError("Une erreur est survenue. Contactez-nous directement à contact@lunoryx.com.");
    } finally {
      setSubmitting(false);
    }
  }

  const h = React.createElement;
  return h('section', { id: 'diagnostic', className: 'studio-contact', 'aria-labelledby': 'contact-title' },
    h('div', { className: 'studio-wrap contact-layout' },
      h('div', { className: 'contact-intro' },
        h('p', { className: 'folio' }, 'Le rendez-vous Lunoryx'),
        h('h2', { id: 'contact-title' }, offer === 'Diagnostic découverte' ? 'Votre diagnostic gratuit.' : offer === 'Audit express' ? 'Votre audit express.' : 'Cadrons votre audit.'),
        h('p', null, offer === 'Diagnostic découverte' ? 'En 30 minutes, faisons le point sur une question de vos acheteurs.' : 'Précisons les questions à examiner et les sources à vérifier pour votre entreprise.'),
        h('img', { className: 'atelier', src: 'assets/atelier-diagnostic.webp', loading: 'lazy', width: 800, height: 533, alt: 'Illustration : deux personnes examinent ensemble un rapport.' })),
      h('form', { onSubmit: handleSubmit, className: 'contact-form' },
        h('label', { htmlFor: 'diagnostic-offer' }, 'Objet de la demande'),
        h('select', { id: 'diagnostic-offer', value: offer, onChange: e => { setOffer(e.target.value); setFeedback(''); } },
          ['Diagnostic découverte', 'Audit express', 'Audit stratégique'].map(name => h('option', { key: name }, name))),
        h('label', { htmlFor: 'diagnostic-company' }, 'Entreprise'),
        h('input', { id: 'diagnostic-company', name: 'organization', autoComplete: 'organization', placeholder: 'Nom de votre entreprise', value: company, onChange: e => setCompany(e.target.value), required: true }),
        h('label', { htmlFor: 'diagnostic-email' }, 'Email professionnel'),
        h('input', { id: 'diagnostic-email', name: 'email', type: 'email', autoComplete: 'email', placeholder: 'vous@entreprise.fr', value: email, onChange: e => setEmail(e.target.value), required: true }),
        h('button', { type: 'submit', disabled: submitting }, FORM_ENDPOINT ? (submitting ? 'Envoi en cours…' : 'Envoyer ma demande') : 'Préparer ma demande', h('span', { 'aria-hidden': true }, '↗')),
        !FORM_ENDPOINT && h('p', { className: 'form-note' }, 'La demande s’ouvre dans votre messagerie. Vous gardez la main sur l’envoi.'),
        error && h('p', { role: 'alert' }, error),
        feedback && h('p', { role: 'status' }, feedback),
        h('a', { className: 'direct-email', href: 'mailto:contact@lunoryx.com' }, 'contact@lunoryx.com'))));
}
