/**
 * ARS ADVOCATS I ASSESSORS - Interactive Application Script
 * Features:
 * - Instant Bilingual Engine (Català / Castellà) with LocalStorage persistence
 * - Specialty Category Filter pills
 * - Scroll Reveal with IntersectionObserver
 * - Mobile Navigation Drawer
 * - Legal & Privacy Modals
 * - Contact Form validation & interactive feedback
 */

const translations = {
  ca: {
    top_address: "Carrer de Barcelona, 7, 1r, Granollers",
    nav_presentation: "Presentació",
    nav_specialties: "Especialitats",
    nav_team: "L'Equip",
    nav_values: "Filosofia",
    nav_contact: "Contacte",
    nav_cta: "Demana Cita",
    hero_badge: "Despatx d'advocats a Granollers",
    hero_title_1: "Rigor, compromís",
    hero_title_2: "i excel·lència jurídica",
    hero_title_3: "al centre de Granollers.",
    hero_desc: "ARS Advocats i Assessors és un despatx modern, jove i àgil integrat per advocats de primer nivell. Aportem solucions pràctiques, sentit comú i una visió estratègica global per protegir els interessos de particulars i empreses.",
    hero_cta_consult: "Demana Primera Consulta",
    hero_cta_specialties: "Descobreix les àrees",
    hero_btn_explore: "Descobreix les àrees",
    stat_areas: "Àrees d'especialització",
    stat_experience: "Anys d'experiència",
    stat_cases: "Assumptes gestionats",
    stat_board: "Lletrats Col·legiats a l'ICAVOR i ICAB",
    stat_dedication: "Compromís ètic i atenció personalitzada",
    float_title: "Ubicació Estratègica",
    float_sub: "Carrer de Barcelona, 7, 1r · Granollers",
    float_desc: "Atenció directa amb el soci responsable del teu cas.",
    badge_firm: "Despatx d'Advocats Integral",
    badge_bw_to_color: "Clica per veure en color",
    badge_color_to_bw: "Color actiu · Clica per B/N",
    pres_kicker: "PRESENTACIÓ INSTITUCIONAL",
    pres_title_1: "Un despatx jove,",
    pres_title_2: "modern, àgil i compromès.",
    pres_p1: "<strong>ARS Advocats i Assessors</strong> som un despatx d’advocats i d’assessorament legal integral, situat al centre històric i comercial de Granollers.",
    pres_p2: "A ARS Advocats i Assessors som un despatx jove, àgil i proper, format per advocats amb àmplia experiència en totes les àrees d’especialització a què ens dediquem, amb una visió global que prioritza el <strong>servei</strong>, el <strong>rigor</strong>, la <strong>qualitat</strong> i el <strong>compromís ferm</strong> amb el client.",
    pres_p3: "Treballem amb passió i apostem constantment per la millora i la innovació. Creiem fermament en el sentit comú i en l’aplicació de solucions pràctiques i creatives que resolguin amb eficàcia els problemes i inquietuds legals, fent nostres els seus reptes.",
    pres_quote: "Per garantir un assessorament eficaç i de qualitat, considerem imprescindible conèixer en profunditat els nostres clients, així com els seus negocis i circumstàncies particulars.",
    pres_motto: "L'objectiu principal d'ARS es resumeix en una paraula: QUALITAT.",
    feat_1_title: "Sentit comú i creativitat",
    feat_1_desc: "Evitem solucions estàndard; dissenyem estratègies a mida per a cada conflicte.",
    feat_2_title: "Tracte directe amb els socis",
    feat_2_desc: "Comunicació transparent, immediata i sense intermediaris innecessaris.",
    spec_kicker: "ÀREES D'ESPECIALITZACIÓ",
    spec_title: "Servei integral en dret privat i públic",
    spec_subtitle: "Ens dediquem a atendre i resoldre de forma eficaç, coherent i ètica qualsevol conflicte o necessitat legal que plantegin particulars, famílies i societats mercantils.",
    filter_all: "Totes les àrees",
    filter_civil: "Civil i Família",
    filter_business: "Mercantil i Empresa",
    filter_criminal: "Penal",
    filter_labor: "Laboral i Seguretat Social",
    opt_acc: "Accidents de Trànsit",
    filter_property: "Immobiliari i Financer",
    sp_1_title: "Dret Matrimonial i de Família",
    sp_1_desc: "Processos de separació i divorci (de mutu acord o contenciosos), redacció de convenis reguladors, guarda i custòdia, règim de visites, parelles estables, pensió d'aliments i modificació de mesures judicials.",
    sp_2_title: "Successions, Testaments i Herències",
    sp_2_desc: "Planificació successòria patrimonial, heretaments, pactes successoris, codicils, tramitació i acceptació d'herències davant notari, declaracions d'hereus, reclamació de la legítima catalana i impugnació de testaments.",
    sp_3_title: "Desnonaments i Arrendaments",
    sp_3_desc: "Recuperació de la possessió d'immobles per impagament de rendes, finalització del contracte o venciment del termini. Redacció de contractes d'arrendament d'habitatge i local de negoci.",
    sp_4_title: "Obligacions i Contractes",
    sp_4_desc: "Redacció, interpretació i negociació de contractes civils i mercantils. Resolució per incompliment, reclamació de vicis ocults i indemnització de danys i perjudicis.",
    sp_5_title: "Reclamacions de Quantitat",
    sp_5_desc: "Reclamació extrajudicial i judicial d'impagats i deutes pendents. Procediments monitoris, ordinaris, judicis verbals, execució de sentències i embargaments.",
    sp_6_title: "Comunitats de Propietaris",
    sp_6_desc: "Assessorament en Propietat Horitzontal, impugnació d'acords comunitaris nuls o perjudicials, reclamació de deutes a propietaris morosos i responsabilitat per defectes constructius.",
    sp_7_title: "Dret Bancari i Clàusules Abusives",
    sp_7_desc: "Defensa davant abusos bancaris: clàusules sòl, despeses de formalització d'hipoteca, comissions abusives, targetes revolving i execucions hipotecàries.",
    sp_8_title: "Dret Penal i Defensa Judicial",
    sp_8_desc: "Assistència urgent al detingut a comissaria i al jutjat de guàrdia. Defensa i acusació particular en procediments per delictes lleus, menys greus i greus.",
    sp_9_title: "Violència Masclista i de Gènere",
    sp_9_desc: "Atenció especialitzada, urgent i sensible. Sol·licitud d'ordres de protecció i d'allunyament, mesures cautelars personals i patrimonials, i acompanyament en tot el procés penal.",
    sp_10_title: "Dret Econòmic i Compliance",
    sp_10_desc: "Prevenció de delictes corporatius (Corporate Compliance), responsabilitat penal de la persona jurídica, estafes, apropiacions indegudes i delictes societaris.",
    sp_11_title: "Accidents de Trànsit",
    sp_11_desc: "Defensa dels drets de les víctimes d'accidents de circulació. Valoració del dany segons el barem mèdic legal i reclamació de la indemnització corresponent per danys materials, lesions i seqüeles.",
    sp_12_title: "Dret Laboral i Seguretat Social",
    sp_12_desc: "Acomiadaments disciplinaris i objectius, reclamació de salaris, sancions laborals, expedients de regulació d'ocupació (ERO i ERTO) i conciliació prèvia (CMAC).",
    sp_13_title: "Incapacitats Laborals i Invalidesa",
    sp_13_desc: "Tramitació i reclamació judicial de prestacions per incapacitat laboral permanent (parcial, total, absoluta i gran invalidesa). Impugnació de les altes mèdiques de l'INSS i de les mútues.",
    sp_14_title: "Assessorament a Societats Mercantils",
    sp_14_desc: "Constitució de societats, pactes de socis, acords de confidencialitat, fusions i adquisicions, ampliacions de capital, secretaria del consell d'administració (actes i certificacions) i resolució de conflictes entre socis.",
    sp_15_title: "Concursos i Llei de Segona Oportunitat",
    sp_15_desc: "Reestructuració de deutes i insolvències per a pimes i autònoms. Aplicació de la Llei de la Segona Oportunitat per a l'exoneració del passiu insatisfet (cancel·lació de deutes).",
    spec_cta_lead: "Necessites assessorament en una altra matèria o tens dubtes sobre la viabilitat del teu cas?",
    spec_cta_btn: "Consulta'ns sense compromís",
    team_kicker: "PROFESSIONALS DE PRIMER NIVELL",
    team_title: "L'Equip d'ARS Advocats",
    team_subtitle: "Un equip cohesionat, compromès i accessible, amb una sòlida formació acadèmica i presència activa a les institucions col·legials (ICAVOR i ICAB).",
    team_group_tag: "ARS ADVOCATS I ASSESSORS",
    team_group_title: "Compromís col·lectiu, proximitat i rigor jurídic",
    team_group_desc: "Els professionals que formem ARS Advocats combinem la passió pel dret amb una atenció personalitzada i propera per a la millor defensa dels teus interessos.",
    team_role_partner: "Soci Director",
    team_role_collab: "Advocada Col·laboradora",
    team_role_assist: "Assistent legal · Dret Penal",
    roger_bar: "Col·legiat ICAVOR núm. 1821",
    roger_bio_1: "Llicenciat en Dret per la <strong>Universitat de Barcelona (UB)</strong>, amb Màster en Advocacia per l’<strong>Il·lustre Col·legi d’Advocats de Barcelona (ICAB)</strong>.",
    roger_bio_2: "Dirigeix els departaments de <strong>Dret Civil</strong>, <strong>Dret de Família</strong> i <strong>Dret Penal</strong>.",
    roger_bio_3: "Diputat de la Junta de Govern de l'<strong>Il·lustre Col·legi d'Advocats de Granollers (ICAVOR)</strong>.",
    roger_honor: "Especialista en Litigació Civil, Família i Penal",
    team_btn_contact: "Contactar",
    team_btn_contact_roger: "Contacta amb Roger",
    team_btn_contact_alex: "Contacta amb Àlex",
    team_btn_contact_anna: "Contacta amb Anna",
    team_btn_contact_dana: "Contacta amb Dana",
    alex_bar: "Col·legiat ICAVOR núm. 1820",
    alex_bio_1: "Llicenciat en Dret per la <strong>Universitat de Barcelona (UB)</strong>, amb Màster en Pràctica Jurídica per l’<strong>Il·lustre Col·legi d’Advocats de Barcelona (ICAB)</strong>.",
    alex_bio_2: "Combina la direcció dels Departaments de <strong>Dret Mercantil i Societari</strong> amb el de <strong>Dret Laboral i Seguretat Social</strong>.",
    alex_honor: "Especialista en Assessorament Empresarial & Conflictes Laborals",
    anna_bar: "Col·legiada ICAVOR núm. 2004",
    anna_bio_1: "Llicenciada en Dret per la <strong>Universitat Autònoma de Barcelona (UAB)</strong>. Ha completat la seva formació amb el Postgrau de Pràctica Jurídica en <strong>Dret Civil i Penal</strong>.",
    anna_bio_2: "Especialista també en dret immobiliari, amb una sòlida formació jurídica en aquesta matèria.",
    anna_honor: "Especialista en Dret Immobiliari, Civil i Penal",
    dana_role: "Assistent legal · Dret Penal",
    dana_bio_1: "Graduada en Dret i amb el Màster d’Accés a l’Advocacia per la <strong>UPF Barcelona School of Management</strong>.",
    dana_bio_2: "La seva formació és especialitzada en l’àmbit del <strong>Dret Penal i el Dret Processal</strong>. Actualment, cursa el Màster en Dret Penal i Ciències Penals de la <strong>Universitat de Barcelona</strong> i la <strong>Universitat Pompeu Fabra</strong>.",
    dana_bio_3: "Assistent legal del Departament de Dret Penal, col·labora en l’estudi, la preparació i la tramitació dels assumptes d’aquesta especialitat.",
    dana_honor: "Especialització en Dret Penal i Ciències Penals (UB / UPF)",
    reviews_kicker: "CONFIANÇA AVALADA A GOOGLE",
    reviews_title: "Què diuen els nostres clients",
    reviews_subtitle: "Ressenyes reals i verificades a la nostra fitxa oficial de Google Business Profile a Granollers.",
    reviews_count: "Basat en 50 ressenyes verificades a Google",
    reviews_cta: "Veure ressenyes a Google →",
    review_1_date: "Fa 7 mesos · Google",
    review_2_date: "Fa 8 mesos · Google",
    review_3_date: "Fa 9 mesos · Google",
    review_4_date: "Fa 11 mesos · Google",
    reviews_more_btn: "Veure altres ressenyes ↻",
    values_kicker: "ELS NOSTRES PRINCIPIS",
    values_title: "Els Valors que Vertebren el Nostre Despatx",
    values_subtitle: "El nostre compromís professional es basa en una conducta deontològica estricta i en la màxima dedicació a cada expedient.",
    val_1_t: "Professionalitat",
    val_1_d: "Rigorositat tècnica constant, actualització jurídica permanent i màxim nivell d'exigència processal.",
    val_2_t: "Honestitat i Prudència",
    val_2_d: "Avaluació realista de les probabilitats d'èxit de cada assumpte sense crear falses expectatives.",
    val_3_t: "Confiança Mútua",
    val_3_d: "Construïm relacions duradores basades en la lleialtat, el secret professional i la comunicació fluida.",
    val_4_t: "Creativitat i Sentit Comú",
    val_4_d: "Solucions pràctiques i innovadores davant problemes complexos, i prioritzem sempre la via més eficient per al client.",
    contact_kicker: "CONTACTE DIRECTE",
    contact_title_1: "Parlem del",
    contact_title_2: "teu cas legal.",
    contact_lead: "Visita'ns al nostre despatx al centre de Granollers o concerta una reunió presencial o telemàtica. Estarem encantats d'estudiar la teva situació amb total confidencialitat.",
    contact_addr_label: "Adreça",
    contact_map_link: "Veure mapa a Google Maps →",
    contact_tel_label: "Telèfon d'atenció",
    contact_email_label: "Correu Electrònic",
    contact_hours: "De dilluns a divendres, de 9.00 a 14.00 h i de 16.00 a 19.30 h",
    social_title: "Segueix-nos a xarxes socials:",
    form_heading: "Sol·licitar Cita o Consulta Legal",
    form_sub: "Omple el formulari i et respondrem en menys de 24 hores laborables.",
    form_lbl_name: "Nom complet *",
    form_lbl_email: "Correu electrònic *",
    form_lbl_phone: "Telèfon de contacte",
    form_lbl_area: "Àrea o assumpte de la consulta",
    opt_select: "-- Selecciona una especialitat --",
    opt_fam: "Dret Matrimonial i de Família",
    opt_her: "Successions, Testaments i Herències",
    opt_imm: "Desnonaments i Arrendaments",
    opt_con_civ: "Obligacions i Contractes",
    opt_qua: "Reclamacions de Quantitat",
    opt_com: "Comunitats de Propietaris",
    opt_ban: "Dret Bancari i Clàusules Abusives",
    opt_pen: "Dret Penal i Defensa Judicial",
    opt_vio: "Violència Masclista i de Gènere",
    opt_comp: "Dret Econòmic i Compliance",
    opt_acc: "Accidents de Trànsit",
    opt_lab: "Dret Laboral i Seguretat Social",
    opt_inc: "Incapacitats Laborals i Invalidesa",
    opt_mer: "Assessorament a Societats Mercantils",
    opt_con: "Concursos i Llei de Segona Oportunitat",
    opt_oth: "Altres assumptes jurídics",
    form_lbl_msg: "Missatge o breu explicació del cas *",
    form_ph_name: "El teu nom o el de la teva empresa",
    form_ph_email: "exemple@correu.com",
    form_ph_phone: "600 000 000",
    form_ph_msg: "Explica'ns breument els fets o qüestió legal que vols resoldre...",
    form_consent: "He llegit i accepto la <a href=\"#\" id=\"consentPrivacyLink\" class=\"legal-inline-link\">política de privacitat</a> i el tractament de les meves dades exclusivament per gestionar aquesta consulta jurídica.",
    form_btn_submit: "Envia la consulta",
    map_open: "Obrir a Google Maps",
    footer_bio: "Firma d'advocats i d'assessorament legal integral al centre de Granollers. Compromís amb el rigor, l'ètica i la qualitat jurídica al servei dels nostres clients.",
    f_links_title: "Navegació",
    f_spec_title: "Especialitats",
    f_contact_title: "Contacte",
    f_rights: "Tots els drets reservats.",
    f_web_design: "Disseny web:",
    f_privacy: "Política de Privacitat",
    f_legal: "Avís Legal",
    f_cookies: "Cookies",
    sp_1_t1: "Divorcis", sp_1_t2: "Custòdia", sp_1_t3: "Pensions",
    sp_2_t1: "Herències", sp_2_t2: "Testaments", sp_2_t3: "Legítima",
    sp_3_t1: "Desnonaments", sp_3_t2: "Lloguers", sp_3_t3: "Recuperació",
    sp_4_t1: "Contractació", sp_4_t2: "Incompliments", sp_4_t3: "Vicis ocults",
    sp_5_t1: "Impagats", sp_5_t2: "Monitoris", sp_5_t3: "Embargaments",
    sp_6_t1: "Propietat Horitzontal", sp_6_t2: "Impugnació d'acords", sp_6_t3: "Defectes constructius",
    sp_7_t1: "Clàusula Sòl", sp_7_t2: "Revolving", sp_7_t3: "Hipoteques",
    sp_8_t1: "Assistència al detingut", sp_8_t2: "Judicis Penals", sp_8_t3: "Recursos",
    sp_9_t1: "Protecció", sp_9_t2: "Allunyament", sp_9_t3: "Ordre de protecció",
    sp_10_t1: "Compliance", sp_10_t2: "Delictes Societaris", sp_10_t3: "Prevenció",
    sp_11_t1: "Indemnitzacions", sp_11_t2: "Asseguradores", sp_11_t3: "Seqüeles",
    sp_12_t1: "Acomiadaments", sp_12_t2: "Salaris", sp_12_t3: "CMAC",
    sp_13_t1: "Incapacitat Permanent", sp_13_t2: "INSS", sp_13_t3: "Impugnacions",
    sp_14_t1: "Pactes de Socis", sp_14_t2: "Fusions", sp_14_t3: "Societari",
    sp_15_t1: "Segona Oportunitat", sp_15_t2: "Concursos", sp_15_t3: "Exoneració de deutes",
    spec_labor_more: "Veure especialitat",
    sp_1_cta: "Advocats de família i divorcis",
    sp_2_cta: "Advocats d'herències i testaments",
    sp_3_cta: "Advocats de desnonaments i lloguers",
    sp_4_cta: "Advocats de contractes civils",
    sp_5_cta: "Reclamacions de quantitat i monitoris",
    sp_6_cta: "Advocats comunitats de propietaris",
    sp_7_cta: "Advocats dret bancari i revolving",
    sp_8_cta: "Advocats penalistes i defensa 24h",
    sp_9_cta: "Advocats violència de gènere",
    sp_10_cta: "Advocats compliance i dret econòmic",
    sp_11_cta: "Advocats accidents de trànsit",
    sp_12_cta: "Advocats laboralistes i acomiadaments",
    sp_13_cta: "Advocats incapacitats laborals INSS",
    sp_14_cta: "Advocats mercantils i societaris",
    sp_15_cta: "Advocats Llei Segona Oportunitat",
    nav_spec_familia: "Dret Matrimonial i de Família",
    nav_spec_herencies: "Successions, Testaments i Herències",
    nav_spec_laboral: "Dret Laboral i Seguretat Social",
    nav_spec_penal: "Dret Penal i Defensa Judicial",
    nav_spec_immobiliari: "Dret Immobiliari i Desnonaments",
    nav_spec_mercantil: "Dret Mercantil i Societari",
    nav_spec_segona: "Llei de la Segona Oportunitat",
    nav_spec_civil: "Dret Civil, Contractes i Impagats",
    nav_spec_bancari: "Dret Bancari i Hipoteques",
    nav_spec_accidents: "Accidents de Trànsit",
    nav_spec_all: "Totes les especialitats"
  },
  es: {
    top_address: "Carrer de Barcelona, 7, 1º, Granollers",
    nav_presentation: "Presentación",
    nav_specialties: "Especialidades",
    nav_team: "El Equipo",
    nav_values: "Filosofía",
    nav_contact: "Contacto",
    nav_cta: "Pedir Cita",
    hero_badge: "Despacho de abogados en Granollers",
    hero_title_1: "Rigor, compromiso",
    hero_title_2: "y excelencia jurídica",
    hero_title_3: "en el centro de Granollers.",
    hero_desc: "ARS Advocats i Assessors es un despacho moderno, joven y ágil integrado por abogados de primer nivel. Aportamos soluciones prácticas, sentido común y una visión estratégica global para proteger los intereses de particulares y empresas.",
    hero_cta_consult: "Solicita Primera Consulta",
    hero_cta_specialties: "Descubre las áreas",
    hero_btn_explore: "Descubre las áreas",
    stat_areas: "Áreas de especialización",
    stat_experience: "Años de experiencia",
    stat_cases: "Asuntos gestionados",
    stat_board: "Letrados Colegiados en el ICAVOR e ICAB",
    stat_dedication: "Compromiso ético y atención personalizada",
    float_title: "Ubicación Estratégica",
    float_sub: "Carrer de Barcelona, 7, 1º · Granollers",
    float_desc: "Atención directa con el socio responsable de tu caso.",
    badge_firm: "Despacho de Abogados Integral",
    badge_bw_to_color: "Clica para ver en color",
    badge_color_to_bw: "Color activo · Clica para B/N",
    pres_kicker: "PRESENTACIÓN INSTITUCIONAL",
    pres_title_1: "Un despacho joven,",
    pres_title_2: "moderno, ágil y comprometido.",
    pres_p1: "<strong>ARS Advocats i Assessors</strong> somos un despacho de abogados y de asesoramiento legal integral, situado en el centro histórico y comercial de Granollers.",
    pres_p2: "En ARS Advocats i Assessors somos un despacho joven, ágil y cercano, integrado por profesionales con amplia experiencia en todas las áreas de especialización a las que nos dedicamos, con una visión global que prioriza el <strong>servicio</strong>, el <strong>rigor</strong>, la <strong>calidad</strong> y el <strong>compromiso firme</strong> con el cliente.",
    pres_p3: "Trabajamos con pasión y apostamos constantemente por la mejora y la innovación. Creemos firmemente en el sentido común y en la aplicación de soluciones prácticas y creativas que resuelvan eficazmente los problemas e inquietudes legales, haciendo nuestros sus retos.",
    pres_quote: "Para garantizar un asesoramiento eficaz y de calidad, consideramos imprescindible conocer en profundidad a nuestros clientes, así como sus negocios y circunstancias particulares.",
    pres_motto: "El objetivo principal de ARS se resume en una palabra: CALIDAD.",
    feat_1_title: "Sentido común y creatividad",
    feat_1_desc: "Evitamos soluciones estándar; diseñamos estrategias a medida para cada conflicto.",
    feat_2_title: "Trato directo con los socios",
    feat_2_desc: "Comunicación transparente, inmediata y sin intermediarios innecesarios.",
    spec_kicker: "ÁREAS DE ESPECIALIZACIÓN",
    spec_title: "Servicio integral en derecho privado y público",
    spec_subtitle: "Nos dedicamos a atender y resolver de forma eficaz, coherente y ética cualquier conflicto o necesidad legal que planteen particulares, familias y sociedades mercantiles.",
    filter_all: "Todas las áreas",
    filter_civil: "Civil y Familia",
    filter_business: "Mercantil y Empresa",
    filter_criminal: "Penal",
    filter_labor: "Laboral y Seguridad Social",
    opt_acc: "Accidentes de Tráfico",
    filter_property: "Inmobiliario y Financiero",
    sp_1_title: "Derecho Matrimonial y de Familia",
    sp_1_desc: "Procesos de separación y divorcio (de mutuo acuerdo o contenciosos), redacción de convenios reguladores, guardia y custodia, régimen de visitas, parejas de hecho, pensión de alimentos y modificación de medidas judiciales.",
    sp_2_title: "Sucesiones, Testamentos y Herencias",
    sp_2_desc: "Planificación sucesoria patrimonial, pactos sucesorios, tramitación y aceptación de herencias ante notario, declaraciones de herederos, reclamación de legítima e impugnación de testamentos.",
    sp_3_title: "Desahucios y Arrendamientos",
    sp_3_desc: "Recuperación de la posesión de inmuebles por impago de rentas, finalización de contrato o vencimiento de plazo. Redacción de contratos de arrendamiento de vivienda y local comercial.",
    sp_4_title: "Obligaciones y Contratos",
    sp_4_desc: "Redacción, interpretación y negociación de contratos civiles y mercantiles. Resolución por incumplimiento, reclamación de vicios ocultos e indemnización de daños y perjuicios.",
    sp_5_title: "Reclamaciones de Cantidad",
    sp_5_desc: "Reclamación extrajudicial y judicial de impagos y deudas pendientes. Procedimientos monitorios, ordinarios, juicios verbales, ejecución de sentencias y embargos.",
    sp_6_title: "Comunidades de Propietarios",
    sp_6_desc: "Asesoramiento en Propiedad Horizontal, impugnación de acuerdos comunitarios nulos o lesivos, reclamación de deudas a propietarios morosos y responsabilidad por defectos constructivos.",
    sp_7_title: "Derecho Bancario y Cláusulas Abusivas",
    sp_7_desc: "Defensa frente a abusos bancarios: cláusula suelo, gastos de formalización de hipoteca, comisiones indebidas, tarjetas revolving y ejecuciones hipotecarias.",
    sp_8_title: "Derecho Penal y Defensa Judicial",
    sp_8_desc: "Asistencia urgente al detenido en comisaría y juzgado de guardia. Defensa y acusación particular en procedimientos por delitos leves, menos graves y graves.",
    sp_9_title: "Violencia Machista y de Género",
    sp_9_desc: "Atención especializada, urgente y sensible. Solicitud de órdenes de protección y alejamiento, medidas cautelares personales y patrimoniales, y acompañamiento integral.",
    sp_10_title: "Derecho Económico y Compliance",
    sp_10_desc: "Prevención de delitos corporativos (Corporate Compliance), responsabilidad penal de la persona jurídica, estafas, apropiaciones indebidas y delitos societarios.",
    sp_11_title: "Accidentes de Tráfico",
    sp_11_desc: "Defensa de los derechos de las víctimas de accidentes de tráfico. Valoración del daño según el baremo médico legal y reclamación de la indemnización correspondiente por daños materiales, lesiones y secuelas.",
    sp_12_title: "Derecho Laboral y Seguridad Social",
    sp_12_desc: "Despidos disciplinarios y objetivos, reclamación de salarios, sanciones laborales, expedientes de regulación de empleo (ERE y ERTE) y conciliación previa (CMAC).",
    sp_13_title: "Incapacidades Laborales e Invalidez",
    sp_13_desc: "Tramitación y reclamación judicial de prestaciones por incapacidad laboral permanente (parcial, total, absoluta y gran invalidez). Impugnación de altas médicas del INSS y mutuas.",
    sp_14_title: "Asesoramiento a Sociedades Mercantiles",
    sp_14_desc: "Constitución de sociedades, pactos de socios, acuerdos de confidencialidad, fusiones y adquisiciones, ampliaciones de capital, secretaría del consejo de administración (actas y certificaciones) y resolución de conflictos entre socios.",
    sp_15_title: "Concursos y Ley de Segunda Oportunidad",
    sp_15_desc: "Reestructuración de deudas e insolvencias para pymes y autónomos. Aplicación de la Ley de la Segunda Oportunidad para la exoneración del pasivo insatisfecho (cancelación de deudas).",
    spec_cta_lead: "¿Necesitas asesoramiento en otra materia o tienes dudas sobre la viabilidad de tu caso?",
    spec_cta_btn: "Consúltanos sin compromiso",
    team_kicker: "PROFESIONALES DE PRIMER NIVEL",
    team_title: "El Equipo de ARS Advocats",
    team_subtitle: "Un equipo cohesionado, comprometido y accesible, con una sólida formación académica y presencia activa en las instituciones colegiales (ICAVOR e ICAB).",
    team_group_tag: "ARS ADVOCATS I ASSESSORS",
    team_group_title: "Compromiso colectivo, proximidad y rigor jurídico",
    team_group_desc: "Los profesionales que formamos ARS Advocats combinamos la pasión por el derecho con una atención personalizada y cercana para la mejor defensa de tus intereses.",
    team_role_partner: "Socio Director",
    team_role_collab: "Abogada Colaboradora",
    team_role_assist: "Asistente legal · Derecho Penal",
    roger_bar: "Colegiado ICAVOR núm. 1821",
    roger_bio_1: "Licenciado en Derecho por la <strong>Universitat de Barcelona (UB)</strong>, con Máster en Abogacía por el <strong>Ilustre Colegio de Abogados de Barcelona (ICAB)</strong>.",
    roger_bio_2: "Dirige los departamentos de <strong>Derecho Civil</strong>, <strong>Derecho de Familia</strong> y <strong>Derecho Penal</strong>.",
    roger_bio_3: "Diputado de la Junta de Gobierno del <strong>Ilustre Colegio de Abogados de Granollers (ICAVOR)</strong>.",
    roger_honor: "Especialista en Litigación Civil, Familia y Penal",
    team_btn_contact: "Contactar",
    team_btn_contact_roger: "Contacta con Roger",
    team_btn_contact_alex: "Contacta con Àlex",
    team_btn_contact_anna: "Contacta con Anna",
    team_btn_contact_dana: "Contacta con Dana",
    alex_bar: "Colegiado ICAVOR núm. 1820",
    alex_bio_1: "Licenciado en Derecho por la <strong>Universitat de Barcelona (UB)</strong>, con Máster en Práctica Jurídica por el <strong>Ilustre Colegio de Abogados de Barcelona (ICAB)</strong>.",
    alex_bio_2: "Combina la dirección de los Departamentos de <strong>Derecho Mercantil y Societario</strong> con el de <strong>Derecho Laboral y Seguridad Social</strong>.",
    alex_honor: "Especialista en Asesoramiento Empresarial & Conflictos Laborales",
    anna_bar: "Colegiada ICAVOR núm. 2004",
    anna_bio_1: "Licenciada en Derecho por la <strong>Universitat Autònoma de Barcelona (UAB)</strong>. Ha completado su formación con el Posgrado de Práctica Jurídica en <strong>Derecho Civil y Penal</strong>.",
    anna_bio_2: "Especialista también en derecho inmobiliario, con una sólida formación jurídica en esta materia.",
    anna_honor: "Especialista en Derecho Inmobiliario, Civil y Penal",
    dana_role: "Asistente legal · Derecho Penal",
    dana_bio_1: "Graduada en Derecho y con el Máster de Acceso a la Abogacía por la <strong>UPF Barcelona School of Management</strong>.",
    dana_bio_2: "Su formación es especializada en el ámbito del <strong>Derecho Penal y el Derecho Procesal</strong>. Actualmente, cursa el Máster en Derecho Penal y Ciencias Penales de la <strong>Universidad de Barcelona</strong> y la <strong>Universidad Pompeu Fabra</strong>.",
    dana_bio_3: "Asistente legal del Departamento de Derecho Penal, colabora en el estudio, preparación y tramitación de los asuntos de esta especialidad.",
    dana_honor: "Especialización en Derecho Penal y Ciencias Penales (UB / UPF)",
    reviews_kicker: "CONFIANZA AVALADA EN GOOGLE",
    reviews_title: "Qué dicen nuestros clientes",
    reviews_subtitle: "Reseñas reales y verificadas en nuestra ficha oficial de Google Business Profile en Granollers.",
    reviews_count: "Basado en 50 reseñas verificadas en Google",
    reviews_cta: "Ver reseñas en Google →",
    review_1_date: "Hace 7 meses · Google",
    review_2_date: "Hace 8 meses · Google",
    review_3_date: "Hace 9 meses · Google",
    review_4_date: "Hace 11 meses · Google",
    reviews_more_btn: "Ver otras reseñas ↻",
    values_kicker: "NUESTROS PRINCIPIOS",
    values_title: "Los Valores que Vertebran Nuestro Despacho",
    values_subtitle: "Nuestro compromiso profesional se basa en una conducta deontológica estricta y en la máxima dedicación a cada expediente.",
    val_1_t: "Profesionalidad",
    val_1_d: "Rigurosidad técnica constante, actualización jurídica permanente y máximo nivel de exigencia procesal.",
    val_2_t: "Honestidad y Prudencia",
    val_2_d: "Evaluación realista de las probabilidades de éxito de cada asunto sin crear falsas expectativas.",
    val_3_t: "Confianza Mutua",
    val_3_d: "Construimos relaciones duraderas basadas en la lealtad, el secreto profesional y la comunicación fluida.",
    val_4_t: "Creatividad y Sentido Común",
    val_4_d: "Soluciones prácticas e innovadoras ante problemas complejos, y priorizamos siempre la vía más eficiente para el cliente.",
    contact_kicker: "CONTACTO DIRECTO",
    contact_title_1: "Hablemos de",
    contact_title_2: "tu caso legal.",
    contact_lead: "Visítanos en nuestro despacho en el centro de Granollers o concierta una reunión presencial o telemática. Estaremos encantados de estudiar tu situación con total confidencialidad.",
    contact_addr_label: "Dirección",
    contact_map_link: "Ver mapa en Google Maps →",
    contact_tel_label: "Teléfono de atención",
    contact_email_label: "Correo Electrónico",
    contact_hours: "De lunes a viernes, de 9:00 a 14:00 h y de 16:00 a 19:30 h",
    social_title: "Síguenos en redes sociales:",
    form_heading: "Solicitar Cita o Consulta Legal",
    form_sub: "Rellena el formulario y te responderemos en menos de 24 horas laborables.",
    form_lbl_name: "Nombre completo *",
    form_lbl_email: "Correo electrónico *",
    form_lbl_phone: "Teléfono de contacto",
    form_lbl_area: "Área o asunto de la consulta",
    opt_select: "-- Selecciona una especialidad --",
    opt_fam: "Derecho Matrimonial y de Familia",
    opt_her: "Sucesiones, Testamentos y Herencias",
    opt_imm: "Desahucios y Arrendamientos",
    opt_con_civ: "Obligaciones y Contratos",
    opt_qua: "Reclamaciones de Cantidad",
    opt_com: "Comunidades de Propietarios",
    opt_ban: "Derecho Bancario y Cláusulas Abusivas",
    opt_pen: "Derecho Penal y Defensa Judicial",
    opt_vio: "Violencia Machista y de Género",
    opt_comp: "Derecho Económico y Compliance",
    opt_acc: "Accidentes de Tráfico",
    opt_lab: "Derecho Laboral y Seguridad Social",
    opt_inc: "Incapacidades Laborales e Invalidez",
    opt_mer: "Asesoramiento a Sociedades Mercantiles",
    opt_con: "Concursos y Ley de Segunda Oportunidad",
    opt_oth: "Otros asuntos jurídicos",
    form_lbl_msg: "Mensaje o breve explicación del caso *",
    form_ph_name: "Tu nombre o el de tu empresa",
    form_ph_email: "ejemplo@correo.com",
    form_ph_phone: "600 000 000",
    form_ph_msg: "Cuéntanos brevemente los hechos o cuestión legal que deseas resolver...",
    form_consent: "He leído y acepto la <a href=\"#\" id=\"consentPrivacyLink\" class=\"legal-inline-link\">política de privacidad</a> y el tratamiento de mis datos exclusivamente para gestionar esta consulta jurídica.",
    form_btn_submit: "Enviar consulta",
    map_open: "Abrir en Google Maps",
    footer_bio: "Firma de abogados y de asesoramiento legal integral en el centro de Granollers. Compromiso con el rigor, la ética y la calidad jurídica al servicio de nuestros clientes.",
    f_links_title: "Navegación",
    f_spec_title: "Especialidades",
    f_contact_title: "Contacto",
    f_rights: "Todos los derechos reservados.",
    f_web_design: "Diseño web:",
    f_privacy: "Política de Privacidad",
    f_legal: "Aviso Legal",
    f_cookies: "Cookies",
    sp_1_t1: "Divorcios", sp_1_t2: "Custodia", sp_1_t3: "Pensiones",
    sp_2_t1: "Herencias", sp_2_t2: "Testamentos", sp_2_t3: "Legítima",
    sp_3_t1: "Desahucios", sp_3_t2: "Alquileres", sp_3_t3: "Recuperación",
    sp_4_t1: "Contratación", sp_4_t2: "Incumplimientos", sp_4_t3: "Vicios ocultos",
    sp_5_t1: "Impagos", sp_5_t2: "Monitorios", sp_5_t3: "Embargos",
    sp_6_t1: "Propiedad Horizontal", sp_6_t2: "Impugnación de acuerdos", sp_6_t3: "Defectos constructivos",
    sp_7_t1: "Cláusula Suelo", sp_7_t2: "Revolving", sp_7_t3: "Hipotecas",
    sp_8_t1: "Asistencia al detenido", sp_8_t2: "Juicios Penales", sp_8_t3: "Recursos",
    sp_9_t1: "Protección", sp_9_t2: "Alejamiento", sp_9_t3: "Orden de protección",
    sp_10_t1: "Compliance", sp_10_t2: "Delitos Societarios", sp_10_t3: "Prevención",
    sp_11_t1: "Indemnizaciones", sp_11_t2: "Aseguradoras", sp_11_t3: "Secuelas",
    sp_12_t1: "Despidos", sp_12_t2: "Salarios", sp_12_t3: "CMAC",
    sp_13_t1: "Incapacidad Permanente", sp_13_t2: "INSS", sp_13_t3: "Impugnaciones",
    sp_14_t1: "Pactos de Socios", sp_14_t2: "Fusiones", sp_14_t3: "Societario",
    sp_15_t1: "Segunda Oportunidad", sp_15_t2: "Concursos", sp_15_t3: "Exoneración de deudas",
    spec_labor_more: "Ver especialidad",
    sp_1_cta: "Abogados de familia y divorcios",
    sp_2_cta: "Abogados de herencias y testamentos",
    sp_3_cta: "Abogados de desahucios y alquileres",
    sp_4_cta: "Abogados de contratos civiles",
    sp_5_cta: "Reclamaciones de cantidad y monitorios",
    sp_6_cta: "Abogados comunidades de propietarios",
    sp_7_cta: "Abogados derecho bancario y revolving",
    sp_8_cta: "Abogados penalistas y defensa 24h",
    sp_9_cta: "Abogados violencia de género",
    sp_10_cta: "Abogados compliance y derecho económico",
    sp_11_cta: "Abogados accidentes de tráfico",
    sp_12_cta: "Abogados laboralistas y despidos",
    sp_13_cta: "Abogados incapacidades laborales INSS",
    sp_14_cta: "Abogados mercantiles y societarios",
    sp_15_cta: "Abogados Ley Segunda Oportunidad",
    nav_spec_familia: "Derecho Matrimonial y de Familia",
    nav_spec_herencies: "Sucesiones, Testamentos y Herencias",
    nav_spec_laboral: "Derecho Laboral y Seguridad Social",
    nav_spec_penal: "Derecho Penal y Defensa Judicial",
    nav_spec_immobiliari: "Derecho Inmobiliario y Desahucios",
    nav_spec_mercantil: "Derecho Mercantil y Societario",
    nav_spec_segona: "Ley de la Segunda Oportunidad",
    nav_spec_civil: "Derecho Civil, Contratos e Impagos",
    nav_spec_bancari: "Derecho Bancario e Hipotecas",
    nav_spec_accidents: "Accidentes de Tráfico",
    nav_spec_all: "Todas las especialidades"
  },
  en: {
    top_address: "Carrer de Barcelona, 7, 1st Floor, Granollers",
    nav_presentation: "Overview",
    nav_specialties: "Practice Areas",
    nav_team: "Our Team",
    nav_values: "Philosophy",
    nav_contact: "Contact",
    nav_cta: "Book Consultation",
    hero_badge: "Law Firm in Granollers",
    hero_title_1: "Rigor, commitment",
    hero_title_2: "and legal excellence",
    hero_title_3: "in downtown Granollers.",
    hero_desc: "ARS Advocats i Assessors is a modern, dynamic, and agile law firm formed by top-tier attorneys. We provide pragmatic solutions, common sense, and comprehensive strategic foresight to safeguard the interests of individuals and corporations.",
    hero_cta_consult: "Request Initial Consultation",
    hero_cta_specialties: "Explore Practice Areas",
    hero_btn_explore: "Explore Practice Areas",
    stat_areas: "Practice Areas",
    stat_experience: "Years of Experience",
    stat_cases: "Handled Cases",
    stat_board: "Attorneys Admitted to ICAVOR & ICAB",
    stat_dedication: "Ethical commitment & bespoke attention",
    float_title: "Prime Location",
    float_sub: "Carrer de Barcelona, 7, 1st Floor · Granollers",
    float_desc: "Direct communication with the lead partner handling your case.",
    badge_firm: "Comprehensive Law Firm",
    badge_bw_to_color: "Click to view full color",
    badge_color_to_bw: "Color active · Click for B/W",
    pres_kicker: "INSTITUTIONAL PRESENTATION",
    pres_title_1: "A youthful, modern,",
    pres_title_2: "agile and dedicated firm.",
    pres_p1: "<strong>ARS Advocats i Assessors</strong> is a comprehensive law and legal advisory firm located in the historic and commercial heart of Granollers.",
    pres_p2: "At ARS Advocats i Assessors we are an agile, dedicated, and accessible firm formed by experienced attorneys across all our practice areas, guided by a global vision that prioritizes <strong>service</strong>, <strong>rigor</strong>, <strong>quality</strong>, and an <strong>unyielding commitment</strong> to our clients.",
    pres_p3: "We work with passion and constantly pursue innovation and continuous improvement. We firmly believe in common sense and in implementing pragmatic, creative solutions that effectively resolve legal challenges, making our clients' goals our own.",
    pres_quote: "To ensure effective, premium legal counsel, we consider it paramount to understand our clients in depth, along with their businesses and individual circumstances.",
    pres_motto: "The core mission of ARS is defined in one word: QUALITY.",
    feat_1_title: "Common Sense & Creativity",
    feat_1_desc: "We avoid boilerplate formulas; we craft bespoke legal strategies tailored to each matter.",
    feat_2_title: "Direct Partner Contact",
    feat_2_desc: "Transparent, immediate communication without unnecessary intermediaries.",
    spec_kicker: "PRACTICE AREAS",
    spec_title: "Comprehensive Counsel in Private & Public Law",
    spec_subtitle: "We are devoted to efficiently, coherently, and ethically resolving any legal conflict or objective presented by individuals, families, and corporate enterprises.",
    filter_all: "All Practice Areas",
    filter_civil: "Civil & Family",
    filter_business: "Corporate & Business",
    filter_criminal: "Criminal Law",
    filter_labor: "Labor & Social Security",
    opt_acc: "Traffic Accidents & Claims",
    filter_property: "Real Estate & Finance",
    sp_1_title: "Family & Matrimonial Law",
    sp_1_desc: "Separation and divorce proceedings (consensual or contentious), regulatory marital agreements, child custody, visitation rights, domestic partnerships, alimony, and modification of judicial decrees.",
    sp_2_title: "Estates, Wills & Inheritances",
    sp_2_desc: "Estate planning, succession agreements, probate procedures before notaries, declarations of heirs, statutory forced share claims, and will challenges.",
    sp_3_title: "Evictions & Tenancy Law",
    sp_3_desc: "Swift property repossession for non-payment of rent, lease expiration, or contract termination. Drafting residential and commercial lease agreements.",
    sp_4_title: "Contracts & Obligations",
    sp_4_desc: "Drafting, reviewing, and negotiating civil and commercial agreements. Breach of contract litigation, hidden defect claims, and damages recovery.",
    sp_5_title: "Debt Collection & Recovery",
    sp_5_desc: "Extrajudicial and judicial collection of unpaid debts. Summary payment proceedings, ordinary lawsuits, verbal trials, enforcement of judgments, and attachments.",
    sp_6_title: "Homeowners' Associations",
    sp_6_desc: "Counsel on Horizontal Property regulations, challenges to null community resolutions, delinquent fee recovery, and building defect liability.",
    sp_7_title: "Banking Law & Abusive Clauses",
    sp_7_desc: "Defense against financial malpractice: mortgage floor clauses, loan arrangement expenses, unfair bank fees, revolving credit cards, and foreclosures.",
    sp_8_title: "Criminal Law & Defense",
    sp_8_desc: "Urgent detainee assistance at police precincts and on-duty courts. Defense and private prosecution in misdemeanors, intermediate, and major felony offenses.",
    sp_9_title: "Gender & Domestic Violence",
    sp_9_desc: "Specialized, sensitive, and immediate legal assistance. Petitions for protective and restraining orders, preliminary personal and property relief, and comprehensive procedural representation.",
    sp_10_title: "White-Collar Crime & Compliance",
    sp_10_desc: "Corporate criminal prevention and compliance programs, corporate criminal liability, fraud, embezzlement, and director liability litigation.",
    sp_11_title: "Traffic & Personal Injury",
    sp_11_desc: "Vigorous defense of accident victims' rights. Precise injury and liability assessment under legal medical scales and claiming fair compensation for bodily injuries, property damage, and sequelae.",
    sp_12_title: "Labor Law & Social Security",
    sp_12_desc: "Objective and disciplinary dismissals, unpaid wage litigation, disciplinary sanctions, collective redundancies (ERE/ERTE), and mandatory pre-trial conciliation (CMAC).",
    sp_13_title: "Disability & Pension Claims",
    sp_13_desc: "Judicial appeals and proceedings for permanent disability benefits (partial, total, absolute, and severe disability). Contesting medical discharges from social security and mutual entities.",
    sp_14_title: "Corporate & Commercial Law",
    sp_14_desc: "Company formation, shareholder agreements, non-disclosure agreements, mergers and acquisitions, capital increases, board secretarial duties (minutes and certifications), and shareholder dispute resolution.",
    sp_15_title: "Insolvency & Second Chance Law",
    sp_15_desc: "Debt restructuring and bankruptcy proceedings for SMEs and entrepreneurs. Legal discharge of personal debt under Spain's Second Chance Law.",
    spec_cta_lead: "Do you require counsel in another legal field or have questions about the merits of your case?",
    spec_cta_btn: "Inquire Without Obligation",
    team_kicker: "FIRST-CLASS PROFESSIONALS",
    team_title: "The ARS Advocats Team",
    team_subtitle: "A unified, accessible, and dedicated team with top academic credentials and active engagement with bar associations (ICAVOR & ICAB).",
    team_group_tag: "ARS ADVOCATS I ASSESSORS",
    team_group_title: "Collective commitment, close counsel & legal excellence",
    team_group_desc: "The legal team at ARS Advocats blends passion for jurisprudence with bespoke, accessible counsel to vigorously advocate for your rights.",
    team_role_partner: "Managing Partner",
    team_role_collab: "Associate Attorney",
    team_role_assist: "Legal Assistant · Criminal Law",
    roger_bar: "ICAVOR Bar Member No. 1821",
    roger_bio_1: "Law Degree from the <strong>University of Barcelona (UB)</strong>, with a Master's in Legal Practice from the <strong>Barcelona Bar Association (ICAB)</strong>.",
    roger_bio_2: "Directs the departments of <strong>Civil Law</strong>, <strong>Family Law</strong>, and <strong>Criminal Law</strong>.",
    roger_bio_3: "Board Member (Deputy of the Governing Board) of the <strong>Granollers Bar Association (ICAVOR)</strong>.",
    roger_honor: "Specialist in Civil, Family, and Criminal Litigation",
    team_btn_contact: "Contact",
    team_btn_contact_roger: "Contact Roger",
    team_btn_contact_alex: "Contact Àlex",
    team_btn_contact_anna: "Contact Anna",
    team_btn_contact_dana: "Contact Dana",
    alex_bar: "ICAVOR Bar Member No. 1820",
    alex_bio_1: "Law Degree from the <strong>University of Barcelona (UB)</strong>, with a Master's in Legal Practice from the <strong>Barcelona Bar Association (ICAB)</strong>.",
    alex_bio_2: "Heads both the <strong>Commercial & Corporate Law</strong> Department and the <strong>Labor & Social Security Law</strong> Department.",
    alex_honor: "Specialist in Corporate Advisory & Labor Disputes",
    anna_bar: "ICAVOR Bar Member No. 2004",
    anna_bio_1: "Law Degree from the <strong>Autonomous University of Barcelona (UAB)</strong>. Completed her legal training with a Postgraduate Diploma in Legal Practice in <strong>Civil and Criminal Law</strong>.",
    anna_bio_2: "Also a specialist in Real Estate Law, with solid legal training in this field.",
    anna_honor: "Specialist in Real Estate, Civil, and Criminal Law",
    dana_role: "Legal Assistant · Criminal Law",
    dana_bio_1: "Law graduate holding a Master's in Legal Practice from <strong>UPF Barcelona School of Management</strong>.",
    dana_bio_2: "Specialized in <strong>Criminal and Procedural Law</strong>. Currently completing the Master's in Criminal Law and Criminal Sciences at the <strong>University of Barcelona</strong> and <strong>Pompeu Fabra University</strong>.",
    dana_bio_3: "Legal assistant in the Criminal Law Department of ARS Advocats, assisting in research, case preparation, and procedural proceedings.",
    dana_honor: "Specialization in Criminal Law & Criminal Sciences (UB / UPF)",
    reviews_kicker: "VERIFIED ON GOOGLE",
    reviews_title: "What Our Clients Say",
    reviews_subtitle: "Real, verified client reviews from our official Google Business Profile in Granollers.",
    reviews_count: "Based on 50 verified Google reviews",
    reviews_cta: "View reviews on Google →",
    review_1_date: "7 months ago · Google",
    review_2_date: "8 months ago · Google",
    review_3_date: "9 months ago · Google",
    review_4_date: "11 months ago · Google",
    reviews_more_btn: "Show more reviews ↻",
    values_kicker: "OUR CORE PRINCIPLES",
    values_title: "The Values Anchoring Our Practice",
    values_subtitle: "Our professional pledge is built upon stringent ethical standards and complete dedication to each entrusted case.",
    val_1_t: "Professionalism",
    val_1_d: "Continuous technical rigor, permanent jurisprudential updating, and the highest standards of procedural advocacy.",
    val_2_t: "Integrity & Prudence",
    val_2_d: "Realistic, candid appraisal of legal prospects without cultivating unwarranted expectations.",
    val_3_t: "Mutual Trust",
    val_3_d: "We cultivate enduring relationships rooted in loyalty, professional secrecy, and fluid transparency.",
    val_4_t: "Creativity & Common Sense",
    val_4_d: "Pragmatic, forward-thinking solutions for intricate dilemmas, always pursuing the most cost-effective path for the client.",
    contact_kicker: "DIRECT CONTACT",
    contact_title_1: "Let's discuss",
    contact_title_2: "your legal matter.",
    contact_lead: "Visit our Granollers downtown office or arrange an in-person or videoconference consultation. We will gladly analyze your situation under strict confidentiality.",
    contact_addr_label: "Address",
    contact_map_link: "Open in Google Maps →",
    contact_tel_label: "Direct Phone Line",
    contact_email_label: "Email Address",
    contact_hours: "Monday to Friday: 9:00 AM - 2:00 PM / 4:00 PM - 7:30 PM",
    social_title: "Follow us on social networks:",
    form_heading: "Request Consultation or Appointment",
    form_sub: "Complete the form below and an attorney will respond within 24 business hours.",
    form_lbl_name: "Full Name *",
    form_lbl_email: "Email Address *",
    form_lbl_phone: "Contact Phone Number",
    form_lbl_area: "Legal Practice Area",
    opt_select: "-- Select a practice area --",
    opt_fam: "Family & Matrimonial Law",
    opt_her: "Estates, Wills & Inheritances",
    opt_imm: "Real Estate, Leases & Evictions",
    opt_con_civ: "Contracts & Obligations",
    opt_qua: "Debt Collection & Recovery",
    opt_com: "Homeowners' Associations",
    opt_ban: "Banking Law & Abusive Clauses",
    opt_pen: "Criminal Defense & Litigation",
    opt_vio: "Gender & Domestic Violence",
    opt_comp: "Corporate Crime & Compliance",
    opt_acc: "Traffic Accidents & Claims",
    opt_lab: "Labor Law & Social Security",
    opt_inc: "Disability & Pension Claims",
    opt_mer: "Corporate & Commercial Law",
    opt_con: "Insolvency & Second Chance Law",
    opt_oth: "Other legal matters",
    form_lbl_msg: "Case summary or message *",
    form_ph_name: "Your name or company name",
    form_ph_email: "example@email.com",
    form_ph_phone: "600 000 000",
    form_ph_msg: "Briefly explain the facts or legal matter you wish to consult...",
    form_consent: "I have read and accept the <a href=\"#\" id=\"consentPrivacyLink\" class=\"legal-inline-link\">privacy policy</a> and consent to the processing of my data exclusively to address this legal inquiry.",
    form_btn_submit: "Send inquiry",
    map_open: "Open in Google Maps",
    footer_bio: "Comprehensive law firm and legal counsel based in downtown Granollers. Committed to technical rigor, ethics, and legal excellence serving private and corporate clients.",
    f_links_title: "Navigation",
    f_spec_title: "Practice Areas",
    f_contact_title: "Contact",
    f_rights: "All rights reserved.",
    f_web_design: "Web design:",
    f_privacy: "Privacy Policy",
    f_legal: "Legal Notice",
    f_cookies: "Cookies Policy",
    sp_1_t1: "Divorce", sp_1_t2: "Custody", sp_1_t3: "Alimony",
    sp_2_t1: "Probate", sp_2_t2: "Wills", sp_2_t3: "Forced Heirship",
    sp_3_t1: "Evictions", sp_3_t2: "Leases", sp_3_t3: "Recovery",
    sp_4_t1: "Contracts", sp_4_t2: "Breach", sp_4_t3: "Hidden Defects",
    sp_5_t1: "Unpaid Debts", sp_5_t2: "Payment Orders", sp_5_t3: "Attachments",
    sp_6_t1: "HOA Law", sp_6_t2: "Challenging Resolutions", sp_6_t3: "Construction Defects",
    sp_7_t1: "Floor Clauses", sp_7_t2: "Revolving", sp_7_t3: "Mortgages",
    sp_8_t1: "Detainee Assistance", sp_8_t2: "Criminal Trials", sp_8_t3: "Appeals",
    sp_9_t1: "Protection", sp_9_t2: "Restraining", sp_9_t3: "Protection Order",
    sp_10_t1: "Compliance", sp_10_t2: "Corporate Crime", sp_10_t3: "Prevention",
    sp_11_t1: "Compensation", sp_11_t2: "Insurers", sp_11_t3: "Sequelae",
    sp_12_t1: "Dismissals", sp_12_t2: "Wages", sp_12_t3: "CMAC",
    sp_13_t1: "Disability", sp_13_t2: "INSS", sp_13_t3: "Appeals",
    sp_14_t1: "Shareholders", sp_14_t2: "Mergers", sp_14_t3: "Corporate",
    sp_15_t1: "Second Chance", sp_15_t2: "Insolvency", sp_15_t3: "Debt Discharge",
    spec_labor_more: "View specialty",
    sp_1_cta: "Family & divorce lawyers",
    sp_2_cta: "Inheritance & wills lawyers",
    sp_3_cta: "Eviction & real estate lawyers",
    sp_4_cta: "Civil contracts lawyers",
    sp_5_cta: "Debt recovery & payment orders",
    sp_6_cta: "Homeowners association lawyers",
    sp_7_cta: "Banking & revolving card lawyers",
    sp_8_cta: "Criminal defense lawyers 24/7",
    sp_9_cta: "Gender violence defense",
    sp_10_cta: "Corporate crime & compliance",
    sp_11_cta: "Traffic accident injury lawyers",
    sp_12_cta: "Employment & dismissal lawyers",
    sp_13_cta: "INSS disability claim lawyers",
    sp_14_cta: "Corporate & commercial lawyers",
    sp_15_cta: "Second Chance Law lawyers",
    nav_spec_familia: "Family & Matrimonial Law",
    nav_spec_herencies: "Inheritance, Wills & Estates",
    nav_spec_laboral: "Employment & Social Security",
    nav_spec_penal: "Criminal Law & Defense",
    nav_spec_immobiliari: "Real Estate & Evictions",
    nav_spec_mercantil: "Corporate & Commercial Law",
    nav_spec_segona: "Second Chance Law (Debt Relief)",
    nav_spec_civil: "Civil Litigation & Contracts",
    nav_spec_bancari: "Banking & Mortgage Claims",
    nav_spec_accidents: "Traffic Accidents & Injury Claims",
    nav_spec_all: "All practice areas"
  }
};

