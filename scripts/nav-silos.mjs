/**
 * Shared navigation dropdown, footer specialty links, related-silo cross-links,
 * and Schema.org knowsAbout data for all 10 trilingual specialty pages.
 */

export const ORG_KNOWS_ABOUT = {
  ca: [
    'Codi Civil de Catalunya',
    'Dret Matrimonial i de Família',
    'Successions i Herències',
    'Dret Laboral i Seguretat Social',
    'Dret Penal i Defensa Judicial',
    'Dret Immobiliari i Desnonaments',
    'Dret Mercantil i Societari',
    'Llei de la Segona Oportunitat (EPI)',
    'Accidents de Trànsit',
    'Dret Bancari i Clàusules Abusives',
    'Dret Civil i Reclamacions',
  ],
  es: [
    'Código Civil de Cataluña',
    'Derecho Matrimonial y de Familia',
    'Sucesiones y Herencias',
    'Derecho Laboral y Seguridad Social',
    'Derecho Penal y Defensa Judicial',
    'Derecho Inmobiliario y Desahucios',
    'Derecho Mercantil y Societario',
    'Ley de la Segunda Oportunidad (EPI)',
    'Accidentes de Tráfico',
    'Derecho Bancario y Cláusulas Abusivas',
    'Derecho Civil y Reclamaciones',
  ],
  en: [
    'Civil Code of Catalonia',
    'Family and Matrimonial Law',
    'Inheritance and Wills',
    'Employment and Social Security Law',
    'Criminal Defense Law',
    'Real Estate and Eviction Law',
    'Corporate and Commercial Law',
    'Second Chance Law (EPI Debt Relief)',
    'Traffic Accident Injury Claims',
    'Banking Law and Abusive Clauses',
    'Civil Litigation and Debt Recovery',
  ],
};

