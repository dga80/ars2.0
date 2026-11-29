/**
 * Trilingual content data for Specialty Trunk Pages (Part 2):
 * 4. immobiliari (Real Estate, Evictions, Leases & Homeowners Associations — Cards 03, 06 — Anna Camps)
 * 5. mercantil (Corporate/Commercial Law, Insolvency & Second Chance Law — Cards 14, 15 — Àlex Reus)
 * 6. civil (Civil Law, Contracts, Debt Collection, Banking & Traffic Accidents — Cards 04, 05, 07, 11 — Roger Subirana)
 */

export const SPECIALTIES_PART_2 = [
  // =========================================================================
  // 4. DRET IMMOBILIARI, DESNONAMENTS I COMUNITATS (Cards 03, 06)
  // =========================================================================
  {
    key: 'immobiliari',
    slugs: {
      ca: 'advocat-immobiliari-desnonaments-granollers',
      es: 'es/abogado-inmobiliario-desahucios-granollers',
      en: 'en/real-estate-evictions-lawyer-granollers',
    },
    partnerId: 'anna-camps',
    partnerPhoto: 'assets/images/anna.jpg',
    partnerName: 'Anna Camps',
    partnerAreaCode: 'immobiliari',
    pillarIcons: ['home', 'building', 'file', 'scale'],
    langs: {
      ca: {
        title: "Advocats Immobiliaris i Desnonaments a Granollers | Lloguers i Comunitats | ARS Advocats",
        description:
          "Advocats especialistes en Dret Immobiliari, Desnonaments, Arrendaments i Comunitats de Propietaris al centre de Granollers (ARS Advocats). Recuperació d'immobles, lloguers, compravendes i propietat horitzontal.",
        keywords:
          "advocat immobiliari Granollers, advocat desnonaments Granollers, advocat lloguers Granollers, comunitats de propietaris Granollers, propietat horitzontal Catalunya, contracte arres Granollers, ARS Advocats, Anna Camps",
        ogImageAlt: "ARS Advocats — Advocats Immobiliaris i Desnonaments a Granollers",
        breadcrumbCurrent: "Dret Immobiliari, Desnonaments i Comunitats",
        hero: {
          badge: "Departament de Dret Immobiliari · Granollers i Vallès Oriental",
          h1_1: "Advocats Immobiliaris,",
          h1_2: "Desnonaments i Comunitats",
          h1_3: "al centre de Granollers.",
          lead:
            "A <strong>ARS Advocats i Assessors</strong> comptem amb una àrea especialitzada en <strong>Dret Immobiliari, Arrendaments Urbans i Propietat Horitzontal a Granollers</strong> (Carrer de Barcelona, 7, 1r), amb l'advocada <strong>Anna Camps</strong> i el soci director <strong>Roger Subirana</strong>. Defensem propietaris, arrendadors, compradors i comunitats de veïns en desnonaments, contractes de lloguer i compravenda, vicis constructius i reclamacions a morosos.",
          ctaPrimary: "Sol·licita Consulta Immobiliària",
          ctaSecondary: "Preguntes freqüents",
          asideKicker: "Protecció de la propietat",
          asideTitle: "Seguretat jurídica en lloguers, compravendes i finques",
          asideDesc:
            "La normativa d'habitatge i arrendaments urbans i el Llibre Cinquè del Codi Civil de Catalunya exigeixen rigor tècnic en cada requeriment previ, contracte o demanda judicial.",
          asidePoints: [
            "<strong>Desnonaments i reclamació de rendes:</strong> actuació àgil davant l'impagament de lloguer o la finalització del contracte.",
            "<strong>Contractes blindats:</strong> redacció i revisió de lloguers d'habitatge, local comercial, arres i compravendes.",
            "<strong>Comunitats de propietaris:</strong> reclamació de quotes a morosos i impugnació d'acords segons la llei catalana.",
          ],
          asidePhoneLabel: "Consulta telefònica directa:",
        },
        services: {
          kicker: "ÀREES D'ACTUACIÓ IMMOBILIÀRIA",
          title: "Assessorament i litigació en arrendaments, desnonaments, compravendes i comunitats",
          subtitle:
            "Protegim el patrimoni immobiliari de particulars, inversors i comunitats de propietaris a Granollers i el Vallès Oriental.",
          pillars: [
            {
              id: "desnonaments",
              title: "Desnonaments i Recuperació d'Immobles",
              intro:
                "Iniciem i tramitem procediments judicials per recuperar la possessió d'habitatges i locals de negoci i reclamar les rendes i subministraments deguts.",
              items: [
                "<strong>Desnonament per impagament de rendes:</strong> acumulació de l'acció de recuperació del pis o local i la reclamació de deute.",
                "<strong>Desnonament per expiració del termini:</strong> recuperació de l'immoble quan finalitza la durada legal o pactada del contracte.",
                "<strong>Desnonament per precari i ocupació sense títol:</strong> accions civils per recuperar finques cedides sense contracte o ocupades.",
                "<strong>Requeriment previ fefaent (burofax):</strong> preparació tècnica per impedir l'enervació del desnonament quan convé al propietari.",
              ],
            },
            {
              id: "arrendaments-compravendes",
              title: "Contractes d'Arrendament, Arres i Compravenda",
              intro:
                "Redactem i revisem contractes immobiliaris per prevenir clàusules nul·les, incompliments o pèrdues d'arres abans de signar.",
              items: [
                "<strong>Arrendament d'habitatge i local comercial:</strong> adaptació a la LAU vigent, garanties addicionals, actualitzacions i obres.",
                "<strong>Contractes d'arres penitencials i compravenda:</strong> verificació de càrregues registrals, urbanístiques i condicions de finançament.",
                "<strong>Resolució d'arres i incompliments:</strong> reclamació del doble de les arres o retenció per incompliment de la part contrària.",
                "<strong>Opció de compra i permuta immobiliària:</strong> assessorament jurídic en operacions patrimonials i promoció.",
              ],
            },
            {
              id: "comunitats-propietaris",
              title: "Comunitats de Propietaris i Propietat Horitzontal",
              intro:
                "Assessorem presidències, administradors de finques i propietaris segons el règim de Propietat Horitzontal del Llibre Cinquè del Codi Civil de Catalunya.",
              items: [
                "<strong>Reclamació de quotes a propietaris morosos:</strong> procediment monitori especial comunitari i embargament preventiu.",
                "<strong>Impugnació d'acords comunitaris:</strong> accions contra acords contraris a la llei, als estatuts o greument perjudicials.",
                "<strong>Activitats molestes, insalubres o prohibides:</strong> acció de cessació davant pisos turístics no permesos o molèsties greus.",
                "<strong>Obres en elements comuns i estatuts:</strong> majories legals per a ascensors, accessibilitat, façanes i modificació d'estatuts.",
              ],
            },
            {
              id: "defectes-constructius",
              title: "Vicis Ocults, Defectes Constructius i Drets Reals",
              intro:
                "Reclamem la reparació o indemnització per patologies d'edificació i resolem conflictes de propietat, servituds i límits entre finques.",
              items: [
                "<strong>Defectes de construcció (LOE):</strong> reclamació contra promotors, constructors i tècnics per fissures, humitats o vicis estructurals.",
                "<strong>Vicis ocults en compravenda de segona mà:</strong> accions de sanejament o reducció del preu per defectes greus preexistents.",
                "<strong>Extinció de condomini i copropietat:</strong> divisió d'immobles compartits entre copropietaris o ex-parelles.",
                "<strong>Servituds, usucapió i desfitament:</strong> defensa de drets reals, parets mitgeres i límits de finques.",
              ],
            },
          ],
        },
        process: {
          kicker: "METODOLOGIA EN DRET IMMOBILIARI",
          title: "Com gestionem un desnonament o conflicte immobiliari a Granollers",
          subtitle:
            "Actuació ordenada i rigorosa per complir tots els requisits de procedibilitat i escurçar al màxim els terminis de recuperació.",
          steps: [
            {
              num: "01",
              title: "Revisió del títol i requeriment fefaent",
              desc:
                "Analitzem el contracte d'arrendament, d'arres o els acords de la comunitat i enviem el burofax o requeriment previ complint tots els requisits legals per blindar la futura demanda.",
            },
            {
              num: "02",
              title: "Negociació de lliurament de claus o demanda judicial",
              desc:
                "Valorem si és viable un acord de lliurament voluntari de claus amb condonació parcial o calendari de pagament; si no hi ha resposta, presentem demanda davant els Jutjats de Primera Instància de Granollers.",
            },
            {
              num: "03",
              title: "Llançament, recuperació de possessió i execució",
              desc:
                "Fem el seguiment processal fins a la recuperació efectiva de la possessió de l'immoble i tramitem l'execució dinerària sobre comptes, salaris o béns del deutor per cobrar les quantitats pendents.",
            },
          ],
        },
        partner: {
          kicker: "REFERENT DE L'ÀREA IMMOBILIÀRIA",
          role: "Advocada · Especialista en Dret Immobiliari, Civil i Penal (juntament amb Roger Subirana)",
          photoAlt: "Anna Camps - Advocada Especialista en Dret Immobiliari a ARS Advocats Granollers",
          p1:
            "<strong>Anna Camps</strong> és Llicenciada en Dret per la <strong>Universitat Autònoma de Barcelona (UAB)</strong> i Postgrau de Pràctica Jurídica en <strong>Dret Civil i Penal</strong>, amb especialització i sòlida trajectòria en <strong>Dret Immobiliari i Arrendaments Urbans</strong>.",
          p2:
            "Treballa en estreta coordinació amb el soci director <strong>Roger Subirana</strong> en l'assessorament de propietaris, compradors i comunitats de propietaris de Granollers i el Vallès Oriental, tant en la redacció preventiva de contractes com en la litigació civil davant els jutjats.",
          badge: "Especialista en Dret Immobiliari, Arrendaments i Propietat Horitzontal",
          ctaConsult: "Concertar cita amb l'Àrea Immobiliària",
          ctaTeam: "Conèixer tot l'equip d'ARS",
        },
        faq: {
          kicker: "PREGUNTES FREQÜENTS DE DRET IMMOBILIARI",
          title: "Dubtes habituals sobre desnonaments, lloguers, arres i comunitats a Granollers",
          subtitle:
            "Respostes pràctiques sobre la Llei d'Arrendaments Urbans i el Codi Civil de Catalunya en matèria immobiliària.",
          items: [
            {
              q: "Quants mesos d'impagament de lloguer calen per iniciar un desnonament?",
              a:
                "Legalment, l'impagament d'una sola mensualitat de renda o de les quantitats assimilades (com subministraments o IBI quan estan pactats al contracte) ja faculta el propietari per iniciar accions. Tot i això, abans de presentar la demanda de desnonament als Jutjats de Granollers, sovint és molt recomanable enviar un burofax fefaent reclamant el deute: si transcorren 30 dies sense pagament abans d'interposar la demanda, l'arrendatari ja no podrà enervar (paralitzar) el desnonament pagant a última hora.",
            },
            {
              q: "Es poden reclamar alhora la recuperació del pis i les rendes impagades?",
              a:
                "Sí. En la mateixa demanda de judici verbal de desnonament s'acumula l'acció de resolució del contracte i recuperació de la possessió de l'habitatge o local amb l'acció de reclamació de totes les rendes vençudes i les que es continuïn meritant fins al lliurament efectiu de les claus, podent també dirigir la reclamació contra els avaladors o fiadors solidaris.",
            },
            {
              q: "Per què és important revisar un contracte d'arres abans de signar la compra d'un pis?",
              a:
                "El contracte d'arres fixa les condicions essencials de la futura compravenda, el termini màxim per anar a notaria i les penalitzacions en cas d'incompliment (en les arres penitencials, perdre l'import lliurat o retornar-lo duplicat). A Catalunya, a més, l'article 621-49 del Codi Civil de Catalunya permet pactar una clàusula de desistiment sense pèrdua d'arres si el banc denega la hipoteca, però cal redactar-la amb precisió jurídica abans de signar.",
            },
            {
              q: "Com pot una comunitat de propietaris cobrar el deute d'un veí morós?",
              a:
                "Després d'aprovar la liquidació del deute en junta de propietaris, emetre el certificat d'impagament i notificar-lo fefaentment al deutor, la comunitat pot interposar un procediment monitori especial davant els Jutjats de Primera Instància de Granollers. La llei catalana atorga a més una afectació real i preferència de cobrament sobre el mateix pis o local pels deutes comunitaris dels últims anys.",
            },
            {
              q: "Quin termini hi ha per impugnar un acord de la junta de propietaris a Catalunya?",
              a:
                "Segons el Llibre Cinquè del Codi Civil de Catalunya, el termini per impugnar judicialment un acord de la junta de propietaris és d'1 any si l'acord és contrari a les lleis o al títol de constitució/estatuts, i de 3 mesos si és contrari als interessos de la comunitat o greument perjudicial per a un propietari, comptats des de la notificació de l'acta. Cal haver votat en contra (o haver estat absent i oposar-s'hi en termini) i estar al corrent de pagament.",
            },
            {
              q: "Quins terminis hi ha per reclamar defectes de construcció o vicis ocults en un habitatge?",
              a:
                "En edificació d'obra nova (Llei d'Ordenació de l'Edificació), els terminis de garantia són d'1 any per a defectes d'acabat, 3 anys per a defectes d'habitabilitat (com humitats, filtracions o aïllament) i 10 anys per a defectes estructurals, amb un termini de 2 anys des que apareix el dany per exercir l'acció. En compravendes de segona mà regides pel Codi Civil de Catalunya, cal reclamar la manca de conformitat sense demora i dins dels terminis legals de garantia.",
            },
          ],
          disclaimer:
            "Nota informativa: les respostes anteriors ofereixen una orientació general; cada contracte d'arrendament, compravenda o estatut comunitari requereix la revisió específica per un advocat del despatx.",
        },
        contact: {
          kicker: "CONSULTA IMMOBILIÀRIA DIRECTA",
          title1: "Protegim el teu",
          title2: "immoble o comunitat.",
          lead:
            "Demana cita al nostre despatx al centre de Granollers o per videoconferència. Revisarem el teu contracte, situació d'impagament o conflicte comunitari.",
          formHeading: "Sol·licitar Consulta de Dret Immobiliari",
          lblArea: "Assumpte de la consulta immobiliària",
          areaOptions: [
            ["immobiliari", "Desnonament i Reclamació de Rendes Impagades"],
            ["immobiliari", "Redacció o Revisió de Contracte de Lloguer, Arres o Compravenda"],
            ["comunitats", "Comunitats de Propietaris i Propietat Horitzontal"],
            ["contractes", "Defectes Constructius o Vicis Ocults"],
          ],
          lblMsg: "Breu explicació del cas immobiliari *",
          phMsg: "Indica'ns breument si es tracta d'un impagament de lloguer, finalització de contracte, revisió d'arres o assumpte de comunitat de propietaris...",
          submit: "Envia la consulta immobiliària",
          waText: "Hola, volia sol·licitar una consulta amb l'àrea de Dret Immobiliari d'ARS Advocats a Granollers.",
        },
      },

      es: {
        title: "Abogados Inmobiliarios y Desahucios en Granollers | Alquileres | ARS Advocats",
        description:
          "Abogados especialistas en Derecho Inmobiliario, Desahucios, Arrendamientos y Comunidades de Propietarios en el centro de Granollers (ARS Advocats). Recuperación de viviendas, alquileres, arras y propiedad horizontal.",
        keywords:
          "abogado inmobiliario Granollers, abogado desahucios Granollers, abogado alquileres Granollers, comunidades de propietarios Granollers, propiedad horizontal Cataluña, contrato de arras Granollers, ARS Advocats, Anna Camps",
        ogImageAlt: "ARS Advocats — Abogados Inmobiliarios y Desahucios en Granollers",
        breadcrumbCurrent: "Derecho Inmobiliario, Desahucios y Comunidades",
        hero: {
          badge: "Departamento de Derecho Inmobiliario · Granollers y Vallès Oriental",
          h1_1: "Abogados Inmobiliarios,",
          h1_2: "Desahucios y Comunidades",
          h1_3: "en el centro de Granollers.",
          lead:
            "En <strong>ARS Advocats i Assessors</strong> contamos con un área especializada en <strong>Derecho Inmobiliario, Arrendamientos Urbanos y Propiedad Horizontal en Granollers</strong> (Carrer de Barcelona, 7, 1r), con la abogada <strong>Anna Camps</strong> y el socio director <strong>Roger Subirana</strong>. Defendemos a propietarios, arrendadores, compradores y comunidades de propietarios en desahucios, contratos de alquiler y compraventa, vicios constructivos y reclamaciones a morosos.",
          ctaPrimary: "Solicitar Consulta Inmobiliaria",
          ctaSecondary: "Preguntas frecuentes",
          asideKicker: "Defensa de la propiedad",
          asideTitle: "Seguridad jurídica en alquileres, compraventas y fincas",
          asideDesc:
            "La legislación de arrendamientos urbanos y el Libro Quinto del Código Civil de Cataluña exigen máxima precisión técnica en cada requerimiento previo, contrato o demanda judicial.",
          asidePoints: [
            "<strong>Desahucios y reclamación de rentas:</strong> actuación ágil ante el impago de alquiler o vencimiento de contrato.",
            "<strong>Contratos con garantías:</strong> redacción y revisión de alquileres de vivienda, local comercial, arras y compraventas.",
            "<strong>Comunidades de propietarios:</strong> reclamación de cuotas a morosos e impugnación de acuerdos en Cataluña.",
          ],
          asidePhoneLabel: "Atención telefónica directa:",
        },
        services: {
          kicker: "ÁREAS DE ACTUACIÓN INMOBILIARIA",
          title: "Asesoramiento y litigación en alquileres, desahucios, compraventas y comunidades",
          subtitle:
            "Protegemos el patrimonio inmobiliario de particulares, inversores y comunidades de vecinos en Granollers y el Vallès Oriental.",
          pillars: [
            {
              id: "desahucios",
              title: "Desahucios y Recuperación de Inmuebles",
              intro:
                "Tramitamos procedimientos judiciales para recuperar la posesión de viviendas y locales comerciales y reclamar las rentas y suministros adeudados.",
              items: [
                "<strong>Desahucio por impago de rentas:</strong> acumulación de la recuperación del inmueble y la reclamación de las cantidades debidas.",
                "<strong>Desahucio por finalización de contrato:</strong> recuperación de la posesión al vencer el plazo legal o pactado del arrendamiento.",
                "<strong>Desahucio por precario y ocupación sin título:</strong> acciones civiles para recuperar inmuebles cedidos sin contrato u ocupados.",
                "<strong>Requerimiento previo por burofax:</strong> preparación técnica para evitar la enervación del desahucio cuando interesa al propietario.",
              ],
            },
            {
              id: "arrendamientos-compraventas",
              title: "Contratos de Alquiler, Arras y Compraventa",
              intro:
                "Redactamos y revisamos contratos inmobiliarios para prevenir cláusulas nulas, incumplimientos o pérdidas económicas antes de firmar.",
              items: [
                "<strong>Alquiler de vivienda y local de negocio:</strong> adaptación a la LAU vigente, garantías adicionales, actualizaciones y obras.",
                "<strong>Contratos de arras penitenciales y compraventa:</strong> verificación de cargas registrales, urbanísticas y cláusulas de financiación.",
                "<strong>Resolución de arras e incumplimientos:</strong> reclamación del doble de las arras o retención por incumplimiento de la otra parte.",
                "<strong>Opción de compra y permuta inmobiliaria:</strong> asesoramiento jurídico en operaciones patrimoniales.",
              ],
            },
            {
              id: "comunidades-propietarios",
              title: "Comunidades de Propietarios y Propiedad Horizontal",
              intro:
                "Asesoramos a presidentes, administradores de fincas y propietarios conforme al régimen de Propiedad Horizontal del Libro Quinto del Código Civil de Cataluña.",
              items: [
                "<strong>Reclamación de deudas a vecinos morosos:</strong> procedimiento monitorio comunitario y embargo preventivo de bienes.",
                "<strong>Impugnación de acuerdos comunitarios:</strong> acciones frente a acuerdos contrarios a la ley, estatutos o lesivos.",
                "<strong>Actividades molestas o prohibidas:</strong> acción de cesación frente a usos no permitidos o molestias reiteradas.",
                "<strong>Obras en elementos comunes y estatutos:</strong> mayorías legales para ascensores, accesibilidad, fachadas y reforma de estatutos.",
              ],
            },
            {
              id: "defectos-constructivos",
              title: "Vicios Ocultos, Defectos Constructivos y Copropiedad",
              intro:
                "Reclamamos la reparación o indemnización por patologías de edificación y resolvemos situaciones de copropiedad, servidumbres y lindes.",
              items: [
                "<strong>Defectos de construcción (LOE):</strong> reclamación frente a promotores, constructores y técnicos por humedades, fisuras o fallos estructurales.",
                "<strong>Vicios ocultos en vivienda usada:</strong> acciones de saneamiento, reparación o rebaja del precio por defectos graves preexistentes.",
                "<strong>Extinción de condominio:</strong> división de inmuebles en copropiedad entre familiares, socios o exparejas.",
                "<strong>Servidumbres, usucapión y deslindes:</strong> defensa de derechos reales y límites entre fincas.",
              ],
            },
          ],
        },
        process: {
          kicker: "METODOLOGÍA EN DERECHO INMOBILIARIO",
          title: "Cómo gestionamos un desahucio o conflicto inmobiliario en Granollers",
          subtitle:
            "Actuación rigurosa y ágil para cumplir todos los requisitos procesales y acortar al máximo los tiempos de recuperación o cobro.",
          steps: [
            {
              num: "01",
              title: "Revisión documental y requerimiento fehaciente",
              desc:
                "Analizamos el contrato de alquiler, arras o certificación comunitaria y remitimos el burofax previo con todos los requisitos legales para blindar la viabilidad de la demanda.",
            },
            {
              num: "02",
              title: "Negociación de entrega de llaves o demanda judicial",
              desc:
                "Valoramos si es factible un acuerdo de entrega inmediata de llaves; en caso contrario, presentamos demanda ante los Juzgados de Primera Instancia de Granollers.",
            },
            {
              num: "03",
              title: "Lanzamiento, recuperación de posesión y embargo",
              desc:
                "Impulsamos el procedimiento hasta la recuperación efectiva del inmueble y ejecutamos la reclamación dineraria sobre cuentas, nóminas o bienes del deudor.",
            },
          ],
        },
        partner: {
          kicker: "REFERENTE DEL ÁREA INMOBILIARIA",
          role: "Abogada · Especialista en Derecho Inmobiliario, Civil y Penal (junto con Roger Subirana)",
          photoAlt: "Anna Camps - Abogada Especialista en Derecho Inmobiliario en ARS Advocats Granollers",
          p1:
            "<strong>Anna Camps</strong> es Licenciada en Derecho por la <strong>Universitat Autònoma de Barcelona (UAB)</strong> y Posgrado de Práctica Jurídica en <strong>Derecho Civil y Penal</strong>, con especialización y sólida experiencia en <strong>Derecho Inmobiliario y Arrendamientos Urbanos</strong>.",
          p2:
            "Trabaja en estrecha coordinación con el socio director <strong>Roger Subirana</strong> en el asesoramiento a propietarios, compradores y comunidades de propietarios de Granollers y el Vallès Oriental, tanto en contratación preventiva como en litigación ante los juzgados.",
          badge: "Especialista en Derecho Inmobiliario, Arrendamientos y Propiedad Horizontal",
          ctaConsult: "Concertar cita con el Área Inmobiliaria",
          ctaTeam: "Conocer a todo el equipo de ARS",
        },
        faq: {
          kicker: "PREGUNTAS FRECUENTES DE DERECHO INMOBILIARIO",
          title: "Dudas habituales sobre desahucios, alquileres, arras y comunidades en Granollers",
          subtitle:
            "Respuestas claras sobre la Ley de Arrendamientos Urbanos y el Código Civil de Cataluña en materia inmobiliaria.",
          items: [
            {
              q: "¿Cuántos meses de impago de alquiler hacen falta para iniciar un desahucio?",
              a:
                "Legalmente, el impago de una sola mensualidad de renta o de cantidades asimiladas (como suministros o IBI pactados en el contrato) ya permite al propietario iniciar acciones. Antes de presentar la demanda de desahucio ante los Juzgados de Granollers, suele ser muy recomendable remitir un burofax fehaciente reclamando la deuda: si transcurren 30 días sin pago antes de presentar la demanda, el inquilino ya no podrá enervar (paralizar) el desahucio pagando a última hora.",
            },
            {
              q: "¿Se pueden reclamar a la vez la recuperación de la vivienda y las rentas impagadas?",
              a:
                "Sí. En la misma demanda de juicio verbal de desahucio se acumula la resolución del contrato y entrega de posesión del piso o local con la reclamación de todas las rentas vencidas y las que se sigan devengando hasta la entrega efectiva de las llaves, pudiendo dirigirse también contra fiadores o avalistas solidarios.",
            },
            {
              q: "¿Por qué es importante revisar un contrato de arras antes de comprar una vivienda?",
              a:
                "El contrato de arras fija las condiciones vinculantes de la compraventa, el plazo para escriturar ante notario y las penalizaciones por incumplimiento (en las arras penitenciales, perder la suma entregada o devolverla duplicada). En Cataluña, además, el artículo 621-49 del Código Civil de Cataluña permite pactar la devolución de las arras sin penalización si el banco deniega la hipoteca, pero exige que dicha cláusula esté redactada con precisión jurídica antes de firmar.",
            },
            {
              q: "¿Cómo puede una comunidad de propietarios reclamar la deuda a un vecino moroso?",
              a:
                "Una vez aprobada la liquidación de la deuda en junta de propietarios, emitido el certificado de impago y notificado fehacientemente al propietario deudor, la comunidad puede presentar una demanda de procedimiento monitorio especial ante los Juzgados de Primera Instancia de Granollers. La ley catalana otorga además afección real y preferencia de cobro sobre el propio inmueble por las cuotas impagadas de los últimos años.",
            },
            {
              q: "¿Qué plazo existe para impugnar un acuerdo de la comunidad de propietarios en Cataluña?",
              a:
                "Conforme al Libro Quinto del Código Civil de Cataluña, el plazo para impugnar judicialmente un acuerdo de la junta es de 1 año si es contrario a las leyes o a los estatutos, y de 3 meses si es contrario a los intereses de la comunidad o gravemente perjudicial para un propietario, contados desde la notificación del acta. Es requisito haber votado en contra (o haber estado ausente y oponerse en plazo) y hallarse al corriente de pago.",
            },
            {
              q: "¿Qué plazos hay para reclamar defectos de construcción o vicios ocultos en una vivienda?",
              a:
                "En obra nueva (Ley de Ordenación de la Edificación), los plazos de garantía son de 1 año para defectos de acabado, 3 años para defectos de habitabilidad (humedades, filtraciones, aislamiento) y 10 años para daños estructurales, disponiendo de 2 años desde que se manifiesta el daño para ejercitar la acción. En compraventas de segunda mano regidas por el Código Civil de Cataluña, debe notificarse y reclamarse la falta de conformidad dentro de los plazos legales de garantía.",
            },
          ],
          disclaimer:
            "Nota informativa: las respuestas anteriores ofrecen orientación general; cada contrato de alquiler, arras o estatuto comunitario requiere revisión específica por un abogado del despacho.",
        },
        contact: {
          kicker: "CONSULTA INMOBILIARIA DIRECTA",
          title1: "Protejamos tu",
          title2: "inmueble o comunidad.",
          lead:
            "Concierta cita en nuestro despacho en el centro de Granollers o por videoconferencia. Revisaremos tu contrato, situación de impago o conflicto comunitario.",
          formHeading: "Solicitar Consulta de Derecho Inmobiliario",
          lblArea: "Asunto de la consulta inmobiliaria",
          areaOptions: [
            ["immobiliari", "Desahucio y Reclamación de Rentas Impagadas"],
            ["immobiliari", "Redacción o Revisión de Alquiler, Arras o Compraventa"],
            ["comunitats", "Comunidades de Propietarios y Propiedad Horizontal"],
            ["contractes", "Defectos Constructivos o Vicios Ocultos"],
          ],
          lblMsg: "Breve explicación del asunto inmobiliario *",
          phMsg: "Indícanos brevemente si se trata de un impago de alquiler, fin de contrato, revisión de arras o asunto de comunidad de propietarios...",
          submit: "Enviar consulta inmobiliaria",
          waText: "Hola, quería solicitar una consulta con el área de Derecho Inmobiliario de ARS Advocats en Granollers.",
        },
      },

      en: {
        title: "Real Estate & Eviction Lawyers in Granollers (Barcelona) | Leases | ARS Advocats",
        description:
          "Real estate, eviction, tenancy, and homeowners association lawyers in downtown Granollers (ARS Advocats). Property repossession, commercial & residential leases, purchase contracts, and HOA law.",
        keywords:
          "real estate lawyer Granollers, eviction lawyer Granollers, tenancy lawyer Barcelona, homeowners association lawyer Catalonia, property purchase arras contract Spain, ARS Advocats, Anna Camps",
        ogImageAlt: "ARS Advocats — Real Estate & Eviction Lawyers in Granollers",
        breadcrumbCurrent: "Real Estate, Evictions & Homeowners Associations",
        hero: {
          badge: "Real Estate & Tenancy Law Department · Granollers & Barcelona",
          h1_1: "Real Estate, Evictions",
          h1_2: "& Tenancy Lawyers",
          h1_3: "in downtown Granollers.",
          lead:
            "At <strong>ARS Advocats i Assessors</strong>, our specialized <strong>Real Estate, Urban Leases & Horizontal Property Department in Granollers</strong> (Carrer de Barcelona, 7, 1r) features attorney <strong>Anna Camps</strong> alongside Managing Partner <strong>Roger Subirana</strong>. We represent landlords, property owners, buyers, and homeowners associations in evictions, lease and purchase agreements, construction defects, and HOA debt recovery.",
          ctaPrimary: "Request Real Estate Consultation",
          ctaSecondary: "Frequently asked questions",
          asideKicker: "Property protection",
          asideTitle: "Legal certainty in leases, purchases & communities",
          asideDesc:
            "Spanish Urban Lease regulations (LAU) and Book Five of the Civil Code of Catalonia require strict compliance in formal pre-suit notices, contracts, and eviction filings.",
          asidePoints: [
            "<strong>Evictions & rent recovery:</strong> swift action for rent non-payment or lease expiration.",
            "<strong>Solid contracts:</strong> drafting and reviewing residential/commercial leases, deposit (arras) agreements, and deeds.",
            "<strong>Homeowners associations:</strong> recovering delinquent HOA fees and challenging unlawful resolutions.",
          ],
          asidePhoneLabel: "Direct phone line:",
        },
        services: {
          kicker: "REAL ESTATE PRACTICE SCOPE",
          title: "Legal Counsel & Litigation in Evictions, Leases, Conveyancing & HOAs",
          subtitle:
            "We protect the real estate assets of private owners, investors, and communities of owners across Granollers and Vallès Oriental.",
          pillars: [
            {
              id: "evictions",
              title: "Evictions & Property Repossession",
              intro:
                "We file and prosecute judicial eviction proceedings to recover possession of residential and commercial properties alongside unpaid rent.",
              items: [
                "<strong>Non-payment eviction:</strong> combining property repossession with a monetary claim for rent arrears and utilities.",
                "<strong>Lease expiration eviction:</strong> recovering possession upon expiry of the statutory or contractual lease term.",
                "<strong>Precarious occupancy & squatters:</strong> civil proceedings to recover properties occupied without a valid title.",
                "<strong>Formal pre-suit demand (burofax):</strong> preventing last-minute tenant cure (enervación) where appropriate.",
              ],
            },
            {
              id: "leases-conveyancing",
              title: "Lease Agreements, Deposit (Arras) & Conveyancing",
              intro:
                "We draft and review real estate agreements prior to signing to prevent void clauses, title encumbrances, or deposit forfeiture.",
              items: [
                "<strong>Residential & commercial leases:</strong> LAU compliance, security guarantees, rent updates, and maintenance terms.",
                "<strong>Earnest money (arras) & purchase contracts:</strong> Land Registry due diligence, urban planning checks, and mortgage clauses.",
                "<strong>Breach of purchase contracts:</strong> claiming double deposit return or deposit retention upon counterparty default.",
                "<strong>Lease-to-own & property swaps:</strong> legal structuring for real estate investments.",
              ],
            },
            {
              id: "homeowners-associations",
              title: "Homeowners Associations & Horizontal Property",
              intro:
                "We advise HOA presidents, property managers, and owners under Book Five of the Civil Code of Catalonia.",
              items: [
                "<strong>Delinquent fee recovery:</strong> special HOA order-for-payment (monitorio) proceedings and asset attachments.",
                "<strong>Challenging HOA resolutions:</strong> contesting community agreements that breach statutes or Catalan law.",
                "<strong>Nuisance & prohibited activities:</strong> cessation actions against unauthorized tourist rentals or severe disturbances.",
                "<strong>Common-element works & bylaws:</strong> advising on statutory voting majorities for elevators, facades, and bylaws.",
              ],
            },
            {
              id: "construction-defects",
              title: "Hidden Defects, Construction Claims & Co-Ownership",
              intro:
                "We pursue compensation or repair for building defects and resolve co-ownership, easement, and boundary disputes.",
              items: [
                "<strong>Construction defects (LOE):</strong> claims against developers, builders, and architects for structural or waterproofing failures.",
                "<strong>Hidden defects in resale properties:</strong> remedies for undisclosed pre-existing defects under Catalan Civil Law.",
                "<strong>Dissolution of co-ownership:</strong> dividing jointly owned properties among co-owners or former partners.",
                "<strong>Easements, adverse possession & boundaries:</strong> real-property litigation before the Granollers courts.",
              ],
            },
          ],
        },
        process: {
          kicker: "OUR REAL ESTATE METHODOLOGY",
          title: "How we handle an eviction or property dispute in Granollers",
          subtitle:
            "A disciplined, step-by-step approach ensuring all statutory pre-suit requirements are met to minimize delays.",
          steps: [
            {
              num: "01",
              title: "Contract review & certified formal demand",
              desc:
                "We review your lease, purchase contract, or HOA certificate and serve a formal certified notice (burofax) meeting all statutory requirements.",
            },
            {
              num: "02",
              title: "Negotiated key handover or court lawsuit",
              desc:
                "We assess whether an immediate voluntary handover agreement is viable; otherwise, we file suit before the Courts of First Instance of Granollers.",
            },
            {
              num: "03",
              title: "Repossession & debt enforcement",
              desc:
                "We manage the proceeding through effective recovery of possession and enforce monetary judgments against the debtor's accounts, wages, or assets.",
            },
          ],
        },
        partner: {
          kicker: "REAL ESTATE LAW SPECIALIST",
          role: "Associate Attorney · Real Estate, Civil & Criminal Law (with Roger Subirana)",
          photoAlt: "Anna Camps - Real Estate Lawyer at ARS Advocats Granollers",
          p1:
            "<strong>Anna Camps</strong> holds a Law Degree from the <strong>Autonomous University of Barcelona (UAB)</strong> and a Postgraduate Diploma in Legal Practice in <strong>Civil and Criminal Law</strong>, specializing in <strong>Real Estate Law and Urban Leases</strong>.",
          p2:
            "Working in close coordination with Managing Partner <strong>Roger Subirana</strong>, she advises property owners, buyers, and homeowners associations across Granollers and Vallès Oriental in both transactional drafting and courtroom litigation.",
          badge: "Specialist in Real Estate, Tenancy & Horizontal Property Law",
          ctaConsult: "Schedule a Real Estate Consultation",
          ctaTeam: "Meet the full ARS team",
        },
        faq: {
          kicker: "REAL ESTATE LAW FAQ",
          title: "Frequently asked questions on evictions, leases, arras & HOAs in Granollers",
          subtitle:
            "Practical guidance under Spain's Urban Leases Act (LAU) and the Civil Code of Catalonia.",
          items: [
            {
              q: "How many months of unpaid rent are required to start an eviction in Spain?",
              a:
                "Legally, non-payment of even a single month's rent or agreed assimilated charges (such as utilities or property tax) entitles the landlord to take action. Prior to filing the eviction lawsuit in Granollers, sending a certified formal demand (burofax) is often advisable: if 30 days pass without payment before filing suit, the tenant loses the right to stop (enervate) the eviction by paying at the last minute.",
            },
            {
              q: "Can I claim both repossession of the property and unpaid rent in the same lawsuit?",
              a:
                "Yes. In a summary eviction proceeding, you can combine the action to terminate the lease and recover possession with a monetary claim for all accrued rent arrears plus future rent accruing until the keys are returned, including claims against any joint guarantors.",
            },
            {
              q: "Why should a lawyer review an earnest-money (arras) contract before buying a property?",
              a:
                "The arras agreement sets the binding terms of the purchase, the deadline to sign the notarial deed, and default penalties (forfeiting the deposit or returning double its amount). In Catalonia, Article 621-49 of the Catalan Civil Code allows buyers to withdraw without losing the deposit if mortgage financing is denied, provided the clause is properly drafted prior to signing.",
            },
            {
              q: "How can a homeowners association recover unpaid fees from a delinquent owner?",
              a:
                "After approving the debt liquidation at an HOA meeting, issuing the certificate, and formally notifying the owner, the community can file a special HOA payment-order (monitorio) claim before the Courts of First Instance of Granollers. Catalan law also grants the HOA a statutory lien and collection preference over the property itself for recent unpaid dues.",
            },
            {
              q: "What is the deadline to challenge a homeowners association resolution in Catalonia?",
              a:
                "Under Book Five of the Civil Code of Catalonia, the deadline to challenge an HOA resolution in court is 1 year if it violates the law or bylaws, and 3 months if it harms the community's interests or severely prejudices an owner, counted from notification of the minutes. The challenging owner must have voted against (or formally objected if absent) and be current on HOA dues.",
            },
            {
              q: "What are the time limits to claim construction defects or hidden defects in a property?",
              a:
                "For new builds under Spain's Building Act (LOE), warranty periods are 1 year for finishing defects, 3 years for habitability defects (dampness, leaks, insulation), and 10 years for structural defects, with a 2-year window to file suit once damage appears. For resale properties under Catalan Civil Law, lack of conformity must be notified promptly within statutory warranty periods.",
            },
          ],
          disclaimer:
            "Informational notice: the answers above provide general guidance; every lease, purchase contract, or HOA dispute requires individualized review by an attorney at our firm.",
        },
        contact: {
          kicker: "DIRECT REAL ESTATE CONSULTATION",
          title1: "Let's protect your",
          title2: "property or community.",
          lead:
            "Book an appointment at our downtown Granollers office or via videoconference to review your lease, purchase contract, or HOA dispute.",
          formHeading: "Request Real Estate Law Consultation",
          lblArea: "Real estate inquiry topic",
          areaOptions: [
            ["immobiliari", "Eviction & Unpaid Rent Recovery"],
            ["immobiliari", "Drafting or Reviewing a Lease, Arras or Purchase Contract"],
            ["comunitats", "Homeowners Associations & Horizontal Property"],
            ["contractes", "Construction Defects or Hidden Defects"],
          ],
          lblMsg: "Brief summary of your real estate matter *",
          phMsg: "Briefly describe whether your inquiry involves unpaid rent, lease expiration, a property purchase contract, or an HOA issue...",
          submit: "Send real estate inquiry",
          waText: "Hello, I would like to request a Real Estate Law consultation at ARS Advocats in Granollers.",
        },
      },
    },
  },

  // =========================================================================
  // 5. DRET MERCANTIL, SOCIETARI I LLEI DE LA SEGONA OPORTUNITAT (Cards 14, 15)
  // =========================================================================
  {
    key: 'mercantil',
    slugs: {
      ca: 'advocat-mercantil-segona-oportunitat-granollers',
      es: 'es/abogado-mercantil-segunda-oportunidad-granollers',
      en: 'en/corporate-second-chance-lawyer-granollers',
    },
    partnerId: 'alex-reus',
    partnerPhoto: 'assets/images/alex.jpg',
    partnerName: 'Àlex Reus',
    partnerAreaCode: 'mercantil',
    pillarIcons: ['building', 'scale', 'file', 'shield'],
    langs: {
      ca: {
        title: "Advocats Mercantils i Llei de Segona Oportunitat a Granollers | ARS Advocats",
        description:
          "Advocats especialistes en Dret Mercantil, Societari, Concursos i Llei de la Segona Oportunitat al centre de Granollers (ARS Advocats). Assessorament a empreses, pactes de socis i cancel·lació de deutes.",
        keywords:
          "advocat mercantil Granollers, llei segona oportunitat Granollers, advocat empreses Granollers, concurs de creditors Granollers, pacte de socis, cancel·lació de deutes Granollers, ARS Advocats, Àlex Reus",
        ogImageAlt: "ARS Advocats — Advocats Mercantils i Llei de Segona Oportunitat a Granollers",
        breadcrumbCurrent: "Dret Mercantil i Llei de Segona Oportunitat",
        hero: {
          badge: "Departament Mercantil i Concursal · Granollers i Vallès Oriental",
          h1_1: "Advocats Mercantils",
          h1_2: "i Segona Oportunitat",
          h1_3: "al centre de Granollers.",
          lead:
            "A <strong>ARS Advocats i Assessors</strong> comptem amb un departament especialitzat en <strong>Dret Mercantil, Societari i Dret Concursal a Granollers</strong> (Carrer de Barcelona, 7, 1r), dirigit pel soci director <strong>Àlex Reus</strong>. Assessorem societats mercantils, pimes, autònoms i particulars del Vallès Oriental i Barcelona en constitució i govern societari, pactes de socis, reestructuració d'insolvències i cancel·lació de deutes mitjançant la <strong>Llei de la Segona Oportunitat (EPI)</strong>.",
          ctaPrimary: "Sol·licita Consulta Mercantil",
          ctaSecondary: "Preguntes freqüents",
          asideKicker: "Empreses, Autònoms i Particulars",
          asideTitle: "Seguretat societaria i solució a la insolvència",
          asideDesc:
            "Tant per protegir el creixement d'una empresa com per afrontar una situació de sobreendeutament, actuar a temps protegeix els administradors i permet exonerar passius.",
          asidePoints: [
            "<strong>Dret societari i pactes de socis:</strong> prevenció i resolució de conflictes societaris i responsabilitat d'administradors.",
            "<strong>Llei de Segona Oportunitat (EPI):</strong> cancel·lació judicial de deutes per a particulars i autònoms de bona fe.",
            "<strong>Concursos i reestructuració:</strong> assessorament preventiu davant la insolvència per evitar derivacions de responsabilitat.",
          ],
          asidePhoneLabel: "Consulta telefònica directa:",
        },
        services: {
          kicker: "ÀREES D'ACTUACIÓ MERCANTIL I CONCURSAL",
          title: "Assessorament jurídic empresarial, conflictes societaris i Segona Oportunitat",
          subtitle:
            "Acompanyem l'empresari, l'autònom i el particular amb una visió jurídica pràctica i estratègica adaptada a la realitat econòmica de cada cas.",
          pillars: [
            {
              id: "societari",
              title: "Dret Societari i Govern Corporatiu",
              intro:
                "Assessorem en tota la vida jurídica de les societats mercantils, des de la seva constitució fins a operacions d'ampliació, reestructuració o dissolució.",
              items: [
                "<strong>Constitució de societats i estatuts a mida:</strong> disseny d'estatuts socials amb clàusules de transmissió i majories reforçades.",
                "<strong>Pactes de socis (parasocials):</strong> regulació d'entrades i sortides, clàusules drag-along/tag-along, no-competència i dividends.",
                "<strong>Secretaria societària i juntes:</strong> preparació i assistència a juntes generals, actes, ampliacions o reduccions de capital.",
                "<strong>Fusions, adquisicions (M&A) i compravenda d'empreses:</strong> due diligence legal i contractes de transmissió de participacions o d'unitat productiva.",
              ],
            },
            {
              id: "conflictes-societaris",
              title: "Conflictes entre Socis i Responsabilitat d'Administradors",
              intro:
                "Defensem socis majoritaris o minoritaris i òrgans d'administració davant situacions de bloqueig societari o reclamacions de responsabilitat.",
              items: [
                "<strong>Impugnació d'acords socials:</strong> accions davant els Jutjats Mercantils per acords abusius o contraris a la llei i estatuts.",
                "<strong>Dret d'informació, separació i exclusió de socis:</strong> exercici de drets del soci minoritari i sortida ordenada.",
                "<strong>Accions de responsabilitat contra administradors:</strong> defensa o exercici de l'acció social i individual de responsabilitat.",
                "<strong>Contractació mercantil:</strong> contractes d'agència, distribució, franquícia, prestació de serveis i confidencialitat (NDA).",
              ],
            },
            {
              id: "segona-oportunitat",
              title: "Llei de la Segona Oportunitat (Cancel·lació de Deutes)",
              intro:
                "Tramitem el procediment concursal de persona física perquè particulars i autònoms insolvents de bona fe obtinguin l'Exoneració del Passiu Insatisfet (EPI).",
              items: [
                "<strong>Exoneració del Passiu Insatisfet (EPI):</strong> cancel·lació legal de préstecs, targetes, microcrèdits i deutes comercials o d'avals.",
                "<strong>Exoneració amb pla de pagaments o amb liquidació:</strong> estudi de la via que permeti conservar l'habitatge habitual o els actius essencials quan és viable.",
                "<strong>Exoneració de deute públic (AEAT i TGSS):</strong> aplicació dels trams d'exoneració de crèdit públic previstos a la Llei Concursal.",
                "<strong>Paralització d'embargaments i sortida de fitxers (ASNEF):</strong> suspensió d'execucions i neteja de registres de morositat després de l'EPI.",
              ],
            },
            {
              id: "concursal-empreses",
              title: "Dret Concursal i Reestructuració per a Pimes",
              intro:
                "Assessorem empreses en dificultats financeres per complir el deure legal d'actuar davant la insolvència i protegir el patrimoni personal dels administradors.",
              items: [
                "<strong>Plans de reestructuració i preconcurs:</strong> comunicació d'obertura de negociacions amb creditors per assegurar la continuïtat empresarial.",
                "<strong>Concurs de creditors de continuïtat o liquidació:</strong> presentació ordenada del concurs i procediment especial de microempreses.",
                "<strong>Concurs exprés (sense massa):</strong> extinció àgil i legal de societats inactives sense actius suficients per evitar responsabilitats futures.",
                "<strong>Defensa en la peça de qualificació concursal:</strong> protecció dels administradors davant qualificacions culpables o derivacions de deute.",
              ],
            },
          ],
        },
        process: {
          kicker: "METODOLOGIA MERCANTIL I CONCURSAL",
          title: "Com abordem el teu assumpte empresarial o de Segona Oportunitat",
          subtitle:
            "Un anàlisi rigorós de la situació econòmica i jurídica per prendre decisions amb total seguretat davant els Jutjats Mercantils.",
          steps: [
            {
              num: "01",
              title: "Auditoria jurídica i econòmica inicial",
              desc:
                "En assumptes societaris revisem estatuts, pactes i comptes; en Segona Oportunitat o concurs analitzem el llistat complet de creditors, actius i requisits de bona fe per confirmar la viabilitat real.",
            },
            {
              num: "02",
              title: "Estratègia societària o presentació al Jutjat Mercantil",
              desc:
                "Redactem els acords o pactes mercantils o bé presentem la sol·licitud de concurs / Segona Oportunitat davant els Jutjats Mercantils de Barcelona, activant la paralització d'execucions.",
            },
            {
              num: "03",
              title: "Resolució, execució d'acords o obtenció de l'EPI",
              desc:
                "Acompanyem l'empresa o el particular fins a la inscripció al Registre Mercantil o fins a la resolució judicial ferma d'Exoneració del Passiu Insatisfet (cancel·lació dels deutes exonerables).",
            },
          ],
        },
        partner: {
          kicker: "DIRECCIÓ DE L'ÀREA MERCANTIL I CONCURSAL",
          role: "Soci Director · Dret Mercantil, Societari, Concursal i Laboral",
          photoAlt: "Àlex Reus - Soci Director i Advocat Mercantil a ARS Advocats Granollers",
          p1:
            "Llicenciat en Dret per la <strong>Universitat de Barcelona (UB)</strong> i Màster en Pràctica Jurídica per l'<strong>Il·lustre Col·legi de l'Advocacia de Barcelona (ICAB)</strong>.",
          p2:
            "Com a soci director d'ARS Advocats i Assessors a Granollers, <strong>Àlex Reus</strong> dirigeix el departament de <strong>Dret Mercantil, Societari i Concursal</strong> juntament amb el de Dret Laboral. Aquesta visió integral de l'empresa li permet oferir solucions coordinades en govern societari, reestructuracions i procediments de Segona Oportunitat.",
          badge: "Més de 15 anys d'experiència en Assessorament Empresarial i Concursal",
          ctaConsult: "Concertar cita amb Àlex Reus",
          ctaTeam: "Conèixer tot l'equip d'ARS",
        },
        faq: {
          kicker: "PREGUNTES FREQÜENTS MERCANTILS I SEGONA OPORTUNITAT",
          title: "Dubtes habituals sobre la Llei de Segona Oportunitat, concursos i societats",
          subtitle:
            "Respostes clares sobre la cancel·lació de deutes, la responsabilitat dels administradors i els pactes de socis.",
          items: [
            {
              q: "Qui es pot acollir a la Llei de la Segona Oportunitat per cancel·lar els seus deutes?",
              a:
                "Poden acollir-s'hi tant particulars (consumidors, assalariats, avaladors) com treballadors autònoms i empresaris individuals que es trobin en situació d'insolvència actual o imminent (és a dir, que no puguin fer front regularment als seus préstecs o deutes amb els seus ingressos) i compleixin els requisits legals de deutor de bona fe, com no tenir antecedents per delictes socioeconòmics ni sancions tributàries molt greus recents.",
            },
            {
              q: "Quins deutes es poden cancel·lar amb la Llei de la Segona Oportunitat (EPI)?",
              a:
                "L'Exoneració del Passiu Insatisfet (EPI) permet cancel·lar el 100% dels deutes privats ordinaris i subordinats (préstecs personals, targetes de crèdit i revolving, microcrèdits, deutes amb proveïdors i avals bancaris d'empreses tancades). A més, la Llei Concursal actual permet exonerar fins a 10.000 € de deute amb l'Agència Tributària (AEAT) i fins a 10.000 € addicionals amb la Seguretat Social (TGSS). Resten exclosos per llei deutes com les pensions d'aliments o les multes penals.",
            },
            {
              q: "És possible conservar l'habitatge habitual acollint-se a la Llei de la Segona Oportunitat?",
              a:
                "La vigent Llei Concursal preveu dues modalitats d'exoneració: la via amb liquidació de patrimoni i la via d'exoneració mitjançant un pla de pagaments (de 3 a 5 anys) sense liquidació prèvia de la massa activa, que en determinats supòsits —especialment quan la hipoteca està al dia i el valor de l'habitatge no supera de forma rellevant el deute hipotecari— pot permetre conservar l'habitatge habitual. Cal estudiar cada cas concret abans de presentar la sol·licitud.",
            },
            {
              q: "Per què és perillós deixar una societat limitada (SL) inactiva amb deutes sense dissoldre-la ni concursar?",
              a:
                "Deixar una societat «abandonada» o inactiva quan és insolvent o té patrimoni net negatiu comporta un risc molt alt de derivació de responsabilitat personal cap a l'administrador, tant per part de creditors privats (per no promoure la dissolució o el concurs en el termini legal de 2 mesos) com per part d'Hisenda i la Seguretat Social. Tramitar un concurs (fins i tot un concurs exprés sense massa si no hi ha actius) tanca la societat de forma ordenada i protegeix l'administrador.",
            },
            {
              q: "Per a què serveix un pacte de socis si ja tenim els estatuts socials davant notari?",
              a:
                "Els estatuts socials són públics al Registre Mercantil i solen contenir regles bàsiques. El pacte de socis (contracte parasocial), en canvi, és confidencial entre els socis i permet regular amb detall compromisos de permanència i dedicació, política de dividends, situacions de bloqueig al 50%, clàusules d'arrossegament (drag-along) i acompanyament (tag-along) en cas de venda, i fórmules clares de valoració si un soci vol sortir.",
            },
            {
              q: "Què passa amb els embargaments de nòmina o comptes mentre es tramita la Segona Oportunitat?",
              a:
                "Des del moment en què el Jutjat Mercantil dicta la interlocutòria de declaració de concurs de la persona física, queden suspeses per llei les execucions i els embargaments individuals sobre el patrimoni i la nòmina per deutes concursals, així com el meritament d'interessos dels préstecs no hipotecaris.",
            },
          ],
          disclaimer:
            "Nota informativa: la informació anterior té caràcter orientatiu general segons el Text Refós de la Llei Concursal i la Llei de Societats de Capital; la viabilitat d'una exoneració o operació societària requereix l'estudi previ per un advocat del despatx.",
        },
        contact: {
          kicker: "CONSULTA MERCANTIL I CONCURSAL",
          title1: "Analitzem la teva",
          title2: "empresa o deutes.",
          lead:
            "Reserva una reunió al nostre despatx al centre de Granollers o per videoconferència. Estudiarem la viabilitat del teu assumpte societari o de Segona Oportunitat amb total confidencialitat.",
          formHeading: "Sol·licitar Consulta Mercantil o de Segona Oportunitat",
          lblArea: "Assumpte de la consulta",
          areaOptions: [
            ["segona-oportunitat", "Llei de la Segona Oportunitat (Cancel·lació de Deutes)"],
            ["segona-oportunitat", "Concurs de Creditors o Tancament d'Empresa amb Deutes"],
            ["mercantil", "Dret Societari, Pacte de Socis o Conflicte Societari"],
            ["mercantil", "Contractació Mercantil i Assessorament d'Empreses"],
          ],
          lblMsg: "Breu explicació del teu cas empresarial o situació d'endeutament *",
          phMsg: "Indica'ns breument si ets particular, autònom o empresa i en què consisteix la teva consulta...",
          submit: "Envia la consulta mercantil",
          waText: "Hola, volia sol·licitar una consulta amb l'àrea Mercantil i de Segona Oportunitat d'ARS Advocats a Granollers.",
        },
      },

      es: {
        title: "Abogados Mercantiles y Ley de Segunda Oportunidad en Granollers | ARS Advocats",
        description:
          "Abogados especialistas en Derecho Mercantil, Societario, Concursos y Ley de la Segunda Oportunidad en el centro de Granollers (ARS Advocats). Asesoramiento a empresas, pactos de socios y cancelación de deudas.",
        keywords:
          "abogado mercantil Granollers, ley segunda oportunidad Granollers, abogado empresas Granollers, concurso de acreedores Granollers, pacto de socios, cancelación de deudas Granollers, ARS Advocats, Àlex Reus",
        ogImageAlt: "ARS Advocats — Abogados Mercantiles y Ley de Segunda Oportunidad en Granollers",
        breadcrumbCurrent: "Derecho Mercantil y Ley de Segunda Oportunidad",
        hero: {
          badge: "Departamento Mercantil y Concursal · Granollers y Vallès Oriental",
          h1_1: "Abogados Mercantiles",
          h1_2: "y Segunda Oportunidad",
          h1_3: "en el centro de Granollers.",
          lead:
            "En <strong>ARS Advocats i Assessors</strong> contamos con un departamento especializado en <strong>Derecho Mercantil, Societario y Derecho Concursal en Granollers</strong> (Carrer de Barcelona, 7, 1r), dirigido por el socio director <strong>Àlex Reus</strong>. Asesoramos a sociedades mercantiles, pymes, autónomos y particulares del Vallès Oriental y Barcelona en gobierno societario, pactos de socios, reestructuración de insolvencias y cancelación de deudas mediante la <strong>Ley de la Segunda Oportunidad (EPI)</strong>.",
          ctaPrimary: "Solicitar Consulta Mercantil",
          ctaSecondary: "Preguntas frecuentes",
          asideKicker: "Empresas, Autónomos y Particulares",
          asideTitle: "Seguridad societaria y solución a la insolvencia",
          asideDesc:
            "Tanto para estructurar el crecimiento de una empresa como para resolver una situación de sobreendeudamiento, actuar a tiempo protege a los administradores y permite cancelar pasivos.",
          asidePoints: [
            "<strong>Derecho societario y pactos de socios:</strong> prevención y resolución de conflictos societarios y responsabilidad de administradores.",
            "<strong>Ley de Segunda Oportunidad (EPI):</strong> exoneración judicial de deudas para particulares y autónomos de buena fe.",
            "<strong>Concursos y reestructuración:</strong> asesoramiento preventivo ante la insolvencia para evitar derivaciones de responsabilidad.",
          ],
          asidePhoneLabel: "Atención telefónica directa:",
        },
        services: {
          kicker: "ÁREAS DE ACTUACIÓN MERCANTIL Y CONCURSAL",
          title: "Asesoramiento jurídico empresarial, conflictos societarios y Segunda Oportunidad",
          subtitle:
            "Acompañamos al empresario, al autónomo y al particular con una visión jurídica práctica y estratégica adaptada a la realidad económica de cada caso.",
          pillars: [
            {
              id: "societario",
              title: "Derecho Societario y Gobierno Corporativo",
              intro:
                "Asesoramos en toda la vida jurídica de las sociedades mercantiles, desde su constitución hasta operaciones de ampliación, reestructuración o disolución.",
              items: [
                "<strong>Constitución de sociedades y estatutos a medida:</strong> diseño de estatutos con régimen de transmisión y mayorías reforzadas.",
                "<strong>Pactos de socios (parasociales):</strong> regulación de entradas y salidas, cláusulas drag-along/tag-along, no competencia y dividendos.",
                "<strong>Secretaría societaria y juntas:</strong> preparación y asistencia a juntas generales, actas, ampliaciones o reducciones de capital.",
                "<strong>Fusiones, adquisiciones (M&A) y compraventa de empresas:</strong> due diligence legal y contratos de transmisión de participaciones o unidad productiva.",
              ],
            },
            {
              id: "conflictos-societarios",
              title: "Conflictos entre Socios y Responsabilidad de Administradores",
              intro:
                "Defendemos a socios mayoritarios o minoritarios y órganos de administración frente a situaciones de bloqueo societario o reclamaciones de responsabilidad.",
              items: [
                "<strong>Impugnación de acuerdos sociales:</strong> acciones ante los Juzgados de lo Mercantil por acuerdos abusivos o contrarios a la ley y estatutos.",
                "<strong>Derecho de información, separación y exclusión de socios:</strong> tutela de derechos del socio minoritario y salida ordenada.",
                "<strong>Acciones de responsabilidad contra administradores:</strong> defensa o ejercicio de la acción social e individual de responsabilidad.",
                "<strong>Contratación mercantil:</strong> contratos de agencia, distribución, franquicia, prestación de servicios y confidencialidad (NDA).",
              ],
            },
            {
              id: "segunda-oportunidad",
              title: "Ley de la Segunda Oportunidad (Cancelación de Deudas)",
              intro:
                "Tramitamos el procedimiento concursal de persona física para que particulares y autónomos insolventes de buena fe obtengan la Exoneración del Pasivo Insatisfecho (EPI).",
              items: [
                "<strong>Exoneración del Pasivo Insatisfecho (EPI):</strong> cancelación legal de préstamos, tarjetas, microcréditos y deudas comerciales o de avales.",
                "<strong>Exoneración con plan de pagos o con liquidación:</strong> estudio de la vía que permita conservar la vivienda habitual o activos esenciales cuando es viable.",
                "<strong>Exoneración de deuda pública (AEAT y TGSS):</strong> aplicación de los tramos de exoneración de crédito público previstos en la Ley Concursal.",
                "<strong>Paralización de embargos y salida de ficheros (ASNEF):</strong> suspensión de ejecuciones y cancelación en registros de morosidad tras la EPI.",
              ],
            },
            {
              id: "concursal-empresas",
              title: "Derecho Concursal y Reestructuración para Pymes",
              intro:
                "Asesoramos a empresas en dificultades financieras para cumplir el deber legal de actuar ante la insolvencia y proteger el patrimonio personal de los administradores.",
              items: [
                "<strong>Planes de reestructuración y preconcurso:</strong> comunicación de apertura de negociaciones con acreedores para viabilizar el negocio.",
                "<strong>Concurso de acreedores de continuidad o liquidación:</strong> presentación ordenada del concurso y procedimiento especial de microempresas.",
                "<strong>Concurso exprés (sin masa):</strong> cierre ágil y legal de sociedades inactivas sin activos suficientes para evitar responsabilidades futuras.",
                "<strong>Defensa en la pieza de calificación concursal:</strong> protección de los administradores frente a calificaciones culpables o derivaciones de deuda.",
              ],
            },
          ],
        },
        process: {
          kicker: "METODOLOGÍA MERCANTIL Y CONCURSAL",
          title: "Cómo abordamos tu asunto empresarial o de Segunda Oportunidad",
          subtitle:
            "Un análisis riguroso de la situación económica y jurídica para tomar decisiones con total seguridad ante los Juzgados de lo Mercantil.",
          steps: [
            {
              num: "01",
              title: "Auditoría jurídica y económica inicial",
              desc:
                "En asuntos societarios revisamos estatutos, pactos y cuentas; en Segunda Oportunidad o concurso analizamos el listado completo de acreedores, activos y requisitos de buena fe para confirmar la viabilidad real.",
            },
            {
              num: "02",
              title: "Estrategia societaria o presentación en el Juzgado Mercantil",
              desc:
                "Redactamos los acuerdos o pactos mercantiles o bien presentamos la solicitud de concurso / Segunda Oportunidad ante los Juzgados de lo Mercantil de Barcelona, activando la paralización de ejecuciones.",
            },
            {
              num: "03",
              title: "Resolución, inscripción o auto de cancelación de deudas (EPI)",
              desc:
                "Acompañamos a la empresa o al particular hasta la inscripción en el Registro Mercantil o hasta el auto judicial firme de Exoneración del Pasivo Insatisfecho (cancelación de las deudas exonerables).",
            },
          ],
        },
        partner: {
          kicker: "DIRECCIÓN DEL ÁREA MERCANTIL Y CONCURSAL",
          role: "Socio Director · Derecho Mercantil, Societario, Concursal y Laboral",
          photoAlt: "Àlex Reus - Socio Director y Abogado Mercantil en ARS Advocats Granollers",
          p1:
            "Licenciado en Derecho por la <strong>Universitat de Barcelona (UB)</strong> y Máster en Práctica Jurídica por el <strong>Ilustre Colegio de la Abogacía de Barcelona (ICAB)</strong>.",
          p2:
            "Como socio director de ARS Advocats i Assessors en Granollers, <strong>Àlex Reus</strong> dirige el departamento de <strong>Derecho Mercantil, Societario y Concursal</strong> junto con el de Derecho Laboral. Esta visión integral de la empresa le permite ofrecer soluciones coordinadas en gobierno societario, reestructuraciones y procedimientos de Segunda Oportunidad.",
          badge: "Más de 15 años de experiencia en Asesoramiento Empresarial y Concursal",
          ctaConsult: "Concertar cita con Àlex Reus",
          ctaTeam: "Conocer a todo el equipo de ARS",
        },
        faq: {
          kicker: "PREGUNTAS FRECUENTES MERCANTILES Y SEGUNDA OPORTUNIDAD",
          title: "Dudas habituales sobre la Ley de Segunda Oportunidad, concursos y sociedades",
          subtitle:
            "Respuestas claras sobre la cancelación de deudas, la responsabilidad de administradores y los pactos de socios.",
          items: [
            {
              q: "¿Quién puede acogerse a la Ley de la Segunda Oportunidad para cancelar sus deudas?",
              a:
                "Pueden acogerse tanto particulares (consumidores, trabajadores por cuenta ajena, avalistas) como autónomos y empresarios individuales que se encuentren en situación de insolvencia actual o inminente (es decir, que no puedan afrontar regularmente sus préstamos o deudas con sus ingresos) y cumplan los requisitos legales de deudor de buena fe, como carecer de antecedentes por delitos socioeconómicos o sanciones tributarias muy graves recientes.",
            },
            {
              q: "¿Qué deudas se pueden cancelar con la Ley de la Segunda Oportunidad (EPI)?",
              a:
                "La Exoneración del Pasivo Insatisfecho (EPI) permite cancelar el 100% de las deudas privadas ordinarias y subordinadas (préstamos personales, tarjetas de crédito y revolving, microcréditos, deudas con proveedores y avales bancarios de empresas cerradas). Además, la Ley Concursal actual permite exonerar hasta 10.000 € de deuda con Hacienda (AEAT) y hasta otros 10.000 € con la Seguridad Social (TGSS). Quedan excluidas por ley deudas como las pensiones de alimentos o las multas penales.",
            },
            {
              q: "¿Es posible conservar la vivienda habitual acogiéndose a la Ley de la Segunda Oportunidad?",
              a:
                "La vigente Ley Concursal contempla dos vías de exoneración: la modalidad con liquidación de patrimonio y la modalidad mediante un plan de pagos (de 3 a 5 años) sin liquidación previa de los bienes, que en determinados supuestos —especialmente cuando la hipoteca está al corriente de pago y el valor de mercado de la vivienda no supera de forma relevante la carga hipotecaria— puede permitir conservar la vivienda habitual. Es imprescindible estudiar cada caso concreto antes de presentar la solicitud.",
            },
            {
              q: "¿Por qué es peligroso dejar una Sociedad Limitada (SL) inactiva con deudas sin disolverla ni concursar?",
              a:
                "Dejar una sociedad «abandonada» o inactiva cuando es insolvente o tiene fondos propios negativos conlleva un riesgo muy elevado de derivación de responsabilidad personal hacia el administrador, tanto por parte de acreedores privados (por no promover la disolución o el concurso en el plazo legal de 2 meses) como por parte de Hacienda y la Seguridad Social. Tramitar un concurso (incluso un concurso exprés sin masa cuando no existen activos) cierra la sociedad legalmente y protege al administrador.",
            },
            {
              q: "¿Para qué sirve un pacto de socios si ya tenemos los estatutos sociales ante notario?",
              a:
                "Los estatutos sociales son públicos en el Registro Mercantil y suelen recoger reglas estándar. El pacto de socios (contrato parasocial), en cambio, es confidencial entre los socios y permite regular al detalle compromisos de permanencia y dedicación, política de dividendos, desbloqueo en sociedades al 50%, cláusulas de arrastre (drag-along) y acompañamiento (tag-along) ante ofertas de compra, y fórmulas claras de valoración si un socio desea salir.",
            },
            {
              q: "¿Qué ocurre con los embargos de nómina o cuentas mientras se tramita la Segunda Oportunidad?",
              a:
                "Desde el momento en que el Juzgado de lo Mercantil dicta el auto de declaración de concurso de la persona física, quedan suspendidas por ley las ejecuciones y los embargos individuales sobre el patrimonio y la nómina por deudas concursales, así como el devengo de intereses de los préstamos no hipotecarios.",
            },
          ],
          disclaimer:
            "Nota informativa: la información anterior tiene carácter orientativo general conforme al Texto Refundido de la Ley Concursal y la Ley de Sociedades de Capital; la viabilidad de una exoneración u operación societaria requiere estudio previo por un abogado del despacho.",
        },
        contact: {
          kicker: "CONSULTA MERCANTIL Y CONCURSAL",
          title1: "Analicemos tu",
          title2: "empresa o tus deudas.",
          lead:
            "Reserva una reunión en nuestro despacho en el centro de Granollers o por videoconferencia. Estudiaremos la viabilidad de tu asunto societario o de Segunda Oportunidad con total confidencialidad.",
          formHeading: "Solicitar Consulta Mercantil o de Segunda Oportunidad",
          lblArea: "Asunto de la consulta",
          areaOptions: [
            ["segona-oportunitat", "Ley de la Segunda Oportunidad (Cancelación de Deudas)"],
            ["segona-oportunitat", "Concurso de Acreedores o Cierre de Empresa con Deudas"],
            ["mercantil", "Derecho Societario, Pacto de Socios o Conflicto Societario"],
            ["mercantil", "Contratación Mercantil y Asesoramiento de Empresas"],
          ],
          lblMsg: "Breve explicación de tu caso empresarial o situación de endeudamiento *",
          phMsg: "Indícanos brevemente si eres particular, autónomo o empresa y en qué consiste tu consulta...",
          submit: "Enviar consulta mercantil",
          waText: "Hola, quería solicitar una consulta con el área Mercantil y de Segunda Oportunidad de ARS Advocats en Granollers.",
        },
      },

      en: {
        title: "Corporate & Second Chance Law Lawyers in Granollers (Barcelona) | ARS Advocats",
        description:
          "Corporate, commercial, insolvency, and Second Chance Law lawyers in downtown Granollers (ARS Advocats). Company formation, shareholder agreements, bankruptcy, and personal debt discharge (EPI).",
        keywords:
          "corporate lawyer Granollers, second chance law Spain Granollers, insolvency lawyer Barcelona, shareholder agreement lawyer Spain, debt discharge EPI Spain, ARS Advocats, Àlex Reus",
        ogImageAlt: "ARS Advocats — Corporate & Second Chance Law Lawyers in Granollers",
        breadcrumbCurrent: "Corporate & Second Chance Law",
        hero: {
          badge: "Corporate & Insolvency Department · Granollers & Barcelona",
          h1_1: "Corporate & Second",
          h1_2: "Chance Law Lawyers",
          h1_3: "in downtown Granollers.",
          lead:
            "At <strong>ARS Advocats i Assessors</strong>, our specialized <strong>Corporate, Commercial & Insolvency Law Department in Granollers</strong> (Carrer de Barcelona, 7, 1r) is led by Managing Partner <strong>Àlex Reus</strong>. We advise companies, SMEs, freelancers, and individuals across Vallès Oriental and Barcelona on corporate governance, shareholder agreements, insolvency restructuring, and judicial debt cancellation under Spain's <strong>Second Chance Law (EPI)</strong>.",
          ctaPrimary: "Request Corporate Consultation",
          ctaSecondary: "Frequently asked questions",
          asideKicker: "Companies, Freelancers & Individuals",
          asideTitle: "Corporate certainty & insolvency solutions",
          asideDesc:
            "Whether structuring corporate growth or resolving severe indebtedness, timely legal action shields company directors from personal liability and enables debt exoneration.",
          asidePoints: [
            "<strong>Corporate law & shareholder agreements:</strong> preventing and resolving shareholder deadlocks and director liability.",
            "<strong>Second Chance Law (EPI):</strong> judicial debt cancellation for good-faith individuals and freelancers.",
            "<strong>Corporate insolvency:</strong> compliant restructuring or orderly winding-up before the Commercial Courts.",
          ],
          asidePhoneLabel: "Direct phone line:",
        },
        services: {
          kicker: "CORPORATE & INSOLVENCY PRACTICE SCOPE",
          title: "Corporate Advisory, Shareholder Disputes & Second Chance Debt Discharge",
          subtitle:
            "We support business owners, executives, freelancers, and individuals with pragmatic legal strategy tailored to each financial reality.",
          pillars: [
            {
              id: "corporate-governance",
              title: "Corporate Law & Governance",
              intro:
                "We advise across the entire corporate lifecycle, from company formation to capital increases, M&A transactions, and dissolution.",
              items: [
                "<strong>Company incorporation & bespoke bylaws:</strong> tailoring share-transfer restrictions and qualified voting majorities.",
                "<strong>Shareholder agreements:</strong> regulating exits, drag-along/tag-along rights, non-compete covenants, and dividend policies.",
                "<strong>Board secretariat & general meetings:</strong> drafting minutes, resolutions, and capital increases or reductions.",
                "<strong>Mergers & Acquisitions (M&A):</strong> legal due diligence and share or business-unit purchase agreements.",
              ],
            },
            {
              id: "shareholder-disputes",
              title: "Shareholder Disputes & Director Liability",
              intro:
                "We represent majority or minority shareholders and directors in corporate deadlocks and liability litigation before the Commercial Courts.",
              items: [
                "<strong>Challenging corporate resolutions:</strong> contesting abusive or unlawful general meeting resolutions.",
                "<strong>Minority shareholder rights, withdrawal & exclusion:</strong> enforcing information rights and structured exits.",
                "<strong>Director liability actions:</strong> defending or prosecuting corporate and individual liability claims against directors.",
                "<strong>Commercial contracts:</strong> agency, distribution, franchise, service agreements, and NDAs.",
              ],
            },
            {
              id: "second-chance-law",
              title: "Second Chance Law (Personal Debt Cancellation)",
              intro:
                "We handle personal insolvency proceedings so good-faith individuals and self-employed professionals obtain judicial Discharge of Unsatisfied Liabilities (EPI).",
              items: [
                "<strong>Debt Exoneration (EPI):</strong> legal cancellation of personal loans, credit cards, microloans, and business guarantees.",
                "<strong>Payment plan vs. liquidation pathways:</strong> evaluating options that may preserve the primary residence where viable.",
                "<strong>Public debt exoneration (Tax & Social Security):</strong> applying statutory discharge caps for AEAT and TGSS claims.",
                "<strong>Halting wage garnishments & credit blacklists:</strong> suspending enforcement actions and clearing default registries (ASNEF).",
              ],
            },
            {
              id: "corporate-insolvency",
              title: "Corporate Insolvency & Restructuring for SMEs",
              intro:
                "We guide distressed companies in fulfilling statutory insolvency duties to protect directors' personal assets.",
              items: [
                "<strong>Restructuring plans & pre-insolvency notices:</strong> formal creditor negotiations to preserve business continuity.",
                "<strong>Continuity or liquidation bankruptcy:</strong> orderly insolvency filings and special micro-enterprise proceedings.",
                "<strong>Express assetless bankruptcy (concurso sin masa):</strong> legally closing inactive, assetless companies to prevent liability shifts.",
                "<strong>Insolvency qualification defense:</strong> defending company directors against culpable insolvency rulings.",
              ],
            },
          ],
        },
        process: {
          kicker: "OUR CORPORATE & INSOLVENCY METHODOLOGY",
          title: "How we handle your corporate or Second Chance matter",
          subtitle:
            "A rigorous legal and financial assessment to execute decisions safely before the Commercial Courts of Barcelona.",
          steps: [
            {
              num: "01",
              title: "Initial legal & financial audit",
              desc:
                "In corporate matters we examine bylaws, agreements, and accounts; in Second Chance or insolvency cases we review all creditors, assets, and good-faith requirements.",
            },
            {
              num: "02",
              title: "Corporate drafting or Commercial Court filing",
              desc:
                "We draft corporate agreements or file the insolvency / Second Chance petition before the Commercial Courts of Barcelona, halting individual enforcement actions.",
            },
            {
              num: "03",
              title: "Registry execution or final Debt Discharge (EPI)",
              desc:
                "We guide your company or personal proceeding through Commercial Registry registration or final judicial Discharge of Unsatisfied Liabilities (EPI).",
            },
          ],
        },
        partner: {
          kicker: "HEAD OF CORPORATE & INSOLVENCY PRACTICE",
          role: "Managing Partner · Corporate, Insolvency & Employment Law",
          photoAlt: "Àlex Reus - Managing Partner and Corporate Lawyer at ARS Advocats Granollers",
          p1:
            "Law Degree from the <strong>University of Barcelona (UB)</strong> and Master's in Legal Practice from the <strong>Barcelona Bar Association (ICAB)</strong>.",
          p2:
            "As Managing Partner at ARS Advocats i Assessors in Granollers, <strong>Àlex Reus</strong> directs both the <strong>Corporate, Commercial & Insolvency Law</strong> and Employment Law departments, providing integrated legal counsel for companies, directors, freelancers, and individuals.",
          badge: "Over 15 years of experience in Corporate & Insolvency Law",
          ctaConsult: "Schedule a consultation with Àlex Reus",
          ctaTeam: "Meet the full ARS team",
        },
        faq: {
          kicker: "CORPORATE & SECOND CHANCE LAW FAQ",
          title: "Frequently asked questions on Spain's Second Chance Law & corporate governance",
          subtitle:
            "Clear answers on personal debt cancellation, director liability, and shareholder agreements under Spanish law.",
          items: [
            {
              q: "Who qualifies for Spain's Second Chance Law to cancel their debts?",
              a:
                "Both private individuals (employees, consumers, personal guarantors) and self-employed professionals (autónomos) who face current or imminent insolvency—meaning they cannot regularly meet their debt obligations—qualify, provided they meet statutory good-faith debtor requirements (such as no recent convictions for economic crimes or severe tax fraud).",
            },
            {
              q: "Which debts can be discharged under the Second Chance Law (EPI)?",
              a:
                "The judicial Discharge of Unsatisfied Liabilities (EPI) cancels 100% of ordinary and subordinated private debts (personal loans, credit and revolving cards, microloans, supplier debts, and personal guarantees on closed businesses). Additionally, current Spanish Insolvency Law allows discharging up to €10,000 of Tax Agency (AEAT) debt and up to €10,000 of Social Security (TGSS) debt. Alimony obligations and criminal fines are excluded by statute.",
            },
            {
              q: "Can I keep my primary home under the Second Chance Law?",
              a:
                "Spain's Insolvency Law provides two pathways to debt discharge: asset liquidation or a 3-to-5-year payment plan without prior liquidation of active assets. Under specific circumstances—particularly when mortgage payments are current and the home's market value does not significantly exceed the outstanding mortgage balance—the payment-plan route can allow retaining the primary residence.",
            },
            {
              q: "Why is it risky to leave an inactive limited company (SL) with debts without dissolving or filing for insolvency?",
              a:
                "Leaving an insolvent or negative-equity company inactive exposes the company director to severe personal liability claims—both from private creditors (for failing to promote dissolution or file for insolvency within the mandatory 2-month statutory window) and from the Tax Agency and Social Security. Filing an orderly insolvency proceeding (including an express assetless bankruptcy where there are no assets) legally closes the company and shields the director.",
            },
            {
              q: "Why sign a shareholder agreement if the company already has notarized bylaws?",
              a:
                "Company bylaws are public at the Commercial Registry and typically contain standard statutory rules. A shareholder agreement remains private among the partners and regulates crucial commitments in detail: management dedication, dividend distribution, breaking 50/50 deadlocks, drag-along and tag-along rights upon a company sale, and valuation formulas when a partner exits.",
            },
            {
              q: "What happens to wage garnishments and bank seizures during a Second Chance proceeding?",
              a:
                "Once the Commercial Court issues the order declaring personal insolvency, individual enforcement actions and garnishments against your wages and accounts for insolvency debts are suspended by law, and interest stops accruing on unsecured loans.",
            },
          ],
          disclaimer:
            "Informational notice: the answers above provide general guidance under Spain's Insolvency Act and Corporate Enterprises Act; assessing debt discharge or corporate transactions requires individualized legal review.",
        },
        contact: {
          kicker: "DIRECT CORPORATE & INSOLVENCY CONSULTATION",
          title1: "Let's review your",
          title2: "company or debt relief options.",
          lead:
            "Book a confidential meeting at our downtown Granollers office or via videoconference to assess your corporate matter or Second Chance eligibility.",
          formHeading: "Request Corporate or Second Chance Consultation",
          lblArea: "Corporate or insolvency inquiry topic",
          areaOptions: [
            ["segona-oportunitat", "Second Chance Law (Personal Debt Cancellation)"],
            ["segona-oportunitat", "Corporate Insolvency or Closing a Company with Debts"],
            ["mercantil", "Corporate Law, Shareholder Agreement or Partner Dispute"],
            ["mercantil", "Commercial Contracts & Business Advisory"],
          ],
          lblMsg: "Brief summary of your corporate matter or debt situation *",
          phMsg: "Briefly indicate whether you are an individual, freelancer, or company and describe your inquiry...",
          submit: "Send corporate inquiry",
          waText: "Hello, I would like to request a Corporate / Second Chance Law consultation at ARS Advocats in Granollers.",
        },
      },
    },
  },

  // =========================================================================
  // 6. DRET CIVIL, CONTRACTES, RECLAMACIONS, BANCARI I ACCIDENTS (Cards 04, 05, 07, 11)
  // =========================================================================
  {
    key: 'civil',
    slugs: {
      ca: 'advocat-civil-reclamacions-granollers',
      es: 'es/abogado-civil-reclamaciones-granollers',
      en: 'en/civil-litigation-claims-lawyer-granollers',
    },
    partnerId: 'roger-subirana',
    partnerPhoto: 'assets/images/roger.jpg',
    partnerName: 'Roger Subirana',
    partnerAreaCode: 'contractes',
    pillarIcons: ['edit', 'dollar', 'chart', 'layers'],
    langs: {
      ca: {
        title: "Advocats de Dret Civil i Reclamacions a Granollers | Contractes i Accidents | ARS Advocats",
        description:
          "Advocats especialistes en Dret Civil, Contractes, Reclamacions de Quantitat (Monitoris), Dret Bancari i Accidents de Trànsit al centre de Granollers (ARS Advocats).",
        keywords:
          "advocat civil Granollers, reclamació de quantitat Granollers, procediment monitori Granollers, advocat dret bancari Granollers, advocat accidents de trànsit Granollers, contractes civils, ARS Advocats, Roger Subirana",
        ogImageAlt: "ARS Advocats — Advocats de Dret Civil i Reclamacions a Granollers",
        breadcrumbCurrent: "Dret Civil, Contractes, Bancari i Reclamacions",
        hero: {
          badge: "Departament de Dret Civil i Litigació · Granollers i Vallès Oriental",
          h1_1: "Advocats de Dret Civil,",
          h1_2: "Contractes i Reclamacions",
          h1_3: "al centre de Granollers.",
          lead:
            "A <strong>ARS Advocats i Assessors</strong> comptem amb una àrea especialitzada en <strong>Dret Civil, Obligacions i Contractes, Reclamacions de Quantitat, Dret Bancari i Responsabilitat Civil a Granollers</strong> (Carrer de Barcelona, 7, 1r), dirigida pel soci director <strong>Roger Subirana</strong>. Defensem particulars, professionals i empreses en la redacció i resolució de contractes, cobrament d'impagats, abusos bancaris i indemnitzacions per accidents de trànsit davant els Jutjats de Primera Instància de Granollers.",
          ctaPrimary: "Sol·licita Consulta Civil",
          ctaSecondary: "Preguntes freqüents",
          asideKicker: "Litigació Civil i Patrimonial",
          asideTitle: "Defensa ferma dels teus drets contractuals i econòmics",
          asideDesc:
            "Abans d'iniciar qualsevol litigi civil analitzem la solvència del deutor, la viabilitat probatòria i la via extrajudicial o judicial més eficient.",
          asidePoints: [
            "<strong>Contractes i danys:</strong> redacció preventiva, resolució per incompliment i responsabilitat civil.",
            "<strong>Reclamació d'impagats:</strong> burofax, procediments monitoris, judicis verbals, ordinaris i embargaments.",
            "<strong>Dret bancari i accidents:</strong> reclamació de targetes revolving, clàusules abusives i indemnitzacions de trànsit.",
          ],
          asidePhoneLabel: "Consulta telefònica directa:",
        },
        services: {
          kicker: "ÀREES D'ACTUACIÓ EN DRET CIVIL",
          title: "Obligacions i contractes, cobrament de deutes, dret bancari i indemnitzacions",
          subtitle:
            "Solucions jurídiques rigoroses per protegir el teu patrimoni, exigir el compliment dels contractes i reclamar les indemnitzacions que et corresponen.",
          pillars: [
            {
              id: "contractes",
              title: "Obligacions, Contractes i Responsabilitat Civil",
              intro:
                "Redactem, negociem i revisem tota classe de contractes civils i exercim accions judicials davant incompliments o danys i perjudicis.",
              items: [
                "<strong>Redacció i revisió de contractes:</strong> compravendes, permutes, préstecs entre particulars, reconeixements de deute i prestació de serveis.",
                "<strong>Resolució per incompliment contractual:</strong> exigència de compliment forçós o resolució amb indemnització de danys i perjudicis.",
                "<strong>Vicis ocults i manca de conformitat:</strong> reclamacions en compravendes de béns mobles, vehicles o maquinària.",
                "<strong>Responsabilitat civil extracontractual:</strong> reclamació d'indemnitzacions per negligències professionals, caigudes o danys.",
              ],
            },
            {
              id: "reclamacions-quantitat",
              title: "Reclamacions de Quantitat i Cobrament d'Impagats",
              intro:
                "Gestionem la recuperació de factures, préstecs i deutes pendents per a empreses, autònoms i particulars, des de la via amistosa fins a l'embargament judicial.",
              items: [
                "<strong>Reclamació extrajudicial i acord de pagament:</strong> requeriment formal per burofax i formalització de reconeixements de deute.",
                "<strong>Procediment monitori:</strong> via judicial ràpida per reclamar factures, albarans o deutes documentats de qualsevol import.",
                "<strong>Judici verbal i judici ordinari:</strong> litigació civil i defensa davant oposicions del deutor o reclamacions indegudes.",
                "<strong>Execució de sentències i embargaments:</strong> investigació patrimonial i embargament de comptes, salaris, immobles i crèdits.",
              ],
            },
            {
              id: "dret-bancari",
              title: "Dret Bancari i Clàusules Abusives",
              intro:
                "Defensem consumidors i empreses davant pràctiques bancàries abusives, interessos usuraris i procediments d'execució hipotecària.",
              items: [
                "<strong>Targetes revolving i microcrèdits:</strong> nul·litat per usura o manca de transparència i recuperació dels interessos pagats de més.",
                "<strong>Despeses d'hipoteca i clàusules abusives:</strong> reclamació de despeses de notaria, registre, gestoria i taxació, clàusula sòl i comissions.",
                "<strong>Oposició a execucions hipotecàries i préstecs:</strong> defensa de l'habitatge i negociació de reestructuracions o quitances.",
                "<strong>Phishing i fraus bancaris:</strong> reclamació a l'entitat financera per càrrecs o transferències fraudulentes no autoritzades.",
              ],
            },
            {
              id: "accidents-transit",
              title: "Accidents de Trànsit i Indemnitzacions",
              intro:
                "Defensem els drets de les víctimes d'accidents de circulació (conductors, ocupants, motoristes, ciclistes i vianants) amb independència de les companyies asseguradores.",
              items: [
                "<strong>Càlcul segons el Barem mèdic legal:</strong> quantificació completa de dies de perjudici personal, intervencions quirúrgiques i seqüeles.",
                "<strong>Perjudici patrimonial:</strong> reclamació de despeses mèdiques, rehabilitació, danys materials i lucre cessant (ingressos perduts).",
                "<strong>Reclamació prèvia i valoració pericial:</strong> negociació ferma davant l'asseguradora amb suport de perits mèdics independents.",
                "<strong>Cobertura de defensa jurídica de la teva pòlissa:</strong> tramitació per recuperar els honoraris d'advocat a càrrec de la teva pròpia assegurança.",
              ],
            },
          ],
        },
        process: {
          kicker: "METODOLOGIA EN LITIGACIÓ CIVIL",
          title: "Com tramitem una reclamació civil a Granollers",
          subtitle:
            "Complim amb rigor el requisit previ de negociació/MASC i preparem la prova documental i pericial abans d'acudir al jutjat.",
          steps: [
            {
              num: "01",
              title: "Anàlisi documental i estudi de solvència",
              desc:
                "Revisem el contracte, les factures, la pòlissa bancària o els informes mèdics de l'accident, verifiquem terminis de prescripció i avaluem la viabilitat econòmica real de la reclamació.",
            },
            {
              num: "02",
              title: "Reclamació extrajudicial fefaent i negociació",
              desc:
                "Formulem el requeriment previ o oferta vinculant a la part contrària o companyia asseguradora per interrompre la prescripció, complir els requisits processals i buscar un acord ràpid.",
            },
            {
              num: "03",
              title: "Demanda i execució als Jutjats de Granollers",
              desc:
                "Si la via extrajudicial no satisfà els teus interessos, interposem procediment monitori, judici verbal o ordinari davant els Jutjats de Primera Instància de Granollers fins a l'efectiu cobrament.",
            },
          ],
        },
        partner: {
          kicker: "DIRECCIÓ DE L'ÀREA CIVIL",
          role: "Soci Director · Especialista en Litigació Civil, Contractes i Responsabilitat Civil",
          photoAlt: "Roger Subirana - Soci Director i Advocat Civilista a ARS Advocats Granollers",
          p1:
            "Llicenciat en Dret per la <strong>Universitat de Barcelona (UB)</strong> i Màster en Advocacia per l'<strong>Il·lustre Col·legi de l'Advocacia de Barcelona (ICAB)</strong>. Diputat de la Junta de Govern de l'<strong>Il·lustre Col·legi d'Advocats de Granollers (ICAVOR)</strong>.",
          p2:
            "Com a soci director de l'àrea de <strong>Dret Civil i Litigació</strong> d'ARS Advocats i Assessors, <strong>Roger Subirana</strong> dirigeix la defensa contractual, les reclamacions de quantitat, els litigis bancaris i les reclamacions d'indemnització per responsabilitat civil i accidents al Vallès Oriental i Barcelona.",
          badge: "Diputat de la Junta de Govern de l'ICAVOR · Més de 15 anys en Litigació Civil",
          ctaConsult: "Concertar cita amb Roger Subirana",
          ctaTeam: "Conèixer tot l'equip d'ARS",
        },
        faq: {
          kicker: "PREGUNTES FREQÜENTS DE DRET CIVIL",
          title: "Dubtes habituals sobre impagats, contractes, targetes revolving i accidents",
          subtitle:
            "Respostes orientatives sobre els procediments civils més freqüents als jutjats de Granollers i Catalunya.",
          items: [
            {
              q: "Com funciona el procediment monitori per reclamar factures o deutes impagats?",
              a:
                "El procediment monitori és una via judicial àgil per reclamar deutes dineraris líquids, determinats, vençuts i exigibles acreditats mitjançant factures, albarans, certificacions o reconeixements de deute, sense límit d'import. Un cop admès pel Jutjat de Primera Instància de Granollers, es requereix el deutor perquè en 20 dies pagui o s'oposi; si no paga ni s'oposa, es pot sol·licitar directament l'embargament dels seus comptes i béns.",
            },
            {
              q: "Quin és el termini de prescripció per reclamar un deute a Catalunya?",
              a:
                "El Codi Civil de Catalunya estableix terminis de prescripció propis que sovint difereixen del Codi Civil espanyol: la pretensió general prescriu als 10 anys, però les reclamacions de pagaments periòdics (com lloguers o interessos), les remuneracions de serveis professionals i el preu en vendes de consum prescriuen als 3 anys, i la responsabilitat extracontractual també té un termini general de 3 anys a Catalunya. Enviar un burofax fefaent interromp i reinicia el termini.",
            },
            {
              q: "Com sé si puc reclamar una targeta revolving per usura o manca de transparència?",
              a:
                "Si tens una targeta de crèdit de pagament ajornat (revolving) on la quota mensual gairebé no redueix el capital pendent perquè aplica una TAE molt elevada o les condicions es van comercialitzar sense transparència real sobre el sistema d'amortització, es pot reclamar la nul·litat del contracte. Quan es declara nul, el consumidor només està obligat a retornar el capital efectivament prestat, i el banc ha de retornar tots els interessos, comissions i assegurances cobrats de més.",
            },
            {
              q: "Encara es poden reclamar les despeses de formalització de la hipoteca?",
              a:
                "Sí. Després de la jurisprudència del Tribunal de Justícia de la Unió Europea (TJUE) i del Tribunal Suprem de 2024, el termini per reclamar la restitució de les despeses hipotecàries (100% de registre, gestoria i taxació, i 50% de notaria, més els interessos legals des de cada pagament) no comença a córrer fins que el consumidor coneix que la clàusula de la seva escriptura és abusiva, fins i tot si la hipoteca és antiga o ja està cancel·lada.",
            },
            {
              q: "Si pateixo un accident de trànsit, estic obligat a acceptar l'advocat o la primera oferta de l'asseguradora?",
              a:
                "No. Tens ple dret a la lliure elecció d'advocat independent per valorar les teves lesions i seqüeles amb un perit mèdic imparcial i negociar la màxima indemnització segons el Barem legal. A més, la immensa majoria de pòlisses d'automòbil o de la llar inclouen una cobertura de defensa jurídica que et reemborsa totalment o parcialment els honoraris del teu advocat particular.",
            },
            {
              q: "Què puc fer si l'altra part incompleix un contracte signat?",
              a:
                "Davant un incompliment contractual essencial, la part complidora pot exigir judicialment o bé el compliment forçós del que s'ha pactat o bé la resolució del contracte, reclamant en tots dos casos la indemnització dels danys i perjudicis causats i els interessos corresponents, previ requeriment fefaent.",
            },
          ],
          disclaimer:
            "Nota informativa: la informació anterior té caràcter orientatiu general; el còmput de prescripció i la viabilitat de cada reclamació civil requereixen l'examen documental per un advocat del despatx.",
        },
        contact: {
          kicker: "CONSULTA CIVIL DIRECTA",
          title1: "Estudiem la teva",
          title2: "reclamació o contracte.",
          lead:
            "Demana cita al nostre despatx al centre de Granollers o per videoconferència. Revisarem el teu contracte, deute, pòlissa bancària o accident amb total rigor.",
          formHeading: "Sol·licitar Consulta de Dret Civil",
          lblArea: "Assumpte de la consulta civil",
          areaOptions: [
            ["contractes", "Obligacions, Contractes i Incompliments"],
            ["quantitat", "Reclamació de Quantitat i Cobrament d'Impagats (Monitori)"],
            ["bancari", "Dret Bancari, Targetes Revolving o Despeses d'Hipoteca"],
            ["accidents", "Accident de Trànsit i Reclamació d'Indemnització"],
          ],
          lblMsg: "Breu explicació del cas civil o reclamació *",
          phMsg: "Indica'ns breument si es tracta d'un contracte, un deute impagat, una reclamació bancària o una indemnització per accident...",
          submit: "Envia la consulta civil",
          waText: "Hola, volia sol·licitar una consulta amb l'àrea de Dret Civil d'ARS Advocats a Granollers.",
        },
      },

      es: {
        title: "Abogados de Derecho Civil y Reclamaciones en Granollers | Contratos | ARS Advocats",
        description:
          "Abogados especialistas en Derecho Civil, Contratos, Reclamaciones de Cantidad (Monitorios), Derecho Bancario y Accidentes de Tráfico en el centro de Granollers (ARS Advocats).",
        keywords:
          "abogado civil Granollers, reclamación de cantidad Granollers, procedimiento monitorio Granollers, abogado derecho bancario Granollers, abogado accidentes tráfico Granollers, contratos civiles, ARS Advocats, Roger Subirana",
        ogImageAlt: "ARS Advocats — Abogados de Derecho Civil y Reclamaciones en Granollers",
        breadcrumbCurrent: "Derecho Civil, Contratos, Bancario y Reclamaciones",
        hero: {
          badge: "Departamento de Derecho Civil y Litigación · Granollers y Vallès Oriental",
          h1_1: "Abogados de Derecho Civil,",
          h1_2: "Contratos y Reclamaciones",
          h1_3: "en el centro de Granollers.",
          lead:
            "En <strong>ARS Advocats i Assessors</strong> contamos con un área especializada en <strong>Derecho Civil, Obligaciones y Contratos, Reclamaciones de Cantidad, Derecho Bancario y Responsabilidad Civil en Granollers</strong> (Carrer de Barcelona, 7, 1r), dirigida por el socio director <strong>Roger Subirana</strong>. Defendemos a particulares, autónomos y empresas en redacción y resolución de contratos, recobro de impagados, abusos bancarios e indemnizaciones por accidentes de tráfico ante los Juzgados de Primera Instancia de Granollers.",
          ctaPrimary: "Solicitar Consulta Civil",
          ctaSecondary: "Preguntas frecuentes",
          asideKicker: "Litigación Civil y Patrimonial",
          asideTitle: "Defensa firme de tus derechos contractuales y económicos",
          asideDesc:
            "Antes de iniciar cualquier procedimiento civil analizamos la solvencia del deudor, la solidez de las pruebas y la vía extrajudicial o judicial más eficiente.",
          asidePoints: [
            "<strong>Contratos y daños:</strong> redacción preventiva, resolución por incumplimiento y responsabilidad civil.",
            "<strong>Reclamación de impagados:</strong> burofax, procedimientos monitorios, juicios verbales, ordinarios y embargos.",
            "<strong>Derecho bancario y accidentes:</strong> reclamación de tarjetas revolving, gastos hipotecarios e indemnizaciones de tráfico.",
          ],
          asidePhoneLabel: "Atención telefónica directa:",
        },
        services: {
          kicker: "ÁREAS DE ACTUACIÓN EN DERECHO CIVIL",
          title: "Obligaciones y contratos, cobro de deudas, derecho bancario e indemnizaciones",
          subtitle:
            "Soluciones jurídicas rigurosas para proteger tu patrimonio, exigir el cumplimiento de los contratos y reclamar las indemnizaciones que te corresponden.",
          pillars: [
            {
              id: "contratos",
              title: "Obligaciones, Contratos y Responsabilidad Civil",
              intro:
                "Redactamos, negociamos y revisamos todo tipo de contratos civiles y ejercitamos acciones judiciales frente a incumplimientos o daños y perjuicios.",
              items: [
                "<strong>Redacción y revisión de contratos:</strong> compraventas, permutas, préstamos entre particulares, reconocimientos de deuda y servicios.",
                "<strong>Resolución por incumplimiento contractual:</strong> exigencia de cumplimiento forzoso o resolución con indemnización de daños y perjuicios.",
                "<strong>Vicios ocultos y falta de conformidad:</strong> reclamaciones en compraventas de bienes muebles, vehículos o maquinaria.",
                "<strong>Responsabilidad civil extracontractual:</strong> reclamación de indemnizaciones por negligencias, caídas o daños.",
              ],
            },
            {
              id: "reclamaciones-cantidad",
              title: "Reclamaciones de Cantidad y Cobro de Impagados",
              intro:
                "Gestionamos la recuperación de facturas, préstamos y deudas pendientes para empresas, autónomos y particulares, desde el requerimiento previo hasta el embargo judicial.",
              items: [
                "<strong>Reclamación extrajudicial y acuerdos de pago:</strong> requerimiento formal por burofax y acuerdos de reconocimiento de deuda.",
                "<strong>Procedimiento monitorio:</strong> vía judicial rápida para reclamar facturas, albaranes o deudas documentadas de cualquier cuantía.",
                "<strong>Juicio verbal y juicio ordinario:</strong> litigación civil y defensa frente a oposiciones del deudor o reclamaciones indebidas.",
                "<strong>Ejecución de sentencias y embargos:</strong> averiguación patrimonial y embargo de cuentas, nóminas, inmuebles y créditos.",
              ],
            },
            {
              id: "derecho-bancario",
              title: "Derecho Bancario y Cláusulas Abusivas",
              intro:
                "Defendemos a consumidores y empresas frente a prácticas bancarias abusivas, intereses usurarios y procedimientos de ejecución hipotecaria.",
              items: [
                "<strong>Tarjetas revolving y microcréditos:</strong> nulidad por usura o falta de transparencia y recuperación de los intereses pagados de más.",
                "<strong>Gastos de hipoteca y cláusulas abusivas:</strong> reclamación de gastos de notaría, registro, gestoría y tasación, cláusula suelo y comisiones.",
                "<strong>Oposición a ejecuciones hipotecarias y préstamos:</strong> defensa de la vivienda y negociación de reestructuraciones o quitas.",
                "<strong>Phishing y fraudes bancarios:</strong> reclamación frente a la entidad financiera por cargos o transferencias fraudulentas no autorizadas.",
              ],
            },
            {
              id: "accidentes-trafico",
              title: "Accidentes de Tráfico e Indemnizaciones",
              intro:
                "Defendemos los derechos de las víctimas de accidentes de circulación (conductores, ocupantes, motoristas, ciclistas y peatones) con total independencia de las aseguradoras.",
              items: [
                "<strong>Cálculo conforme al Baremo médico legal:</strong> cuantificación completa de días de perjuicio personal, cirugías y secuelas.",
                "<strong>Perjuicio patrimonial:</strong> reclamación de gastos médicos, rehabilitación, daños materiales y lucro cesante (ingresos perdidos).",
                "<strong>Reclamación previa y valoración pericial:</strong> negociación firme frente a la aseguradora con respaldo de peritos médicos independientes.",
                "<strong>Cobertura de defensa jurídica de tu póliza:</strong> tramitación para recuperar los honorarios de abogado a cargo de tu propio seguro.",
              ],
            },
          ],
        },
        process: {
          kicker: "METODOLOGÍA EN LITIGACIÓN CIVIL",
          title: "Cómo tramitamos una reclamación civil en Granollers",
          subtitle:
            "Cumplimos con rigor el requisito previo de negociación/MASC y preparamos la prueba documental y pericial antes de acudir al juzgado.",
          steps: [
            {
              num: "01",
              title: "Análisis documental y estudio de solvencia",
              desc:
                "Revisamos el contrato, las facturas, la póliza bancaria o los informes médicos del accidente, verificamos plazos de prescripción y evaluamos la viabilidad económica real de la reclamación.",
            },
            {
              num: "02",
              title: "Reclamación extrajudicial fehaciente y negociación",
              desc:
                "Formulamos el requerimiento previo u oferta vinculante a la parte contraria o compañía aseguradora para interrumpir la prescripción, cumplir los requisitos procesales y buscar un acuerdo rápido.",
            },
            {
              num: "03",
              title: "Demanda y ejecución en los Juzgados de Granollers",
              desc:
                "Si la vía extrajudicial no satisface tus intereses, interponemos procedimiento monitorio, juicio verbal u ordinario ante los Juzgados de Primera Instancia de Granollers hasta el efectivo cobro.",
            },
          ],
        },
        partner: {
          kicker: "DIRECCIÓN DEL ÁREA CIVIL",
          role: "Socio Director · Especialista en Litigación Civil, Contratos y Responsabilidad Civil",
          photoAlt: "Roger Subirana - Socio Director y Abogado Civilista en ARS Advocats Granollers",
          p1:
            "Licenciado en Derecho por la <strong>Universitat de Barcelona (UB)</strong> y Máster en Abogacía por el <strong>Ilustre Colegio de la Abogacía de Barcelona (ICAB)</strong>. Diputado de la Junta de Gobierno del <strong>Ilustre Colegio de Abogados de Granollers (ICAVOR)</strong>.",
          p2:
            "Como socio director del área de <strong>Derecho Civil y Litigación</strong> de ARS Advocats i Assessors, <strong>Roger Subirana</strong> dirige la defensa contractual, las reclamaciones de cantidad, los litigios bancarios y las reclamaciones de indemnización por responsabilidad civil y accidentes en el Vallès Oriental y Barcelona.",
          badge: "Diputado de la Junta de Gobierno del ICAVOR · Más de 15 años en Litigación Civil",
          ctaConsult: "Concertar cita con Roger Subirana",
          ctaTeam: "Conocer a todo el equipo de ARS",
        },
        faq: {
          kicker: "PREGUNTAS FRECUENTES DE DERECHO CIVIL",
          title: "Dudas habituales sobre impagados, contratos, tarjetas revolving y accidentes",
          subtitle:
            "Respuestas orientativas sobre los procedimientos civiles más frecuentes en los juzgados de Granollers y Cataluña.",
          items: [
            {
              q: "¿Cómo funciona el procedimiento monitorio para reclamar facturas o deudas impagadas?",
              a:
                "El procedimiento monitorio es una vía judicial ágil para reclamar deudas dinerarias líquidas, determinadas, vencidas y exigibles acreditadas mediante facturas, albaranes, certificaciones o reconocimientos de deuda, sin límite de cuantía. Una vez admitido por el Juzgado de Primera Instancia de Granollers, se requiere al deudor para que en 20 días pague o se oponga; si no paga ni se opone, puede solicitarse directamente el embargo de sus cuentas y bienes.",
            },
            {
              q: "¿Cuál es el plazo de prescripción para reclamar una deuda en Cataluña?",
              a:
                "El Código Civil de Cataluña establece plazos de prescripción propios que difieren del Código Civil estatal: la pretensión general prescribe a los 10 años, pero las reclamaciones de pagos periódicos (como alquileres o intereses), las remuneraciones de servicios profesionales y el precio en ventas de consumo prescriben a los 3 años, al igual que la responsabilidad extracontractual (3 años en Cataluña). Enviar un burofax fehaciente interrumpe y reinicia el plazo.",
            },
            {
              q: "¿Cómo saber si puedo reclamar una tarjeta revolving por usura o falta de transparencia?",
              a:
                "Si tienes una tarjeta de crédito de pago aplazado (revolving) en la que la cuota mensual apenas reduce la deuda porque aplica una TAE muy elevada o se comercializó sin transparencia sobre su sistema de amortización compuesto, puede reclamarse la nulidad del contrato. Al declararse nulo, el consumidor solo debe devolver el capital efectivamente prestado y el banco debe reintegrar todos los intereses, comisiones y seguros cobrados de más.",
            },
            {
              q: "¿Todavía se pueden reclamar los gastos de formalización de la hipoteca?",
              a:
                "Sí. Tras la doctrina del Tribunal de Justicia de la Unión Europea (TJUE) y del Tribunal Supremo de 2024, el plazo para reclamar la devolución de los gastos hipotecarios (100% de registro, gestoría y tasación, y 50% de notaría, más los intereses legales desde cada factura) no empieza a contar hasta que el consumidor conoce que la cláusula de su escritura es abusiva, incluso en hipotecas antiguas o ya canceladas.",
            },
            {
              q: "Si sufro un accidente de tráfico, ¿estoy obligado a aceptar el abogado o la oferta de la aseguradora?",
              a:
                "No. Tienes pleno derecho a la libre elección de abogado independiente para valorar tus lesiones y secuelas con un perito médico imparcial y reclamar la máxima indemnización conforme al Baremo legal. Además, la gran mayoría de pólizas de automóvil o de hogar incluyen una cobertura de defensa jurídica que te reembolsa total o parcialmente los honorarios de tu abogado particular.",
            },
            {
              q: "¿Qué puedo hacer si la otra parte incumple un contrato firmado?",
              a:
                "Ante un incumplimiento contractual relevante, la parte cumplidora puede exigir judicialmente o bien el cumplimiento forzoso de lo pactado o bien la resolución del contrato, reclamando en ambos supuestos la indemnización de los daños y perjuicios causados y los intereses correspondientes, previo requerimiento fehaciente.",
            },
          ],
          disclaimer:
            "Nota informativa: la información anterior tiene carácter orientativo general; el cómputo de prescripción y la viabilidad de cada reclamación civil requieren el examen documental por un abogado del despacho.",
        },
        contact: {
          kicker: "CONSULTA CIVIL DIRECTA",
          title1: "Estudiemos tu",
          title2: "reclamación o contrato.",
          lead:
            "Concierta cita en nuestro despacho en el centro de Granollers o por videoconferencia. Revisaremos tu contrato, deuda, póliza bancaria o accidente con total rigor.",
          formHeading: "Solicitar Consulta de Derecho Civil",
          lblArea: "Asunto de la consulta civil",
          areaOptions: [
            ["contractes", "Obligaciones, Contratos e Incumplimientos"],
            ["quantitat", "Reclamación de Cantidad y Cobro de Impagados (Monitorio)"],
            ["bancari", "Derecho Bancario, Tarjetas Revolving o Gastos de Hipoteca"],
            ["accidents", "Accidente de Tráfico y Reclamación de Indemnización"],
          ],
          lblMsg: "Breve explicación del asunto civil o reclamación *",
          phMsg: "Indícanos brevemente si se trata de un contrato, una deuda impagada, una reclamación bancaria o una indemnización por accidente...",
          submit: "Enviar consulta civil",
          waText: "Hola, quería solicitar una consulta con el área de Derecho Civil de ARS Advocats en Granollers.",
        },
      },

      en: {
        title: "Civil Litigation, Contracts & Claims Lawyers in Granollers | ARS Advocats",
        description:
          "Civil litigation, contracts, debt collection (monitorio), banking law, and traffic accident lawyers in downtown Granollers (ARS Advocats).",
        keywords:
          "civil lawyer Granollers, debt collection lawyer Granollers, breach of contract lawyer Barcelona, banking law revolving cards Spain, traffic accident compensation lawyer Granollers, ARS Advocats, Roger Subirana",
        ogImageAlt: "ARS Advocats — Civil Litigation & Claims Lawyers in Granollers",
        breadcrumbCurrent: "Civil Law, Contracts, Banking & Claims",
        hero: {
          badge: "Civil Law & Litigation Department · Granollers & Barcelona",
          h1_1: "Civil Law, Contracts",
          h1_2: "& Claims Lawyers",
          h1_3: "in downtown Granollers.",
          lead:
            "At <strong>ARS Advocats i Assessors</strong>, our specialized <strong>Civil Law, Contracts, Debt Recovery, Banking Law & Personal Injury Department in Granollers</strong> (Carrer de Barcelona, 7, 1r) is led by Managing Partner <strong>Roger Subirana</strong>. We represent individuals, freelancers, and companies in contract drafting and breach litigation, unpaid debt collection, abusive banking clauses, and traffic accident compensation before the Courts of First Instance of Granollers.",
          ctaPrimary: "Request Civil Law Consultation",
          ctaSecondary: "Frequently asked questions",
          asideKicker: "Civil & Commercial Litigation",
          asideTitle: "Firm enforcement of your contractual & financial rights",
          asideDesc:
            "Before initiating civil litigation, we evaluate debtor solvency, evidentiary strength, and the most cost-effective extrajudicial or court pathway.",
          asidePoints: [
            "<strong>Contracts & damages:</strong> preventive drafting, breach termination, and civil liability claims.",
            "<strong>Debt recovery:</strong> formal demands (burofax), summary payment orders (monitorio), trials, and asset attachments.",
            "<strong>Banking & traffic claims:</strong> revolving cards, mortgage expenses, and personal injury compensation.",
          ],
          asidePhoneLabel: "Direct phone line:",
        },
        services: {
          kicker: "CIVIL LAW PRACTICE SCOPE",
          title: "Contracts, Debt Recovery, Banking Malpractice & Personal Injury Claims",
          subtitle:
            "Rigorous legal solutions to protect your assets, enforce contractual obligations, and recover rightful compensation.",
          pillars: [
            {
              id: "contracts",
              title: "Contracts, Obligations & Civil Liability",
              intro:
                "We draft, negotiate, and review civil agreements and pursue courtroom remedies for breach of contract or tort damages.",
              items: [
                "<strong>Contract drafting & review:</strong> sales, loans between individuals, debt acknowledgments, and service agreements.",
                "<strong>Breach of contract litigation:</strong> demanding specific performance or contract termination with full damages.",
                "<strong>Hidden defects & non-conformity:</strong> claims regarding defective vehicles, equipment, or goods.",
                "<strong>Tort & civil liability:</strong> claiming damages for professional negligence, premises liability, or property damage.",
              ],
            },
            {
              id: "debt-collection",
              title: "Debt Collection & Monetary Claims",
              intro:
                "We recover unpaid invoices, loans, and receivables for businesses, freelancers, and individuals from pre-suit notices to judicial enforcement.",
              items: [
                "<strong>Extrajudicial demand & payment agreements:</strong> certified burofax notices and enforceable debt recognition deeds.",
                "<strong>Summary payment order (procedimiento monitorio):</strong> fast-track court claims for documented invoices or debts of any amount.",
                "<strong>Verbal & ordinary civil trials:</strong> litigating contested claims and defending against unfounded demands.",
                "<strong>Judgment enforcement & attachments:</strong> asset tracing and freezing bank accounts, wages, real estate, and receivables.",
              ],
            },
            {
              id: "banking-law",
              title: "Banking Law & Abusive Financial Clauses",
              intro:
                "We defend consumers and businesses against abusive banking practices, usurious interest rates, and mortgage foreclosures.",
              items: [
                "<strong>Revolving credit cards & microloans:</strong> nullity claims for usury or lack of transparency to recover overpaid interest.",
                "<strong>Mortgage setup expenses & floor clauses:</strong> recovering notary, registry, agency, and appraisal fees plus legal interest.",
                "<strong>Foreclosure defense:</strong> contesting abusive clauses in mortgage enforcement proceedings and negotiating debt restructuring.",
                "<strong>Bank phishing & unauthorized charges:</strong> claiming reimbursement from banks for fraudulent online transfers.",
              ],
            },
            {
              id: "traffic-accidents",
              title: "Traffic Accidents & Personal Injury Compensation",
              intro:
                "We advocate for road accident victims (drivers, passengers, motorcyclists, cyclists, and pedestrians) independently of insurance companies.",
              items: [
                "<strong>Statutory medical scale assessment:</strong> full quantification of recovery days, surgeries, and permanent sequelae.",
                "<strong>Financial loss recovery:</strong> claiming medical expenses, rehabilitation, vehicle damage, and lost earnings.",
                "<strong>Independent medical experts:</strong> negotiating firmly against insurers backed by independent medical reports.",
                "<strong>Legal defense policy coverage:</strong> recovering your attorney fees through your own auto or home insurance policy.",
              ],
            },
          ],
        },
        process: {
          kicker: "OUR CIVIL LITIGATION METHODOLOGY",
          title: "How we handle a civil claim in Granollers",
          subtitle:
            "We fulfill all mandatory pre-suit negotiation requirements and build a solid documentary and expert record before going to court.",
          steps: [
            {
              num: "01",
              title: "Documentary review & solvency assessment",
              desc:
                "We examine your contract, invoices, banking agreement, or medical reports, verify Catalan limitation periods, and assess the economic viability of the claim.",
            },
            {
              num: "02",
              title: "Certified pre-suit demand & negotiation",
              desc:
                "We serve a formal certified demand or binding offer on the opposing party or insurer to interrupt limitation periods, satisfy procedural prerequisites, and seek an early settlement.",
            },
            {
              num: "03",
              title: "Lawsuit & enforcement in Granollers Courts",
              desc:
                "If an out-of-court resolution is not reached, we file a summary payment order or civil lawsuit before the Courts of First Instance of Granollers through final collection.",
            },
          ],
        },
        partner: {
          kicker: "HEAD OF CIVIL LITIGATION PRACTICE",
          role: "Managing Partner · Specialist in Civil Litigation, Contracts & Tort Law",
          photoAlt: "Roger Subirana - Managing Partner and Civil Lawyer at ARS Advocats Granollers",
          p1:
            "Law Degree from the <strong>University of Barcelona (UB)</strong> and Master's in Advocacy from the <strong>Barcelona Bar Association (ICAB)</strong>. Deputy Board Member of the <strong>Granollers Bar Association (ICAVOR)</strong>.",
          p2:
            "As Managing Partner heading the <strong>Civil Law & Litigation</strong> Department at ARS Advocats i Assessors, <strong>Roger Subirana</strong> directs contractual litigation, debt recovery, banking claims, and personal injury proceedings across Vallès Oriental and Barcelona.",
          badge: "Governing Board Member at ICAVOR · Over 15 years in Civil Litigation",
          ctaConsult: "Schedule a consultation with Roger Subirana",
          ctaTeam: "Meet the full ARS team",
        },
        faq: {
          kicker: "CIVIL LAW FAQ",
          title: "Frequently asked questions on debt collection, contracts, banking & accidents",
          subtitle:
            "Practical guidance on the most common civil proceedings before the courts of Granollers and Catalonia.",
          items: [
            {
              q: "How does Spain's summary payment order (procedimiento monitorio) work for unpaid invoices?",
              a:
                "The monitorio proceeding is a streamlined judicial route to claim liquid, due, and payable monetary debts evidenced by invoices, delivery notes, or debt acknowledgments, with no maximum amount cap. Once admitted by the Court of First Instance of Granollers, the debtor is given 20 business days to pay or file a formal opposition; if they do neither, the court issues an enforcement decree allowing immediate attachment of bank accounts and assets.",
            },
            {
              q: "What is the statute of limitations to claim a debt in Catalonia?",
              a:
                "The Civil Code of Catalonia establishes its own limitation periods distinct from the Spanish Civil Code: the general limitation period is 10 years, whereas claims for periodic payments (such as rent or interest), professional service fees, consumer sales, and extra-contractual tort claims expire after 3 years in Catalonia. Serving a certified formal demand (burofax) interrupts and restarts the clock.",
            },
            {
              q: "How do I know if I can claim a refund on a revolving credit card?",
              a:
                "If you hold a deferred-payment (revolving) credit card where monthly installments barely reduce the principal due to a very high APR or opaque compounding terms, the contract can be challenged for usury or lack of transparency. When declared void, the borrower only has to repay the principal actually borrowed, and the bank must refund all overpaid interest, fees, and insurance charges.",
            },
            {
              q: "Can I still claim reimbursement of mortgage setup expenses in Spain?",
              a:
                "Yes. Following 2024 rulings by the Court of Justice of the European Union (CJEU) and the Spanish Supreme Court, the limitation period to claim reimbursement of abusive mortgage setup expenses (100% of registry, agency, and appraisal fees, plus 50% of notary fees and statutory interest from each payment) does not start running until the consumer learns the clause is abusive, even for older or paid-off mortgages.",
            },
            {
              q: "After a traffic accident, do I have to accept the insurer's lawyer or their first settlement offer?",
              a:
                "No. You have the statutory right to freely choose an independent lawyer to evaluate your injuries with an impartial medical expert and negotiate full compensation under Spain's statutory traffic scale. Moreover, most auto and home insurance policies include legal defense coverage that reimburses all or part of your private attorney's fees.",
            },
            {
              q: "What remedies are available if the other party breaches a signed contract?",
              a:
                "Upon a material breach of contract, the non-breaching party may petition the court either for specific performance of the obligation or for termination of the contract, claiming full compensatory damages and accrued interest in both cases following a formal pre-suit demand.",
            },
          ],
          disclaimer:
            "Informational notice: the answers above provide general guidance; limitation periods and litigation viability require individualized documentary review by an attorney at our firm.",
        },
        contact: {
          kicker: "DIRECT CIVIL LAW CONSULTATION",
          title1: "Let's review your",
          title2: "civil claim or contract.",
          lead:
            "Book an appointment at our downtown Granollers office or via videoconference to review your contract, unpaid debt, banking claim, or accident.",
          formHeading: "Request Civil Law Consultation",
          lblArea: "Civil law inquiry topic",
          areaOptions: [
            ["contractes", "Contracts, Obligations & Breach of Contract"],
            ["quantitat", "Debt Collection & Unpaid Invoices (Monitorio)"],
            ["bancari", "Banking Law, Revolving Cards or Mortgage Expenses"],
            ["accidents", "Traffic Accident & Personal Injury Compensation"],
          ],
          lblMsg: "Brief summary of your civil matter or claim *",
          phMsg: "Briefly indicate whether your inquiry concerns a contract, an unpaid debt, a banking claim, or a traffic accident...",
          submit: "Send civil law inquiry",
          waText: "Hello, I would like to request a Civil Law consultation at ARS Advocats in Granollers.",
        },
      },
    },
  },
];