const legalContents = {
  ca: {
    privacyTitle: "Política de Privacitat",
    privacyHtml: `
      <h4>Responsable del Tractament</h4>
      <p>ARS Advocats i Assessors Granollers, S.C.P. (NIF: J65819617), amb domicili social a Carrer de Barcelona, 7 - 1r, 08401 Granollers (Barcelona). Correu electrònic: info@arsadvocats.com. Telèfon: 938 795 876.</p>
      <h4>Finalitat del Tractament</h4>
      <p>Les dades facilitades mitjançant els formularis de contacte, missatges, trucades o correus electrònics seran tractades exclusivament per a gestionar la sol·licitud de consulta o atenció jurídica sol·licitada.</p>
      <h4>Legitimació i Conservació</h4>
      <p>La base legal és el consentiment exprés de l'usuari i la relació precontractual/contractual d'assessorament jurídic. Les dades es conservaran mentre duri la gestió de la consulta o els terminis legals d'exigència de responsabilitats deontològiques i civils.</p>
      <h4>Drets de l'Usuari</h4>
      <p>Pots exercir els teus drets d'accés, rectificació, supressió, limitació i oposició adreçant una comunicació escrita a info@arsadvocats.com aportant còpia del document d'identitat.</p>
      <h4>Assistent Virtual d'Orientació (IA)</h4>
      <p>Aquest lloc web ofereix un assistent virtual automatitzat basat en intel·ligència artificial (Google Gemini API) amb finalitat exclusivament informativa i de triatge inicial, que en cap cas substitueix l'assessorament jurídic personalitzat d'un advocat. Les converses es mantenen únicament de forma temporal a la sessió del navegador (<em>sessionStorage</em>), s'esborren automàticament en tancar la pestanya i no s'utilitzen per entrenar models d'IA. Es recomana no introduir DNI, comptes bancaris ni dades especialment sensibles dins el xat.</p>
    `,
    legalTitle: "Avís Legal i Règim Col·legial",
    legalHtml: `
      <h4>Informació General</h4>
      <p>En compliment de la Llei 34/2002 de Serveis de la Societat de la Informació (LSSI-CE), s'informa que aquest lloc web és titularitat d'ARS Advocats i Assessors Granollers, S.C.P., amb NIF J65819617 i domicili social a Carrer de Barcelona, 7 - 1r, 08401 Granollers (Barcelona).</p>
      <h4>Normativa Professional i Col·legiació</h4>
      <p>Els socis i lletrats que integren la firma estan col·legiats a l'Il·lustre Col·legi d'Advocats de Granollers (ICAVOR) i a l'Il·lustre Col·legi de l'Advocacia de Barcelona (ICAB), sotmesos a l'Estatut General de l'Advocacia Espanyola i al Codi Deontològic de la professió.</p>
      <h4>Propietat Intel·lectual</h4>
      <p>Tots els continguts, dissenys, textos i logotips d'aquest lloc web pertanyen als seus respectius titulars legítims.</p>
    `,
    cookiesTitle: "Política de Cookies",
    cookiesHtml: `
      <h4>Ús de Cookies</h4>
      <p>Aquest lloc web utilitza exclusivament cookies tècniques indispensables per al correcte funcionament de la navegació, la memorització de l'idioma seleccionat i la seguretat del lloc.</p>
      <h4>Serveis de Tercers (Google Maps)</h4>
      <p>A la secció de contacte s'integra un mapa interactiu proveït per Google Maps per facilitar la localització del nostre despatx a Granollers. La visualització d'aquest mapa pot comportar la descàrrega de cookies tècniques i de servei gestionades directament per Google LLC segons la seva pròpia política de privacitat.</p>
      <p>No s'utilitzen cookies de seguiment comercial ni de perfilat publicitari.</p>
    `
  },
  es: {
    privacyTitle: "Política de Privacidad",
    privacyHtml: `
      <h4>Responsable del Tratamiento</h4>
      <p>ARS Advocats i Assessors Granollers, S.C.P. (NIF: J65819617), con domicilio social en Calle de Barcelona, 7 - 1º, 08401 Granollers (Barcelona). Correo electrónico: info@arsadvocats.com. Teléfono: 938 795 876.</p>
      <h4>Finalidad del Tratamiento</h4>
      <p>Los datos facilitados a través de formularios, mensajes, llamadas o correos se tratarán exclusivamente para gestionar la solicitud de consulta o encargo jurídico solicitado.</p>
      <h4>Legitimación y Conservación</h4>
      <p>La base legal es el consentimiento expreso del usuario y la relación precontractual o contractual de asesoramiento legal. Los datos se conservarán durante el tiempo necesario para la atención del asunto y los plazos legales aplicables.</p>
      <h4>Derechos del Usuario</h4>
      <p>Puedes ejercer tus derechos de acceso, rectificación, supresión, limitación y oposición dirigiendo un escrito a info@arsadvocats.com junto a copia de documento de identidad.</p>
      <h4>Asistente Virtual de Orientación (IA)</h4>
      <p>Este sitio web ofrece un asistente virtual automatizado basado en inteligencia artificial (Google Gemini API) con finalidad exclusivamente informativa y de triaje inicial, que en ningún caso sustituye el asesoramiento jurídico personalizado de un abogado. Las conversaciones se mantienen únicamente de forma temporal en la sesión del navegador (<em>sessionStorage</em>), se borran automáticamente al cerrar la pestaña y no se utilizan para entrenar modelos de IA. Se recomienda no introducir DNI, datos bancarios ni información especialmente sensible en el chat.</p>
    `,
    legalTitle: "Aviso Legal y Régimen Colegial",
    legalHtml: `
      <h4>Información General</h4>
      <p>En cumplimiento de la Ley 34/2002 de Servicios de la Sociedad de la Información (LSSI-CE), se informa de que este sitio web es titularidad de ARS Advocats i Assessors Granollers, S.C.P., con NIF J65819617 y domicilio social en Calle de Barcelona, 7 - 1º, 08401 Granollers (Barcelona).</p>
      <h4>Normativa Profesional y Colegiación</h4>
      <p>Los letrados de la firma están debidamente colegiados en el Ilustre Colegio de Abogados de Granollers (ICAVOR) y en el Ilustre Colegio de la Abogacía de Barcelona (ICAB), sujetos al Estatuto General de la Abogacía Española y al Código Deontológico.</p>
      <h4>Propiedad Intelectual</h4>
      <p>Todos los contenidos, diseños, textos y logotipos de este sitio pertenecen a sus legítimos titulares.</p>
    `,
    cookiesTitle: "Política de Cookies",
    cookiesHtml: `
      <h4>Uso de Cookies</h4>
      <p>Este sitio web utiliza exclusivamente cookies técnicas esenciales para garantizar la navegación correcta, almacenar la preferencia de idioma y la seguridad.</p>
      <h4>Servicios de Terceros (Google Maps)</h4>
      <p>En la sección de contacto se incorpora un mapa interactivo provisto por Google Maps para facilitar la ubicación de nuestro despacho en Granollers. La visualización del mapa puede implicar la descarga de cookies técnicas y de servicio gestionadas directamente por Google LLC conforme a su propia política de privacidad.</p>
      <p>No se emplean cookies de rastreo comercial ni de perfilado publicitario.</p>
    `
  },
  en: {
    privacyTitle: "Privacy Policy",
    privacyHtml: `
      <h4>Data Controller</h4>
      <p>ARS Advocats i Assessors Granollers, S.C.P. (Tax ID: J65819617), located at Carrer de Barcelona, 7 - 1st Floor, 08401 Granollers (Barcelona, Spain). Contact email: info@arsadvocats.com. Phone: +34 938 795 876.</p>
      <h4>Purpose of Data Processing</h4>
      <p>Personal data collected via inquiry forms, messages, phone calls, or emails will be processed strictly to manage and respond to legal consultation requests.</p>
      <h4>Lawful Basis & Retention</h4>
      <p>The processing is legitimized by express user consent and pre-contractual legal advisory relationships. Data will be retained throughout the case management and during statutory limitation periods.</p>
      <h4>User Rights</h4>
      <p>You may exercise rights of access, rectification, erasure, restriction, and opposition by sending a written notice along with proof of identity to info@arsadvocats.com.</p>
      <h4>AI Virtual Assistant</h4>
      <p>This website provides an automated virtual assistant powered by artificial intelligence (Google Gemini API) strictly for informational guidance and initial triage; it does not replace personalized legal advice from a licensed attorney. Chat messages are stored only temporarily in your browser session (<em>sessionStorage</em>), are automatically cleared when you close the tab, and are not used to train AI models. Please do not share ID numbers, banking details, or highly sensitive personal data in the chat.</p>
    `,
    legalTitle: "Legal Notice & Regulatory Standing",
    legalHtml: `
      <h4>General Information</h4>
      <p>Pursuant to Spanish Law 34/2002 (LSSI-CE), notice is hereby given that this website is the property of ARS Advocats i Assessors Granollers, S.C.P., with Tax ID J65819617, seated at Carrer de Barcelona, 7 - 1st Floor, 08401 Granollers (Barcelona, Spain).</p>
      <h4>Professional Regulation & Bar Associations</h4>
      <p>Firm attorneys are officially registered with the Granollers Bar Association (ICAVOR) and the Barcelona Bar Association (ICAB), governed by the Spanish General Advocacy Statute and Code of Conduct.</p>
      <h4>Intellectual Property</h4>
      <p>All contents, branding, texts, and imagery are protected under intellectual property legislation and remain the exclusive property of their respective owners.</p>
    `,
    cookiesTitle: "Cookies Policy",
    cookiesHtml: `
      <h4>Use of Cookies</h4>
      <p>This website uses only essential technical cookies necessary for safe navigation, language preferences, and basic functionality.</p>
      <h4>Third-Party Services (Google Maps)</h4>
      <p>Our contact section embeds an interactive map provided by Google Maps to help locate our office in Granollers. Viewing this map may involve technical and service cookies managed directly by Google LLC under its privacy policy.</p>
      <p>No commercial marketing or behavioral tracking cookies are used.</p>
    `
  }
};