export const NAV_SPECS = {
  ca: [
    {
      key: 'familia',
      slug: 'advocat-familia-divorcis-granollers',
      label: 'Dret Matrimonial i de Família',
      desc: 'Divorcis, guarda i custòdia, pla de parentalitat i pensions a Granollers.',
    },
    {
      key: 'herencies',
      slug: 'advocat-herencies-successions-granollers',
      label: 'Successions, Testaments i Herències',
      desc: 'Planificació successòria, legítima catalana, acceptació i partició d’herències.',
    },
    {
      key: 'laboral',
      slug: 'advocat-laboralista-granollers',
      label: 'Dret Laboral i Seguretat Social',
      desc: 'Acomiadaments, salaris, CMAC, incapacitats INSS i assessorament d’empreses.',
    },
    {
      key: 'penal',
      slug: 'advocat-penalista-granollers',
      label: 'Dret Penal i Defensa Judicial',
      desc: 'Assistència urgent al detingut, judicis ràpids, violència de gènere i compliance.',
    },
    {
      key: 'immobiliari',
      slug: 'advocat-immobiliari-desnonaments-granollers',
      label: 'Dret Immobiliari i Desnonaments',
      desc: 'Desnonaments, arrendaments urbans, arres, compravendes i comunitats.',
    },
    {
      key: 'mercantil',
      slug: 'advocat-mercantil-segona-oportunitat-granollers',
      label: 'Dret Mercantil i Societari',
      desc: 'Pactes de socis, constitució de societats, M&A, concursos i responsabilitat.',
    },
    {
      key: 'segona-oportunitat',
      slug: 'advocat-llei-segona-oportunitat-granollers',
      label: 'Llei de la Segona Oportunitat',
      desc: 'Cancel·lació judicial de deutes (EPI) i aturada d’embargaments per a particulars i autònoms.',
    },
    {
      key: 'civil',
      slug: 'advocat-civil-reclamacions-granollers',
      label: 'Dret Civil, Contractes i Impagats',
      desc: 'Contractes civils, reclamacions de quantitat, monitoris i responsabilitat civil.',
    },
    {
      key: 'dret-bancari',
      slug: 'advocat-dret-bancari-hipoteques-granollers',
      label: 'Dret Bancari i Hipoteques',
      desc: 'Targetes revolving, despeses d’hipoteca, clàusula sòl, execucions i phishing.',
    },
    {
      key: 'accidents-transit',
      slug: 'advocat-accidents-transit-granollers',
      label: 'Accidents de Trànsit',
      desc: 'Indemnitzacions per lesions i seqüeles amb perits independents de les asseguradores.',
    },
  ],
  es: [
    {
      key: 'familia',
      slug: 'abogado-familia-divorcios-granollers',
      label: 'Derecho Matrimonial y de Familia',
      desc: 'Divorcios, guarda y custodia, plan de parentalidad y pensiones en Granollers.',
    },
    {
      key: 'herencies',
      slug: 'abogado-herencias-sucesiones-granollers',
      label: 'Sucesiones, Testamentos y Herencias',
      desc: 'Planificación sucesoria, legítima catalana, aceptación y partición de herencias.',
    },
    {
      key: 'laboral',
      slug: 'abogado-laboralista-granollers',
      label: 'Derecho Laboral y Seguridad Social',
      desc: 'Despidos, salarios, CMAC, incapacidades INSS y asesoramiento laboral a empresas.',
    },
    {
      key: 'penal',
      slug: 'abogado-penalista-granollers',
      label: 'Derecho Penal y Defensa Judicial',
      desc: 'Asistencia urgente al detenido, juicios rápidos, violencia de género y compliance.',
    },
    {
      key: 'immobiliari',
      slug: 'abogado-inmobiliario-desahucios-granollers',
      label: 'Derecho Inmobiliario y Desahucios',
      desc: 'Desahucios, alquileres, arras, compraventas y comunidades de propietarios.',
    },
    {
      key: 'mercantil',
      slug: 'abogado-mercantil-segunda-oportunidad-granollers',
      label: 'Derecho Mercantil y Societario',
      desc: 'Pactos de socios, constitución de sociedades, M&A, concursos y administradores.',
    },
    {
      key: 'segona-oportunitat',
      slug: 'abogado-ley-segunda-oportunidad-granollers',
      label: 'Ley de la Segunda Oportunidad',
      desc: 'Cancelación judicial de deudas (EPI) y paralización de embargos para particulares y autónomos.',
    },
    {
      key: 'civil',
      slug: 'abogado-civil-reclamaciones-granollers',
      label: 'Derecho Civil, Contratos e Impagos',
      desc: 'Contratos civiles, reclamaciones de cantidad, monitorios y responsabilidad civil.',
    },
    {
      key: 'dret-bancari',
      slug: 'abogado-derecho-bancario-hipotecas-granollers',
      label: 'Derecho Bancario e Hipotecas',
      desc: 'Tarjetas revolving, gastos de hipoteca, cláusula suelo, ejecuciones y phishing.',
    },
    {
      key: 'accidents-transit',
      slug: 'abogado-accidentes-trafico-granollers',
      label: 'Accidentes de Tráfico',
      desc: 'Indemnizaciones por lesiones y secuelas con peritos independientes.',
    },
  ],
  en: [
    {
      key: 'familia',
      slug: 'family-divorce-lawyer-granollers',
      label: 'Family & Matrimonial Law',
      desc: 'Divorce, child custody, parenting plans, and support in Granollers.',
    },
    {
      key: 'herencies',
      slug: 'inheritance-wills-lawyer-granollers',
      label: 'Inheritance, Wills & Estates',
      desc: 'Estate planning, Catalan forced heirship (legítima), probate, and disputes.',
    },
    {
      key: 'laboral',
      slug: 'employment-lawyer-granollers',
      label: 'Employment & Social Security',
      desc: 'Dismissals, unpaid wages, CMAC conciliation, INSS disability, and corporate counsel.',
    },
    {
      key: 'penal',
      slug: 'criminal-defense-lawyer-granollers',
      label: 'Criminal Law & Defense',
      desc: '24/7 police-station assistance, fast-track trials, gender violence, and compliance.',
    },
    {
      key: 'immobiliari',
      slug: 'real-estate-evictions-lawyer-granollers',
      label: 'Real Estate & Evictions',
      desc: 'Evictions, leases, arras deposits, conveyancing, and homeowners associations.',
    },
    {
      key: 'mercantil',
      slug: 'corporate-second-chance-lawyer-granollers',
      label: 'Corporate & Commercial Law',
      desc: 'Shareholder agreements, company formation, M&A, insolvency, and director liability.',
    },
    {
      key: 'segona-oportunitat',
      slug: 'second-chance-law-debt-relief-lawyer-granollers',
      label: 'Second Chance Law (Debt Relief)',
      desc: 'Judicial debt discharge (EPI) and halt to garnishments for individuals and freelancers.',
    },
    {
      key: 'civil',
      slug: 'civil-litigation-claims-lawyer-granollers',
      label: 'Civil Litigation & Contracts',
      desc: 'Civil contracts, debt collection, payment orders, and tort liability.',
    },
    {
      key: 'dret-bancari',
      slug: 'banking-mortgage-claims-lawyer-granollers',
      label: 'Banking & Mortgage Claims',
      desc: 'Revolving cards, mortgage setup fees, floor clauses, foreclosures, and phishing.',
    },
    {
      key: 'accidents-transit',
      slug: 'traffic-accident-injury-lawyer-granollers',
      label: 'Traffic Accidents & Injury Claims',
      desc: 'Personal injury and sequelae compensation independent from insurers.',
    },
  ],
};

