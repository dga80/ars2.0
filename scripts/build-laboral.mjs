#!/usr/bin/env node
/**
 * Generates static, SEO & GEO-optimized trilingual landing pages for
 * Employment & Social Security Law in Granollers:
 * - /advocat-laboralista-granollers/index.html (ca)
 * - /es/abogado-laboralista-granollers/index.html (es)
 * - /en/employment-lawyer-granollers/index.html (en)
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  ORG_KNOWS_ABOUT,
  getFooterSpecs,
  renderDesktopDropdown,
  renderMobileSubmenu,
  renderRelatedSection,
} from './nav-silos.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

// Read current cache-busting versions from root index.html so all pages stay in sync
const rootIndex = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
const stylesVer = (rootIndex.match(/styles\.css\?v=(\d+)/) || [, '32'])[1];
const chatbotCssVer = (rootIndex.match(/chatbot\.css\?v=(\d+)/) || [, '3'])[1];
const appJsVer = (rootIndex.match(/app\.js\?v=(\d+)/) || [, '40'])[1];
const chatbotJsVer = (rootIndex.match(/chatbot\.js\?v=(\d+)/) || [, '6'])[1];

const URLS = {
  ca: 'https://www.arsadvocats.com/advocat-laboralista-granollers/',
  es: 'https://www.arsadvocats.com/es/abogado-laboralista-granollers/',
  en: 'https://www.arsadvocats.com/en/employment-lawyer-granollers/',
};

const PAGES = {
  ca: {
    lang: 'ca',
    outRel: 'advocat-laboralista-granollers/index.html',
    assetPrefix: '../',
    homeHref: '../',
    langHrefs: {
      ca: './',
      es: '../es/abogado-laboralista-granollers/',
      en: '../en/employment-lawyer-granollers/',
    },
    ogLocale: 'ca_ES',
    ogAlternates: ['es_ES', 'en_GB'],
    mapLang: 'ca',
    url: URLS.ca,
    title: "Advocats Laboralistes a Granollers | Dret Laboral | ARS Advocats",
    description:
      "Despatx d'advocats laboralistes al centre de Granollers (ARS Advocats). Especialistes en acomiadaments, reclamació de salaris, CMAC, incapacitats laborals (INSS) i assessorament laboral a empreses.",
    keywords:
      "advocat laboralista Granollers, advocats laboralistes Granollers, dret laboral Granollers, acomiadament Granollers, CMAC Granollers, incapacitat permanent Granollers, ARS Advocats, Àlex Reus",
    ogImageAlt: "ARS Advocats — Advocats Laboralistes al centre de Granollers",
    nav: {
      ariaLang: "Canvi d'idioma",
      ariaHome: "ARS Advocats inici",
      ariaNav: "Navegació principal",
      ariaMenu: "Menú de navegació",
      ariaCloseMenu: "Tancar menú",
      presentation: "Presentació",
      specialties: "Especialitats",
      team: "L'Equip",
      values: "Filosofia",
      faq: "Preguntes Freqüents",
      contact: "Contacte",
      cta: "Demana Cita",
    },
    breadcrumb: {
      aria: "Fil d'Ariadna",
      home: "Inici",
      specialties: "Especialitats",
      current: "Dret Laboral i Seguretat Social",
      back: "Tornar a totes les especialitats",
    },
    hero: {
      badge: "Departament de Dret Laboral · Granollers i Vallès Oriental",
      h1_1: "Advocats Laboralistes",
      h1_2: "al centre de Granollers",
      h1_3: "per a treballadors i empreses.",
      lead:
        "A <strong>ARS Advocats i Assessors</strong> comptem amb una àrea especialitzada en <strong>Dret Laboral i de la Seguretat Social a Granollers</strong> (Carrer de Barcelona, 7, 1r), dirigida pel soci director <strong>Àlex Reus</strong>. Defensem els interessos de treballadors, directius i empreses davant acomiadaments, reclamacions salarials, conciliacions al CMAC, incapacitats permanents i procediments als <strong>Jutjats Socials de Granollers</strong>.",
      ctaPrimary: "Sol·licita Consulta Laboral",
      ctaSecondary: "Preguntes freqüents",
      asideKicker: "Terminis processals crítics",
      asideTitle: "Actuació ràpida davant un acomiadament o alta mèdica",
      asideDesc:
        "En l'àmbit laboral els terminis legals són molt breus. Una revisió jurídica immediata evita la caducitat de l'acció i reforça la posició negociadora.",
      asidePoints: [
        "<strong>20 dies hàbils:</strong> termini general improrrogable per impugnar un acomiadament o una sanció laboral.",
        "<strong>Conciliació al CMAC:</strong> tràmit previ obligatori a Catalunya abans d'acudir a la via judicial social.",
        "<strong>Atenció directa amb el soci:</strong> estudi personalitzat presencial a Granollers o per videoconferència.",
      ],
      asidePhoneLabel: "Consulta telefònica directa:",
    },
    services: {
      kicker: "ÀREES D'ACTUACIÓ LABORAL",
      title: "Assessorament i defensa integral en Dret Laboral i Seguretat Social",
      subtitle:
        "Aportem rigor tècnic, visió negociadora i defensa processal tant en conflictes individuals com en l'assessorament preventiu d'empreses al Vallès Oriental i Barcelona.",
      pillars: [
        {
          id: "acomiadaments",
          title: "Acomiadaments i Sancions Laborals",
          intro:
            "Analitzem la carta d'acomiadament, el càlcul de la indemnització i la viabilitat d'impugnació per improcedència o nul·litat, prioritzant l'acord més favorable o la defensa ferma en judici.",
          items: [
            "<strong>Acomiadament disciplinari i objectiu:</strong> impugnació de causes econòmiques, tècniques, organitzatives o disciplinàries infundades.",
            "<strong>Acomiadament improcedent o nul:</strong> reclamació de la màxima indemnització legal o readmissió amb salaris de tramitació.",
            "<strong>Extinció per incompliment empresarial (art. 50 ET):</strong> sortida indemnitzada per impagaments greus o modificacions substancials.",
            "<strong>Impugnació de sancions:</strong> defensa davant sancions d'ocupació i sou o amonestacions greus.",
          ],
        },
        {
          id: "reclamacions-salarials",
          title: "Reclamacions de Salaris i Drets Laborals",
          intro:
            "Reclamem quantitats pendents i defensem les condicions contractuals davant modificacions unilaterals o situacions de vulneració de drets fonamentals a la feina.",
          items: [
            "<strong>Impagament de nòmines i quitança (finiquito):</strong> revisió de conceptes salarials, vacances no gaudides, pagues extres i interessos per mora.",
            "<strong>Hores extraordinàries i categoria professional:</strong> reclamació de diferències salarials segons el conveni col·lectiu aplicable.",
            "<strong>Modificació substancial de condicions:</strong> defensa davant canvis d'horari, torn, funcions, salari o trasllats geogràfics.",
            "<strong>Assetjament laboral (mobbing) i conciliació familiar:</strong> protecció jurídica de la integritat i dels drets de reducció o adaptació de jornada.",
          ],
        },
        {
          id: "incapacitats",
          title: "Incapacitats Laborals i Seguretat Social",
          intro:
            "Tramitem expedients d'incapacitat i impugnem resolucions mèdiques desfavorables davant l'INSS, l'ICAM i les mútues col·laboradores, coordinant l'estratègia jurídica amb la prova mèdica pericial.",
          items: [
            "<strong>Incapacitat permanent:</strong> sol·licitud i reclamació judicial en grau parcial, total per a la professió habitual, absoluta o gran invalidesa.",
            "<strong>Impugnació d'altes mèdiques i revisió de grau:</strong> oposició a altes prematures de l'INSS/ICAM o de la mútua i agreujament de seqüeles.",
            "<strong>Determinació de contingència:</strong> reconeixement d'accident de treball o malaltia professional enfront de contingència comuna.",
            "<strong>Recàrrec de prestacions:</strong> reclamació d'indemnitzacions i recàrrecs per manca de mesures de prevenció de riscos laborals.",
          ],
        },
        {
          id: "empreses",
          title: "Assessorament Laboral per a Empreses i Pimes",
          intro:
            "Acompanyem societats mercantils, pimes i autònoms de Granollers i el Vallès Oriental en la gestió jurídica de les relacions laborals per prevenir contingències i litigi innecessari.",
          items: [
            "<strong>Contractació i pactes especials:</strong> redacció de contractes d'alta direcció, clàusules de confidencialitat, permanència i no-competència.",
            "<strong>Règim disciplinari i extincions:</strong> preparació rigorosa de cartes de sanció i d'acomiadament objectiu o disciplinari ajustades a dret.",
            "<strong>Reestructuracions, ERO i ERTO:</strong> planificació i negociació d'expedients de regulació d'ocupació i modificacions col·lectives.",
            "<strong>Representació lletrada empresarial:</strong> assistència a actes de conciliació al CMAC, Inspecció de Treball i Jutjats Socials.",
          ],
        },
      ],
    },
    process: {
      kicker: "METODOLOGIA PROCESSAL A CATALUNYA",
      title: "Com gestionem el teu assumpte laboral a Granollers",
      subtitle:
        "Un procediment clar, honest i estructurat perquè coneguis en tot moment les opcions reals, els costos i els terminis del teu expedient.",
      steps: [
        {
          num: "01",
          title: "Estudi de viabilitat i còmput de terminis",
          desc:
            "Analitzem el contracte, les nòmines, la carta d'acomiadament o l'expedient mèdic de l'INSS/ICAM. Verifiquem els terminis legals (20 dies hàbils en acomiadaments; 1 any en reclamacions de quantitat) i definim una estratègia realista.",
        },
        {
          num: "02",
          title: "Conciliació al CMAC o reclamació prèvia INSS",
          desc:
            "Redactem i presentem la papereta de conciliació davant el CMAC (Departament d'Empresa i Treball) per buscar un acord satisfactori amb totes les garanties fiscals i legals, o bé interposem la reclamació administrativa prèvia davant l'INSS.",
        },
        {
          num: "03",
          title: "Defensa als Jutjats Socials de Granollers",
          desc:
            "Si no és possible una solució extrajudicial adequada, presentem demanda i assumim la direcció lletrada íntegra davant els Jutjats Socials de Granollers (o l'òrgan competent) i, si escau, en recurs de suplicació davant el TSJC.",
        },
      ],
    },
    partner: {
      kicker: "DIRECCIÓ DE L'ÀREA LABORAL",
      name: "Àlex Reus",
      role: "Soci Director · Dret Laboral, Seguretat Social i Mercantil",
      photoAlt: "Àlex Reus - Soci Director i Advocat Laboralista a ARS Advocats Granollers",
      p1:
        "Llicenciat en Dret per la <strong>Universitat de Barcelona (UB)</strong> i Màster en Pràctica Jurídica per l'<strong>Il·lustre Col·legi de l'Advocacia de Barcelona (ICAB)</strong>.",
      p2:
        "Com a soci director d'ARS Advocats i Assessors a Granollers, dirigeix conjuntament els departaments de <strong>Dret Laboral i Seguretat Social</strong> i de <strong>Dret Mercantil i Societari</strong>. Aquesta doble visió li permet conèixer en profunditat tant la realitat del treballador i del directiu com el funcionament intern de l'empresa a l'hora de negociar i litigar.",
      badge: "Més de 15 anys d'experiència jurídica · Tracte directe amb el soci",
      ctaConsult: "Concertar cita amb Àlex Reus",
      ctaTeam: "Conèixer tot l'equip d'ARS",
    },
    faq: {
      kicker: "PREGUNTES FREQÜENTS DE DRET LABORAL",
      title: "Dubtes habituals sobre acomiadaments, CMAC i incapacitats a Granollers",
      subtitle:
        "Respostes orientatives als dubtes més freqüents abans d'iniciar una reclamació laboral o de Seguretat Social.",
      items: [
        {
          q: "Quin termini tinc per reclamar un acomiadament a Granollers o a Catalunya?",
          a:
            "El termini legal de caducitat per impugnar un acomiadament (disciplinari, objectiu o tàcit) és de 20 dies hàbils comptats des de l'endemà de la data d'efectes de l'acomiadament. No es compten dissabtes, diumenges ni festius oficials. Presentar la papereta de conciliació davant el CMAC suspèn temporalment el còmput fins a la celebració de l'acte o el límit màxim legal, per la qual cosa convé consultar un advocat laboralista tan bon punt es rep la comunicació.",
        },
        {
          q: "És obligatori anar al CMAC abans de presentar demanda als Jutjats Socials de Granollers?",
          a:
            "En la majoria de conflictes laborals davant empreses privades —com acomiadaments, sancions o reclamacions salarials— és un requisit previ obligatori presentar la papereta de conciliació administrativa davant el CMAC del Departament d'Empresa i Treball de la Generalitat de Catalunya. Si s'hi assoleix un acord amb avinença, aquest té força executiva; si acaba sense avinença, queda oberta la via judicial davant els Jutjats Socials de Granollers.",
        },
        {
          q: "He de signar la carta d'acomiadament o la quitança (finiquito) si no hi estic d'acord?",
          a:
            "Si l'empresa et lliura la carta d'acomiadament o la proposta de liquidació i quitança i tens dubtes sobre les causes o les quantitats, és recomanable recollir-ne còpia escrivint de puny i lletra «No conforme» juntament amb la data real de recepció abans de signar. D'aquesta manera acredites el lliurament del document sense renunciar a revisar ni a reclamar posteriorment les diferències salarials o la improcedència.",
        },
        {
          q: "Com es reclama una incapacitat permanent denegada o una alta mèdica de l'INSS?",
          a:
            "Quan l'INSS (amb dictamen mèdic de l'ICAM a Catalunya) denega una incapacitat permanent o reconeix un grau inferior al que correspon per les limitacions funcionals, cal interposar una reclamació administrativa prèvia dins del termini legal —habitualment 30 dies hàbils en matèria d'incapacitat permanent, o 11 dies hàbils en impugnació d'altes mèdiques determinades—. Si l'INSS desestima la reclamació prèvia, es pot interposar demanda judicial davant la jurisdicció social aportant informes mèdics i prova pericial.",
        },
        {
          q: "Assessoreu tant treballadors com empreses a Granollers i el Vallès Oriental?",
          a:
            "Sí. L'àrea laboral d'ARS Advocats defensa tant treballadors i directius (acomiadaments, salaris, modificacions de condicions, incapacitats) com empreses i pimes de Granollers i de tot el Vallès Oriental en assessorament laboral preventiu, redacció de cartes d'acomiadament amb garanties, sancions, reestructuracions i representació davant el CMAC i els Jutjats Socials.",
        },
        {
          q: "Quina documentació convé portar a la primera visita laboral al despatx?",
          a:
            "Per valorar amb precisió el cas des de la primera reunió —presencial al nostre despatx del Carrer de Barcelona, 7, 1r de Granollers o telemàtica—, convé aportar el contracte de treball i annexos, les últimes tres a sis nòmines, l'informe de vida laboral i la carta d'acomiadament, sanció o quitança rebuda. En assumptes d'incapacitat laboral, cal aportar els informes mèdics especialitzats i les resolucions de l'INSS, l'ICAM o la mútua.",
        },
      ],
      disclaimer:
        "Nota informativa: la informació anterior és de caràcter general i orientatiu; el còmput exacte de terminis i l'estratègia processal requereixen l'estudi particularitzat del cas per un lletrat del despatx.",
    },
    contact: {
      kicker: "CONSULTA LABORAL DIRECTA",
      title1: "Expliquem el teu",
      title2: "cas laboral.",
      lead:
        "Reserva cita al nostre despatx al centre de Granollers o per videoconferència. Revisarem la teva documentació i els terminis aplicables amb total confidencialitat.",
      addrLabel: "Adreça del despatx",
      mapLink: "Veure mapa a Google Maps →",
      telLabel: "Telèfon d'atenció",
      emailLabel: "Correu electrònic",
      hours: "De dilluns a divendres, de 9.00 a 14.00 h i de 16.00 a 19.30 h",
      formHeading: "Sol·licitar Consulta de Dret Laboral",
      formSub: "Omple el formulari i et respondrem en menys de 24 hores laborables.",
      honeypot: "No omplis aquest camp",
      lblName: "Nom complet *",
      phName: "El teu nom o el de la teva empresa",
      lblEmail: "Correu electrònic *",
      phEmail: "exemple@correu.com",
      lblPhone: "Telèfon de contacte",
      phPhone: "600 000 000",
      lblArea: "Assumpte de la consulta laboral",
      areaOptions: [
        ["laboral", "Dret Laboral i Seguretat Social (Acomiadaments, Salaris, CMAC)"],
        ["incapacitats", "Incapacitats Laborals i Invalidesa (INSS / Mútues)"],
        ["mercantil", "Assessorament Laboral per a Empreses i Pimes"],
        ["altres", "Altres especialitats d'ARS Advocats"],
      ],
      lblMsg: "Breu explicació del cas (data d'acomiadament o situació actual) *",
      phMsg: "Indica'ns breument els fets, i si hi ha carta d'acomiadament o resolució amb data recent...",
      consentHtml:
        'He llegit i accepto la <a href="#" id="consentPrivacyLink" class="legal-inline-link">política de privacitat</a> i el tractament de les meves dades exclusivament per gestionar aquesta consulta jurídica.',
      submit: "Envia la consulta laboral",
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
        ["./", "Dret Laboral i Seguretat Social"],
        ["../advocat-immobiliari-desnonaments-granollers/", "Desnonaments i Dret Immobiliari"],
        ["../advocat-civil-reclamacions-granollers/", "Dret Civil, Contractes i Reclamacions"],
      ],
      rights: "Tots els drets reservats.",
      design: "Disseny web:",
      privacy: "Política de Privacitat",
      legal: "Avís Legal",
      cookies: "Cookies",
      modalTitle: "Informació Legal",
      waText: "Hola, volia sol·licitar una consulta amb l'àrea de Dret Laboral d'ARS Advocats a Granollers.",
      waAria: "Contactar per WhatsApp amb ARS Advocats",
    },
  },

  es: {
    lang: 'es',
    outRel: 'es/abogado-laboralista-granollers/index.html',
    assetPrefix: '../../',
    homeHref: '../',
    langHrefs: {
      ca: '../../advocat-laboralista-granollers/',
      es: './',
      en: '../../en/employment-lawyer-granollers/',
    },
    ogLocale: 'es_ES',
    ogAlternates: ['ca_ES', 'en_GB'],
    mapLang: 'es',
    url: URLS.es,
    title: "Abogados Laboralistas en Granollers | Despidos | ARS Advocats",
    description:
      "Abogados laboralistas en el centro de Granollers (ARS Advocats). Especialistas en despidos, reclamación de salarios, conciliación CMAC, incapacidades laborales (INSS) y asesoramiento laboral a empresas.",
    keywords:
      "abogado laboralista Granollers, abogados laboralistas Granollers, derecho laboral Granollers, despido improcedente Granollers, CMAC Granollers, incapacidad permanente Granollers, ARS Advocats, Àlex Reus",
    ogImageAlt: "ARS Advocats — Abogados Laboralistas en el centro de Granollers",
    nav: {
      ariaLang: "Cambio de idioma",
      ariaHome: "ARS Advocats inicio",
      ariaNav: "Navegación principal",
      ariaMenu: "Menú de navegación",
      ariaCloseMenu: "Cerrar menú",
      presentation: "Presentación",
      specialties: "Especialidades",
      team: "El Equipo",
      values: "Filosofía",
      faq: "Preguntas Frecuentes",
      contact: "Contacto",
      cta: "Pedir Cita",
    },
    breadcrumb: {
      aria: "Migas de pan",
      home: "Inicio",
      specialties: "Especialidades",
      current: "Derecho Laboral y Seguridad Social",
      back: "Volver a todas las especialidades",
    },
    hero: {
      badge: "Departamento de Derecho Laboral · Granollers y Vallès Oriental",
      h1_1: "Abogados Laboralistas",
      h1_2: "en el centro de Granollers",
      h1_3: "para trabajadores y empresas.",
      lead:
        "En <strong>ARS Advocats i Assessors</strong> contamos con un departamento especializado en <strong>Derecho Laboral y Seguridad Social en Granollers</strong> (Carrer de Barcelona, 7, 1r), dirigido por el socio director <strong>Àlex Reus</strong>. Asesoramos y defendemos a trabajadores, directivos y empresas en despidos, reclamaciones salariales, conciliaciones ante el CMAC, incapacidades permanentes frente al INSS y juicios ante los <strong>Juzgados de lo Social de Granollers</strong>.",
      ctaPrimary: "Solicitar Consulta Laboral",
      ctaSecondary: "Preguntas frecuentes",
      asideKicker: "Plazos procesales críticos",
      asideTitle: "Actuación rápida ante un despido o alta médica",
      asideDesc:
        "En jurisdicción social los plazos legales son muy breves. Revisar el caso a tiempo evita la caducidad de la acción y refuerza tu posición negociadora.",
      asidePoints: [
        "<strong>20 días hábiles:</strong> plazo general improrrogable para impugnar un despido o una sanción laboral.",
        "<strong>Conciliación ante el CMAC:</strong> trámite previo obligatorio en Cataluña antes de acudir al juzgado.",
        "<strong>Trato directo con el socio:</strong> atención presencial en el centro de Granollers o por videoconferencia.",
      ],
      asidePhoneLabel: "Atención telefónica directa:",
    },
    services: {
      kicker: "ÁREAS DE ACTUACIÓN LABORAL",
      title: "Asesoramiento y defensa integral en Derecho Laboral y Seguridad Social",
      subtitle:
        "Combinamos rigor procesal, capacidad de negociación y visión práctica tanto en la defensa de trabajadores como en el asesoramiento preventivo de empresas en el Vallès Oriental y Barcelona.",
      pillars: [
        {
          id: "despidos",
          title: "Despidos, Extinciones y Sanciones Laborales",
          intro:
            "Revisamos al detalle la carta de despido, el cálculo de la indemnización y la viabilidad de reclamar la improcedencia o nulidad, buscando el mejor acuerdo o asumiendo la defensa firme en juicio.",
          items: [
            "<strong>Despido disciplinario y objetivo:</strong> impugnación de causas económicas, técnicas, organizativas o disciplinarias insuficientes o inciertas.",
            "<strong>Despido improcedente o nulo:</strong> reclamación de la máxima indemnización legal o readmisión con abono de salarios de tramitación.",
            "<strong>Extinción indemnizada por incumplimiento empresarial (art. 50 ET):</strong> salida con indemnización ante impagos reiterados o perjuicios graves.",
            "<strong>Impugnación de sanciones laborales:</strong> oposición frente a sanciones de empleo y sueldo o amonestaciones injustificadas.",
          ],
        },
        {
          id: "reclamaciones-salariales",
          title: "Reclamaciones Salariales y Condiciones de Trabajo",
          intro:
            "Reclamamos cantidades adeudadas y defendemos las condiciones laborales frente a modificaciones unilaterales o situaciones de vulneración de derechos en el entorno profesional.",
          items: [
            "<strong>Impagos de nóminas y finiquito:</strong> reclamación de salarios atrasados, vacaciones devengadas, pagas extraordinarias e intereses por mora.",
            "<strong>Horas extra y clasificación profesional:</strong> reclamación de diferencias salariales conforme al convenio colectivo aplicable.",
            "<strong>Modificación sustancial de condiciones:</strong> defensa ante cambios unilaterales de jornada, horario, turno, salario, funciones o traslados.",
            "<strong>Acoso laboral (mobbing) y conciliación familiar:</strong> tutela de derechos fundamentales y solicitudes de reducción o adaptación de jornada.",
          ],
        },
        {
          id: "incapacidades",
          title: "Incapacidades Laborales y Seguridad Social",
          intro:
            "Tramitamos y reclamamos prestaciones de incapacidad e impugnamos resoluciones desfavorables frente al INSS, el ICAM y las mutuas colaboradoras, integrando la estrategia procesal con prueba médica pericial.",
          items: [
            "<strong>Incapacidad permanente:</strong> tramitación y demanda judicial en grado parcial, total para la profesión habitual, absoluta o gran invalidez.",
            "<strong>Impugnación de altas médicas y revisión de grado:</strong> oposición frente a altas indebidas del INSS/ICAM o mutuas y solicitudes por agravamiento.",
            "<strong>Determinación de contingencia:</strong> reconocimiento de accidente de trabajo o enfermedad profesional frente a contingencia común.",
            "<strong>Recargo de prestaciones e indemnizaciones:</strong> reclamación derivada de accidentes laborales por falta de medidas de seguridad.",
          ],
        },
        {
          id: "empresas",
          title: "Asesoramiento Laboral para Empresas y Pymes",
          intro:
            "Acompañamos a sociedades mercantiles, pymes y autónomos de Granollers y el Vallès Oriental en la gestión jurídica de sus plantillas, minimizando riesgos laborales y contingencias judiciales.",
          items: [
            "<strong>Contratación y pactos especiales:</strong> redacción de contratos de alta dirección, cláusulas de confidencialidad, permanencia y no competencia.",
            "<strong>Régimen disciplinario y despidos con garantías:</strong> redacción técnica de cartas de sanción y despido objetivo o disciplinario ajustadas a derecho.",
            "<strong>Reestructuraciones, ERE y ERTE:</strong> planificación y negociación de expedientes de regulación de empleo y modificaciones colectivas.",
            "<strong>Defensa letrada empresarial:</strong> representación ante el CMAC, Inspección de Trabajo y Juzgados de lo Social.",
          ],
        },
      ],
    },
    process: {
      kicker: "METODOLOGÍA PROCESAL EN CATALUÑA",
      title: "Cómo gestionamos tu caso laboral en Granollers",
      subtitle:
        "Un proceso transparente, riguroso y cercano para que conozcas desde el primer día la viabilidad real, las fases y los plazos de tu expediente.",
      steps: [
        {
          num: "01",
          title: "Estudio de viabilidad y control de plazos",
          desc:
            "Analizamos tu contrato, nóminas, carta de despido o resolución del INSS/ICAM. Verificamos de inmediato los plazos legales (20 días hábiles en despidos y sanciones; 1 año en reclamaciones salariales) y trazamos una hoja de ruta realista.",
        },
        {
          num: "02",
          title: "Conciliación en el CMAC o vía previa ante el INSS",
          desc:
            "Redactamos y presentamos la papeleta de conciliación ante el CMAC (Departament d'Empresa i Treball de la Generalitat) para negociar un acuerdo con plenas garantías legales y fiscales, o formulamos la reclamación previa administrativa frente al INSS.",
        },
        {
          num: "03",
          title: "Defensa ante los Juzgados de lo Social de Granollers",
          desc:
            "Si no se alcanza un acuerdo satisfactorio en la vía previa, interponemos demanda judicial y asumimos la dirección letrada íntegra en juicio ante los Juzgados de lo Social de Granollers (o el juzgado competente) y eventuales recursos ante el TSJC.",
        },
      ],
    },
    partner: {
      kicker: "DIRECCIÓN DEL ÁREA LABORAL",
      name: "Àlex Reus",
      role: "Socio Director · Derecho Laboral, Seguridad Social y Mercantil",
      photoAlt: "Àlex Reus - Socio Director y Abogado Laboralista en ARS Advocats Granollers",
      p1:
        "Licenciado en Derecho por la <strong>Universitat de Barcelona (UB)</strong> y Máster en Práctica Jurídica por el <strong>Ilustre Colegio de la Abogacía de Barcelona (ICAB)</strong>.",
      p2:
        "Como socio director de ARS Advocats i Assessors en Granollers, dirige conjuntamente los departamentos de <strong>Derecho Laboral y Seguridad Social</strong> y de <strong>Derecho Mercantil y Societario</strong>. Esta doble perspectiva le aporta una visión estratégica completa tanto en la defensa de trabajadores y directivos como en el asesoramiento laboral a empresas.",
      badge: "Más de 15 años de trayectoria jurídica · Trato directo con el socio",
      ctaConsult: "Concertar cita con Àlex Reus",
      ctaTeam: "Conocer a todo el equipo de ARS",
    },
    faq: {
      kicker: "PREGUNTAS FRECUENTES DE DERECHO LABORAL",
      title: "Dudas habituales sobre despidos, CMAC e incapacidades en Granollers",
      subtitle:
        "Respuestas claras y orientativas a las consultas más frecuentes antes de iniciar una reclamación laboral o ante la Seguridad Social.",
      items: [
        {
          q: "¿Qué plazo tengo para reclamar un despido en Granollers o en Cataluña?",
          a:
            "El plazo legal de caducidad para impugnar un despido (disciplinario, objetivo o tácito) es de 20 días hábiles contados desde el día siguiente a la fecha de efectos del cese. No se computan sábados, domingos ni festivos oficiales. La presentación de la papeleta de conciliación ante el CMAC suspende temporalmente el cómputo dentro de los límites legales, por lo que resulta fundamental consultar con un abogado laboralista nada más recibir la comunicación.",
        },
        {
          q: "¿Es obligatorio acudir al CMAC antes de demandar ante los Juzgados de lo Social de Granollers?",
          a:
            "En la mayoría de procedimientos frente a empresas privadas —como despidos, sanciones o reclamaciones de salarios— es requisito obligatorio presentar previamente la papeleta de conciliación administrativa ante el CMAC del Departament d'Empresa i Treball de la Generalitat de Catalunya. Si se alcanza un acuerdo con avenencia, tiene fuerza ejecutiva; si finaliza sin avenencia, queda expedita la vía judicial ante los Juzgados de lo Social de Granollers.",
        },
        {
          q: "¿Debo firmar la carta de despido o el finiquito si no estoy conforme?",
          a:
            "Si la empresa te entrega la carta de despido o una propuesta de liquidación y finiquito y tienes dudas sobre los hechos imputados o las cuantías, es aconsejable recoger copia escribiendo de puño y letra «No conforme» junto con la fecha real de recepción antes de firmar. Así acreditas la entrega documental sin renunciar a revisar las cantidades ni a impugnar posteriormente el despido.",
        },
        {
          q: "¿Cómo se reclama una incapacidad permanente denegada o un alta médica del INSS?",
          a:
            "Cuando el INSS (previa valoración médica del ICAM en Cataluña) deniega una incapacidad permanente o reconoce un grado inferior al acorde con las secuelas y limitaciones funcionales, debe presentarse una reclamación previa administrativa dentro del plazo legal —habitualmente 30 días hábiles en incapacidad permanente, u 11 días hábiles en determinados supuestos de impugnación de alta médica—. Si es desestimada, puede interponerse demanda ante los Juzgados de lo Social con respaldo médico y pericial.",
        },
        {
          q: "¿Asesoráis tanto a trabajadores como a empresas en Granollers y el Vallès Oriental?",
          a:
            "Sí. El departamento laboral de ARS Advocats defiende tanto a trabajadores y personal directivo (despidos, salarios, modificaciones sustanciales, incapacidades) como a empresas y pymes de Granollers y de todo el Vallès Oriental en asesoramiento laboral preventivo, redacción de cartas de despido y sanciones, reestructuraciones (ERE/ERTE) y defensa ante el CMAC y la jurisdicción social.",
        },
        {
          q: "¿Qué documentación conviene llevar a la primera consulta laboral en el despacho?",
          a:
            "Para analizar con rigor la viabilidad del asunto desde la primera visita —presencial en nuestro despacho de Carrer de Barcelona, 7, 1r de Granollers o por videoconferencia—, conviene aportar el contrato de trabajo y anexos, las últimas tres a seis nóminas, informe de vida laboral y la carta de despido, sanción o finiquito recibido. En expedientes de incapacidad laboral, es recomendable traer los informes médicos de especialistas y las resoluciones del INSS, ICAM o la mutua.",
        },
      ],
      disclaimer:
        "Nota informativa: el contenido anterior tiene carácter orientativo general; el cómputo exacto de plazos y la viabilidad jurídica requieren el examen individualizado del expediente por un abogado del despacho.",
    },
    contact: {
      kicker: "CONSULTA LABORAL DIRECTA",
      title1: "Hablemos de tu",
      title2: "caso laboral.",
      lead:
        "Reserva cita en nuestro despacho en el centro de Granollers o por videoconferencia. Revisaremos tu documentación y los plazos aplicables con absoluta confidencialidad.",
      addrLabel: "Dirección del despacho",
      mapLink: "Ver mapa en Google Maps →",
      telLabel: "Teléfono de atención",
      emailLabel: "Correo electrónico",
      hours: "De lunes a viernes, de 9:00 a 14:00 h y de 16:00 a 19:30 h",
      formHeading: "Solicitar Consulta de Derecho Laboral",
      formSub: "Completa el formulario y te responderemos en menos de 24 horas laborables.",
      honeypot: "No rellenes este campo",
      lblName: "Nombre completo *",
      phName: "Tu nombre o el de tu empresa",
      lblEmail: "Correo electrónico *",
      phEmail: "ejemplo@correo.com",
      lblPhone: "Teléfono de contacto",
      phPhone: "600 000 000",
      lblArea: "Asunto de la consulta laboral",
      areaOptions: [
        ["laboral", "Derecho Laboral y Seguridad Social (Despidos, Salarios, CMAC)"],
        ["incapacitats", "Incapacidades Laborales e Invalidez (INSS / Mutuas)"],
        ["mercantil", "Asesoramiento Laboral para Empresas y Pymes"],
        ["altres", "Otras especialidades de ARS Advocats"],
      ],
      lblMsg: "Breve explicación del caso (fecha de despido o situación actual) *",
      phMsg: "Indícanos brevemente los hechos y si existe carta de despido o resolución con fecha reciente...",
      consentHtml:
        'He leído y acepto la <a href="#" id="consentPrivacyLink" class="legal-inline-link">política de privacidad</a> y el tratamiento de mis datos exclusivamente para gestionar esta consulta jurídica.',
      submit: "Enviar consulta laboral",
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
        ["./", "Derecho Laboral y Seguridad Social"],
        ["../abogado-inmobiliario-desahucios-granollers/", "Desahucios y Derecho Inmobiliario"],
        ["../abogado-civil-reclamaciones-granollers/", "Derecho Civil, Contratos y Reclamaciones"],
      ],
      rights: "Todos los derechos reservados.",
      design: "Diseño web:",
      privacy: "Política de Privacidad",
      legal: "Aviso Legal",
      cookies: "Cookies",
      modalTitle: "Información Legal",
      waText: "Hola, quería solicitar una consulta con el área de Derecho Laboral de ARS Advocats en Granollers.",
      waAria: "Contactar por WhatsApp con ARS Advocats",
    },
  },

  en: {
    lang: 'en',
    outRel: 'en/employment-lawyer-granollers/index.html',
    assetPrefix: '../../',
    homeHref: '../',
    langHrefs: {
      ca: '../../advocat-laboralista-granollers/',
      es: '../../es/abogado-laboralista-granollers/',
      en: './',
    },
    ogLocale: 'en_GB',
    ogAlternates: ['ca_ES', 'es_ES'],
    mapLang: 'en',
    url: URLS.en,
    title: "Employment Lawyers in Granollers | Labor Law | ARS Advocats",
    description:
      "Employment and labor lawyers in downtown Granollers (ARS Advocats). Legal representation for unfair dismissals, wage claims, CMAC conciliation, INSS disability claims, and corporate labor law.",
    keywords:
      "employment lawyer Granollers, labor lawyer Granollers, English speaking employment lawyer Barcelona, unfair dismissal Spain, CMAC Catalonia, disability claims INSS, ARS Advocats, Àlex Reus",
    ogImageAlt: "ARS Advocats — Employment Lawyers in downtown Granollers",
    nav: {
      ariaLang: "Language switcher",
      ariaHome: "ARS Advocats home",
      ariaNav: "Main navigation",
      ariaMenu: "Navigation menu",
      ariaCloseMenu: "Close menu",
      presentation: "Overview",
      specialties: "Practice Areas",
      team: "Our Team",
      values: "Philosophy",
      faq: "FAQ",
      contact: "Contact",
      cta: "Book Consultation",
    },
    breadcrumb: {
      aria: "Breadcrumb",
      home: "Home",
      specialties: "Practice Areas",
      current: "Employment & Social Security Law",
      back: "Back to all practice areas",
    },
    hero: {
      badge: "Employment & Social Security Department · Granollers & Barcelona",
      h1_1: "Employment Lawyers",
      h1_2: "in downtown Granollers",
      h1_3: "for employees & companies.",
      lead:
        "At <strong>ARS Advocats i Assessors</strong>, our specialized <strong>Employment & Social Security Law practice in Granollers</strong> (Carrer de Barcelona, 7, 1r) is led by Managing Partner <strong>Àlex Reus</strong>. We advise and represent employees, executives, and businesses across Granollers and Vallès Oriental in dismissals, wage claims, CMAC conciliation, INSS disability proceedings, and litigation before the <strong>Labor Courts of Granollers</strong>.",
      ctaPrimary: "Request Employment Consultation",
      ctaSecondary: "Frequently asked questions",
      asideKicker: "Strict statutory deadlines",
      asideTitle: "Prompt legal action after a dismissal or medical discharge",
      asideDesc:
        "Spanish employment law enforces very short limitation periods. Early legal review protects your claim from expiring and strengthens your negotiating position.",
      asidePoints: [
        "<strong>20 business days:</strong> strict statutory deadline in Spain to challenge a dismissal or workplace sanction.",
        "<strong>CMAC conciliation:</strong> mandatory pre-trial conciliation step in Catalonia before filing a labor lawsuit.",
        "<strong>Direct partner counsel:</strong> in-person meetings in central Granollers or via videoconference in English, Spanish, or Catalan.",
      ],
      asidePhoneLabel: "Direct phone line:",
    },
    services: {
      kicker: "EMPLOYMENT PRACTICE SCOPE",
      title: "Comprehensive Counsel in Spanish Labor & Social Security Law",
      subtitle:
        "We combine technical rigor, pragmatic negotiation, and courtroom advocacy for individual employment disputes and corporate HR compliance across Vallès Oriental and Barcelona.",
      pillars: [
        {
          id: "dismissals",
          title: "Dismissals, Severance & Disciplinary Sanctions",
          intro:
            "We examine termination letters, severance calculations, and grounds for unfair or void dismissal, pursuing optimal settlement terms or decisive litigation.",
          items: [
            "<strong>Disciplinary & objective dismissals:</strong> challenging unfounded economic, organizational, or disciplinary terminations.",
            "<strong>Unfair or null dismissal claims:</strong> claiming statutory severance compensation or reinstatement with back pay.",
            "<strong>Constructive dismissal (Art. 50 Workers' Statute):</strong> compensated contract termination due to severe employer breach or non-payment.",
            "<strong>Workplace sanctions:</strong> contesting suspension of employment and pay or unjustified disciplinary warnings.",
          ],
        },
        {
          id: "wage-claims",
          title: "Unpaid Wages & Working Conditions",
          intro:
            "We recover unpaid remuneration and protect employees against unilateral changes to essential working terms or workplace harassment.",
          items: [
            "<strong>Unpaid salaries & settlement (finiquito):</strong> claiming salary arrears, accrued vacation, bonus payments, and statutory interest.",
            "<strong>Overtime & professional classification:</strong> claiming wage differentials under the applicable collective bargaining agreement.",
            "<strong>Substantial modification of conditions:</strong> defending against unilateral changes to hours, shifts, duties, pay, or relocation.",
            "<strong>Workplace harassment & work-life balance:</strong> safeguarding fundamental rights and statutory working-time adaptations.",
          ],
        },
        {
          id: "disability-claims",
          title: "Permanent Disability & Social Security Claims",
          intro:
            "We handle administrative appeals and judicial claims against the National Social Security Institute (INSS), ICAM medical boards, and mutual insurers.",
          items: [
            "<strong>Permanent disability benefits:</strong> partial, total (usual occupation), absolute, and severe disability proceedings.",
            "<strong>Challenging medical discharges & grade reviews:</strong> contesting premature INSS/mutual discharges and filing aggravation petitions.",
            "<strong>Contingency determination:</strong> establishing work-related accidents or occupational disease versus common illness.",
            "<strong>Benefit surcharges & workplace injury claims:</strong> pursuing compensation for health and safety compliance breaches.",
          ],
        },
        {
          id: "employers",
          title: "Corporate Employment Advisory for Companies & SMEs",
          intro:
            "We assist companies, SMEs, and employers in Granollers and Barcelona with preventive employment law compliance and dispute resolution.",
          items: [
            "<strong>Employment contracts & executive covenants:</strong> senior management contracts, confidentiality, retention, and non-compete clauses.",
            "<strong>Disciplinary procedures & compliant terminations:</strong> drafting legally sound sanction and objective/disciplinary dismissal letters.",
            "<strong>Restructuring, ERE & ERTE:</strong> advising on collective redundancies, workforce adjustments, and collective negotiations.",
            "<strong>Employer representation:</strong> legal defense before CMAC conciliation boards, Labor Inspectorate, and Labor Courts.",
          ],
        },
      ],
    },
    process: {
      kicker: "PROCEDURAL ROADMAP IN CATALONIA",
      title: "How we handle your employment matter in Granollers",
      subtitle:
        "A clear, candid, and structured process so you understand the legal merits, stages, and timelines of your case from day one.",
      steps: [
        {
          num: "01",
          title: "Case assessment & deadline verification",
          desc:
            "We review your employment contract, payslips, dismissal letter, or INSS/ICAM medical resolution, immediately verifying statutory deadlines (20 business days for dismissals; 1 year for wage claims).",
        },
        {
          num: "02",
          title: "CMAC conciliation or prior INSS claim",
          desc:
            "We draft and file the mandatory conciliation petition before the Catalan CMAC board to negotiate an enforceable settlement, or submit the prior administrative claim before the INSS.",
        },
        {
          num: "03",
          title: "Litigation before Granollers Labor Courts",
          desc:
            "Where an out-of-court settlement is not reached, we file a formal lawsuit and represent you throughout trial proceedings before the Labor Courts of Granollers and appellate courts (TSJC).",
        },
      ],
    },
    partner: {
      kicker: "HEAD OF EMPLOYMENT PRACTICE",
      name: "Àlex Reus",
      role: "Managing Partner · Employment, Social Security & Corporate Law",
      photoAlt: "Àlex Reus - Managing Partner and Employment Lawyer at ARS Advocats Granollers",
      p1:
        "Law Degree from the <strong>University of Barcelona (UB)</strong> and Master's in Legal Practice from the <strong>Barcelona Bar Association (ICAB)</strong>.",
      p2:
        "As Managing Partner at ARS Advocats i Assessors in Granollers, he co-directs both the <strong>Employment & Social Security Law</strong> and <strong>Corporate & Commercial Law</strong> departments, providing balanced strategic insight whether representing employees, executives, or corporate employers.",
      badge: "Over 15 years of legal experience · Direct partner counsel",
      ctaConsult: "Schedule a consultation with Àlex Reus",
      ctaTeam: "Meet the full ARS team",
    },
    faq: {
      kicker: "EMPLOYMENT LAW FAQ",
      title: "Frequently asked questions on dismissals, CMAC & disability claims",
      subtitle:
        "Practical guidance on the most common questions regarding Spanish employment and Social Security proceedings in Granollers and Catalonia.",
      items: [
        {
          q: "What is the deadline to challenge a dismissal in Granollers or Spain?",
          a:
            "Under Spanish employment law, the strict limitation period to challenge a dismissal is 20 business days starting the day after the effective termination date (excluding Saturdays, Sundays, and public holidays). Filing the mandatory conciliation petition before the CMAC temporarily pauses the clock within statutory limits, so prompt legal review is essential.",
        },
        {
          q: "Is CMAC conciliation mandatory before going to the Labor Courts of Granollers?",
          a:
            "Yes, in most private-sector employment disputes—including dismissals, sanctions, and unpaid wage claims—you must first file an administrative conciliation request before Catalonia's CMAC (Departament d'Empresa i Treball). Settlements reached at CMAC are legally enforceable; if no agreement is reached, a formal claim can proceed before the Labor Courts of Granollers.",
        },
        {
          q: "Should I sign a dismissal letter or final settlement (finiquito) if I disagree?",
          a:
            "If your employer hands you a termination letter or final settlement document and you have doubts about the stated grounds or amounts, it is advisable to write 'No conforme' (Not in agreement) alongside the actual date of receipt before signing. This acknowledges receipt of the paperwork while preserving your right to verify calculations and contest the dismissal.",
        },
        {
          q: "How do I appeal a denied permanent disability pension or INSS medical discharge?",
          a:
            "Following evaluation by Catalonia's medical board (ICAM) and an unfavorable INSS resolution, you must file a prior administrative claim within the statutory deadline—generally 30 business days for permanent disability decisions, or 11 business days for specific medical discharge challenges. If rejected, a judicial claim supported by specialist medical evidence can be brought before the Labor Courts.",
        },
        {
          q: "Do you represent both employees and companies in Granollers and Vallès Oriental?",
          a:
            "Yes. Our Employment Department advises both employees and executives (dismissals, unpaid wages, working conditions, disability claims) as well as companies and SMEs across Granollers and Vallès Oriental on employment contracts, disciplinary procedures, restructuring (ERE/ERTE), and representation before CMAC and the Labor Courts.",
        },
        {
          q: "What documents should I bring to my first employment consultation?",
          a:
            "For an accurate initial review—either in person at Carrer de Barcelona, 7, 1r in Granollers or via videoconference—please bring your employment contract, your last three to six payslips, work history report (vida laboral), and any dismissal letter, sanction notice, or settlement offer. For disability matters, include specialist medical reports and INSS/ICAM or mutual resolutions.",
        },
      ],
      disclaimer:
        "Informational notice: the answers above provide general guidance under Spanish law; exact limitation periods and procedural strategy require individualized review by an attorney at our firm.",
    },
    contact: {
      kicker: "DIRECT EMPLOYMENT CONSULTATION",
      title1: "Let's review your",
      title2: "employment case.",
      lead:
        "Arrange an appointment at our downtown Granollers office or via videoconference. We will review your documentation and applicable deadlines in strict confidence.",
      addrLabel: "Office address",
      mapLink: "Open in Google Maps →",
      telLabel: "Direct phone line",
      emailLabel: "Email address",
      hours: "Monday to Friday: 9:00 AM - 2:00 PM / 4:00 PM - 7:30 PM",
      formHeading: "Request Employment Law Consultation",
      formSub: "Complete the form below and an attorney will respond within 24 business hours.",
      honeypot: "Do not fill in this field",
      lblName: "Full Name *",
      phName: "Your name or company name",
      lblEmail: "Email Address *",
      phEmail: "example@email.com",
      lblPhone: "Contact Phone Number",
      phPhone: "+34 600 000 000",
      lblArea: "Employment inquiry topic",
      areaOptions: [
        ["laboral", "Employment & Social Security Law (Dismissals, Wages, CMAC)"],
        ["incapacitats", "Permanent Disability & INSS Claims"],
        ["mercantil", "Corporate Employment Counsel for Companies"],
        ["altres", "Other ARS Advocats practice areas"],
      ],
      lblMsg: "Brief summary of your matter (termination date or current situation) *",
      phMsg: "Briefly describe the facts and whether you received a recent dismissal letter or official resolution...",
      consentHtml:
        'I have read and accept the <a href="#" id="consentPrivacyLink" class="legal-inline-link">privacy policy</a> and consent to the processing of my data exclusively to address this legal inquiry.',
      submit: "Send employment inquiry",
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
        ["./", "Employment & Social Security Law"],
        ["../real-estate-evictions-lawyer-granollers/", "Real Estate & Evictions"],
        ["../civil-litigation-claims-lawyer-granollers/", "Civil Litigation, Contracts & Claims"],
      ],
      rights: "All rights reserved.",
      design: "Web design:",
      privacy: "Privacy Policy",
      legal: "Legal Notice",
      cookies: "Cookies Policy",
      modalTitle: "Legal Information",
      waText: "Hello, I would like to request an Employment Law consultation at ARS Advocats in Granollers.",
      waAria: "Contact ARS Advocats via WhatsApp",
    },
  },
};

const PILLAR_ICONS = [
  '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>',
  '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>',
  '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 12h-4l-3 9L9 3l-3 9H2"></path></svg>',
  '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="9" y1="9" x2="15" y1="9"></line><line x1="9" y1="13" x2="15" y1="13"></line><line x1="9" y1="17" x2="13" y1="17"></line></svg>',
];

function escapeAttr(str) {
  return String(str).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

function buildJsonLd(p) {
  const homeUrl =
    p.lang === 'ca'
      ? 'https://www.arsadvocats.com/'
      : `https://www.arsadvocats.com/${p.lang}/`;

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
        '@id': `${p.url}#webpage`,
        url: p.url,
        name: p.title,
        description: p.description,
        inLanguage: p.lang,
        isPartOf: { '@id': 'https://www.arsadvocats.com/#website' },
        about: { '@id': `${p.url}#service` },
        breadcrumb: { '@id': `${p.url}#breadcrumb` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${p.url}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: p.breadcrumb.home,
            item: homeUrl,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: p.breadcrumb.current,
            item: p.url,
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
        knowsAbout: ORG_KNOWS_ABOUT[p.lang],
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
        '@id': `${p.url}#service`,
        name: p.breadcrumb.current,
        serviceType: p.breadcrumb.current,
        description: p.description,
        url: p.url,
        provider: { '@id': 'https://www.arsadvocats.com/#organization' },
        areaServed: [
          { '@type': 'City', name: 'Granollers' },
          { '@type': 'AdministrativeArea', name: 'Vallès Oriental' },
          { '@type': 'AdministrativeArea', name: 'Barcelona' },
        ],
      },
      {
        '@type': 'Person',
        '@id': 'https://www.arsadvocats.com/#alex-reus',
        name: 'Àlex Reus',
        jobTitle: p.partner.role,
        identifier: p.lang === 'es' ? 'Colegiado ICAVOR núm. 1820' : p.lang === 'en' ? 'ICAVOR Bar Member No. 1820' : 'Col·legiat ICAVOR núm. 1820',
        image: 'https://www.arsadvocats.com/assets/images/alex.jpg',
        worksFor: { '@id': 'https://www.arsadvocats.com/#organization' },
        alumniOf: [
          { '@type': 'CollegeOrUniversity', name: 'Universitat de Barcelona (UB)' },
          { '@type': 'Organization', name: "Il·lustre Col·legi de l'Advocacia de Barcelona (ICAB)" },
        ],
        knowsLanguage: ['ca', 'es', 'en'],
      },
      {
        '@type': 'FAQPage',
        '@id': `${p.url}#faq`,
        inLanguage: p.lang,
        mainEntity: p.faq.items.map((item) => ({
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

function renderPage(p) {
  const a = p.assetPrefix;
  const h = p.homeHref;
  const ldJson = JSON.stringify(buildJsonLd(p), null, 2)
    .split('\n')
    .map((line) => `  ${line}`)
    .join('\n');

  const activeCls = (code) => (p.lang === code ? 'lang-btn active' : 'lang-btn');

  return `<!DOCTYPE html>
<html lang="${p.lang}">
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
  <link rel="canonical" href="${p.url}">
  <link rel="alternate" hreflang="ca" href="${URLS.ca}">
  <link rel="alternate" hreflang="es" href="${URLS.es}">
  <link rel="alternate" hreflang="en" href="${URLS.en}">
  <link rel="alternate" hreflang="x-default" href="${URLS.ca}">

  <!-- Open Graph / Facebook / WhatsApp -->
  <meta property="og:site_name" content="ARS Advocats i Assessors">
  <meta property="og:title" content="${escapeAttr(p.title)}">
  <meta property="og:description" content="${escapeAttr(p.description)}">
  <meta property="og:url" content="${p.url}">
  <meta property="og:image" content="https://www.arsadvocats.com/assets/images/foto_portada.jpg">
  <meta property="og:image:width" content="1920">
  <meta property="og:image:height" content="1276">
  <meta property="og:image:alt" content="${escapeAttr(p.ogImageAlt)}">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="${p.ogLocale}">
  <meta property="og:locale:alternate" content="${p.ogAlternates[0]}">
  <meta property="og:locale:alternate" content="${p.ogAlternates[1]}">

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
<body data-lang="${p.lang}" data-page="laboral">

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
        <div class="lang-switcher" aria-label="${escapeAttr(p.nav.ariaLang)}">
          <a href="${p.langHrefs.ca}" class="${activeCls('ca')}" data-switch-lang="ca" hreflang="ca">CAT</a>
          <span class="lang-divider" aria-hidden="true">/</span>
          <a href="${p.langHrefs.es}" class="${activeCls('es')}" data-switch-lang="es" hreflang="es">ESP</a>
          <span class="lang-divider" aria-hidden="true">/</span>
          <a href="${p.langHrefs.en}" class="${activeCls('en')}" data-switch-lang="en" hreflang="en">ENG</a>
        </div>
      </div>
    </div>
  </div>

  <!-- Header / Navigation Bar -->
  <header class="header" id="mainHeader">
    <div class="container header-container">
      <a href="${h}" class="brand-link" aria-label="${escapeAttr(p.nav.ariaHome)}">
        <div class="nav-logo-wrap">
          <picture>
            <source type="image/webp" srcset="${a}assets/images/logo.webp">
            <img src="${a}assets/images/logo.png" alt="ARS Advocats i Assessors" class="brand-logo" width="569" height="206" fetchpriority="high" decoding="async">
          </picture>
        </div>
      </a>

      <!-- Desktop Nav -->
      <nav class="desktop-nav" aria-label="${escapeAttr(p.nav.ariaNav)}">
        <a href="${h}#presentacio" class="nav-item">${p.nav.presentation}</a>
        ${renderDesktopDropdown(p.lang, 'laboral', h, p.nav.specialties)}
        <a href="${h}#equip" class="nav-item">${p.nav.team}</a>
        <a href="#preguntes-frequents" class="nav-item">${p.nav.faq}</a>
        <a href="#contacte" class="nav-item">${p.nav.contact}</a>
      </nav>

      <div class="header-actions">
        <a href="#contacte" class="btn btn-primary btn-sm">${p.nav.cta}</a>
        <button type="button" class="mobile-toggle" id="mobileToggle" aria-label="${escapeAttr(p.nav.ariaMenu)}" aria-expanded="false">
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
      <button type="button" class="mobile-menu-close" id="mobileMenuClose" aria-label="${escapeAttr(p.nav.ariaCloseMenu)}">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>
    </div>
    <div class="mobile-menu-inner">
      <nav class="mobile-nav">
        <a href="${h}#presentacio" class="mobile-nav-item">${p.nav.presentation}</a>
        ${renderMobileSubmenu(p.lang, 'laboral', h, p.nav.specialties)}
        <a href="${h}#equip" class="mobile-nav-item">${p.nav.team}</a>
        <a href="#preguntes-frequents" class="mobile-nav-item">${p.nav.faq}</a>
        <a href="#contacte" class="mobile-nav-item">${p.nav.contact}</a>
      </nav>
      <div class="mobile-menu-footer">
        <div class="mobile-contact-info">
          <p><strong>ARS Advocats i Assessors</strong></p>
          <p>Carrer de Barcelona, 7, 1r, 08401 Granollers</p>
          <p><a href="tel:+34938795876">Tel. 938 795 876</a></p>
        </div>
        <div class="mobile-lang">
          <a href="${p.langHrefs.ca}" class="${activeCls('ca')}" data-switch-lang="ca" hreflang="ca">Català</a>
          <a href="${p.langHrefs.es}" class="${activeCls('es')}" data-switch-lang="es" hreflang="es">Castellano</a>
          <a href="${p.langHrefs.en}" class="${activeCls('en')}" data-switch-lang="en" hreflang="en">English</a>
        </div>
        <a href="#contacte" class="btn btn-primary btn-block">${p.nav.cta}</a>
      </div>
    </div>
  </div>

  <main id="pageContent" class="page-content">
    <!-- Breadcrumb Bar -->
    <div class="breadcrumb-bar">
      <div class="container breadcrumb-inner">
        <nav aria-label="${escapeAttr(p.breadcrumb.aria)}">
          <ol class="breadcrumb-list">
            <li><a href="${h}">${p.breadcrumb.home}</a></li>
            <li aria-hidden="true">/</li>
            <li><a href="${h}#especialitats">${p.breadcrumb.specialties}</a></li>
            <li aria-hidden="true">/</li>
            <li class="breadcrumb-current" aria-current="page">${p.breadcrumb.current}</li>
          </ol>
        </nav>
        <a href="${h}#especialitats" class="breadcrumb-back">
          <span aria-hidden="true">&larr;</span>
          <span>${p.breadcrumb.back}</span>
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

    <!-- 4 Core Employment & Social Security Pillars -->
    <section class="section section-specialties" id="serveis-laborals">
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
                ${PILLAR_ICONS[idx]}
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

    <!-- Local Procedural Roadmap (CMAC & Labor Courts of Granollers) -->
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

    <!-- Lead Partner Authority Spotlight (E-E-A-T: Àlex Reus) -->
    <section class="section" id="responsable">
      <div class="container">
        <div class="lead-partner-spotlight reveal">
          <div class="lead-partner-photo-wrap">
            <picture>
              <source type="image/webp" srcset="${a}assets/images/alex-400w.webp 400w, ${a}assets/images/alex-800w.webp 800w, ${a}assets/images/alex.webp 1200w" sizes="(max-width: 768px) 92vw, 320px">
              <img src="${a}assets/images/alex.jpg" alt="${escapeAttr(p.partner.photoAlt)}" class="lead-partner-photo" width="1200" height="1600" loading="lazy" decoding="async">
            </picture>
          </div>
          <div class="lead-partner-content">
            <div class="section-kicker">${p.partner.kicker}</div>
            <h2 class="lead-partner-name">${p.partner.name}</h2>
            <div class="team-bar-number">${p.lang === 'es' ? 'Colegiado ICAVOR núm. 1820' : p.lang === 'en' ? 'ICAVOR Bar Member No. 1820' : 'Col·legiat ICAVOR núm. 1820'}</div>
            <div class="team-role-badge" style="margin-bottom: 14px;">${p.partner.role}</div>
            <div class="lead-partner-bio">
              <p>${p.partner.p1}</p>
              <p>${p.partner.p2}</p>
            </div>
            <div class="honor-badge" style="max-width: fit-content;">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>
              <span>${p.partner.badge}</span>
            </div>
            <div class="lead-partner-actions">
              <a href="#contacte" class="btn btn-gold" data-contact-lawyer="Àlex Reus" data-contact-area="laboral">${p.partner.ctaConsult}</a>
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

    ${renderRelatedSection(p.lang, 'laboral')}

    <!-- Direct Employment Contact Form -->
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
                  <strong>${p.contact.addrLabel}</strong>
                  <p>Carrer de Barcelona, 7, 1r<br>08401 Granollers (Barcelona)</p>
                  <a href="https://maps.google.com/?q=Carrer+de+Barcelona,+7,+08401+Granollers" target="_blank" rel="noopener" class="detail-link">${p.contact.mapLink}</a>
                </div>
              </div>

              <div class="contact-detail-card">
                <div class="detail-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                </div>
                <div>
                  <strong>${p.contact.telLabel}</strong>
                  <p><a href="tel:+34938795876" class="phone-link">938 795 876</a></p>
                  <span class="sub-tel"><a href="https://wa.me/34668556252" target="_blank" rel="noopener">WhatsApp: 668 556 252</a></span>
                </div>
              </div>

              <div class="contact-detail-card">
                <div class="detail-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>
                </div>
                <div>
                  <strong>${p.contact.emailLabel}</strong>
                  <p><a href="mailto:info@arsadvocats.com" class="email-link">info@arsadvocats.com</a></p>
                  <span class="sub-tel">${p.contact.hours}</span>
                </div>
              </div>
            </div>
          </div>

          <div class="contact-form-col reveal delay-1">
            <div class="form-container">
              <h3 class="form-title">${p.contact.formHeading}</h3>
              <p class="form-subtitle">${p.contact.formSub}</p>

              <form id="contactForm" class="styled-form" novalidate action="${a}contact.php" method="POST">
                <div style="position: absolute; left: -9999px; top: -9999px;" aria-hidden="true">
                  <label for="formWebsite">${p.contact.honeypot}</label>
                  <input type="text" id="formWebsite" name="website" tabindex="-1" autocomplete="off">
                </div>

                <div class="form-group">
                  <label for="formName">${p.contact.lblName}</label>
                  <input type="text" id="formName" name="name" required placeholder="${escapeAttr(p.contact.phName)}" autocomplete="name">
                </div>

                <div class="form-row">
                  <div class="form-group">
                    <label for="formEmail">${p.contact.lblEmail}</label>
                    <input type="email" id="formEmail" name="email" inputmode="email" required placeholder="${escapeAttr(p.contact.phEmail)}" autocomplete="email">
                  </div>
                  <div class="form-group">
                    <label for="formPhone">${p.contact.lblPhone}</label>
                    <input type="tel" id="formPhone" name="phone" inputmode="tel" placeholder="${escapeAttr(p.contact.phPhone)}" autocomplete="tel">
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
                    <span class="consent-text">${p.contact.consentHtml}</span>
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
        <a href="https://maps.google.com/?q=Carrer+de+Barcelona,+7,+08401+Granollers" target="_blank" rel="noopener" class="btn btn-sm btn-gold">${p.contact.mapOpen}</a>
      </div>
      <iframe
        title="ARS Advocats Granollers"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2984.730790839064!2d2.285816976646547!3d41.607490082348325!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12a4c7cf99e5e7bb%3A0xe54fb7ea310d7a04!2sCarrer%20de%20Barcelona%2C%207%2C%2008401%20Granollers%2C%20Barcelona!5e0!3m2!1s${p.mapLang}!2ses!4v1700000000000!5m2!1s${p.mapLang}!2ses"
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
            <a href="${h}" class="footer-logo-link" aria-label="${escapeAttr(p.nav.ariaHome)}">
              <div class="footer-logo-wrap">
                <picture>
                  <source type="image/webp" srcset="${a}assets/images/logo.webp">
                  <img src="${a}assets/images/logo.png" alt="ARS Advocats" class="footer-logo" width="569" height="206" loading="lazy" decoding="async">
                </picture>
              </div>
            </a>
            <p class="footer-bio">${p.footer.bio}</p>
            <div class="footer-badges">
              <span class="f-badge">ICAVOR</span>
              <span class="f-badge">ICAB</span>
              <span class="f-badge">UPF</span>
              <span class="f-badge">UB</span>
              <span class="f-badge">UAB</span>
            </div>
          </div>

          <div class="footer-links-col">
            <h4>${p.footer.linksTitle}</h4>
            <ul>
              <li><a href="${h}#presentacio">${p.nav.presentation}</a></li>
              <li><a href="${h}#especialitats">${p.nav.specialties}</a></li>
              <li><a href="${h}#equip">${p.nav.team}</a></li>
              <li><a href="#preguntes-frequents">${p.nav.faq}</a></li>
              <li><a href="#contacte">${p.nav.contact}</a></li>
            </ul>
          </div>

          <div class="footer-links-col">
            <h4>${p.footer.specTitle}</h4>
            <ul>
              ${getFooterSpecs(p.lang, 'laboral')
                .map(([href, label]) => `<li><a href="${href}">${label}</a></li>`)
                .join('\n              ')}
            </ul>
          </div>

          <div class="footer-links-col">
            <h4>${p.footer.contactTitle}</h4>
            <p class="f-info-line">Carrer de Barcelona, 7, 1r<br>08401 Granollers (Barcelona)</p>
            <p class="f-info-line"><a href="tel:+34938795876">Tel. 938 795 876</a></p>
            <p class="f-info-line"><a href="https://wa.me/34668556252" target="_blank" rel="noopener">WhatsApp: 668 556 252</a></p>
            <p class="f-info-line"><a href="mailto:info@arsadvocats.com">info@arsadvocats.com</a></p>
          </div>
        </div>

        <div class="footer-bottom">
          <div class="footer-copy">
            &copy; <span id="year"></span> ARS Advocats i Assessors. <span>${p.footer.rights}</span>
            <span class="footer-credit-sep">·</span>
            <span class="footer-credit"><span>${p.footer.design}</span> <a href="https://dga-creative.netlify.app/" target="_blank" rel="noopener" class="footer-credit-link">dgaCreative</a></span>
          </div>
          <div class="footer-legal-links">
            <a href="#" id="openPrivacyModal">${p.footer.privacy}</a>
            <span class="sep">·</span>
            <a href="#" id="openLegalModal">${p.footer.legal}</a>
            <span class="sep">·</span>
            <a href="#" id="openCookiesModal">${p.footer.cookies}</a>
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
        <h3 id="modalTitle">${p.footer.modalTitle}</h3>
        <button type="button" class="modal-close" id="modalClose" aria-label="${escapeAttr(p.nav.ariaCloseMenu)}">&times;</button>
      </div>
      <div class="modal-body" id="modalBody"></div>
    </div>
  </div>

  <!-- WhatsApp Floating Quick Button -->
  <a href="https://wa.me/34668556252?text=${encodeURIComponent(p.footer.waText)}" target="_blank" rel="noopener" class="whatsapp-float" aria-label="${escapeAttr(p.footer.waAria)}">
    <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
  </a>

  <!-- Main JavaScript Files -->
  <script src="${a}app.js?v=${appJsVer}" defer></script>
  <script src="${a}chatbot.js?v=${chatbotJsVer}" defer></script>
</body>
</html>
`;
}

for (const code of ['ca', 'es', 'en']) {
  const page = PAGES[code];
  const html = renderPage(page);
  const outFile = path.join(rootDir, page.outRel);
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, html, 'utf8');
  console.log(`Generated ${page.outRel} (${html.length} bytes)`);
}
