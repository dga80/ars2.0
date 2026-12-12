#!/usr/bin/env node
/**
 * Generates the 6 remaining trilingual SEO & GEO specialty trunk pages (18 HTML files):
 * - familia (CA, ES, EN)
 * - herencies (CA, ES, EN)
 * - penal (CA, ES, EN)
 * - immobiliari (CA, ES, EN)
 * - mercantil (CA, ES, EN)
 * - civil (CA, ES, EN)
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SPECIALTIES_PART_1 } from './data-specialties-1.mjs';
import { SPECIALTIES_PART_2 } from './data-specialties-2.mjs';
import { SPECIALTIES_PART_3 } from './data-specialties-3.mjs';
import {
  ORG_KNOWS_ABOUT,
  getFooterSpecs,
  renderDesktopDropdown,
  renderMobileSubmenu,
  renderRelatedSection,
} from './nav-silos.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const rootIndex = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
const stylesVer = (rootIndex.match(/styles\.css\?v=(\d+)/) || [, '32'])[1];
const chatbotCssVer = (rootIndex.match(/chatbot\.css\?v=(\d+)/) || [, '3'])[1];
const appJsVer = (rootIndex.match(/app\.js\?v=(\d+)/) || [, '40'])[1];
const chatbotJsVer = (rootIndex.match(/chatbot\.js\?v=(\d+)/) || [, '6'])[1];

const ALL_SPECIALTIES = [...SPECIALTIES_PART_1, ...SPECIALTIES_PART_2, ...SPECIALTIES_PART_3];

const ICONS = {
  users:
    '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>',
  file:
    '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg>',
  shield:
    '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>',
  scale:
    '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 2v20"></path><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>',
  building:
    '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect><line x1="9" y1="10" x2="15" y2="10"></line><line x1="9" y1="14" x2="15" y2="14"></line><line x1="9" y1="18" x2="13" y2="18"></line></svg>',
  home:
    '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>',
  clock:
    '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>',
  activity:
    '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>',
  edit:
    '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>',
  dollar:
    '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>',
  chart:
    '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>',
  layers:
    '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>',
};

const COMMON_UI = {
  ca: {
    ogLocale: 'ca_ES',
    ogAlternates: ['es_ES', 'en_GB'],
    mapLang: 'ca',
    nav: {
      ariaLang: "Canvi d'idioma",
      ariaHome: "ARS Advocats inici",
      ariaNav: "Navegació principal",
      ariaMenu: "Menú de navegació",
      ariaCloseMenu: "Tancar menú",
      presentation: "Presentació",
      specialties: "Especialitats",
      team: "L'Equip",
      faq: "Preguntes Freqüents",
      contact: "Contacte",
      cta: "Demana Cita",
    },
    breadcrumb: {
      aria: "Fil d'Ariadna",
      home: "Inici",
      specialties: "Especialitats",
      back: "Tornar a totes les especialitats",
    },
    contactCommon: {
      addrLabel: "Adreça del despatx",
      mapLink: "Veure mapa a Google Maps →",
      telLabel: "Telèfon d'atenció",
      emailLabel: "Correu electrònic",
      hours: "De dilluns a divendres, de 9.00 a 14.00 h i de 16.00 a 19.30 h",
      formSub: "Omple el formulari i et respondrem en menys de 24 hores laborables.",
      honeypot: "No omplis aquest camp",
      lblName: "Nom complet *",
      phName: "El teu nom o el de la teva empresa",
      lblEmail: "Correu electrònic *",
      phEmail: "exemple@correu.com",
      lblPhone: "Telèfon de contacte",
      phPhone: "600 000 000",
      consentHtml:
        'He llegit i accepto la <a href="#" id="consentPrivacyLink" class="legal-inline-link">política de privacitat</a> i el tractament de les meves dades exclusivament per gestionar aquesta consulta jurídica.',
      mapOpen: "Obrir a Google Maps",
    },
    footer: {
      bio:
        "Firma d'advocats i d'assessorament legal integral al centre de Granollers. Compromís amb el rigor, l'ètica i la qualitat jurídica al servei dels nostres clients.",
      linksTitle: "Navegació",
      specTitle: "Especialitats",
      contactTitle: "Contacte",
      specs: [
        ["../advocat-familia-divorcis-granollers/", "Dret Matrimonial i de Família"],
        ["../advocat-herencies-successions-granollers/", "Successions, Testaments i Herències"],
        ["../advocat-penalista-granollers/", "Dret Penal i Defensa Judicial"],
        ["../advocat-mercantil-segona-oportunitat-granollers/", "Dret Mercantil i Segona Oportunitat"],
        ["../advocat-laboralista-granollers/", "Dret Laboral i Seguretat Social"],
        ["../advocat-immobiliari-desnonaments-granollers/", "Desnonaments i Dret Immobiliari"],
        ["../advocat-civil-reclamacions-granollers/", "Dret Civil, Contractes i Reclamacions"],
      ],
      rights: "Tots els drets reservats.",
      design: "Disseny web:",
      privacy: "Política de Privacitat",
      legal: "Avís Legal",
      cookies: "Cookies",
      modalTitle: "Informació Legal",
      waAria: "Contactar per WhatsApp amb ARS Advocats",
    },
  },
  es: {
    ogLocale: 'es_ES',
    ogAlternates: ['ca_ES', 'en_GB'],
    mapLang: 'es',
    nav: {
      ariaLang: "Cambio de idioma",
      ariaHome: "ARS Advocats inicio",
      ariaNav: "Navegación principal",
      ariaMenu: "Menú de navegación",
      ariaCloseMenu: "Cerrar menú",
      presentation: "Presentación",
      specialties: "Especialidades",
      team: "El Equipo",
      faq: "Preguntas Frecuentes",
      contact: "Contacto",
      cta: "Pedir Cita",
    },
    breadcrumb: {
      aria: "Migas de pan",
      home: "Inicio",
      specialties: "Especialidades",
      back: "Volver a todas las especialidades",
    },
    contactCommon: {
      addrLabel: "Dirección del despacho",
      mapLink: "Ver mapa en Google Maps →",
      telLabel: "Teléfono de atención",
      emailLabel: "Correo electrónico",
      hours: "De lunes a viernes, de 9:00 a 14:00 h y de 16:00 a 19:30 h",
      formSub: "Completa el formulario y te responderemos en menos de 24 horas laborables.",
      honeypot: "No rellenes este campo",
      lblName: "Nombre completo *",
      phName: "Tu nombre o el de tu empresa",
      lblEmail: "Correo electrónico *",
      phEmail: "ejemplo@correo.com",
      lblPhone: "Teléfono de contacto",
      phPhone: "600 000 000",
      consentHtml:
        'He leído y acepto la <a href="#" id="consentPrivacyLink" class="legal-inline-link">política de privacidad</a> y el tratamiento de mis datos exclusivamente para gestionar esta consulta jurídica.',
      mapOpen: "Abrir en Google Maps",
    },
    footer: {
      bio:
        "Firma de abogados y de asesoramiento legal integral en el centro de Granollers. Compromiso con el rigor, la ética y la calidad jurídica al servicio de nuestros clientes.",
      linksTitle: "Navegación",
      specTitle: "Especialidades",
      contactTitle: "Contacto",
      specs: [
        ["../abogado-familia-divorcios-granollers/", "Derecho Matrimonial y de Familia"],
        ["../abogado-herencias-sucesiones-granollers/", "Sucesiones, Testamentos y Herencias"],
        ["../abogado-penalista-granollers/", "Derecho Penal y Defensa Judicial"],
        ["../abogado-mercantil-segunda-oportunidad-granollers/", "Derecho Mercantil y Segunda Oportunidad"],
        ["../abogado-laboralista-granollers/", "Derecho Laboral y Seguridad Social"],
        ["../abogado-inmobiliario-desahucios-granollers/", "Desahucios y Derecho Inmobiliario"],
        ["../abogado-civil-reclamaciones-granollers/", "Derecho Civil, Contratos y Reclamaciones"],
      ],
      rights: "Todos los derechos reservados.",
      design: "Diseño web:",
      privacy: "Política de Privacidad",
      legal: "Aviso Legal",
      cookies: "Cookies",
      modalTitle: "Información Legal",
      waAria: "Contactar por WhatsApp con ARS Advocats",
    },
  },
  en: {
    ogLocale: 'en_GB',
    ogAlternates: ['ca_ES', 'es_ES'],
    mapLang: 'en',
    nav: {
      ariaLang: "Language switcher",
      ariaHome: "ARS Advocats home",
      ariaNav: "Main navigation",
      ariaMenu: "Navigation menu",
      ariaCloseMenu: "Close menu",
      presentation: "Overview",
      specialties: "Practice Areas",
      team: "Our Team",
      faq: "FAQ",
      contact: "Contact",
      cta: "Book Consultation",
    },
    breadcrumb: {
      aria: "Breadcrumb",
      home: "Home",
      specialties: "Practice Areas",
      back: "Back to all practice areas",
    },
    contactCommon: {
      addrLabel: "Office address",
      mapLink: "Open in Google Maps →",
      telLabel: "Direct phone line",
      emailLabel: "Email address",
      hours: "Monday to Friday: 9:00 AM - 2:00 PM / 4:00 PM - 7:30 PM",
      formSub: "Complete the form below and an attorney will respond within 24 business hours.",
      honeypot: "Do not fill in this field",
      lblName: "Full Name *",
      phName: "Your name or company name",
      lblEmail: "Email Address *",
      phEmail: "example@email.com",
      lblPhone: "Contact Phone Number",
      phPhone: "+34 600 000 000",
      consentHtml:
        'I have read and accept the <a href="#" id="consentPrivacyLink" class="legal-inline-link">privacy policy</a> and consent to the processing of my data exclusively to address this legal inquiry.',
      mapOpen: "Open in Google Maps",
    },
    footer: {
      bio:
        "Comprehensive law firm and legal counsel based in downtown Granollers. Committed to technical rigor, ethics, and legal excellence serving private and corporate clients.",
      linksTitle: "Navigation",
      specTitle: "Practice Areas",
      contactTitle: "Contact",
      specs: [
        ["../family-divorce-lawyer-granollers/", "Family & Matrimonial Law"],
        ["../inheritance-wills-lawyer-granollers/", "Estates, Wills & Inheritances"],
        ["../criminal-defense-lawyer-granollers/", "Criminal Law & Defense"],
        ["../corporate-second-chance-lawyer-granollers/", "Corporate & Second Chance Law"],
        ["../employment-lawyer-granollers/", "Employment & Social Security Law"],
        ["../real-estate-evictions-lawyer-granollers/", "Real Estate & Evictions"],
        ["../civil-litigation-claims-lawyer-granollers/", "Civil Litigation, Contracts & Claims"],
      ],
      rights: "All rights reserved.",
      design: "Web design:",
      privacy: "Privacy Policy",
      legal: "Legal Notice",
      cookies: "Cookies Policy",
      modalTitle: "Legal Information",
      waAria: "Contact ARS Advocats via WhatsApp",
    },
  },
};

function escapeAttr(str) {
  return String(str).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

function buildJsonLd(spec, lang, pageData, urls) {
  const ui = COMMON_UI[lang];
  const url = urls[lang];
  const homeUrl =
    lang === 'ca' ? 'https://www.arsadvocats.com/' : `https://www.arsadvocats.com/${lang}/`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': 'https://www.arsadvocats.com/#website',
        url: 'https://www.arsadvocats.com/',
        name: 'ARS Advocats i Assessors',
        inLanguage: ['ca', 'es', 'en'],
        publisher: { '@id': 'https://www.arsadvocats.com/#organization' },
      },
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: pageData.title,
        description: pageData.description,
        inLanguage: lang,
        isPartOf: { '@id': 'https://www.arsadvocats.com/#website' },
        about: { '@id': `${url}#service` },
        breadcrumb: { '@id': `${url}#breadcrumb` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: ui.breadcrumb.home,
            item: homeUrl,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: pageData.breadcrumbCurrent,
            item: url,
          },
        ],
      },
      {
        '@type': ['LegalService', 'Attorney'],
        '@id': 'https://www.arsadvocats.com/#organization',
        name: 'ARS Advocats i Assessors',
        legalName: 'ARS Advocats i Assessors Granollers, S.C.P.',
        url: 'https://www.arsadvocats.com/',
        logo: {
          '@type': 'ImageObject',
          url: 'https://www.arsadvocats.com/assets/images/logo.png',
          width: 569,
          height: 206,
        },
        image: 'https://www.arsadvocats.com/assets/images/foto_portada.jpg',
        telephone: '+34938795876',
        email: 'info@arsadvocats.com',
        priceRange: '$$',
        knowsLanguage: ['ca', 'es', 'en'],
        knowsAbout: ORG_KNOWS_ABOUT[lang],
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Carrer de Barcelona, 7, 1r',
          addressLocality: 'Granollers',
          postalCode: '08401',
          addressRegion: 'Barcelona',
          addressCountry: 'ES',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 41.60749,
          longitude: 2.285817,
        },
        hasMap: 'https://maps.google.com/?q=Carrer+de+Barcelona,+7,+08401+Granollers',
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
            opens: '09:00',
            closes: '14:00',
          },
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
            opens: '16:00',
            closes: '19:30',
          },
        ],
        areaServed: [
          { '@type': 'City', name: 'Granollers' },
          { '@type': 'AdministrativeArea', name: 'Vallès Oriental' },
          { '@type': 'AdministrativeArea', name: 'Barcelona' },
          { '@type': 'AdministrativeArea', name: 'Catalunya' },
        ],
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: '4.9',
          bestRating: '5',
          worstRating: '1',
          reviewCount: '50',
        },
        sameAs: [
          'https://es.linkedin.com/company/ars-advocats',
          'https://www.instagram.com/arsadvocats/',
          'https://www.facebook.com/ARSAdvocats',
          'https://twitter.com/arsadvocats',
        ],
      },
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: pageData.breadcrumbCurrent,
        serviceType: pageData.breadcrumbCurrent,
        description: pageData.description,
        url,
        provider: { '@id': 'https://www.arsadvocats.com/#organization' },
        areaServed: [
          { '@type': 'City', name: 'Granollers' },
          { '@type': 'AdministrativeArea', name: 'Vallès Oriental' },
          { '@type': 'AdministrativeArea', name: 'Barcelona' },
        ],
      },
      {
        '@type': 'Person',
        '@id': `https://www.arsadvocats.com/#${spec.partnerId}`,
        name: spec.partnerName,
        jobTitle: pageData.partner.role,
        identifier: `${lang === 'es' ? 'Colegiado ICAVOR núm.' : lang === 'en' ? 'ICAVOR Bar Member No.' : 'Col·legiat ICAVOR núm.'} ${spec.partnerId === 'roger-subirana' ? '1821' : '1820'}`,
        image: `https://www.arsadvocats.com/${spec.partnerPhoto}`,
        worksFor: { '@id': 'https://www.arsadvocats.com/#organization' },
        knowsLanguage: ['ca', 'es', 'en'],
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        inLanguage: lang,
        mainEntity: pageData.faq.items.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      },
    ],
  };
}

function renderSpecialtyPage(spec, lang) {
  const ui = COMMON_UI[lang];
  const p = spec.langs[lang];
  const slug = spec.slugs[lang];
  const outRel = `${slug}/index.html`;
  const a = lang === 'ca' ? '../' : '../../';
  const h = '../';

  const urls = {
    ca: `https://www.arsadvocats.com/${spec.slugs.ca}/`,
    es: `https://www.arsadvocats.com/${spec.slugs.es}/`,
    en: `https://www.arsadvocats.com/${spec.slugs.en}/`,
  };
  const url = urls[lang];

  const langHrefs =
    lang === 'ca'
      ? {
          ca: './',
          es: `../${spec.slugs.es}/`,
          en: `../${spec.slugs.en}/`,
        }
      : lang === 'es'
        ? {
            ca: `../../${spec.slugs.ca}/`,
            es: './',
            en: `../../${spec.slugs.en}/`,
          }
        : {
            ca: `../../${spec.slugs.ca}/`,
            es: `../../${spec.slugs.es}/`,
            en: './',
          };

  const ldJson = JSON.stringify(buildJsonLd(spec, lang, p, urls), null, 2)
    .split('\n')
    .map((line) => `  ${line}`)
    .join('\n');

  const activeCls = (code) => (lang === code ? 'lang-btn active' : 'lang-btn');

  return {
    outRel,
    html: `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${p.title}</title>
  <meta name="description" content="${escapeAttr(p.description)}">
  <meta name="keywords" content="${escapeAttr(p.keywords)}">

  <!-- Favicon -->
  <link rel="icon" type="image/x-icon" href="${a}favicon.ico">
  <link rel="icon" type="image/png" sizes="32x32" href="${a}assets/images/favicon-32x32.png">
  <link rel="icon" type="image/png" sizes="16x16" href="${a}assets/images/favicon-16x16.png">
  <link rel="apple-touch-icon" sizes="180x180" href="${a}assets/images/apple-touch-icon.png">

  <!-- Canonical & Alternate Hreflang -->
  <link rel="canonical" href="${url}">
  <link rel="alternate" hreflang="ca" href="${urls.ca}">
  <link rel="alternate" hreflang="es" href="${urls.es}">
  <link rel="alternate" hreflang="en" href="${urls.en}">
  <link rel="alternate" hreflang="x-default" href="${urls.ca}">

  <!-- Open Graph / Facebook / WhatsApp -->
  <meta property="og:site_name" content="ARS Advocats i Assessors">
  <meta property="og:title" content="${escapeAttr(p.title)}">
  <meta property="og:description" content="${escapeAttr(p.description)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="https://www.arsadvocats.com/assets/images/foto_portada.jpg">
  <meta property="og:image:width" content="1920">
  <meta property="og:image:height" content="1276">
  <meta property="og:image:alt" content="${escapeAttr(p.ogImageAlt)}">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="${ui.ogLocale}">
  <meta property="og:locale:alternate" content="${ui.ogAlternates[0]}">
  <meta property="og:locale:alternate" content="${ui.ogAlternates[1]}">

  <!-- Twitter / X Cards -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:site" content="@arsadvocats">
  <meta name="twitter:title" content="${escapeAttr(p.title)}">
  <meta name="twitter:description" content="${escapeAttr(p.description)}">
  <meta name="twitter:image" content="https://www.arsadvocats.com/assets/images/foto_portada.jpg">

  <!-- Structured Data JSON-LD (@graph: WebSite, WebPage, BreadcrumbList, LegalService, Service, Person, FAQPage) -->
  <script type="application/ld+json">
${ldJson}
  </script>

  <!-- Google Fonts: Cormorant Garamond + Plus Jakarta Sans -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,400&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">

  <link rel="stylesheet" href="${a}styles.css?v=${stylesVer}">
  <link rel="stylesheet" href="${a}chatbot.css?v=${chatbotCssVer}">
</head>
<body data-lang="${lang}" data-page="${spec.key}">

  <!-- Top Announcement Bar -->
  <div class="top-bar">
    <div class="container top-bar-container">
      <div class="top-bar-left">
        <a href="tel:+34938795876" class="top-tel">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
          <span>938 795 876</span>
        </a>
      </div>
      <div class="top-bar-right">
        <div class="lang-switcher" aria-label="${escapeAttr(ui.nav.ariaLang)}">
          <a href="${langHrefs.ca}" class="${activeCls('ca')}" data-switch-lang="ca" hreflang="ca">CAT</a>
          <span class="lang-divider" aria-hidden="true">/</span>
          <a href="${langHrefs.es}" class="${activeCls('es')}" data-switch-lang="es" hreflang="es">ESP</a>
          <span class="lang-divider" aria-hidden="true">/</span>
          <a href="${langHrefs.en}" class="${activeCls('en')}" data-switch-lang="en" hreflang="en">ENG</a>
        </div>
      </div>
    </div>
  </div>

  <!-- Header / Navigation Bar -->
  <header class="header" id="mainHeader">
    <div class="container header-container">
      <a href="${h}" class="brand-link" aria-label="${escapeAttr(ui.nav.ariaHome)}">
        <div class="nav-logo-wrap">
          <picture>
            <source type="image/webp" srcset="${a}assets/images/logo.webp">
            <img src="${a}assets/images/logo.png" alt="ARS Advocats i Assessors" class="brand-logo" width="569" height="206" fetchpriority="high" decoding="async">
          </picture>
        </div>
      </a>

      <!-- Desktop Nav -->
      <nav class="desktop-nav" aria-label="${escapeAttr(ui.nav.ariaNav)}">
        <a href="${h}#presentacio" class="nav-item">${ui.nav.presentation}</a>
        ${renderDesktopDropdown(lang, spec.key, h, ui.nav.specialties)}
        <a href="${h}#equip" class="nav-item">${ui.nav.team}</a>
        <a href="#preguntes-frequents" class="nav-item">${ui.nav.faq}</a>
        <a href="#contacte" class="nav-item">${ui.nav.contact}</a>
      </nav>

      <div class="header-actions">
        <a href="#contacte" class="btn btn-primary btn-sm">${ui.nav.cta}</a>
        <button type="button" class="mobile-toggle" id="mobileToggle" aria-label="${escapeAttr(ui.nav.ariaMenu)}" aria-expanded="false">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </div>
  </header>

  <!-- Mobile Drawer -->
  <div class="mobile-menu" id="mobileMenu" aria-hidden="true">
    <div class="mobile-menu-header">
      <div class="nav-logo-wrap">
        <picture>
          <source type="image/webp" srcset="${a}assets/images/logo.webp">
          <img src="${a}assets/images/logo.png" alt="ARS Advocats i Assessors" class="brand-logo" width="569" height="206" decoding="async">
        </picture>
      </div>
      <button type="button" class="mobile-menu-close" id="mobileMenuClose" aria-label="${escapeAttr(ui.nav.ariaCloseMenu)}">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>
    </div>
    <div class="mobile-menu-inner">
      <nav class="mobile-nav">
        <a href="${h}#presentacio" class="mobile-nav-item">${ui.nav.presentation}</a>
        ${renderMobileSubmenu(lang, spec.key, h, ui.nav.specialties)}
        <a href="${h}#equip" class="mobile-nav-item">${ui.nav.team}</a>
        <a href="#preguntes-frequents" class="mobile-nav-item">${ui.nav.faq}</a>
        <a href="#contacte" class="mobile-nav-item">${ui.nav.contact}</a>
      </nav>
      <div class="mobile-menu-footer">
        <div class="mobile-contact-info">
          <p><strong>ARS Advocats i Assessors</strong></p>
          <p>Carrer de Barcelona, 7, 1r, 08401 Granollers</p>
          <p><a href="tel:+34938795876">Tel. 938 795 876</a></p>
        </div>
        <div class="mobile-lang">
          <a href="${langHrefs.ca}" class="${activeCls('ca')}" data-switch-lang="ca" hreflang="ca">Català</a>
          <a href="${langHrefs.es}" class="${activeCls('es')}" data-switch-lang="es" hreflang="es">Castellano</a>
          <a href="${langHrefs.en}" class="${activeCls('en')}" data-switch-lang="en" hreflang="en">English</a>
        </div>
        <a href="#contacte" class="btn btn-primary btn-block">${ui.nav.cta}</a>
      </div>
    </div>
  </div>

  <main id="pageContent" class="page-content">
    <!-- Breadcrumb Bar -->
    <div class="breadcrumb-bar">
      <div class="container breadcrumb-inner">
        <nav aria-label="${escapeAttr(ui.breadcrumb.aria)}">
          <ol class="breadcrumb-list">
            <li><a href="${h}">${ui.breadcrumb.home}</a></li>
            <li aria-hidden="true">/</li>
            <li><a href="${h}#especialitats">${ui.breadcrumb.specialties}</a></li>
            <li aria-hidden="true">/</li>
            <li class="breadcrumb-current" aria-current="page">${p.breadcrumbCurrent}</li>
          </ol>
        </nav>
        <a href="${h}#especialitats" class="breadcrumb-back">
          <span aria-hidden="true">&larr;</span>
          <span>${ui.breadcrumb.back}</span>
        </a>
      </div>
    </div>

    <!-- Specialty Hero -->
    <section class="subpage-hero">
      <div class="container subpage-hero-grid">
        <div>
          <div class="hero-badge reveal">
            <span class="badge-dot"></span>
            <span>${p.hero.badge}</span>
          </div>
          <h1 class="hero-title reveal delay-1">
            <span>${p.hero.h1_1}</span><br>
            <span class="text-gold">${p.hero.h1_2}</span><br>
            <span class="hero-title-light">${p.hero.h1_3}</span>
          </h1>
          <p class="hero-subtitle reveal delay-2">${p.hero.lead}</p>
          <div class="hero-buttons reveal delay-3">
            <a href="#contacte" class="btn btn-gold">
              <span>${p.hero.ctaPrimary}</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </a>
            <a href="#preguntes-frequents" class="btn btn-outline">
              <span>${p.hero.ctaSecondary}</span>
            </a>
          </div>
        </div>

        <aside class="subpage-aside-card reveal delay-2">
          <span class="aside-kicker">${p.hero.asideKicker}</span>
          <h2 class="aside-title">${p.hero.asideTitle}</h2>
          <p class="aside-desc">${p.hero.asideDesc}</p>
          <ul class="aside-key-points">
            ${p.hero.asidePoints
              .map(
                (pt) => `<li><span class="aside-key-dot" aria-hidden="true">✓</span><span>${pt}</span></li>`
              )
              .join('\n            ')}
          </ul>
          <p class="aside-desc" style="margin-bottom: 0;">
            <strong>${p.hero.asidePhoneLabel}</strong> <a href="tel:+34938795876" class="phone-link">938 795 876</a>
          </p>
        </aside>
      </div>
    </section>

    <!-- 4 Core Practice Pillars -->
    <section class="section section-specialties" id="serveis-especialitat">
      <div class="container">
        <div class="section-header text-center reveal">
          <div class="section-kicker">${p.services.kicker}</div>
          <h2 class="section-title">${p.services.title}</h2>
          <p class="section-desc">${p.services.subtitle}</p>
        </div>

        <div class="labor-pillars-grid">
          ${p.services.pillars
            .map(
              (pillar, idx) => `<article class="labor-pillar-card reveal" id="${pillar.id}">
            <div class="labor-pillar-header">
              <div class="spec-icon-wrap" style="margin-bottom: 0;">
                ${ICONS[spec.pillarIcons[idx]] || ICONS.scale}
              </div>
              <h3 class="labor-pillar-title">${pillar.title}</h3>
            </div>
            <p class="labor-pillar-intro">${pillar.intro}</p>
            <ul class="labor-checklist">
              ${pillar.items.map((item) => `<li>${item}</li>`).join('\n              ')}
            </ul>
          </article>`
            )
            .join('\n\n          ')}
        </div>
      </div>
    </section>

    <!-- Procedural Roadmap -->
    <section class="section section-process" id="procediment">
      <div class="container">
        <div class="section-header text-center reveal">
          <div class="section-kicker">${p.process.kicker}</div>
          <h2 class="section-title">${p.process.title}</h2>
          <p class="section-desc">${p.process.subtitle}</p>
        </div>

        <div class="process-steps-grid">
          ${p.process.steps
            .map(
              (step) => `<div class="process-step-card reveal">
            <div class="process-step-num">${step.num}</div>
            <h3 class="process-step-title">${step.title}</h3>
            <p class="process-step-desc">${step.desc}</p>
          </div>`
            )
            .join('\n\n          ')}
        </div>
      </div>
    </section>

    <!-- Lead Partner / Specialist Authority Spotlight (E-E-A-T) -->
    <section class="section" id="responsable">
      <div class="container">
        <div class="lead-partner-spotlight reveal">
          <div class="lead-partner-photo-wrap">
            <picture>
              <source type="image/webp" srcset="${a}${spec.partnerPhoto.replace(/\.(jpg|jpeg|png)$/i, '')}-400w.webp 400w, ${a}${spec.partnerPhoto.replace(/\.(jpg|jpeg|png)$/i, '')}-800w.webp 800w, ${a}${spec.partnerPhoto.replace(/\.(jpg|jpeg|png)$/i, '')}.webp 1200w" sizes="(max-width: 768px) 92vw, 320px">
              <img src="${a}${spec.partnerPhoto}" alt="${escapeAttr(p.partner.photoAlt)}" class="lead-partner-photo" width="1200" height="1600" loading="lazy" decoding="async">
            </picture>
          </div>
          <div class="lead-partner-content">
            <div class="section-kicker">${p.partner.kicker}</div>
            <h2 class="lead-partner-name">${spec.partnerName}</h2>
            <div class="team-bar-number">${lang === 'es' ? 'Colegiado ICAVOR núm.' : lang === 'en' ? 'ICAVOR Bar Member No.' : 'Col·legiat ICAVOR núm.'} ${spec.partnerId === 'roger-subirana' ? '1821' : '1820'}</div>
            <div class="team-role-badge" style="margin-bottom: 14px;">${p.partner.role}</div>
            <div class="lead-partner-bio">
              <p>${p.partner.p1}</p>
              <p>${p.partner.p2}</p>
            </div>
            <div class="honor-badge" style="max-width: fit-content;">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
              <span>${p.partner.badge}</span>
            </div>
            <div class="lead-partner-actions">
              <a href="#contacte" class="btn btn-gold" data-contact-lawyer="${escapeAttr(spec.partnerName)}" data-contact-area="${spec.partnerAreaCode}">${p.partner.ctaConsult}</a>
              <a href="${h}#equip" class="btn btn-outline">${p.partner.ctaTeam}</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Native Accessible FAQ Accordion + Schema.org FAQPage -->
    <section class="section section-faq" id="preguntes-frequents" aria-labelledby="faqHeading">
      <div class="container">
        <div class="section-header text-center reveal">
          <div class="section-kicker">${p.faq.kicker}</div>
          <h2 class="section-title" id="faqHeading">${p.faq.title}</h2>
          <p class="section-desc">${p.faq.subtitle}</p>
        </div>

        <div class="faq-accordion reveal">
          ${p.faq.items
            .map(
              (item, idx) => `<details${idx === 0 ? ' open' : ''}>
            <summary>${item.q}</summary>
            <div class="faq-answer">
              <p>${item.a}</p>
            </div>
          </details>`
            )
            .join('\n\n          ')}
        </div>
        <p class="faq-disclaimer-note">${p.faq.disclaimer}</p>
      </div>
    </section>

    ${renderRelatedSection(lang, spec.key)}

    <!-- Direct Contact Form -->
    <section class="section section-contact" id="contacte">
      <div class="container">
        <div class="contact-wrapper">
          <div class="contact-info-col reveal">
            <div class="section-kicker">${p.contact.kicker}</div>
            <h2 class="section-title">
              <span>${p.contact.title1}</span><br>
              <span class="text-gold">${p.contact.title2}</span>
            </h2>
            <p class="contact-lead">${p.contact.lead}</p>

            <div class="contact-details-list">
              <div class="contact-detail-card">
                <div class="detail-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                </div>
                <div>
                  <strong>${ui.contactCommon.addrLabel}</strong>
                  <p>Carrer de Barcelona, 7, 1r<br>08401 Granollers (Barcelona)</p>
                  <a href="https://maps.google.com/?q=Carrer+de+Barcelona,+7,+08401+Granollers" target="_blank" rel="noopener" class="detail-link">${ui.contactCommon.mapLink}</a>
                </div>
              </div>

              <div class="contact-detail-card">
                <div class="detail-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                </div>
                <div>
                  <strong>${ui.contactCommon.telLabel}</strong>
                  <p><a href="tel:+34938795876" class="phone-link">938 795 876</a></p>
                  <span class="sub-tel"><a href="https://wa.me/34668556252" target="_blank" rel="noopener">WhatsApp: 668 556 252</a></span>
                </div>
              </div>

              <div class="contact-detail-card">
                <div class="detail-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>
                </div>
                <div>
                  <strong>${ui.contactCommon.emailLabel}</strong>
                  <p><a href="mailto:info@arsadvocats.com" class="email-link">info@arsadvocats.com</a></p>
                  <span class="sub-tel">${ui.contactCommon.hours}</span>
                </div>
              </div>
            </div>
          </div>

          <div class="contact-form-col reveal delay-1">
            <div class="form-container">
              <h3 class="form-title">${p.contact.formHeading}</h3>
              <p class="form-subtitle">${ui.contactCommon.formSub}</p>

              <form id="contactForm" class="styled-form" novalidate action="${a}contact.php" method="POST">
                <div style="position: absolute; left: -9999px; top: -9999px;" aria-hidden="true">
                  <label for="formWebsite">${ui.contactCommon.honeypot}</label>
                  <input type="text" id="formWebsite" name="website" tabindex="-1" autocomplete="off">
                </div>

                <div class="form-group">
                  <label for="formName">${ui.contactCommon.lblName}</label>
                  <input type="text" id="formName" name="name" required placeholder="${escapeAttr(ui.contactCommon.phName)}" autocomplete="name">
                </div>

                <div class="form-row">
                  <div class="form-group">
                    <label for="formEmail">${ui.contactCommon.lblEmail}</label>
                    <input type="email" id="formEmail" name="email" inputmode="email" required placeholder="${escapeAttr(ui.contactCommon.phEmail)}" autocomplete="email">
                  </div>
                  <div class="form-group">
                    <label for="formPhone">${ui.contactCommon.lblPhone}</label>
                    <input type="tel" id="formPhone" name="phone" inputmode="tel" placeholder="${escapeAttr(ui.contactCommon.phPhone)}" autocomplete="tel">
                  </div>
                </div>

                <div class="form-group">
                  <label for="formArea">${p.contact.lblArea}</label>
                  <select id="formArea" name="area">
                    ${p.contact.areaOptions
                      .map(
                        ([val, label], i) =>
                          `<option value="${val}"${i === 0 ? ' selected' : ''}>${label}</option>`
                      )
                      .join('\n                    ')}
                  </select>
                </div>

                <div class="form-group">
                  <label for="formMessage">${p.contact.lblMsg}</label>
                  <textarea id="formMessage" name="message" rows="4" required placeholder="${escapeAttr(p.contact.phMsg)}"></textarea>
                </div>

                <div class="form-consent">
                  <label class="checkbox-container">
                    <input type="checkbox" id="formConsent" name="consent" required>
                    <span class="checkmark"></span>
                    <span class="consent-text">${ui.contactCommon.consentHtml}</span>
                  </label>
                </div>

                <button type="submit" class="btn btn-gold btn-block" id="submitBtn">
                  <span>${p.contact.submit}</span>
                </button>

                <div class="form-feedback" id="formFeedback" role="alert" aria-live="polite" style="display: none;"></div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Map -->
    <section class="section-map">
      <div class="map-overlay-card">
        <div class="map-badge">Granollers Centre</div>
        <h4>ARS Advocats i Assessors</h4>
        <p>Carrer de Barcelona, 7, 1r</p>
        <a href="https://maps.google.com/?q=Carrer+de+Barcelona,+7,+08401+Granollers" target="_blank" rel="noopener" class="btn btn-sm btn-gold">${ui.contactCommon.mapOpen}</a>
      </div>
      <iframe
        title="ARS Advocats Granollers"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2984.730790839064!2d2.285816976646547!3d41.607490082348325!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12a4c7cf99e5e7bb%3A0xe54fb7ea310d7a04!2sCarrer%20de%20Barcelona%2C%207%2C%2008401%20Granollers%2C%20Barcelona!5e0!3m2!1s${ui.mapLang}!2ses!4v1700000000000!5m2!1s${ui.mapLang}!2ses"
        width="100%"
        height="380"
        style="border:0;"
        allowfullscreen
        loading="lazy"
        referrerpolicy="no-referrer-when-downgrade">
      </iframe>
    </section>

    <!-- Footer -->
    <footer class="footer">
      <div class="container footer-container">
        <div class="footer-top">
          <div class="footer-brand">
            <a href="${h}" class="footer-logo-link" aria-label="${escapeAttr(ui.nav.ariaHome)}">
              <div class="footer-logo-wrap">
                <picture>
                  <source type="image/webp" srcset="${a}assets/images/logo.webp">
                  <img src="${a}assets/images/logo.png" alt="ARS Advocats" class="footer-logo" width="569" height="206" loading="lazy" decoding="async">
                </picture>
              </div>
            </a>
            <p class="footer-bio">${ui.footer.bio}</p>
            <div class="footer-badges">
              <span class="f-badge">ICAVOR</span>
              <span class="f-badge">ICAB</span>
              <span class="f-badge">UPF</span>
              <span class="f-badge">UB</span>
              <span class="f-badge">UAB</span>
            </div>
          </div>

          <div class="footer-links-col">
            <h4>${ui.footer.linksTitle}</h4>
            <ul>
              <li><a href="${h}#presentacio">${ui.nav.presentation}</a></li>
              <li><a href="${h}#especialitats">${ui.nav.specialties}</a></li>
              <li><a href="${h}#equip">${ui.nav.team}</a></li>
              <li><a href="#preguntes-frequents">${ui.nav.faq}</a></li>
              <li><a href="#contacte">${ui.nav.contact}</a></li>
            </ul>
          </div>

          <div class="footer-links-col">
            <h4>${ui.footer.specTitle}</h4>
            <ul>
              ${getFooterSpecs(lang, spec.key)
                .map(([href, label]) => `<li><a href="${href}">${label}</a></li>`)
                .join('\n              ')}
            </ul>
          </div>

          <div class="footer-links-col">
            <h4>${ui.footer.contactTitle}</h4>
            <p class="f-info-line">Carrer de Barcelona, 7, 1r<br>08401 Granollers (Barcelona)</p>
            <p class="f-info-line"><a href="tel:+34938795876">Tel. 938 795 876</a></p>
            <p class="f-info-line"><a href="https://wa.me/34668556252" target="_blank" rel="noopener">WhatsApp: 668 556 252</a></p>
            <p class="f-info-line"><a href="mailto:info@arsadvocats.com">info@arsadvocats.com</a></p>
          </div>
        </div>

        <div class="footer-bottom">
          <div class="footer-copy">
            &copy; <span id="year"></span> ARS Advocats i Assessors. <span>${ui.footer.rights}</span>
            <span class="footer-credit-sep">·</span>
            <span class="footer-credit"><span>${ui.footer.design}</span> <a href="https://dga-creative.netlify.app/" target="_blank" rel="noopener" class="footer-credit-link">dgaCreative</a></span>
          </div>
          <div class="footer-legal-links">
            <a href="#" id="openPrivacyModal">${ui.footer.privacy}</a>
            <span class="sep">·</span>
            <a href="#" id="openLegalModal">${ui.footer.legal}</a>
            <span class="sep">·</span>
            <a href="#" id="openCookiesModal">${ui.footer.cookies}</a>
          </div>
        </div>
      </div>
    </footer>
  </main>

  <!-- Modal for Legal / Privacy Info -->
  <div class="modal" id="legalModal" aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
    <div class="modal-backdrop" id="modalBackdrop"></div>
    <div class="modal-dialog">
      <div class="modal-header">
        <h3 id="modalTitle">${ui.footer.modalTitle}</h3>
        <button type="button" class="modal-close" id="modalClose" aria-label="${escapeAttr(ui.nav.ariaCloseMenu)}">&times;</button>
      </div>
      <div class="modal-body" id="modalBody"></div>
    </div>
  </div>

  <!-- WhatsApp Floating Quick Button -->
  <a href="https://wa.me/34668556252?text=${encodeURIComponent(p.contact.waText)}" target="_blank" rel="noopener" class="whatsapp-float" aria-label="${escapeAttr(ui.footer.waAria)}">
    <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
  </a>

  <!-- Main JavaScript Files -->
  <script src="${a}app.js?v=${appJsVer}" defer></script>
  <script src="${a}chatbot.js?v=${chatbotJsVer}" defer></script>
</body>
</html>
`,
  };
}

for (const spec of ALL_SPECIALTIES) {
  for (const lang of ['ca', 'es', 'en']) {
    const { outRel, html } = renderSpecialtyPage(spec, lang);
    const outFile = path.join(rootDir, outRel);
    fs.mkdirSync(path.dirname(outFile), { recursive: true });
    fs.writeFileSync(outFile, html, 'utf8');
    console.log(`Generated ${outRel} (${html.length} bytes)`);
  }
}