document.addEventListener('DOMContentLoaded', () => {
  // Set Current Year in footer
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Dynamic calculation of years of experience (company activity started 2011/2012)
  const currentYear = new Date().getFullYear();
  const yearsExperience = Math.max(15, currentYear - 2011);
  const statYearsEl = document.getElementById('statYearsExperience');
  if (statYearsEl) statYearsEl.textContent = `+${yearsExperience}`;

  // Freeze resolved absolute URLs for images and form action before any history.pushState
  // so switching between /, /es/ and /en/ never breaks lazy-loaded images or form submission.
  document.querySelectorAll('img[src]').forEach(img => {
    img.setAttribute('src', img.src);
  });
  const contactFormInitial = document.getElementById('contactForm');
  const contactActionUrl = contactFormInitial
    ? contactFormInitial.action
    : new URL('contact.php', window.location.href).href;

  const isSubpage = Boolean(document.body.dataset.page);

  // Compute site base path (works on root domain IONOS and subdirectories like GitHub Pages)
  const siteBasePath = window.location.pathname
    .replace(/\/(es|en)(\/index\.html|\/)?$/, '/')
    .replace(/\/index\.html$/, '/')
    .replace(/\/?$/, '/');

  const specPathsByLang = {
    ca: {
      1: 'advocat-familia-divorcis-granollers/',
      2: 'advocat-herencies-successions-granollers/',
      3: 'advocat-immobiliari-desnonaments-granollers/',
      4: 'advocat-civil-reclamacions-granollers/',
      5: 'advocat-civil-reclamacions-granollers/#reclamacions-quantitat',
      6: 'advocat-immobiliari-desnonaments-granollers/#comunitats-propietaris',
      7: 'advocat-dret-bancari-hipoteques-granollers/',
      8: 'advocat-penalista-granollers/',
      9: 'advocat-penalista-granollers/#violencia-genere',
      10: 'advocat-penalista-granollers/#compliance-penal',
      11: 'advocat-accidents-transit-granollers/',
      12: 'advocat-laboralista-granollers/',
      13: 'advocat-laboralista-granollers/#incapacitats',
      14: 'advocat-mercantil-segona-oportunitat-granollers/',
      15: 'advocat-llei-segona-oportunitat-granollers/',
      familia: 'advocat-familia-divorcis-granollers/',
      herencies: 'advocat-herencies-successions-granollers/',
      laboral: 'advocat-laboralista-granollers/',
      penal: 'advocat-penalista-granollers/',
      immobiliari: 'advocat-immobiliari-desnonaments-granollers/',
      mercantil: 'advocat-mercantil-segona-oportunitat-granollers/',
      'segona-oportunitat': 'advocat-llei-segona-oportunitat-granollers/',
      civil: 'advocat-civil-reclamacions-granollers/',
      'dret-bancari': 'advocat-dret-bancari-hipoteques-granollers/',
      'accidents-transit': 'advocat-accidents-transit-granollers/'
    },
    es: {
      1: 'es/abogado-familia-divorcios-granollers/',
      2: 'es/abogado-herencias-sucesiones-granollers/',
      3: 'es/abogado-inmobiliario-desahucios-granollers/',
      4: 'es/abogado-civil-reclamaciones-granollers/',
      5: 'es/abogado-civil-reclamaciones-granollers/#reclamaciones-cantidad',
      6: 'es/abogado-inmobiliario-desahucios-granollers/#comunidades-propietarios',
      7: 'es/abogado-derecho-bancario-hipotecas-granollers/',
      8: 'es/abogado-penalista-granollers/',
      9: 'es/abogado-penalista-granollers/#violencia-genero',
      10: 'es/abogado-penalista-granollers/#compliance-penal',
      11: 'es/abogado-accidentes-trafico-granollers/',
      12: 'es/abogado-laboralista-granollers/',
      13: 'es/abogado-laboralista-granollers/#incapacidades',
      14: 'es/abogado-mercantil-segunda-oportunidad-granollers/',
      15: 'es/abogado-ley-segunda-oportunidad-granollers/',
      familia: 'es/abogado-familia-divorcios-granollers/',
      herencies: 'es/abogado-herencias-sucesiones-granollers/',
      laboral: 'es/abogado-laboralista-granollers/',
      penal: 'es/abogado-penalista-granollers/',
      immobiliari: 'es/abogado-inmobiliario-desahucios-granollers/',
      mercantil: 'es/abogado-mercantil-segunda-oportunidad-granollers/',
      'segona-oportunitat': 'es/abogado-ley-segunda-oportunidad-granollers/',
      civil: 'es/abogado-civil-reclamaciones-granollers/',
      'dret-bancari': 'es/abogado-derecho-bancario-hipotecas-granollers/',
      'accidents-transit': 'es/abogado-accidentes-trafico-granollers/'
    },
    en: {
      1: 'en/family-divorce-lawyer-granollers/',
      2: 'en/inheritance-wills-lawyer-granollers/',
      3: 'en/real-estate-evictions-lawyer-granollers/',
      4: 'en/civil-litigation-claims-lawyer-granollers/',
      5: 'en/civil-litigation-claims-lawyer-granollers/#debt-collection',
      6: 'en/real-estate-evictions-lawyer-granollers/#homeowners-associations',
      7: 'en/banking-mortgage-claims-lawyer-granollers/',
      8: 'en/criminal-defense-lawyer-granollers/',
      9: 'en/criminal-defense-lawyer-granollers/#gender-violence',
      10: 'en/criminal-defense-lawyer-granollers/#corporate-compliance',
      11: 'en/traffic-accident-injury-lawyer-granollers/',
      12: 'en/employment-lawyer-granollers/',
      13: 'en/employment-lawyer-granollers/#disability-claims',
      14: 'en/corporate-second-chance-lawyer-granollers/',
      15: 'en/second-chance-law-debt-relief-lawyer-granollers/',
      familia: 'en/family-divorce-lawyer-granollers/',
      herencies: 'en/inheritance-wills-lawyer-granollers/',
      laboral: 'en/employment-lawyer-granollers/',
      penal: 'en/criminal-defense-lawyer-granollers/',
      immobiliari: 'en/real-estate-evictions-lawyer-granollers/',
      mercantil: 'en/corporate-second-chance-lawyer-granollers/',
      'segona-oportunitat': 'en/second-chance-law-debt-relief-lawyer-granollers/',
      civil: 'en/civil-litigation-claims-lawyer-granollers/',
      'dret-bancari': 'en/banking-mortgage-claims-lawyer-granollers/',
      'accidents-transit': 'en/traffic-accident-injury-lawyer-granollers/'
    }
  };

  function detectLangFromUrl() {
    const path = window.location.pathname;
    if (/\/es(\/|$)/.test(path)) return 'es';
    if (/\/en(\/|$)/.test(path)) return 'en';
    const htmlLang = document.documentElement.getAttribute('lang');
    if (htmlLang === 'es' || htmlLang === 'en' || htmlLang === 'ca') return htmlLang;
    return localStorage.getItem('ars_lang') || 'ca';
  }

  let currentLang = detectLangFromUrl();
  let isLanguageChanging = false;

  function syncUrlForLang(lang, push = true) {
    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) {
      canonicalEl.setAttribute(
        'href',
        lang === 'ca' ? 'https://www.arsadvocats.com/' : `https://www.arsadvocats.com/${lang}/`
      );
    }
    if (window.location.protocol === 'file:') return;
    const targetPath = lang === 'ca' ? siteBasePath : `${siteBasePath}${lang}/`;
    const targetUrl = `${targetPath}${window.location.search}${window.location.hash}`;
    if (window.location.pathname !== targetPath) {
      if (push) {
        window.history.pushState({ lang }, '', targetUrl);
      } else {
        window.history.replaceState({ lang }, '', targetUrl);
      }
    }
  }

  function updateTexts(lang) {
    currentLang = lang;
    localStorage.setItem('ars_lang', lang);
    document.body.setAttribute('data-lang', lang);
    document.documentElement.setAttribute('lang', lang);

    // Update buttons state
    document.querySelectorAll('.lang-btn').forEach(btn => {
      if (btn.getAttribute('data-switch-lang') === lang) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    // Translate elements with data-i18n
    const dict = translations[lang] || translations.ca;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
          el.placeholder = dict[key];
        } else {
          el.innerHTML = dict[key];
        }
      }
    });

    // Translate placeholder attributes with data-i18n-placeholder
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key] !== undefined) {
        el.placeholder = dict[key];
      }
    });

    // Update Page Title and Meta Description for SEO & Social
    const pageTitles = {
      ca: "ARS Advocats i Assessors | Despatx d'advocats a Granollers",
      es: "ARS Advocats i Assessors | Despacho de abogados en Granollers",
      en: "ARS Advocats i Assessors | Law Firm in Granollers"
    };
    const pageDescriptions = {
      ca: "ARS Advocats i Assessors. Firma d'advocats i assessorament legal integral al centre de Granollers. Dret Civil, Família, Penal, Mercantil, Laboral i Immobiliari.",
      es: "ARS Advocats i Assessors. Despacho de abogados y asesoramiento legal integral en el centro de Granollers. Derecho Civil, Familia, Penal, Mercantil, Laboral e Inmobiliario.",
      en: "ARS Advocats i Assessors. Comprehensive law firm in Granollers downtown. Civil, Family, Criminal, Corporate, Employment, and Real Estate Law."
    };
    document.title = pageTitles[lang] || pageTitles.ca;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', pageDescriptions[lang] || pageDescriptions.ca);

    // Re-bind consent modal link if re-rendered
    const consentPrivacyLink = document.getElementById('consentPrivacyLink');
    if (consentPrivacyLink) {
      consentPrivacyLink.onclick = (e) => {
        e.preventDefault();
        const texts = legalContents[currentLang] || legalContents.ca;
        openModal(texts.privacyTitle, texts.privacyHtml);
      };
    }

    // Update specialty subpage links when switching language on the home page
    const specMap = specPathsByLang[lang] || specPathsByLang.ca;
    document.querySelectorAll('[data-spec-link]').forEach(link => {
      const num = link.getAttribute('data-spec-link');
      if (specMap[num]) {
        link.setAttribute('href', `${siteBasePath}${specMap[num]}`);
      }
    });

    // Update WhatsApp link message based on selected language
    const whatsappBtn = document.querySelector('.whatsapp-float');
    if (whatsappBtn) {
      const waMessages = {
        ca: 'Hola, volia sol·licitar informació sobre una consulta jurídica a ARS Advocats.',
        es: 'Hola, quería solicitar información sobre una consulta jurídica en ARS Advocats.',
        en: 'Hello, I would like to request information regarding legal advice at ARS Advocats.'
      };
      const waLabels = {
        ca: 'Contactar per WhatsApp',
        es: 'Contactar por WhatsApp',
        en: 'Contact via WhatsApp'
      };
      const msg = encodeURIComponent(waMessages[lang] || waMessages.ca);
      whatsappBtn.href = `https://wa.me/34668556252?text=${msg}`;
      whatsappBtn.setAttribute('aria-label', waLabels[lang] || waLabels.ca);
    }
  }

  function switchLanguageWithTransition(targetLang, pushHistory = true) {
    if (targetLang === currentLang || isLanguageChanging) return;
    isLanguageChanging = true;

    // Desvanecer el texto
    document.body.classList.add('lang-switching');

    setTimeout(() => {
      updateTexts(targetLang);
      syncUrlForLang(targetLang, pushHistory);
      // Revelar con el nuevo idioma suavemente
      requestAnimationFrame(() => {
        document.body.classList.remove('lang-switching');
        setTimeout(() => {
          isLanguageChanging = false;
        }, 360);
      });
    }, 260);
  }

  function bindConsentModalLink() {
    const consentPrivacyLink = document.getElementById('consentPrivacyLink');
    if (consentPrivacyLink) {
      consentPrivacyLink.onclick = (e) => {
        e.preventDefault();
        const texts = legalContents[currentLang] || legalContents.ca;
        openModal(texts.privacyTitle, texts.privacyHtml);
      };
    }
  }

  if (isSubpage) {
    try {
      localStorage.setItem('ars_lang', currentLang);
    } catch {
      // Ignore storage restrictions
    }
    bindConsentModalLink();
    document.querySelectorAll('[data-switch-lang]').forEach(btn => {
      btn.addEventListener('click', () => {
        const targetLang = btn.getAttribute('data-switch-lang');
        try {
          if (targetLang) localStorage.setItem('ars_lang', targetLang);
        } catch {
          // Ignore storage restrictions
        }
      });
    });
  } else {
    // Language links click on Home page (SPA smooth transition, preserving Ctrl/Cmd click)
    document.querySelectorAll('[data-switch-lang]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        const targetLang = btn.getAttribute('data-switch-lang');
        switchLanguageWithTransition(targetLang, true);
      });
    });

    // Support browser Back / Forward between /, /es/ and /en/ without reloading
    window.addEventListener('popstate', () => {
      const urlLang = detectLangFromUrl();
      if (urlLang !== currentLang) {
        switchLanguageWithTransition(urlLang, false);
      }
    });

    // Initial apply immediately without transition
    updateTexts(currentLang);
  }

  // Mobile menu drawer
  const mobileToggle = document.getElementById('mobileToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileMenuClose = document.getElementById('mobileMenuClose');

  function openMobileMenu() {
    if (!mobileMenu || !mobileToggle) return;
    mobileMenu.classList.add('open');
    mobileMenu.setAttribute('aria-hidden', 'false');
    mobileToggle.classList.add('active');
    mobileToggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('no-scroll');
  }

  function closeMobileMenu() {
    if (!mobileMenu || !mobileToggle) return;
    mobileMenu.classList.remove('open');
    mobileMenu.setAttribute('aria-hidden', 'true');
    mobileToggle.classList.remove('active');
    mobileToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('no-scroll');
  }

  if (mobileMenuClose) {
    mobileMenuClose.addEventListener('click', (e) => {
      e.stopPropagation();
      closeMobileMenu();
    });
  }

  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = mobileMenu.classList.contains('open');
      if (isOpen) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });

    // Close when clicking mobile navigation links (keep open on in-place language switch)
    mobileMenu.querySelectorAll('a').forEach(item => {
      item.addEventListener('click', () => {
        if (!isSubpage && item.hasAttribute('data-switch-lang')) return;
        closeMobileMenu();
      });
    });

    // Close when clicking on background outside inner content
    mobileMenu.addEventListener('click', (e) => {
      if (e.target === mobileMenu) {
        closeMobileMenu();
      }
    });

    // Close with Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
        closeMobileMenu();
      }
    });
  }

  // Mobile nav specialty accordion & desktop dropdown accessibility
  document.querySelectorAll('.mobile-nav-acc-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const acc = btn.closest('.mobile-nav-accordion');
      if (!acc) return;
      const isOpen = acc.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(isOpen));
    });
  });

  document.querySelectorAll('.nav-dropdown').forEach(dd => {
    const trigger = dd.querySelector('.nav-dropdown-trigger');
    if (!trigger) return;
    dd.addEventListener('mouseenter', () => trigger.setAttribute('aria-expanded', 'true'));
    dd.addEventListener('mouseleave', () => trigger.setAttribute('aria-expanded', 'false'));
    dd.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        dd.classList.remove('open');
        trigger.setAttribute('aria-expanded', 'false');
        trigger.focus();
      }
    });
  });

  // Practice area category filter
  const filterPills = document.querySelectorAll('.filter-pills .pill');
  const specCards = document.querySelectorAll('.specialties-grid .spec-card');

  filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      filterPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');

      const filterVal = pill.getAttribute('data-filter');

      specCards.forEach(card => {
        const cat = card.getAttribute('data-category');
        if (filterVal === 'all' || cat === filterVal) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 30);
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // Scroll Reveal Animations
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    reveals.forEach(el => observer.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('active'));
  }

  // Modals for Legal Information
  const modal = document.getElementById('legalModal');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalClose = document.getElementById('modalClose');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');

  function openModal(title, html) {
    if (!modal) return;
    modalTitle.textContent = title;
    modalBody.innerHTML = html;
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);
  if (modalClose) modalClose.addEventListener('click', closeModal);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  document.getElementById('openPrivacyModal')?.addEventListener('click', (e) => {
    e.preventDefault();
    const texts = legalContents[currentLang] || legalContents.ca;
    openModal(texts.privacyTitle, texts.privacyHtml);
  });

  document.getElementById('openLegalModal')?.addEventListener('click', (e) => {
    e.preventDefault();
    const texts = legalContents[currentLang] || legalContents.ca;
    openModal(texts.legalTitle, texts.legalHtml);
  });

  document.getElementById('openCookiesModal')?.addEventListener('click', (e) => {
    e.preventDefault();
    const texts = legalContents[currentLang] || legalContents.ca;
    openModal(texts.cookiesTitle, texts.cookiesHtml);
  });

  // Contact form submission with AJAX to contact.php
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');
  const submitBtn = document.getElementById('submitBtn');

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const name = document.getElementById('formName').value.trim();
      const email = document.getElementById('formEmail').value.trim();
      const phone = document.getElementById('formPhone')?.value.trim() || '';
      const area = document.getElementById('formArea')?.value || '';
      const message = document.getElementById('formMessage').value.trim();
      const consent = document.getElementById('formConsent').checked;
      const websiteHoneypot = document.getElementById('formWebsite')?.value || '';

      if (!name || !email || !message || !consent) {
        formFeedback.style.display = 'block';
        formFeedback.className = 'form-feedback error';
        formFeedback.textContent = currentLang === 'en'
          ? "Please fill in all required fields (*) and accept the privacy policy."
          : currentLang === 'ca'
            ? "Si us plau, omple tots els camps obligatoris (*) i accepta la política de privacitat."
            : "Por favor, completa todos los campos obligatorios (*) y acepta la política de privacidad.";
        return;
      }

      // Email basic format check
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        formFeedback.style.display = 'block';
        formFeedback.className = 'form-feedback error';
        formFeedback.textContent = currentLang === 'en'
          ? "Please enter a valid email address."
          : currentLang === 'ca'
            ? "Si us plau, introdueix una adreça de correu electrònic vàlida."
            : "Por favor, introduce una dirección de correo electrónico válida.";
        return;
      }

      // Loading state
      submitBtn.disabled = true;
      submitBtn.style.opacity = '0.7';
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = currentLang === 'en'
        ? "Sending inquiry..."
        : currentLang === 'ca' ? "Enviant consulta..." : "Enviando consulta...";

      try {
        let isFromChat = Boolean(window.__arsFromChat);
        try {
          if (sessionStorage.getItem('ars_from_chat_v1') === '1') {
            isFromChat = true;
          }
        } catch {
          // Ignore storage restrictions
        }

        const formData = new FormData();
        formData.append('name', name);
        formData.append('email', email);
        formData.append('phone', phone);
        formData.append('area', area);
        formData.append('message', message);
        formData.append('consent', consent ? '1' : '0');
        formData.append('lang', currentLang);
        formData.append('website', websiteHoneypot);
        formData.append('from_chat', isFromChat ? '1' : '0');

        const response = await fetch(contactActionUrl, {
          method: 'POST',
          body: formData
        });

        const result = await response.json().catch(() => ({}));

        if (response.ok && result.success) {
          // Form submission is counted server-side in contact.php (immune to adblockers)
          window.__arsFromChat = false;
          try {
            sessionStorage.removeItem('ars_from_chat_v1');
          } catch {
            // Ignore
          }
          contactForm.reset();
          formFeedback.style.display = 'block';
          formFeedback.className = 'form-feedback success';
          if (currentLang === 'en') {
            formFeedback.textContent = `Thank you, ${name}. We have successfully received your inquiry. A specialist attorney will contact you shortly.`;
          } else if (currentLang === 'es') {
            formFeedback.textContent = `Gracias, ${name}. Hemos recibido tu consulta correctamente. Un abogado del departamento correspondiente se pondrá en contacto contigo en breve.`;
          } else {
            formFeedback.textContent = `Gràcies, ${name}. Hem rebut la teva consulta correctament. Un advocat del departament corresponent es posarà en contacte amb tu en breu.`;
          }
        } else {
          throw new Error(result.error || 'submission_failed');
        }
      } catch (err) {
        formFeedback.style.display = 'block';
        formFeedback.className = 'form-feedback error';
        formFeedback.textContent = currentLang === 'en'
          ? "There was an error sending your message. Please call us at 938 795 876 or email info@arsadvocats.com."
          : currentLang === 'ca'
            ? "Hi ha hagut un error en enviar la consulta. Si us plau, truca'ns al 938 795 876 o escriu a info@arsadvocats.com."
            : "Ha ocurrido un error al enviar la consulta. Por favor, llámanos al 938 795 876 o escribe a info@arsadvocats.com.";
      } finally {
        submitBtn.disabled = false;
        submitBtn.style.opacity = '1';
        submitBtn.innerHTML = originalText;
      }
    });
  }

  // Pre-fill lawyer contact or practice area when clicking team/footer buttons
  document.querySelectorAll('[data-contact-lawyer]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const area = btn.getAttribute('data-contact-area');
      const lawyer = btn.getAttribute('data-contact-lawyer');
      const formArea = document.getElementById('formArea');
      const formMessage = document.getElementById('formMessage');

      if (formArea && area) {
        formArea.value = area;
      }
      if (formMessage && lawyer) {
        const prefix = currentLang === 'en'
          ? `Inquiry for ${lawyer}: `
          : currentLang === 'ca'
            ? `Consulta adreçada a ${lawyer}: `
            : `Consulta dirigida a ${lawyer}: `;
        if (!formMessage.value.startsWith(prefix) && formMessage.value === '') {
          formMessage.value = prefix;
        }
      }
    });
  });

  // Footer specialties click filter activation
  document.querySelectorAll('[data-spec-filter]').forEach(link => {
    link.addEventListener('click', () => {
      const filterCat = link.getAttribute('data-spec-filter');
      const matchingPill = document.querySelector(`.filter-pills .pill[data-filter="${filterCat}"]`);
      if (matchingPill) {
        matchingPill.click();
      }
    });
  });

  // 3D Tilt interaction on Hero Emblem Stage (responsive from anywhere on the web)
  const emblemStage = document.getElementById('heroEmblemStage');
  if (emblemStage && window.matchMedia('(pointer: fine)').matches) {
    let ticking = false;

    window.addEventListener('mousemove', (e) => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const rect = emblemStage.getBoundingClientRect();
          // Check if hero emblem is within or near the viewport
          if (rect.bottom > -100 && rect.top < window.innerHeight + 100) {
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;

            const deltaX = (e.clientX - centerX) / (window.innerWidth / 2);
            const deltaY = (e.clientY - centerY) / (window.innerHeight / 2);

            const rotateX = Math.max(-12, Math.min(12, deltaY * -10));
            const rotateY = Math.max(-12, Math.min(12, deltaX * 10));

            emblemStage.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
          }
          ticking = false;
        });
        ticking = true;
      }
    });

    document.addEventListener('mouseleave', () => {
      emblemStage.style.transition = 'transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
      emblemStage.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
      setTimeout(() => {
        emblemStage.style.transition = '';
      }, 800);
    });
  }

  // Interactive presentation photo color toggle (B/N <-> Color on click)
  const photoCard = document.getElementById('presentationPhotoCard');
  if (photoCard) {
    photoCard.addEventListener('click', () => {
      photoCard.classList.toggle('is-colored');
    });

    photoCard.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        photoCard.classList.toggle('is-colored');
      }
    });
  }

  // Subtle Background Parallax (Hero & Presentation)
  const heroSection = document.getElementById('hero');
  const heroBgOverlay = heroSection?.querySelector('.hero-bg-overlay');
  const presSection = document.getElementById('presentacio');
  const presBgOverlay = presSection?.querySelector('.presentation-bg-overlay');

  if ((heroBgOverlay || presBgOverlay) && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let parallaxTicking = false;
    const updateParallax = () => {
      const scrollY = window.scrollY;
      if (heroSection && heroBgOverlay && scrollY <= heroSection.offsetHeight + 100) {
        heroBgOverlay.style.transform = `translate3d(0, ${(scrollY * 0.22).toFixed(1)}px, 0)`;
      }
      if (presSection && presBgOverlay) {
        const rect = presSection.getBoundingClientRect();
        const vh = window.innerHeight;
        if (rect.bottom > -100 && rect.top < vh + 100) {
          const centerDelta = (vh * 0.5) - (rect.top + rect.height * 0.5);
          const offset = Math.max(-80, Math.min(80, centerDelta * 0.16));
          presBgOverlay.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
        }
      }
      parallaxTicking = false;
    };
    updateParallax();
    window.addEventListener('scroll', () => {
      if (!parallaxTicking) {
        window.requestAnimationFrame(updateParallax);
        parallaxTicking = true;
      }
    }, { passive: true });
  }

  // =========================================================================
  // Anonymous RGPD-compliant Usage & Traffic Source Counter (no cookies/PII)
  // =========================================================================
  window.arsTrack = function (eventOrList) {
    try {
      const host = window.location.hostname;
      if (host !== 'www.arsadvocats.com' && host !== 'arsadvocats.com' && host !== 'localhost' && host !== '127.0.0.1') {
        return;
      }
      const events = Array.isArray(eventOrList) ? eventOrList : [eventOrList];
      const payload = JSON.stringify({ events });
      fetch('/estadistiques.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: payload,
        keepalive: true,
        credentials: 'omit'
      }).catch(() => {
        try {
          if (navigator.sendBeacon) {
            const blob = new Blob([payload], { type: 'application/json' });
            navigator.sendBeacon('/estadistiques.php', blob);
          }
        } catch {
          // Ignore fallback errors
        }
      });
    } catch {
      // Never impact UX
    }
  };

  // Track visit source once per browser session
  try {
    if (!sessionStorage.getItem('ars_visit_tracked_v1')) {
      sessionStorage.setItem('ars_visit_tracked_v1', '1');
      const ref = (document.referrer || '').toLowerCase();
      const utm = (new URLSearchParams(window.location.search).get('utm_source') || '').toLowerCase();
      const src = `${ref} ${utm}`;

      if (/chatgpt\.com|chat\.openai\.com|openai\.com/.test(src)) {
        window.arsTrack(['visit_ai', 'ai_chatgpt']);
      } else if (/perplexity\.ai/.test(src)) {
        window.arsTrack(['visit_ai', 'ai_perplexity']);
      } else if (/gemini\.google\.com|bard\.google\.com/.test(src)) {
        window.arsTrack(['visit_ai', 'ai_gemini']);
      } else if (/claude\.ai/.test(src)) {
        window.arsTrack(['visit_ai', 'ai_claude']);
      } else if (/copilot\.microsoft\.com|you\.com|phind\.com|kagi\.com/.test(src)) {
        window.arsTrack(['visit_ai', 'ai_other']);
      } else if (/google\.|bing\.com|duckduckgo\.com|yahoo\.|ecosia\.org|startpage\.com/.test(src)) {
        window.arsTrack('visit_google');
      } else if (/instagram\.com|linkedin\.com|facebook\.com|fb\.com|t\.co|x\.com|twitter\.com/.test(src)) {
        window.arsTrack('visit_social');
      } else {
        window.arsTrack('visit_direct');
      }
    }
  } catch {
    // Ignore private-mode storage restrictions
  }

  // Track direct website WhatsApp, phone (tel:), and email (mailto:) clicks
  document.addEventListener('click', (e) => {
    const waLink = e.target.closest('a[href*="wa.me"]');
    if (waLink && !waLink.closest('#arsChatPanel')) {
      window.arsTrack('web_wa');
      return;
    }
    const telLink = e.target.closest('a[href^="tel:"]');
    if (telLink) {
      window.arsTrack('web_tel');
      return;
    }
    const mailLink = e.target.closest('a[href^="mailto:"]');
    if (mailLink) {
      window.arsTrack('web_mailto');
    }
  });

  // Dynamic rotation of verified Google reviews from assets/data/reviews.json
  const reviewsGrid = document.querySelector('#opinions .reviews-grid');
  const rotateReviewsBtn = document.getElementById('rotateReviewsBtn');
  if (reviewsGrid) {
    const stylesHref = document.querySelector('link[rel="stylesheet"][href*="styles.css"]')?.getAttribute('href') || 'styles.css';
    const reviewsUrl = stylesHref.replace(/styles\.css.*$/, 'assets/data/reviews.json');
    let poolData = null;
    let currentOffset = 0;

    try {
      const prev = Number(sessionStorage.getItem('ars_reviews_offset') || '0');
      currentOffset = Number.isFinite(prev) ? prev : 0;
    } catch {
      currentOffset = 0;
    }

    const renderReviewsBatch = (offset) => {
      if (!poolData || !Array.isArray(poolData.reviews) || poolData.reviews.length <= 4) return;
      const cards = reviewsGrid.querySelectorAll('.review-card');
      const total = poolData.reviews.length;
      const lang = document.documentElement.lang || 'ca';

      cards.forEach((card, i) => {
        const rev = poolData.reviews[(offset + i) % total];
        if (!rev) return;
        const authorEl = card.querySelector('.review-author');
        const metaEl = card.querySelector('.review-meta');
        const quoteEl = card.querySelector('.review-quote');
        if (authorEl) authorEl.textContent = rev.author;
        if (metaEl && rev.dates) metaEl.textContent = rev.dates[lang] || rev.dates.ca || '';
        if (quoteEl) quoteEl.textContent = `«${rev.quote}»`;
      });

      try {
        sessionStorage.setItem('ars_reviews_offset', String((offset + 4) % total));
      } catch {
        // Ignore storage restrictions
      }
    };

    fetch(reviewsUrl)
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        if (!json || !Array.isArray(json.reviews) || json.reviews.length <= 4) return;
        poolData = json;
        if (currentOffset > 0) {
          renderReviewsBatch(currentOffset);
        } else {
          try {
            sessionStorage.setItem('ars_reviews_offset', '4');
          } catch {
            // Ignore
          }
        }
      })
      .catch(() => {});

    if (rotateReviewsBtn) {
      rotateReviewsBtn.addEventListener('click', () => {
        rotateReviewsBtn.blur();
        if (!poolData || !Array.isArray(poolData.reviews) || poolData.reviews.length <= 4) return;
        currentOffset = (currentOffset + 4) % poolData.reviews.length;
        reviewsGrid.classList.add('is-rotating');
        setTimeout(() => {
          const prevBtnTop = rotateReviewsBtn.getBoundingClientRect().top;
          renderReviewsBatch(currentOffset);
          const nextBtnTop = rotateReviewsBtn.getBoundingClientRect().top;
          const delta = nextBtnTop - prevBtnTop;
          if (Math.abs(delta) > 1) {
            window.scrollBy({ top: delta, left: 0, behavior: 'instant' });
          }
          reviewsGrid.classList.remove('is-rotating');
        }, 160);
      });
    }

    document.addEventListener('click', (e) => {
      if (e.target.closest('[data-switch-lang]') && poolData) {
        setTimeout(() => renderReviewsBatch(currentOffset), 60);
      }
    });
  }
});