export const RELATED_MAP = {
  familia: ['herencies', 'immobiliari', 'penal'],
  herencies: ['familia', 'immobiliari', 'civil'],
  penal: ['familia', 'mercantil', 'accidents-transit'],
  immobiliari: ['civil', 'herencies', 'familia'],
  mercantil: ['segona-oportunitat', 'laboral', 'civil'],
  civil: ['dret-bancari', 'accidents-transit', 'immobiliari'],
  laboral: ['mercantil', 'segona-oportunitat', 'civil'],
  'segona-oportunitat': ['mercantil', 'dret-bancari', 'laboral'],
  'accidents-transit': ['civil', 'penal', 'laboral'],
  'dret-bancari': ['segona-oportunitat', 'civil', 'immobiliari'],
};

const RELATED_UI = {
  ca: {
    kicker: 'SILOS JURÍDICS RELACIONATS',
    title: 'Àrees complementàries a Granollers',
    subtitle: 'Coordina la teva estratègia legal amb altres departaments del despatx quan un mateix assumpte implica diverses branques del dret.',
    cta: 'Veure àrea',
    allLabel: 'Totes les especialitats',
  },
  es: {
    kicker: 'SILOS JURÍDICOS RELACIONADOS',
    title: 'Áreas complementarias en Granollers',
    subtitle: 'Coordina tu estrategia legal con otros departamentos del despacho cuando un mismo asunto abarca varias ramas del derecho.',
    cta: 'Ver área',
    allLabel: 'Todas las especialidades',
  },
  en: {
    kicker: 'RELATED PRACTICE AREAS',
    title: 'Complementary legal services in Granollers',
    subtitle: 'Coordinate your legal strategy across departments whenever your matter spans multiple areas of Spanish or Catalan law.',
    cta: 'Explore area',
    allLabel: 'All practice areas',
  },
};

export function getFooterSpecs(lang, currentKey) {
  return NAV_SPECS[lang].map((item) => [
    item.key === currentKey ? './' : `../${item.slug}/`,
    item.label,
  ]);
}

export function renderDesktopDropdown(lang, currentKey, homeHref, label) {
  const items = NAV_SPECS[lang]
    .map((item) => {
      const href = item.key === currentKey ? './' : `../${item.slug}/`;
      const active = item.key === currentKey ? ' active' : '';
      return `<a href="${href}" class="nav-dropdown-item${active}" role="menuitem">${item.label}</a>`;
    })
    .join('\n            ');

  return `<div class="nav-dropdown">
          <a href="${homeHref}#especialitats" class="nav-item nav-dropdown-trigger" aria-haspopup="true" aria-expanded="false">
            <span>${label}</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </a>
          <div class="nav-dropdown-menu" role="menu">
            ${items}
            <a href="${homeHref}#especialitats" class="nav-dropdown-item nav-dropdown-all" role="menuitem">${RELATED_UI[lang].allLabel} &rarr;</a>
          </div>
        </div>`;
}

export function renderMobileSubmenu(lang, currentKey, homeHref, label) {
  const items = NAV_SPECS[lang]
    .map((item) => {
      const href = item.key === currentKey ? './' : `../${item.slug}/`;
      const active = item.key === currentKey ? ' active' : '';
      return `<a href="${href}" class="mobile-nav-subitem${active}">${item.label}</a>`;
    })
    .join('\n          ');

  return `<div class="mobile-nav-accordion">
          <button type="button" class="mobile-nav-item mobile-nav-acc-btn" aria-expanded="false">
            <span>${label}</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="mobile-nav-sublist">
            <a href="${homeHref}#especialitats" class="mobile-nav-subitem mobile-nav-suball">${RELATED_UI[lang].allLabel}</a>
            ${items}
          </div>
        </div>`;
}

export function renderRelatedSection(lang, currentKey) {
  const ui = RELATED_UI[lang];
  const relatedKeys = RELATED_MAP[currentKey] || [];
  const specs = NAV_SPECS[lang];
  const cards = relatedKeys
    .map((k) => specs.find((s) => s.key === k))
    .filter(Boolean)
    .map(
      (item) => `<a href="../${item.slug}/" class="related-spec-card reveal">
            <h3 class="related-spec-title">${item.label}</h3>
            <p class="related-spec-desc">${item.desc}</p>
            <span class="related-spec-cta">${item.label} <span aria-hidden="true">&rarr;</span></span>
          </a>`
    )
    .join('\n          ');

  return `<!-- Related Practice Areas (Internal Silo Cross-Linking) -->
    <section class="section section-related" id="especialitats-relacionades">
      <div class="container">
        <div class="section-header text-center reveal">
          <div class="section-kicker">${ui.kicker}</div>
          <h2 class="section-title">${ui.title}</h2>
          <p class="section-desc">${ui.subtitle}</p>
        </div>
        <div class="related-specs-grid">
          ${cards}
        </div>
      </div>
    </section>`;
}
