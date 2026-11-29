/**
 * Trilingual content data for Specialty Trunk Pages (Part 1):
 * 1. familia (Matrimonial & Family Law — Card 01 — Roger Subirana)
 * 2. herencies (Inheritance, Wills & Succession — Card 02 — Roger Subirana)
 * 3. penal (Criminal Defense, Gender Violence & Compliance — Cards 08, 09, 10 — Roger Subirana, Anna Camps, Dana Costa)
 */

export const SPECIALTIES_PART_1 = [
  // =========================================================================
  // 1. FAMÍLIA I DIVORCIS (Card 01)
  // =========================================================================
  {
    key: 'familia',
    slugs: {
      ca: 'advocat-familia-divorcis-granollers',
      es: 'es/abogado-familia-divorcios-granollers',
      en: 'en/family-divorce-lawyer-granollers',
    },
    partnerId: 'roger-subirana',
    partnerPhoto: 'assets/images/roger.jpg',
    partnerName: 'Roger Subirana',
    partnerAreaCode: 'familia',
    pillarIcons: ['users', 'file', 'shield', 'scale'],
    langs: {
      ca: {
        title: "Advocats de Família i Divorcis a Granollers | Custòdia i Convenis | ARS Advocats",
        description:
          "Advocats especialistes en Dret Matrimonial i de Família al centre de Granollers (ARS Advocats). Divorcis de mutu acord i contenciosos, guarda i custòdia, pla de parentalitat, pensions i parelles estables.",
        keywords:
          "advocat divorcis Granollers, advocat família Granollers, dret de família Granollers, guarda i custòdia Granollers, conveni regulador Catalunya, pensió d'aliments Granollers, ARS Advocats, Roger Subirana",
        ogImageAlt: "ARS Advocats — Advocats de Família i Divorcis a Granollers",
        breadcrumbCurrent: "Dret Matrimonial i de Família",
        hero: {
          badge: "Departament de Dret de Família · Granollers i Vallès Oriental",
          h1_1: "Advocats de Família i Divorcis",
          h1_2: "al centre de Granollers",
          h1_3: "amb rigor i sensibilitat.",
          lead:
            "A <strong>ARS Advocats i Assessors</strong> comptem amb una àrea especialitzada en <strong>Dret Matrimonial i de Família a Granollers</strong> (Carrer de Barcelona, 7, 1r), dirigida pel soci director <strong>Roger Subirana</strong>. Assessorem en processos de separació, divorci i extinció de parelles estables segons el <strong>Llibre Segon del Codi Civil de Catalunya</strong>, prioritzant el benestar dels fills menors, l'acord sostenible i la protecció patrimonial davant els Jutjats de Primera Instància de Granollers.",
          ctaPrimary: "Sol·licita Consulta de Família",
          ctaSecondary: "Preguntes freqüents",
          asideKicker: "Codi Civil de Catalunya",
          asideTitle: "Solucions clares en moments personals complexos",
          asideDesc:
            "A Catalunya regeix un marc propi en matèria de família (règim de separació de béns per defecte, pla de parentalitat obligatori i prestació compensatòria). Una planificació jurídica rigorosa evita conflictes futurs.",
          asidePoints: [
            "<strong>Pla de parentalitat:</strong> definició precisa de la guarda, règim d'estades, educació i despeses dels fills.",
            "<strong>Via de mutu acord o contenciosa:</strong> prioritzem el consens ferm i exercim una defensa sòlida en judici quan no és viable.",
            "<strong>Tracte directe amb el soci:</strong> confidencialitat absoluta i acompanyament proper durant tot el procediment.",
          ],
          asidePhoneLabel: "Atenció telefònica directa:",
        },
        services: {
          kicker: "ÀREES D'ACTUACIÓ EN DRET DE FAMÍLIA",
          title: "Assessorament integral en crisis matrimonials, guarda i patrimoni familiar",
          subtitle:
            "Abordem cada assumpte familiar combinant empatia personal, coneixement profund del dret civil català i fermesa processal als jutjats de Granollers.",
          pillars: [
            {
              id: "divorcis",
              title: "Separacions, Divorcis i Parelles Estables",
              intro:
                "Tramitem procediments de ruptura matrimonial o de parella estable (de fet), tant per la via ràpida de mutu acord —judicial o notarial quan no hi ha fills menors— com en via contenciosa.",
              items: [
                "<strong>Divorci de mutu acord:</strong> redacció integral del conveni regulador per assolir una resolució àgil i estable.",
                "<strong>Divorci contenciós:</strong> defensa processal ferma i sol·licitud de mesures provisionals urgents.",
                "<strong>Extinció de parelles estables:</strong> regulació d'efectes personals, guarda de fills comuns i compensacions patrimonials.",
                "<strong>Pactes en previsió de ruptura i capitulacions:</strong> acords prematrimonials i matrimonials davant notari.",
              ],
            },
            {
              id: "custodia",
              title: "Guarda i Custòdia i Pla de Parentalitat",
              intro:
                "Dissenyem plans de parentalitat detallats conforme a la legislació catalana per protegir l'estabilitat dels menors i evitar problemes d'interpretació en el dia a dia.",
              items: [
                "<strong>Guarda compartida o individual:</strong> anàlisi i defensa del sistema de guarda més beneficiós per als fills.",
                "<strong>Pla de parentalitat complet:</strong> distribució de períodes lectius, vacances, festius i presa de decisions mèdiques o escolars.",
                "<strong>Atribució de l'ús de l'habitatge familiar:</strong> regulació temporal de l'ús del domicili segons l'interès més necessitat de protecció.",
                "<strong>Coordinació parental i execució:</strong> actuació davant incompliments reiterats del règim d'estades o comunicacions.",
              ],
            },
            {
              id: "pensions",
              title: "Pensió d'Aliments i Prestacions Econòmiques",
              intro:
                "Calculem i defensem les contribucions econòmiques ordinàries i extraordinàries, així com les compensacions per desequilibri econòmic derivades del matrimoni o convivència.",
              items: [
                "<strong>Pensió d'aliments dels fills:</strong> quantificació proporcional a les necessitats dels fills i a la capacitat econòmica real de cada progenitor.",
                "<strong>Despeses extraordinàries i reclamació d'impagaments:</strong> execució judicial de pensions impagades i actualitzacions d'IPC.",
                "<strong>Compensació econòmica per raó de treball (art. 232-5 CCCat):</strong> reclamació o defensa en règim de separació de béns català.",
                "<strong>Prestació compensatòria:</strong> valoració del desequilibri econòmic després de la ruptura en forma de pensió o capital.",
              ],
            },
            {
              id: "modificacio-mesures",
              title: "Modificació de Mesures i Liquidació Patrimonial",
              intro:
                "Adaptem les sentències o convenis anteriors quan canvien substancialment les circumstàncies familiars o econòmiques i resolem la copropietat de béns comuns.",
              items: [
                "<strong>Modificació de mesures definitives:</strong> pas de custòdia individual a compartida, canvis d'ingressos o majoria d'edat dels fills.",
                "<strong>Divisió de la cosa comuna:</strong> extinció de condomini sobre l'habitatge familiar o altres immobles en copropietat.",
                "<strong>Liquidació de règims econòmics:</strong> dissolució i liquidació de guanys o comunitat de béns.",
                "<strong>Filiació i mesures de suport:</strong> reclamació o impugnació de paternitat i mesures civils de suport a la capacitat.",
              ],
            },
          ],
        },
        process: {
          kicker: "METODOLOGIA EN DRET DE FAMÍLIA",
          title: "Com gestionem el teu procés familiar a Granollers",
          subtitle:
            "Un enfocament humà, ordenat i previsible per reduir el desgast emocional i assegurar un marc jurídic sòlid per al futur.",
          steps: [
            {
              num: "01",
              title: "Diagnòstic familiar i patrimonial",
              desc:
                "Estudiem la situació dels fills, l'habitatge familiar, els ingressos i el règim econòmic aplicable per exposar-te amb honestedat els escenaris viables segons la jurisprudència catalana.",
            },
            {
              num: "02",
              title: "Negociació i redacció del Conveni Regulador",
              desc:
                "Sempre que sigui possible, negociem amb l'altra part o el seu lletrat per tancar un conveni regulador i pla de parentalitat de mutu acord que eviti un judici llarg i costós.",
            },
            {
              num: "03",
              title: "Ratificació o defensa als Jutjats de Granollers",
              desc:
                "Tramitem l'homologació judicial o notarial de l'acord o, si el consens no és possible, interposem demanda de mesures provisionals i principals davant els Jutjats de Primera Instància de Granollers.",
            },
          ],
        },
        partner: {
          kicker: "DIRECCIÓ DE L'ÀREA DE FAMÍLIA",
          role: "Soci Director · Dret Civil, Matrimonial i de Família i Penal",
          photoAlt: "Roger Subirana - Soci Director i Advocat de Família a ARS Advocats Granollers",
          p1:
            "Llicenciat en Dret per la <strong>Universitat de Barcelona (UB)</strong> i Màster en Advocacia per l'<strong>Il·lustre Col·legi de l'Advocacia de Barcelona (ICAB)</strong>. Diputat de la Junta de Govern de l'<strong>Il·lustre Col·legi d'Advocats de Granollers (ICAVOR)</strong>.",
          p2:
            "Com a soci director d'ARS Advocats i Assessors, dirigeix el departament de <strong>Dret Matrimonial i de Família</strong> i de <strong>Dret Civil</strong>, combinant una àmplia experiència negociadora en convenis reguladors amb una sòlida trajectòria de litigació davant els jutjats del partit judicial de Granollers i l'Audiència Provincial de Barcelona.",
          badge: "Diputat de la Junta de Govern de l'ICAVOR · Tracte directe amb el soci",
          ctaConsult: "Concertar cita amb Roger Subirana",
          ctaTeam: "Conèixer tot l'equip d'ARS",
        },
        faq: {
          kicker: "PREGUNTES FREQÜENTS DE DRET DE FAMÍLIA",
          title: "Dubtes habituals sobre divorcis, custòdia i pensions a Catalunya",
          subtitle:
            "Respostes clares basades en el Llibre Segon del Codi Civil de Catalunya per orientar els primers passos d'una separació o modificació de mesures.",
          items: [
            {
              q: "Quina diferència hi ha entre un divorci de mutu acord i un de contenciós a Granollers?",
              a:
                "En el divorci de mutu acord, tots dos cònjuges o membres de la parella consensuen amb l'ajuda dels advocats un conveni regulador i pla de parentalitat; és un procés molt més ràpid, econòmic i menys desgastant emocionalment. Si no hi ha fills menors o amb la capacitat modificada, fins i tot es pot formalitzar davant notari. El divorci contenciós s'inicia quan no hi ha acord i és el jutge de Primera Instància de Granollers qui decideix les mesures després de la celebració del judici.",
            },
            {
              q: "La guarda i custòdia compartida és l'opció preferent a Catalunya?",
              a:
                "El Codi Civil de Catalunya afavoreix la coparentalitat i la guarda compartida sempre que sigui el sistema més beneficiós per a l'interès superior del menor. Per determinar-ho, els jutjats valoren la dedicació prèvia de cada progenitor, la disponibilitat horària, la proximitat dels domicilis a Granollers o comarca i la capacitat d'organització reflectida en el pla de parentalitat.",
            },
            {
              q: "Què és la compensació econòmica per raó de treball en el règim català?",
              a:
                "A Catalunya el règim econòmic matrimonial per defecte és el de separació de béns. Tot i això, l'article 232-5 del Codi Civil de Catalunya preveu que si un dels cònjuges o membres de la parella estable ha treballat per a la casa substancialment més que l'altre, o ha treballat per a l'altre sense retribució o amb una retribució insuficient, i l'altre ha obtingut un increment patrimonial superior, pot tenir dret a una compensació econòmica en el moment de la ruptura.",
            },
            {
              q: "Com s'assigna l'ús de l'habitatge familiar després d'un divorci?",
              a:
                "En defecte d'acord, la llei catalana atribueix preferentment l'ús de l'habitatge familiar al progenitor a qui correspongui la guarda dels fills mentre aquesta duri. Si la guarda és compartida o no hi ha fills, l'ús es pot atribuir amb caràcter temporal al cònjuge que tingui més necessitat de protecció, i un cop vençut el termini es pot procedir a l'extinció del condomini o venda de l'immoble.",
            },
            {
              q: "Es pot modificar la pensió d'aliments o la custòdia fixada en una sentència anterior?",
              a:
                "Sí. Si es produeix un canvi substancial, estable i acreditable de les circumstàncies que es van tenir en compte en aprovar el conveni o la sentència —com un canvi d'ingressos, noves necessitats dels fills o l'evolució de la seva edat—, es pot tramitar un procediment de modificació de mesures de mutu acord o per via judicial.",
            },
            {
              q: "Els drets en una ruptura de parella estable (de fet) són iguals que en un matrimoni?",
              a:
                "A Catalunya, Pel que fa als fills comuns (guarda i custòdia, pla de parentalitat, pensió d'aliments i ús de l'habitatge familiar per raó dels fills), els drets i deures són idèntics als del matrimoni. Pel que fa a les relacions patrimonials entre els convivents, el Codi Civil de Catalunya regula requisits específics d'acreditació de la parella estable (convivència de 2 anys, fill comú o escriptura pública) i terminis propis per reclamar prestacions o compensacions.",
            },
          ],
          disclaimer:
            "Nota informativa: les respostes anteriors ofereixen una orientació general segons el Codi Civil de Catalunya; cada situació familiar i patrimonial requereix l'estudi individualitzat d'un advocat del despatx.",
        },
        contact: {
          kicker: "CONSULTA DE FAMÍLIA DIRECTA",
          title1: "Parlem del teu",
          title2: "assumpte familiar.",
          lead:
            "Reserva una primera reunió confidencial al nostre despatx al centre de Granollers o per videoconferència per valorar la teva situació amb serenitat i rigor.",
          formHeading: "Sol·licitar Consulta de Dret de Família",
          lblArea: "Assumpte de la consulta de família",
          areaOptions: [
            ["familia", "Dret Matrimonial i de Família (Divorci, Custòdia, Conveni)"],
            ["familia", "Modificació de Mesures o Reclamació de Pensions"],
            ["herencies", "Successions, Testaments i Herències"],
            ["altres", "Altres especialitats d'ARS Advocats"],
          ],
          lblMsg: "Breu explicació de la teva situació o consulta *",
          phMsg: "Indica'ns breument si es tracta d'un divorci, parella estable, guarda de fills o modificació de mesures...",
          submit: "Envia la consulta de família",
          waText: "Hola, volia sol·licitar una consulta amb l'àrea de Dret de Família d'ARS Advocats a Granollers.",
        },
      },

      es: {
        title: "Abogados de Familia y Divorcios en Granollers | Custodia | ARS Advocats",
        description:
          "Abogados especialistas en Derecho Matrimonial y de Familia en el centro de Granollers (ARS Advocats). Divorcios de mutuo acuerdo y contenciosos, guarda y custodia, convenio regulador y pensiones.",
        keywords:
          "abogado divorcios Granollers, abogado familia Granollers, derecho de familia Granollers, custodia compartida Granollers, convenio regulador Cataluña, pensión de alimentos Granollers, ARS Advocats, Roger Subirana",
        ogImageAlt: "ARS Advocats — Abogados de Familia y Divorcios en Granollers",
        breadcrumbCurrent: "Derecho Matrimonial y de Familia",
        hero: {
          badge: "Departamento de Derecho de Familia · Granollers y Vallès Oriental",
          h1_1: "Abogados de Familia y Divorcios",
          h1_2: "en el centro de Granollers",
          h1_3: "con rigor y cercanía.",
          lead:
            "En <strong>ARS Advocats i Assessors</strong> contamos con un departamento especializado en <strong>Derecho Matrimonial y de Familia en Granollers</strong> (Carrer de Barcelona, 7, 1r), dirigido por el socio director <strong>Roger Subirana</strong>. Asesoramos en separaciones, divorcios y rupturas de pareja estable conforme al <strong>Libro Segundo del Código Civil de Cataluña</strong>, priorizando la protección de los hijos menores, el acuerdo duradero y la seguridad patrimonial ante los Juzgados de Primera Instancia de Granollers.",
          ctaPrimary: "Solicitar Consulta de Familia",
          ctaSecondary: "Preguntas frecuentes",
          asideKicker: "Derecho Civil de Cataluña",
          asideTitle: "Soluciones claras en momentos personales delicados",
          asideDesc:
            "En Cataluña se aplica una regulación propia en materia familiar (separación de bienes por defecto, plan de parentalidad obligatorio y compensación económica por razón de trabajo). Un asesoramiento experto previene conflictos futuros.",
          asidePoints: [
            "<strong>Plan de parentalidad:</strong> regulación detallada de la guarda, estancias, educación y gastos de los hijos.",
            "<strong>Mutuo acuerdo o vía contenciosa:</strong> priorizamos el consenso sólido y defendemos con firmeza en juicio cuando no es posible.",
            "<strong>Trato directo con el socio:</strong> confidencialidad absoluta y acompañamiento cercano en cada fase.",
          ],
          asidePhoneLabel: "Atención telefónica directa:",
        },
        services: {
          kicker: "ÁREAS DE ACTUACIÓN EN DERECHO DE FAMILIA",
          title: "Asesoramiento integral en divorcios, custodia y patrimonio familiar",
          subtitle:
            "Afrontamos cada procedimiento de familia combinando sensibilidad humana, dominio del derecho civil catalán y solvencia procesal en los juzgados de Granollers.",
          pillars: [
            {
              id: "divorcios",
              title: "Separaciones, Divorcios y Parejas de Hecho",
              intro:
                "Tramitamos rupturas matrimoniales y de pareja estable tanto por la vía rápida de mutuo acuerdo —judicial o ante notario cuando no hay hijos menores— como en procedimientos contenciosos.",
              items: [
                "<strong>Divorcio de mutuo acuerdo:</strong> redacción integral del convenio regulador para lograr una solución ágil, justa y estable.",
                "<strong>Divorcio contencioso:</strong> dirección letrada firme y solicitud de medidas provisionales urgentes.",
                "<strong>Ruptura de pareja estable:</strong> regulación de medidas sobre hijos comunes, vivienda y compensaciones patrimoniales.",
                "<strong>Pactos en previsión de ruptura y capitulaciones:</strong> acuerdos prematrimoniales y matrimoniales ante notario.",
              ],
            },
            {
              id: "custodia",
              title: "Guarda y Custodia y Plan de Parentalidad",
              intro:
                "Elaboramos planes de parentalidad precisos conforme a la normativa catalana para proteger la estabilidad de los menores y evitar conflictos de interpretación cotidianos.",
              items: [
                "<strong>Custodia compartida o individual:</strong> estudio y defensa del régimen de guarda más favorable para el interés del menor.",
                "<strong>Plan de parentalidad completo:</strong> reparto de periodos lectivos, vacaciones, festivos y decisiones educativas o sanitarias.",
                "<strong>Uso de la vivienda familiar:</strong> atribución temporal del domicilio conforme a las necesidades de los hijos o del cónyuge más vulnerable.",
                "<strong>Ejecución por incumplimientos:</strong> actuación procesal ante incumplimientos del régimen de visitas o estancias.",
              ],
            },
            {
              id: "pensiones",
              title: "Pensión de Alimentos y Compensaciones Económicas",
              intro:
                "Calculamos y defendemos las pensiones ordinarias y gastos extraordinarios, así como las compensaciones por desequilibrio patrimonial derivadas del matrimonio o convivencia.",
              items: [
                "<strong>Pensión de alimentos de los hijos:</strong> fijación proporcional a las necesidades de los hijos y capacidad económica de cada progenitor.",
                "<strong>Gastos extraordinarios e impagos:</strong> ejecución judicial de pensiones impagadas y actualizaciones de IPC.",
                "<strong>Compensación económica por razón de trabajo (art. 232-5 CCCat):</strong> reclamación o defensa en régimen de separación de bienes catalán.",
                "<strong>Prestación compensatoria:</strong> valoración del desequilibrio económico tras la ruptura en forma de pensión o pago en capital.",
              ],
            },
            {
              id: "modificacion-medidas",
              title: "Modificación de Medidas y Liquidación Patrimonial",
              intro:
                "Actualizamos sentencias o convenios anteriores cuando varían sustancialmente las circunstancias personales o económicas y resolvemos la copropiedad de bienes comunes.",
              items: [
                "<strong>Modificación de medidas definitivas:</strong> cambio de custodia individual a compartida, variación de ingresos o mayoría de edad.",
                "<strong>División de la cosa común:</strong> extinción de condominio sobre la vivienda familiar u otros inmuebles en copropiedad.",
                "<strong>Liquidación de régimen económico:</strong> disolución y reparto de patrimonios comunes o sociedades de gananciales.",
                "<strong>Filiación y medidas de apoyo:</strong> reclamación o impugnación de paternidad y medidas civiles de apoyo a la capacidad.",
              ],
            },
          ],
        },
        process: {
          kicker: "METODOLOGÍA EN DERECHO DE FAMILIA",
          title: "Cómo gestionamos tu procedimiento familiar en Granollers",
          subtitle:
            "Un proceso claro, humano y estructurado para minimizar el desgaste emocional y construir una solución jurídica segura.",
          steps: [
            {
              num: "01",
              title: "Análisis familiar y patrimonial",
              desc:
                "Examinamos la situación de los hijos, la vivienda familiar, los ingresos y el régimen económico aplicable para explicarte con total claridad las opciones reales según los criterios de los juzgados de Cataluña.",
            },
            {
              num: "02",
              title: "Negociación y Convenio Regulador",
              desc:
                "Priorizamos la vía negociada con la otra parte o su abogado para redactar un convenio regulador y plan de parentalidad de mutuo acuerdo que evite un litigio prolongado.",
            },
            {
              num: "03",
              title: "Homologación o defensa en los Juzgados de Granollers",
              desc:
                "Tramitamos la aprobación judicial o notarial del convenio o, si el acuerdo no resulta viable, presentamos demanda de medidas provisionales y principales ante los Juzgados de Primera Instancia de Granollers.",
            },
          ],
        },
        partner: {
          kicker: "DIRECCIÓN DEL ÁREA DE FAMILIA",
          role: "Socio Director · Derecho Civil, Matrimonial y de Familia y Penal",
          photoAlt: "Roger Subirana - Socio Director y Abogado de Familia en ARS Advocats Granollers",
          p1:
            "Licenciado en Derecho por la <strong>Universitat de Barcelona (UB)</strong> y Máster en Abogacía por el <strong>Ilustre Colegio de la Abogacía de Barcelona (ICAB)</strong>. Diputado de la Junta de Gobierno del <strong>Ilustre Colegio de Abogados de Granollers (ICAVOR)</strong>.",
          p2:
            "Como socio director de ARS Advocats i Assessors, dirige el departamento de <strong>Derecho Matrimonial y de Familia</strong> y de <strong>Derecho Civil</strong>, combinando una amplia capacidad negociadora en convenios reguladores con una sólida experiencia procesal ante los juzgados de Granollers y la Audiencia Provincial de Barcelona.",
          badge: "Diputado de la Junta de Gobierno del ICAVOR · Trato directo con el socio",
          ctaConsult: "Concertar cita con Roger Subirana",
          ctaTeam: "Conocer a todo el equipo de ARS",
        },
        faq: {
          kicker: "PREGUNTAS FRECUENTES DE DERECHO DE FAMILIA",
          title: "Dudas habituales sobre divorcios, custodia y pensiones en Cataluña",
          subtitle:
            "Respuestas orientativas basadas en el Código Civil de Cataluña para resolver las principales dudas antes de iniciar una separación o modificación de medidas.",
          items: [
            {
              q: "¿Qué diferencia hay entre un divorcio de mutuo acuerdo y uno contencioso en Granollers?",
              a:
                "En el divorcio de mutuo acuerdo, ambos cónyuges o miembros de la pareja consensúan con asesoramiento letrado un convenio regulador y plan de parentalidad; es más rápido, económico y reduce el desgaste familiar. Si no existen hijos menores, puede incluso formalizarse ante notario. El divorcio contencioso se tramita cuando no hay acuerdo y es el juez de Primera Instancia de Granollers quien fija las medidas tras el juicio.",
            },
            {
              q: "¿La custodia compartida es el régimen prioritario en Cataluña?",
              a:
                "El Libro Segundo del Código Civil de Cataluña fomenta la coparentalidad y la guarda compartida siempre que responda al interés superior del menor. Los juzgados valoran la implicación previa de cada progenitor, la compatibilidad horaria, la cercanía de domicilios en Granollers o comarca y la organización prevista en el plan de parentalidad.",
            },
            {
              q: "¿Qué es la compensación económica por razón de trabajo en Cataluña?",
              a:
                "En Cataluña el régimen matrimonial supletorio es el de separación de bienes. No obstante, el artículo 232-5 del Código Civil de Cataluña establece que si uno de los cónyuges o miembros de la pareja estable se ha dedicado a la casa o a los hijos sustancialmente más que el otro, o ha trabajado para el otro sin retribución suficiente, y el otro ha obtenido un incremento patrimonial superior durante la convivencia, puede reclamarse una compensación económica.",
            },
            {
              q: "¿Cómo se atribuye el uso de la vivienda familiar tras el divorcio?",
              a:
                "A falta de acuerdo, la legislación catalana atribuye preferentemente el uso de la vivienda familiar al progenitor que ostente la guarda de los hijos mientras esta dure. Si la custodia es compartida o no hay hijos, el uso puede atribuirse temporalmente al cónyuge más necesitado de protección, procediéndose al vencimiento del plazo a la venta o extinción de condominio del inmueble.",
            },
            {
              q: "¿Se puede modificar la pensión de alimentos o la custodia de una sentencia anterior?",
              a:
                "Sí. Cuando se produce una variación sustancial, estable y acreditable de las circunstancias que motivaron la sentencia o convenio —como cambios relevantes de ingresos, nuevas necesidades de los hijos o cambio de etapa vital—, puede promoverse una modificación de medidas de mutuo acuerdo o por vía judicial.",
            },
            {
              q: "¿Son iguales los derechos en una ruptura de pareja de hecho (pareja estable) que en un matrimonio?",
              a:
                "Respecto a los hijos comunes (guarda y custodia, plan de parentalidad, pensión de alimentos y uso de la vivienda por razón de los hijos), los derechos y obligaciones son idénticos. Respecto a las compensaciones económicas entre los miembros de la pareja, el Código Civil de Cataluña exige acreditar la existencia de pareja estable (2 años de convivencia, hijo común o escritura notarial) y fija plazos específicos de ejercicio.",
            },
          ],
          disclaimer:
            "Nota informativa: las respuestas anteriores ofrecen orientación general conforme al derecho civil catalán; la estrategia jurídica adecuada requiere el estudio concreto de tu caso por un abogado del despacho.",
        },
        contact: {
          kicker: "CONSULTA DE FAMILIA DIRECTA",
          title1: "Hablemos de tu",
          title2: "situación familiar.",
          lead:
            "Concierta una primera reunión confidencial en nuestro despacho en el centro de Granollers o por videoconferencia para analizar tu caso con serenidad y rigor.",
          formHeading: "Solicitar Consulta de Derecho de Familia",
          lblArea: "Asunto de la consulta de familia",
          areaOptions: [
            ["familia", "Derecho Matrimonial y de Familia (Divorcio, Custodia, Convenio)"],
            ["familia", "Modificación de Medidas o Reclamación de Pensiones"],
            ["herencies", "Sucesiones, Testamentos y Herencias"],
            ["altres", "Otras especialidades de ARS Advocats"],
          ],
          lblMsg: "Breve explicación de tu situación o consulta *",
          phMsg: "Indícanos brevemente si se trata de un divorcio, pareja de hecho, custodia o modificación de medidas...",
          submit: "Enviar consulta de familia",
          waText: "Hola, quería solicitar una consulta con el área de Derecho de Familia de ARS Advocats en Granollers.",
        },
      },

      en: {
        title: "Family & Divorce Lawyers in Granollers (Barcelona) | Custody | ARS Advocats",
        description:
          "Family and matrimonial lawyers in downtown Granollers (ARS Advocats). Consensual and contested divorces, child custody, parenting plans, alimony, and property division under Catalan Civil Law.",
        keywords:
          "family lawyer Granollers, divorce lawyer Granollers, child custody lawyer Barcelona, Catalan family law, regulatory agreement divorce Spain, ARS Advocats, Roger Subirana",
        ogImageAlt: "ARS Advocats — Family & Divorce Lawyers in Granollers",
        breadcrumbCurrent: "Family & Matrimonial Law",
        hero: {
          badge: "Family & Matrimonial Law Department · Granollers & Barcelona",
          h1_1: "Family & Divorce Lawyers",
          h1_2: "in downtown Granollers",
          h1_3: "with rigor & discretion.",
          lead:
            "At <strong>ARS Advocats i Assessors</strong>, our specialized <strong>Family & Matrimonial Law practice in Granollers</strong> (Carrer de Barcelona, 7, 1r) is led by Managing Partner <strong>Roger Subirana</strong>. We advise on divorce, domestic partnership dissolution, child custody, and family asset protection under <strong>Book Two of the Civil Code of Catalonia</strong> before the Courts of First Instance of Granollers.",
          ctaPrimary: "Request Family Consultation",
          ctaSecondary: "Frequently asked questions",
          asideKicker: "Civil Code of Catalonia",
          asideTitle: "Clear legal guidance in sensitive personal matters",
          asideDesc:
            "Catalonia applies its own civil legislation on family matters (separation of property by default, mandatory parenting plans, and work-related economic compensation). Proper planning prevents future disputes.",
          asidePoints: [
            "<strong>Parenting plans:</strong> clear regulation of custody, schedules, schooling, and child expenses.",
            "<strong>Amicable or contested proceedings:</strong> prioritizing durable agreements while providing firm courtroom representation when needed.",
            "<strong>Direct partner counsel:</strong> strict confidentiality in Catalan, Spanish, or English.",
          ],
          asidePhoneLabel: "Direct phone line:",
        },
        services: {
          kicker: "FAMILY LAW PRACTICE SCOPE",
          title: "Comprehensive Counsel in Divorce, Child Custody & Family Assets",
          subtitle:
            "We handle every family matter combining personal sensitivity, deep expertise in Catalan family law, and seasoned litigation before the Granollers courts.",
          pillars: [
            {
              id: "divorce",
              title: "Divorce, Separation & Domestic Partnerships",
              intro:
                "We handle marital and unmarried partnership dissolutions both through streamlined mutual-consent agreements (judicial or notarial) and contested court proceedings.",
              items: [
                "<strong>Mutual-consent divorce:</strong> comprehensive drafting of the regulatory agreement for a swift, durable resolution.",
                "<strong>Contested divorce:</strong> rigorous courtroom representation and urgent provisional relief petitions.",
                "<strong>Domestic partnerships (parella estable):</strong> regulating custody, housing, and financial claims upon separation.",
                "<strong>Prenuptial & marital agreements:</strong> drafting marriage contracts and pre-separation covenants before a notary.",
              ],
            },
            {
              id: "custody",
              title: "Child Custody & Parenting Plans",
              intro:
                "We draft thorough parenting plans under Catalan law to safeguard children's stability and prevent day-to-day misunderstandings.",
              items: [
                "<strong>Joint or sole custody:</strong> evaluating and advocating for the custody arrangement best serving the child's welfare.",
                "<strong>Comprehensive parenting plan:</strong> school periods, holidays, and medical or educational decision-making.",
                "<strong>Family home attribution:</strong> regulating temporary use of the family residence under statutory rules.",
                "<strong>Enforcement proceedings:</strong> legal action against repeated breaches of custody or visitation schedules.",
              ],
            },
            {
              id: "alimony",
              title: "Child Support & Economic Compensation",
              intro:
                "We calculate and defend ordinary and extraordinary maintenance obligations as well as statutory financial compensations between spouses.",
              items: [
                "<strong>Child support (alimony):</strong> fair assessment aligned with children's needs and each parent's financial capacity.",
                "<strong>Extraordinary expenses & arrears:</strong> judicial enforcement of unpaid maintenance and inflation updates.",
                "<strong>Work-related economic compensation (Art. 232-5 CCCat):</strong> claims under Catalonia's separation of property regime.",
                "<strong>Compensatory allowance:</strong> assessing post-divorce financial imbalance paid as pension or lump sum.",
              ],
            },
            {
              id: "modifications",
              title: "Decree Modifications & Co-Ownership Division",
              intro:
                "We update existing court orders when family or financial circumstances change substantially and resolve jointly owned real estate.",
              items: [
                "<strong>Modification of court measures:</strong> transitioning to joint custody, income changes, or children reaching adulthood.",
                "<strong>Division of co-owned property:</strong> extinguishing joint ownership over the family home or shared investments.",
                "<strong>Matrimonial property liquidation:</strong> dissolving and distributing community or shared estates.",
                "<strong>Paternity & capacity support:</strong> filiation proceedings and civil support measures.",
              ],
            },
          ],
        },
        process: {
          kicker: "OUR FAMILY LAW METHODOLOGY",
          title: "How we handle your family matter in Granollers",
          subtitle:
            "A structured, compassionate, and transparent approach designed to reduce emotional strain and secure a stable legal framework.",
          steps: [
            {
              num: "01",
              title: "Family & financial assessment",
              desc:
                "We analyze your children's situation, housing, income, and applicable matrimonial property regime to outline realistic outcomes under Catalan case law.",
            },
            {
              num: "02",
              title: "Negotiation & Regulatory Agreement",
              desc:
                "Whenever feasible, we negotiate with the other party's counsel to finalize a mutual-consent regulatory agreement and parenting plan without a protracted trial.",
            },
            {
              num: "03",
              title: "Court approval or litigation in Granollers",
              desc:
                "We process judicial or notarial approval of the settlement or, where agreement is not possible, represent you before the Courts of First Instance of Granollers.",
            },
          ],
        },
        partner: {
          kicker: "HEAD OF FAMILY LAW PRACTICE",
          role: "Managing Partner · Civil, Family & Criminal Law",
          photoAlt: "Roger Subirana - Managing Partner and Family Lawyer at ARS Advocats Granollers",
          p1:
            "Law Degree from the <strong>University of Barcelona (UB)</strong> and Master's in Advocacy from the <strong>Barcelona Bar Association (ICAB)</strong>. Deputy Board Member of the <strong>Granollers Bar Association (ICAVOR)</strong>.",
          p2:
            "As Managing Partner at ARS Advocats i Assessors, he directs the <strong>Family & Matrimonial Law</strong> and <strong>Civil Law</strong> departments, combining extensive negotiation experience with courtroom advocacy before the Granollers courts and the Provincial Court of Barcelona.",
          badge: "Governing Board Member at ICAVOR · Direct partner counsel",
          ctaConsult: "Schedule a consultation with Roger Subirana",
          ctaTeam: "Meet the full ARS team",
        },
        faq: {
          kicker: "FAMILY LAW FAQ",
          title: "Frequently asked questions on divorce, custody & support in Catalonia",
          subtitle:
            "Practical guidance under Book Two of the Civil Code of Catalonia regarding separation, parenting plans, and asset division.",
          items: [
            {
              q: "What is the difference between a mutual-consent divorce and a contested divorce in Granollers?",
              a:
                "In a mutual-consent divorce, both spouses agree on a regulatory agreement and parenting plan with their lawyers' assistance—making the process faster, more cost-effective, and far less stressful. Where there are no minor children, it can even be formalized before a notary. A contested divorce proceeds when no agreement is reached, leaving the Court of First Instance of Granollers to rule after a hearing.",
            },
            {
              q: "Is joint custody the preferred arrangement under Catalan law?",
              a:
                "The Civil Code of Catalonia encourages shared parenting and joint custody whenever it serves the best interests of the child. Courts evaluate each parent's prior involvement, schedule availability, residential proximity in Granollers or surrounding areas, and the organization set out in the parenting plan.",
            },
            {
              q: "What is work-related economic compensation under Catalonia's separation of property regime?",
              a:
                "In Catalonia, the default matrimonial regime is separation of property. However, Article 232-5 of the Civil Code of Catalonia provides that if one spouse or partner devoted substantially more time to the household or children, or worked for the other without sufficient pay, while the other accrued greater wealth during the marriage, financial compensation may be claimed upon separation.",
            },
            {
              q: "How is use of the family home assigned after a divorce?",
              a:
                "Absent an agreement, Catalan law preferentially assigns use of the family home to the custodial parent while custody lasts. Under joint custody or where there are no children, use may be granted temporarily to the spouse in greater need of protection, after which the property can be sold or co-ownership dissolved.",
            },
            {
              q: "Can child support or custody orders from a previous judgment be modified?",
              a:
                "Yes. If there has been a substantial, lasting, and verifiable change in the circumstances upon which the original decree was based—such as significant income changes, new needs of the children, or their age progression—a modification proceeding can be filed amicably or through the court.",
            },
            {
              q: "Do unmarried partners (pareja estable) have the same rights as married couples upon separation?",
              a:
                "Regarding common children (custody, parenting plans, child support, and housing attribution for the children's benefit), rights and duties are identical. For financial claims between the partners themselves, Catalan law establishes specific criteria to qualify as a domestic partnership (2 years of cohabitation, a common child, or a notarial deed) and specific filing deadlines.",
            },
          ],
          disclaimer:
            "Informational notice: the answers above provide general guidance under Catalan Civil Law; personalized legal strategy requires an individualized review by an attorney at our firm.",
        },
        contact: {
          kicker: "DIRECT FAMILY LAW CONSULTATION",
          title1: "Let's discuss your",
          title2: "family matter.",
          lead:
            "Arrange a confidential initial consultation at our downtown Granollers office or via videoconference.",
          formHeading: "Request Family Law Consultation",
          lblArea: "Family law inquiry topic",
          areaOptions: [
            ["familia", "Family & Matrimonial Law (Divorce, Custody, Parenting Plan)"],
            ["familia", "Modification of Measures or Alimony Claims"],
            ["herencies", "Inheritance, Wills & Estates"],
            ["altres", "Other ARS Advocats practice areas"],
          ],
          lblMsg: "Brief summary of your family matter *",
          phMsg: "Briefly indicate whether your inquiry concerns a divorce, domestic partnership, child custody, or modification of measures...",
          submit: "Send family law inquiry",
          waText: "Hello, I would like to request a Family Law consultation at ARS Advocats in Granollers.",
        },
      },
    },
  },

  // =========================================================================
  // 2. SUCCESSIONS, TESTAMENTS I HERÈNCIES (Card 02)
  // =========================================================================
  {
    key: 'herencies',
    slugs: {
      ca: 'advocat-herencies-successions-granollers',
      es: 'es/abogado-herencias-sucesiones-granollers',
      en: 'en/inheritance-wills-lawyer-granollers',
    },
    partnerId: 'roger-subirana',
    partnerPhoto: 'assets/images/roger.jpg',
    partnerName: 'Roger Subirana',
    partnerAreaCode: 'herencies',
    pillarIcons: ['file', 'scale', 'building', 'shield'],
    langs: {
      ca: {
        title: "Advocats d'Herències i Successions a Granollers | Legítima | ARS Advocats",
        description:
          "Advocats especialistes en Herències, Testaments i Successions al centre de Granollers (ARS Advocats). Tramitació i acceptació d'herències, reclamació de la legítima catalana, pactes successoris i litigació.",
        keywords:
          "advocat herències Granollers, advocat successions Granollers, legítima catalana Granollers, acceptació d'herència Granollers, impugnació testament Catalunya, pactes successoris, ARS Advocats, Roger Subirana",
        ogImageAlt: "ARS Advocats — Advocats d'Herències i Successions a Granollers",
        breadcrumbCurrent: "Successions, Testaments i Herències",
        hero: {
          badge: "Departament de Dret de Successions · Granollers i Vallès Oriental",
          h1_1: "Advocats d'Herències",
          h1_2: "i Successions a Granollers",
          h1_3: "especialistes en dret català.",
          lead:
            "A <strong>ARS Advocats i Assessors</strong> comptem amb un departament especialitzat en <strong>Dret de Successions, Testaments i Herències a Granollers</strong> (Carrer de Barcelona, 7, 1r), dirigit pel soci director <strong>Roger Subirana</strong>. Assessorem famílies i hereus en la planificació successòria, acceptació i partició d'herències, reclamació de la <strong>legítima catalana</strong> i litigació successòria segons el <strong>Llibre Quart del Codi Civil de Catalunya</strong>.",
          ctaPrimary: "Sol·licita Consulta d'Herències",
          ctaSecondary: "Preguntes freqüents",
          asideKicker: "Dret Successori Català",
          asideTitle: "Terminis fiscals i protecció del patrimoni hereditari",
          asideDesc:
            "El dret successori de Catalunya té figures pròpies (legítima d'una quarta part del cabal, quarta vidual, pactes successoris) i terminis fiscals estrictes des de la defunció.",
          asidePoints: [
            "<strong>6 mesos des de la defunció:</strong> termini general per liquidar l'Impost de Successions i la plusvàlua municipal (prorrogable si es demana dins dels 5 primers mesos).",
            "<strong>Legítima catalana (25%):</strong> càlcul rigorós, reclamació o defensa davant valoracions incorrectes del cabal.",
            "<strong>Mediació i litigació:</strong> desbloquegem herències encallades entre cohereters o defensem els teus drets als jutjats de Granollers.",
          ],
          asidePhoneLabel: "Consulta telefònica directa:",
        },
        services: {
          kicker: "ÀREES D'ACTUACIÓ EN SUCCESSIONS",
          title: "Planificació, tramitació i defensa judicial d'herències a Catalunya",
          subtitle:
            "Acompanyem els nostres clients des de la redacció del testament o pacte successori fins a l'adjudicació registral dels béns o la resolució judicial de conflictes entre hereus.",
          pillars: [
            {
              id: "planificacio-testaments",
              title: "Planificació Successòria, Testaments i Pactes",
              intro:
                "Dissenyem l'estructura successòria més adequada per ordenar la transmissió del patrimoni familiar o empresarial, evitant conflictes futurs i optimitzant la càrrega fiscal.",
              items: [
                "<strong>Redacció de testaments i codicils:</strong> assessorament en institucions d'hereu, llegats, substitucions i fideïcomisos catalans.",
                "<strong>Pactes successoris i heretaments:</strong> transmissió ordenada d'empreses familiars i patrimoni en vida amb beneficis fiscals.",
                "<strong>Previsió d'incapacitat i poders preventius:</strong> autotutela, poders notarials preventius i protecció del cònjuge o convivent.",
                "<strong>Estudi fiscal previ:</strong> simulació de l'Impost de Successions i Donacions a Catalunya abans de prendre decisions.",
              ],
            },
            {
              id: "tramitacio-herencies",
              title: "Tramitació, Acceptació i Partició d'Herències",
              intro:
                "Gestionem íntegrament tots els tràmits des de la defunció fins a la inscripció dels béns al Registre de la Propietat, tant en successions testades com intestades.",
              items: [
                "<strong>Certificats i declaració d'hereus abintestat:</strong> tramitació notarial quan la persona difunta no havia atorgat testament.",
                "<strong>Inventari i quadern particional:</strong> valoració rigorosa d'immobles, comptes, productes financers i passius hereditaris.",
                "<strong>Acceptació a benefici d'inventari:</strong> protecció del patrimoni personal de l'hereu davant possibles deutes del causant.",
                "<strong>Liquidació d'impostos i inscripció registral:</strong> gestió de l'Impost de Successions, plusvàlua municipal i Registre de la Propietat.",
              ],
            },
            {
              id: "legitima-catalana",
              title: "Reclamació i Defensa de la Legítima Catalana",
              intro:
                "Defensem tant els legitimaris que han estat desheretats o no han percebut el que els correspon per llei com els hereus davant reclamacions desproporcionades.",
              items: [
                "<strong>Càlcul exacte de la legítima (25%):</strong> còmput del cabal relicte més les donacions computables dels últims 10 anys.",
                "<strong>Reclamació extrajudicial i judicial de la legítima:</strong> exigència del pagament en diners o béns i dels interessos legals.",
                "<strong>Impugnació de desheretaments injustos:</strong> defensa del legitimari quan la causa invocada al testament no és certa o legal.",
                "<strong>Suplement de legítima i quarta vidual:</strong> reclamació quan el llegat és inferior a la legítima o protecció del vidu/vídua.",
              ],
            },
            {
              id: "litigacio-successoria",
              title: "Conflictes entre Hereus i Impugnació de Testaments",
              intro:
                "Intervenim en herències bloquejades per manca d'acord entre germans o cohereters i exercim accions judicials davant els Jutjats de Primera Instància de Granollers.",
              items: [
                "<strong>Desbloqueig i divisió judicial d'herència:</strong> procediment per repartir el cabal quan un cohereter impedeix o dilata l'acord.",
                "<strong>Interpellatio in iure (interpel·lació notarial):</strong> requeriment perquè el cridat accepti o repudiï l'herència en termini.",
                "<strong>Nul·litat i impugnació de testaments:</strong> accions per manca de capacitat del testador, vicis de la voluntat o preterició.",
                "<strong>Reclamació de llegats i rendició de comptes:</strong> defensa davant l'ocultació o administració deslleial de béns hereditaris.",
              ],
            },
          ],
        },
        process: {
          kicker: "METODOLOGIA EN HERÈNCIES",
          title: "Com tramitem o defensem una herència a Granollers",
          subtitle:
            "Un acompanyament integral perquè la família tingui seguretat jurídica, control dels terminis fiscals i una defensa ferma dels seus drets.",
          steps: [
            {
              num: "01",
              title: "Recopilació de títols i inventari patrimonial",
              desc:
                "Obtenim els certificats d'últimes voluntats i assegurances, revisem el testament i elaborem l'inventari complet d'actius, deutes i donacions prèvies del causant.",
            },
            {
              num: "02",
              title: "Quadern particional, impostos o negociació",
              desc:
                "Preparem l'escriptura d'acceptació i adjudicació davant notari, gestionem la liquidació o pròrroga de l'Impost de Successions dins del termini legal i negociem l'acord entre hereus i legitimaris.",
            },
            {
              num: "03",
              title: "Defensa judicial en herències contencioses",
              desc:
                "Si hi ha bloqueig en la partició, desacord en el valor de la legítima o dubtes sobre la validesa del testament, assumim la direcció lletrada davant els Jutjats de Primera Instància de Granollers.",
            },
          ],
        },
        partner: {
          kicker: "DIRECCIÓ DE L'ÀREA DE SUCCESSIONS",
          role: "Soci Director · Dret Civil, Successions i Família",
          photoAlt: "Roger Subirana - Soci Director i Advocat d'Herències a ARS Advocats Granollers",
          p1:
            "Llicenciat en Dret per la <strong>Universitat de Barcelona (UB)</strong> i Màster en Advocacia per l'<strong>Il·lustre Col·legi de l'Advocacia de Barcelona (ICAB)</strong>. Diputat de la Junta de Govern de l'<strong>Il·lustre Col·legi d'Advocats de Granollers (ICAVOR)</strong>.",
          p2:
            "Com a soci director del departament de <strong>Dret Civil i Successions</strong> d'ARS Advocats i Assessors, compta amb més de 15 anys d'experiència assessorant en planificació patrimonial, negociació entre cohereters i litigació successòria conforme al Codi Civil de Catalunya.",
          badge: "Especialista en Dret Successori Català · Tracte directe amb el soci",
          ctaConsult: "Concertar cita amb Roger Subirana",
          ctaTeam: "Conèixer tot l'equip d'ARS",
        },
        faq: {
          kicker: "PREGUNTES FREQÜENTS D'HERÈNCIES A CATALUNYA",
          title: "Dubtes habituals sobre herències, legítima catalana i terminis",
          subtitle:
            "Respostes pràctiques segons el Llibre Quart del Codi Civil de Catalunya per orientar hereus i legitimaris.",
          items: [
            {
              q: "Quin és el termini per acceptar una herència i pagar l'Impost de Successions a Catalunya?",
              a:
                "Tot i que civilment el dret a acceptar l'herència no caduca en pocs mesos, el termini fiscal per presentar i liquidar l'Impost de Successions davant l'Agència Tributària de Catalunya i la plusvàlua municipal és de 6 mesos des de la data de defunció. Durant els primers 5 mesos es pot sol·licitar una pròrroga de 6 mesos addicionals per evitar recàrrecs i sancions.",
            },
            {
              q: "Quant és i qui té dret a la legítima a Catalunya?",
              a:
                "Segons el Codi Civil de Catalunya, la legítima correspon a una quarta part (25%) del valor líquid de l'herència (sumant el cabal relicte i les donacions computables dels últims 10 anys) repartida entre tots els fills o descendents del causant —i, només si no hi ha descendents, correspon als progenitors—. L'hereu pot optar per pagar la legítima en diners o en béns de l'herència.",
            },
            {
              q: "Quin termini hi ha per reclamar la legítima catalana?",
              a:
                "A Catalunya, l'acció per reclamar la legítima o el seu suplement prescriu als 10 anys comptats des de la defunció del causant. A més, la legítima devenga l'interès legal des de la mort del testador, tret que aquest hagi disposat expressament el contrari en el seu testament.",
            },
            {
              q: "Què es pot fer si un germà o cohereter bloqueja l'acceptació o el repartiment de l'herència?",
              a:
                "El dret català ofereix dues vies molt útils: si un cridat no es pronuncia sobre si accepta o repudia l'herència, es pot instar una interpel·lació notarial (interpellatio in iure) perquè es pronunciï en un termini de dos mesos; i si ja ha acceptat però bloqueja el repartiment dels béns, qualsevol cohereter pot sol·licitar la divisió judicial de l'herència o l'extinció del condomini davant els Jutjats de Primera Instància de Granollers.",
            },
            {
              q: "Qui hereta a Catalunya si la persona difunta no havia fet testament?",
              a:
                "En la successió intestada catalana, en primer lloc hereten els fills o descendents, conservant el cònjuge vidu o el convivent en parella estable supervivent l'usdefruit universal de tota l'herència (o la facultat de commutació). Si el difunt no tenia fills ni descendents, a Catalunya hereta directament el cònjuge vidu o parella estable per davant dels progenitors del causant.",
            },
            {
              q: "Com puc acceptar una herència sense respondre amb el meu patrimoni si hi ha deutes?",
              a:
                "Mitjançant l'acceptació de l'herència a benefici d'inventari, formalitzant un inventari fidel dels béns i deutes dins dels terminis legals davant notari. D'aquesta manera, els deutes del difunt es paguen únicament fins on arribin els béns de l'herència, sense posar en risc el patrimoni personal de l'hereu.",
            },
          ],
          disclaimer:
            "Nota informativa: la informació anterior té caràcter orientatiu general segons la normativa vigent a Catalunya; la valoració fiscal i civil d'una successió requereix la revisió documental per un advocat del despatx.",
        },
        contact: {
          kicker: "CONSULTA D'HERÈNCIES DIRECTA",
          title1: "Estudiem la teva",
          title2: "herència o testament.",
          lead:
            "Demana cita al nostre despatx al centre de Granollers o per videoconferència. Revisarem el testament, els terminis fiscals i els drets de cada hereu o legitimari.",
          formHeading: "Sol·licitar Consulta de Successions i Herències",
          lblArea: "Assumpte de la consulta successòria",
          areaOptions: [
            ["herencies", "Tramitació i Acceptació d'Herència"],
            ["herencies", "Reclamació o Defensa de Legítima Catalana"],
            ["herencies", "Redacció de Testament o Pacte Successori"],
            ["herencies", "Conflicte entre Hereus o Impugnació de Testament"],
          ],
          lblMsg: "Breu explicació del cas (data de defunció o consulta) *",
          phMsg: "Indica'ns breument si es tracta de tramitar una herència, reclamar la legítima, desbloquejar una partició o planificar un testament...",
          submit: "Envia la consulta d'herències",
          waText: "Hola, volia sol·licitar una consulta amb l'àrea d'Herències i Successions d'ARS Advocats a Granollers.",
        },
      },

      es: {
        title: "Abogados de Herencias y Sucesiones en Granollers | Legítima | ARS Advocats",
        description:
          "Abogados especialistas en Herencias, Testamentos y Sucesiones en el centro de Granollers (ARS Advocats). Tramitación de herencias, reclamación de legítima catalana, pactos sucesorios y división judicial.",
        keywords:
          "abogado herencias Granollers, abogado sucesiones Granollers, legítima catalana Granollers, tramitar herencia Granollers, impugnar testamento Cataluña, pactos sucesorios, ARS Advocats, Roger Subirana",
        ogImageAlt: "ARS Advocats — Abogados de Herencias y Sucesiones en Granollers",
        breadcrumbCurrent: "Sucesiones, Testamentos y Herencias",
        hero: {
          badge: "Departamento de Derecho de Sucesiones · Granollers y Vallès Oriental",
          h1_1: "Abogados de Herencias",
          h1_2: "y Sucesiones en Granollers",
          h1_3: "expertos en derecho catalán.",
          lead:
            "En <strong>ARS Advocats i Assessors</strong> contamos con un área especializada en <strong>Derecho de Sucesiones, Testamentos y Herencias en Granollers</strong> (Carrer de Barcelona, 7, 1r), dirigida por el socio director <strong>Roger Subirana</strong>. Asesoramos a familias, herederos y legitimarios en planificación sucesoria, aceptación y reparto de herencias, reclamación de la <strong>legítima catalana</strong> y litigios hereditarios conforme al <strong>Libro Cuarto del Código Civil de Cataluña</strong>.",
          ctaPrimary: "Solicitar Consulta de Herencias",
          ctaSecondary: "Preguntas frecuentes",
          asideKicker: "Derecho Sucesorio Catalán",
          asideTitle: "Control de plazos fiscales y defensa del patrimonio",
          asideDesc:
            "El derecho sucesorio catalán cuenta con instituciones propias (legítima del 25% del caudal, cuarta viudal, pactos sucesorios) y plazos fiscales estrictos desde el fallecimiento.",
          asidePoints: [
            "<strong>6 meses desde la defunción:</strong> plazo legal para liquidar el Impuesto de Sucesiones y la plusvalía municipal (prorrogable dentro de los primeros 5 meses).",
            "<strong>Legítima catalana (25%):</strong> cálculo exacto, reclamación o defensa frente a valoraciones incorrectas.",
            "<strong>Desbloqueo de herencias:</strong> mediación entre coherederos y defensa judicial ante los Juzgados de Primera Instancia de Granollers.",
          ],
          asidePhoneLabel: "Atención telefónica directa:",
        },
        services: {
          kicker: "ÁREAS DE ACTUACIÓN EN SUCESIONES",
          title: "Planificación, tramitación y defensa judicial de herencias en Cataluña",
          subtitle:
            "Acompañamos a nuestros clientes desde la planificación del testamento o pacto sucesorio hasta la inscripción de los bienes o la resolución judicial de conflictos hereditarios.",
          pillars: [
            {
              id: "planificacion-testamentos",
              title: "Planificación Sucesoria, Testamentos y Pactos",
              intro:
                "Diseñamos la estructura sucesoria más adecuada para ordenar la transmisión del patrimonio familiar o empresarial, previniendo conflictos futuros y optimizando la fiscalidad.",
              items: [
                "<strong>Redacción de testamentos y codicilos:</strong> asesoramiento en institución de heredero, legados, sustituciones y fideicomisos catalanes.",
                "<strong>Pactos sucesorios y heredamientos:</strong> transmisión ordenada de empresas familiares y patrimonio con ventajas fiscales.",
                "<strong>Poderes preventivos y autotutela:</strong> previsión jurídica ante una eventual pérdida de capacidad y protección del cónyuge.",
                "<strong>Planificación fiscal sucesoria:</strong> estudio previo del Impuesto de Sucesiones y Donaciones en Cataluña.",
              ],
            },
            {
              id: "tramitacion-herencias",
              title: "Tramitación, Aceptación y Partición de Herencias",
              intro:
                "Gestionamos de principio a fin todos los trámites desde el fallecimiento hasta la inscripción en el Registro de la Propiedad, tanto con testamento como sin él.",
              items: [
                "<strong>Declaración de herederos abintestato:</strong> tramitación notarial cuando el causante falleció sin haber otorgado testamento.",
                "<strong>Inventario y cuaderno particional:</strong> valoración rigurosa de inmuebles, cuentas bancarias, inversiones y deudas hereditarias.",
                "<strong>Aceptación a beneficio de inventario:</strong> protección del patrimonio propio del heredero frente a posibles deudas del fallecido.",
                "<strong>Liquidación de impuestos y registro:</strong> presentación del Impuesto de Sucesiones, plusvalía municipal e inscripción registral.",
              ],
            },
            {
              id: "legitima-catalana",
              title: "Reclamación y Defensa de la Legítima Catalana",
              intro:
                "Defendemos tanto a legitimarios que no han percibido su cuota legal o han sido desheredados injustamente como a herederos frente a reclamaciones excesivas.",
              items: [
                "<strong>Cálculo exacto de la legítima (25%):</strong> cómputo del caudal relicto neto más las donaciones computables de los últimos 10 años.",
                "<strong>Reclamación extrajudicial y judicial:</strong> exigencia del pago de la legítima y de los intereses legales devengados.",
                "<strong>Impugnación de desheredaciones:</strong> defensa del legitimario cuando la causa invocada en el testamento carece de base real o legal.",
                "<strong>Suplemento de legítima y cuarta viudal:</strong> reclamación cuando lo dejado en testamento no cubre la cuota legítima.",
              ],
            },
            {
              id: "litigios-hereditarios",
              title: "Conflictos entre Herederos e Impugnación de Testamentos",
              intro:
                "Intervenimos en herencias bloqueadas por desacuerdos entre hermanos o coherederos y ejercitamos acciones judiciales ante los Juzgados de Primera Instancia de Granollers.",
              items: [
                "<strong>División judicial de herencia:</strong> procedimiento para repartir el patrimonio cuando un coheredero bloquea el acuerdo.",
                "<strong>Interpelación notarial (interpellatio in iure):</strong> requerimiento legal para que el llamado acepte o repudie la herencia en plazo.",
                "<strong>Nulidad e impugnación de testamentos:</strong> acciones por falta de capacidad del testador, vicios del consentimiento o preterición.",
                "<strong>Reclamación de legados y rendición de cuentas:</strong> defensa frente a ocultación o sustracción de bienes hereditarios.",
              ],
            },
          ],
        },
        process: {
          kicker: "METODOLOGÍA EN HERENCIAS",
          title: "Cómo tramitamos o defendemos una herencia en Granollers",
          subtitle:
            "Un acompañamiento completo para garantizar seguridad jurídica, cumplimiento de plazos fiscales y defensa firme de tus derechos sucesorios.",
          steps: [
            {
              num: "01",
              title: "Obtención de certificados e inventario patrimonial",
              desc:
                "Solicitamos los certificados de últimas voluntades y seguros, analizamos el testamento y elaboramos el inventario detallado de bienes, deudas y donaciones previas.",
            },
            {
              num: "02",
              title: "Cuaderno particional, impuestos o negociación",
              desc:
                "Preparamos la escritura de aceptación y adjudicación ante notario, gestionamos la liquidación o prórroga del Impuesto de Sucesiones en plazo y negociamos el acuerdo entre herederos y legitimarios.",
            },
            {
              num: "03",
              title: "Defensa judicial en herencias contenciosas",
              desc:
                "Si existe bloqueo en el reparto, discrepancia en la valoración de la legítima o causas de impugnación testamentaria, asumimos la defensa ante los Juzgados de Primera Instancia de Granollers.",
            },
          ],
        },
        partner: {
          kicker: "DIRECCIÓN DEL ÁREA DE SUCESIONES",
          role: "Socio Director · Derecho Civil, Sucesiones y Familia",
          photoAlt: "Roger Subirana - Socio Director y Abogado de Herencias en ARS Advocats Granollers",
          p1:
            "Licenciado en Derecho por la <strong>Universitat de Barcelona (UB)</strong> y Máster en Abogacía por el <strong>Ilustre Colegio de la Abogacía de Barcelona (ICAB)</strong>. Diputado de la Junta de Gobierno del <strong>Ilustre Colegio de Abogados de Granollers (ICAVOR)</strong>.",
          p2:
            "Como socio director del departamento de <strong>Derecho Civil y Sucesiones</strong> de ARS Advocats i Assessors, cuenta con más de 15 años de experiencia asesorando en planificación hereditaria, negociación entre coherederos y litigación sucesoria conforme al Código Civil de Cataluña.",
          badge: "Especialista en Derecho Sucesorio Catalán · Trato directo con el socio",
          ctaConsult: "Concertar cita con Roger Subirana",
          ctaTeam: "Conocer a todo el equipo de ARS",
        },
        faq: {
          kicker: "PREGUNTAS FRECUENTES DE HERENCIAS EN CATALUÑA",
          title: "Dudas habituales sobre herencias, legítima catalana y plazos",
          subtitle:
            "Respuestas claras conforme al Libro Cuarto del Código Civil de Cataluña para orientar a herederos y legitimarios.",
          items: [
            {
              q: "¿Cuál es el plazo para aceptar una herencia y pagar el Impuesto de Sucesiones en Cataluña?",
              a:
                "Aunque civilmente el derecho a aceptar la herencia tiene un plazo amplio, el plazo fiscal para presentar y liquidar el Impuesto de Sucesiones ante la Agència Tributària de Catalunya y la plusvalía municipal es de 6 meses desde la fecha del fallecimiento. Dentro de los primeros 5 meses puede solicitarse una prórroga de otros 6 meses adicionales para evitar recargos.",
            },
            {
              q: "¿Cuánto es y a quién corresponde la legítima en Cataluña?",
              a:
                "En el Código Civil de Cataluña, la legítima equivale a una cuarta parte (25%) del valor líquido de la herencia (sumando los bienes relictos netos y las donaciones computables de los últimos 10 años), repartida entre todos los hijos o descendientes del causante —y, únicamente si no hay descendientes, corresponde a los progenitores—. El heredero puede decidir pagarla en dinero o en bienes de la herencia.",
            },
            {
              q: "¿Qué plazo existe para reclamar la legítima catalana?",
              a:
                "En Cataluña, la acción para reclamar la legítima o su suplemento prescribe a los 10 años contados desde el fallecimiento del causante. Además, la legítima devenga interés legal desde la fecha de la muerte, salvo que el testador haya dispuesto expresamente lo contrario en el testamento.",
            },
            {
              q: "¿Qué puedo hacer si un hermano o coheredero bloquea la aceptación o el reparto de la herencia?",
              a:
                "La ley catalana contempla dos mecanismos eficaces: si un llamado guarda silencio y no acepta ni renuncia, puede instarse una interpelación notarial (interpellatio in iure) para que se pronuncie en dos meses; y si ya aceptó pero bloquea el reparto de bienes, cualquier coheredero puede promover la división judicial de la herencia o la extinción del condominio ante los Juzgados de Primera Instancia de Granollers.",
            },
            {
              q: "¿Quién hereda en Cataluña cuando una persona fallece sin testamento?",
              a:
                "En la sucesión intestada en Cataluña, heredan en primer lugar los hijos o descendientes, correspondiendo al cónyuge viudo o pareja estable superviviente el usufructo universal de toda la herencia (con opción de conmutación). Si el fallecido no tenía hijos ni descendientes, en Cataluña hereda directamente el cónyuge viudo o pareja estable por delante de los padres del causante.",
            },
            {
              q: "¿Cómo puedo aceptar una herencia sin arriesgar mi patrimonio personal si existen deudas?",
              a:
                "Mediante la aceptación de la herencia a beneficio de inventario, formalizando ante notario un inventario fiel y completo de los bienes y pasivos dentro de los plazos legales. Así, las deudas del fallecido se responden únicamente hasta donde alcancen los bienes heredados, quedando protegido el patrimonio propio del heredero.",
            },
          ],
          disclaimer:
            "Nota informativa: las respuestas anteriores ofrecen orientación general según el derecho sucesorio catalán; la valoración civil y fiscal de una herencia requiere el examen documental por un abogado del despacho.",
        },
        contact: {
          kicker: "CONSULTA DE HERENCIAS DIRECTA",
          title1: "Estudiemos tu",
          title2: "herencia o testamento.",
          lead:
            "Reserva cita en nuestro despacho en el centro de Granollers o por videoconferencia. Revisaremos el testamento, los plazos fiscales y los derechos de cada heredero o legitimario.",
          formHeading: "Solicitar Consulta de Sucesiones y Herencias",
          lblArea: "Asunto de la consulta sucesoria",
          areaOptions: [
            ["herencies", "Tramitación y Aceptación de Herencia"],
            ["herencies", "Reclamación o Defensa de Legítima Catalana"],
            ["herencies", "Redacción de Testamento o Pacto Sucesorio"],
            ["herencies", "Conflicto entre Herederos o Impugnación de Testamento"],
          ],
          lblMsg: "Breve explicación del caso (fecha de defunción o consulta) *",
          phMsg: "Indícanos brevemente si necesitas tramitar una herencia, reclamar la legítima, desbloquear un reparto o planificar un testamento...",
          submit: "Enviar consulta de herencias",
          waText: "Hola, quería solicitar una consulta con el área de Herencias y Sucesiones de ARS Advocats en Granollers.",
        },
      },

      en: {
        title: "Inheritance & Wills Lawyers in Granollers (Barcelona) | Probate | ARS Advocats",
        description:
          "Inheritance, probate, and estate planning lawyers in downtown Granollers (ARS Advocats). Wills, probate administration, Catalan forced heirship (legítima), succession pacts, and contested estates.",
        keywords:
          "inheritance lawyer Granollers, probate lawyer Granollers, wills lawyer Barcelona, Catalan inheritance law legítima, contested estate Spain, ARS Advocats, Roger Subirana",
        ogImageAlt: "ARS Advocats — Inheritance & Probate Lawyers in Granollers",
        breadcrumbCurrent: "Estates, Wills & Inheritances",
        hero: {
          badge: "Inheritance & Estate Planning Department · Granollers & Barcelona",
          h1_1: "Inheritance & Wills",
          h1_2: "Lawyers in Granollers",
          h1_3: "specialists in Catalan succession law.",
          lead:
            "At <strong>ARS Advocats i Assessors</strong>, our specialized <strong>Inheritance, Wills & Probate Department in Granollers</strong> (Carrer de Barcelona, 7, 1r) is led by Managing Partner <strong>Roger Subirana</strong>. We advise local and international families and heirs on estate planning, probate administration, <strong>Catalan forced heirship (legítima)</strong> claims, and inheritance litigation under <strong>Book Four of the Civil Code of Catalonia</strong>.",
          ctaPrimary: "Request Inheritance Consultation",
          ctaSecondary: "Frequently asked questions",
          asideKicker: "Catalan Succession Law",
          asideTitle: "Strict tax deadlines & estate protection",
          asideDesc:
            "Catalonia governs successions under its own Civil Code (25% collective forced share, succession pacts, universal spousal usufruct) and enforces strict 6-month inheritance tax deadlines.",
          asidePoints: [
            "<strong>6 months from death:</strong> statutory deadline to file Inheritance Tax and municipal capital gains tax (extendable within the first 5 months).",
            "<strong>Catalan forced share (25%):</strong> accurate valuation, recovery, or defense of legítima claims.",
            "<strong>Estate dispute resolution:</strong> unblocking deadlocked inheritances before notaries or the Courts of Granollers.",
          ],
          asidePhoneLabel: "Direct phone line:",
        },
        services: {
          kicker: "INHERITANCE PRACTICE SCOPE",
          title: "Estate Planning, Probate Administration & Inheritance Litigation",
          subtitle:
            "We guide families from drafting wills and succession agreements to completing property registry transfers or litigating complex estate disputes.",
          pillars: [
            {
              id: "estate-planning",
              title: "Estate Planning, Wills & Succession Pacts",
              intro:
                "We structure family and corporate wealth transfers to prevent future disputes and optimize inheritance taxation under Catalan law.",
              items: [
                "<strong>Drafting wills & codicils:</strong> advising on heir designations, legacies, substitutions, and Catalan trusts (fideïcomisos).",
                "<strong>Succession pacts (pactes successoris):</strong> orderly family business and asset succession with favorable tax treatment.",
                "<strong>Preventive powers of attorney:</strong> advance healthcare directives, continuing powers of attorney, and spousal protection.",
                "<strong>Pre-succession tax modeling:</strong> estimating Catalan Inheritance and Gift Tax liabilities before executing transfers.",
              ],
            },
            {
              id: "probate",
              title: "Probate Administration, Acceptance & Partition",
              intro:
                "We handle the entire probate lifecycle from obtaining death and last-will certificates to registering inherited real estate.",
              items: [
                "<strong>Intestate heir declarations:</strong> notarial declarations of heirs when the deceased left no valid will.",
                "<strong>Estate inventory & partition deeds:</strong> valuation of real estate, bank accounts, financial assets, and liabilities.",
                "<strong>Acceptance with benefit of inventory:</strong> shielding the heir's personal wealth from estate debts.",
                "<strong>Tax filing & Land Registry:</strong> filing Catalan Inheritance Tax, municipal plusvalía, and property registrations.",
              ],
            },
            {
              id: "legitima",
              title: "Catalan Forced Heirship (Legítima) Claims",
              intro:
                "We represent entitled descendants seeking their statutory forced share as well as heirs defending against inflated valuations.",
              items: [
                "<strong>Exact calculation of the 25% legítima:</strong> computing net estate assets plus countable gifts made over the prior 10 years.",
                "<strong>Extrajudicial & judicial claims:</strong> enforcing payment of the statutory share and accrued legal interest.",
                "<strong>Challenging unfair disinheritance:</strong> contesting disinheritance clauses lacking valid statutory grounds.",
                "<strong>Legítima supplements & widow's fourth:</strong> claiming shortfalls or surviving spouse/partner statutory allowances.",
              ],
            },
            {
              id: "estate-litigation",
              title: "Contested Estates & Will Challenges",
              intro:
                "We intervene when co-heirs deadlock an estate partition and represent clients before the Courts of First Instance of Granollers.",
              items: [
                "<strong>Judicial division of estates:</strong> court proceedings to divide assets when a co-heir blocks an amicable partition.",
                "<strong>Notarial formal demand (interpellatio in iure):</strong> requiring a silent beneficiary to accept or renounce within two months.",
                "<strong>Contesting wills:</strong> nullity actions based on lack of testamentary capacity, undue influence, or omission of heirs.",
                "<strong>Legacy recovery & accounting:</strong> legal action against asset concealment or estate mismanagement.",
              ],
            },
          ],
        },
        process: {
          kicker: "OUR PROBATE METHODOLOGY",
          title: "How we manage or litigate an inheritance in Granollers",
          subtitle:
            "End-to-end legal oversight ensuring tax compliance, accurate asset valuation, and decisive protection of your succession rights.",
          steps: [
            {
              num: "01",
              title: "Certificate retrieval & estate inventory",
              desc:
                "We obtain Last Will and insurance certificates, examine testamentary provisions, and compile a complete inventory of assets, debts, and prior gifts.",
            },
            {
              num: "02",
              title: "Notarial partition, tax filing & negotiation",
              desc:
                "We prepare the notarial deed of acceptance and adjudication, file or extend Inheritance Tax within the 6-month deadline, and negotiate settlements among heirs.",
            },
            {
              num: "03",
              title: "Court representation in contested estates",
              desc:
                "Where partition is blocked or forced-share valuations are disputed, we assume full litigation representation before the Courts of First Instance of Granollers.",
            },
          ],
        },
        partner: {
          kicker: "HEAD OF INHERITANCE PRACTICE",
          role: "Managing Partner · Civil, Inheritance & Family Law",
          photoAlt: "Roger Subirana - Managing Partner and Inheritance Lawyer at ARS Advocats Granollers",
          p1:
            "Law Degree from the <strong>University of Barcelona (UB)</strong> and Master's in Advocacy from the <strong>Barcelona Bar Association (ICAB)</strong>. Deputy Board Member of the <strong>Granollers Bar Association (ICAVOR)</strong>.",
          p2:
            "As Managing Partner heading the <strong>Civil & Succession Law</strong> Department at ARS Advocats i Assessors, he brings over 15 years of experience in estate planning, co-heir negotiations, and probate litigation under the Civil Code of Catalonia.",
          badge: "Specialist in Catalan Succession Law · Direct partner counsel",
          ctaConsult: "Schedule a consultation with Roger Subirana",
          ctaTeam: "Meet the full ARS team",
        },
        faq: {
          kicker: "INHERITANCE LAW FAQ",
          title: "Frequently asked questions on Catalan inheritances, legítima & taxes",
          subtitle:
            "Key rules under Book Four of the Civil Code of Catalonia for heirs, beneficiaries, and executors.",
          items: [
            {
              q: "What is the deadline to accept an inheritance and pay Inheritance Tax in Catalonia?",
              a:
                "While the civil right to accept an inheritance has a long limitation period, the tax deadline to file and pay Inheritance Tax before the Catalan Tax Agency (ATC) and municipal capital gains tax (plusvalía) is strictly 6 months from the date of death. Within the first 5 months, a 6-month extension can be requested to avoid surcharges.",
            },
            {
              q: "How much is the forced share (legítima) in Catalonia and who is entitled to it?",
              a:
                "Under the Civil Code of Catalonia, the collective forced share (legítima) equals one-fourth (25%) of the net estate value (including net assets at death plus countable gifts made during the preceding 10 years), divided among the deceased's children or descendants—or, only if there are no descendants, the deceased's parents. The heir may satisfy it in cash or estate property.",
            },
            {
              q: "What is the time limit to claim the Catalan legítima?",
              a:
                "In Catalonia, the legal action to claim the forced share or its supplement expires 10 years after the deceased's death. Furthermore, the legítima accrues statutory interest from the date of death unless the testator expressly provided otherwise in the will.",
            },
            {
              q: "What can be done if a sibling or co-heir blocks the acceptance or division of the estate?",
              a:
                "Catalan law provides two effective remedies: if a beneficiary refuses to state whether they accept or renounce, any interested party can request a notarial demand (interpellatio in iure) giving them two months to decide; if they have accepted but block asset distribution, any co-heir can file for judicial division of the estate before the Courts of First Instance of Granollers.",
            },
            {
              q: "Who inherits in Catalonia if someone dies without a will?",
              a:
                "In Catalan intestate succession, children or descendants inherit first, while the surviving spouse or registered domestic partner receives a universal life usufruct over the entire estate (with a commutation option). If there are no descendants, the surviving spouse or domestic partner inherits the estate directly ahead of the deceased's parents.",
            },
            {
              q: "How can I accept an inheritance without risking my personal assets if there are debts?",
              a:
                "By accepting the inheritance under benefit of inventory (a benefici d'inventari), executing an accurate notarial inventory of assets and liabilities within statutory timelines. This restricts liability for the deceased's debts strictly to the inherited assets, protecting your personal wealth.",
            },
          ],
          disclaimer:
            "Informational notice: the answers above provide general guidance under Catalan succession law; tax and civil estate assessments require individualized review by an attorney at our firm.",
        },
        contact: {
          kicker: "DIRECT INHERITANCE CONSULTATION",
          title1: "Let's review your",
          title2: "inheritance or will.",
          lead:
            "Book an appointment at our downtown Granollers office or via videoconference to review wills, tax deadlines, and heir rights.",
          formHeading: "Request Inheritance & Probate Consultation",
          lblArea: "Succession inquiry topic",
          areaOptions: [
            ["herencies", "Probate Administration & Inheritance Acceptance"],
            ["herencies", "Catalan Forced Share (Legítima) Claim or Defense"],
            ["herencies", "Drafting a Will or Succession Pact"],
            ["herencies", "Co-Heir Dispute or Contesting a Will"],
          ],
          lblMsg: "Brief summary of your matter (date of death or inquiry) *",
          phMsg: "Briefly describe whether you need to administer an estate, claim a forced share, unblock a partition, or draft a will...",
          submit: "Send inheritance inquiry",
          waText: "Hello, I would like to request an Inheritance & Probate consultation at ARS Advocats in Granollers.",
        },
      },
    },
  },

  // =========================================================================
  // 3. DRET PENAL, VIOLÈNCIA DE GÈNERE I COMPLIANCE (Cards 08, 09, 10)
  // =========================================================================
  {
    key: 'penal',
    slugs: {
      ca: 'advocat-penalista-granollers',
      es: 'es/abogado-penalista-granollers',
      en: 'en/criminal-defense-lawyer-granollers',
    },
    partnerId: 'roger-subirana',
    partnerPhoto: 'assets/images/roger.jpg',
    partnerName: 'Roger Subirana',
    partnerAreaCode: 'penal',
    pillarIcons: ['clock', 'shield', 'activity', 'scale'],
    langs: {
      ca: {
        title: "Advocats Penalistes a Granollers | Defensa Penal i Compliance | ARS Advocats",
        description:
          "Advocats penalistes al centre de Granollers (ARS Advocats). Assistència al detingut, defensa penal i acusació particular, judicis ràpids, violència de gènere, delictes econòmics i Corporate Compliance.",
        keywords:
          "advocat penalista Granollers, advocats penalistes Granollers, dret penal Granollers, assistència detingut Granollers, judici ràpid Granollers, violència de gènere Granollers, compliance penal, ARS Advocats, Roger Subirana",
        ogImageAlt: "ARS Advocats — Advocats Penalistes al centre de Granollers",
        breadcrumbCurrent: "Dret Penal i Defensa Judicial",
        hero: {
          badge: "Departament de Dret Penal · Granollers i Vallès Oriental",
          h1_1: "Advocats Penalistes",
          h1_2: "al centre de Granollers",
          h1_3: "defensa penal rigorosa i immediata.",
          lead:
            "A <strong>ARS Advocats i Assessors</strong> comptem amb un departament especialitzat en <strong>Dret Penal i Processal Penal a Granollers</strong> (Carrer de Barcelona, 7, 1r), dirigit pel soci director <strong>Roger Subirana</strong> juntament amb l'advocada <strong>Anna Camps</strong> i l'assistent legal <strong>Dana Costa</strong>. Assumim la defensa penal i l'acusació particular davant els <strong>Jutjats d'Instrucció, del Penal i de Violència sobre la Dona de Granollers</strong> i l'Audiència Provincial de Barcelona.",
          ctaPrimary: "Sol·licita Consulta Penal",
          ctaSecondary: "Preguntes freqüents",
          asideKicker: "Actuació des del primer minut",
          asideTitle: "La importància de la primera declaració",
          asideDesc:
            "En el procés penal, les primeres diligències a comissaria o al jutjat d'instrucció condicionen tot el procediment. Preparar l'estratègia abans de declarar és determinant.",
          asidePoints: [
            "<strong>Assistència en detencions i jutjat de guàrdia:</strong> intervenció lletrada a comissaria i als Jutjats de Granollers.",
            "<strong>Defensa i acusació particular:</strong> representació tant de persones investigades com de víctimes i perjudicats.",
            "<strong>Dret penal econòmic i Compliance:</strong> defensa de directius i empreses davant delictes societaris i patrimonials.",
          ],
          asidePhoneLabel: "Telèfon d'atenció directa:",
        },
        services: {
          kicker: "ÀREES D'ACTUACIÓ PENAL",
          title: "Defensa penal, acusació particular, violència de gènere i delictes econòmics",
          subtitle:
            "Exercim una defensa tècnica exhaustiva en totes les fases del procediment penal: instrucció, judici oral, recursos i execució de sentències.",
          pillars: [
            {
              id: "defensa-penal",
              title: "Assistència al Detingut i Defensa en Judicis Penals",
              intro:
                "Intervenim des de la citació policial o judicial per garantir els drets fonamentals de l'investigat i preparar una línia de defensa sòlida en qualsevol tipus de delicte.",
              items: [
                "<strong>Assistència a comissaria i jutjat de guàrdia:</strong> assessorament previ i assistència en declaracions policials i judicials a Granollers.",
                "<strong>Judicis ràpids i delictes lleus:</strong> alcoholèmies i seguretat viària, lesions, amenaces, furts i danys.",
                "<strong>Procediment abreujat i sumari:</strong> defensa en delictes contra el patrimoni, la salut pública, falsedats o llibertat.",
                "<strong>Acusació particular:</strong> redacció de denúncies i querelles criminals i reclamació de la responsabilitat civil derivada del delicte.",
              ],
            },
            {
              id: "violencia-genere",
              title: "Violència Masclista, de Gènere i Domèstica",
              intro:
                "Oferim atenció jurídica especialitzada, immediata i sensible en procediments davant el Jutjat de Violència sobre la Dona de Granollers, coordinant les mesures penals i civils.",
              items: [
                "<strong>Ordres de protecció i allunyament:</strong> sol·licitud o oposició fonamentada en compareixences urgents d'ordre de protecció.",
                "<strong>Mesures civils associades:</strong> atribució urgent de l'habitatge, guarda i custòdia dels fills i prestació d'aliments.",
                "<strong>Acompanyament integral a la víctima:</strong> personació com a acusació particular des de la denúncia fins al judici oral.",
                "<strong>Defensa tècnica penal:</strong> exercici del dret de defensa amb rigor probatori en procediments d'àmbit familiar.",
              ],
            },
            {
              id: "compliance-penal",
              title: "Dret Penal Econòmic i Corporate Compliance",
              intro:
                "Defensem empreses, administradors i particulars en delictes econòmics complexos i implementem programes de prevenció penal corporativa.",
              items: [
                "<strong>Estafes, apropiacions indegudes i administració deslleial:</strong> querelles i defensa en delictes patrimonials i informàtics.",
                "<strong>Delictes societaris, insolvències punibles i falsedat documental:</strong> defensa d'òrgans d'administració i socis.",
                "<strong>Corporate Compliance (art. 31 bis CP):</strong> prevenció de la responsabilitat penal de la persona jurídica i canals de denúncia.",
                "<strong>Delictes contra la Hisenda Pública, Seguretat Social i drets dels treballadors:</strong> sinistralitat laboral i delictes fiscals.",
              ],
            },
            {
              id: "recursos-execucio",
              title: "Recursos Penals i Execució de Sentències",
              intro:
                "Analitzem sentències condemnatòries o resolucions d'instrucció per formular recursos i gestionem alternatives a l'ingrés a presó en fase d'execució.",
              items: [
                "<strong>Recursos de reforma, apel·lació i cassació:</strong> impugnació d'interlocutòries i sentències davant l'Audiència Provincial i el TSJC.",
                "<strong>Suspensió i substitució de penes:</strong> sol·licitud de suspensió d'execució de penes privatives de llibertat.",
                "<strong>Responsabilitat civil i indults:</strong> negociació de fraccionaments, reparació del dany i atenuants qualificades.",
                "<strong>Cancel·lació d'antecedents penals i policials:</strong> tramitació un cop complerts els terminis legals.",
              ],
            },
          ],
        },
        process: {
          kicker: "METODOLOGIA PROCESSAL PENAL",
          title: "Com abordem un procediment penal a Granollers",
          subtitle:
            "El procés penal exigeix rapidesa, discreció i una estratègia probatòria mil·limètrica des de la primera citació.",
          steps: [
            {
              num: "01",
              title: "Anàlisi immediata d'atestat o actuacions",
              desc:
                "Examinem l'atestat policial, la denúncia o les diligències prèvies del jutjat d'instrucció abans de qualsevol declaració per definir si convé declarar, acollir-se al dret a no declarar o aportar proves d'entrada.",
            },
            {
              num: "02",
              title: "Fase d'instrucció i pràctica de prova",
              desc:
                "Sol·licitem diligències d'investigació (testificals, pericials, documentals), instem el sobreseïment i arxiu quan no hi ha indicis racionals o formulem l'escrit d'acusació o defensa.",
            },
            {
              num: "03",
              title: "Judici oral, conformitats o recursos",
              desc:
                "Valorem si és beneficiosa una conformitat amb reducció de pena o exercim la defensa íntegra en l'acte del judici oral davant els Jutjats Penals de Granollers o l'Audiència Provincial.",
            },
          ],
        },
        partner: {
          kicker: "EQUIP DE DRET PENAL",
          role: "Soci Director · Dret Penal, Civil i Família (amb Anna Camps i Dana Costa)",
          photoAlt: "Roger Subirana - Soci Director i Advocat Penalista a ARS Advocats Granollers",
          p1:
            "El departament penal està dirigit per <strong>Roger Subirana</strong> (Llicenciat en Dret UB, Màster en Advocacia ICAB i Diputat de la Junta de Govern de l'<strong>ICAVOR</strong>), juntament amb l'advocada <strong>Anna Camps</strong> (Llicenciada en Dret UAB, Postgrau en Pràctica Jurídica Civil i Penal) i l'assistent legal <strong>Dana Costa</strong> (Graduada en Dret i Màster en Dret Penal i Ciències Penals UB / UPF).",
          p2:
            "Aquesta estructura d'equip permet combinar l'assistència ràpida a les citacions urgents al partit judicial de Granollers amb l'estudi dogmàtic i jurisprudencial profund dels assumptes penals més complexos.",
          badge: "Equip especialitzat en Litigació Penal i Ciències Penals",
          ctaConsult: "Contactar amb el Departament Penal",
          ctaTeam: "Conèixer tot l'equip d'ARS",
        },
        faq: {
          kicker: "PREGUNTES FREQÜENTS DE DRET PENAL",
          title: "Dubtes habituals davant una citació judicial, detenció o denúncia a Granollers",
          subtitle:
            "Orientació pràctica sobre com actuar davant una citació penal, un judici ràpid o la interposició d'una querella.",
          items: [
            {
              q: "Què he de fer si rebo una citació per declarar com a investigat als Jutjats de Granollers?",
              a:
                "És fonamental contactar amb un advocat penalista tan bon punt es rep la citació perquè es personi en les diligències prèvies i obtingui còpia íntegra de l'expedient judicial abans del dia de la declaració. Conèixer exactament quins fets s'investiguen i quines proves hi ha a la causa és imprescindible per preparar l'interrogatori amb garanties.",
            },
            {
              q: "Com funciona un judici ràpid ( per exemple, per alcoholèmia o lesions) i la reducció d'un terç de la pena?",
              a:
                "En els judicis ràpids tramitats davant el Jutjat de Guàrdia de Granollers, si els fets estan acreditats i la pena sol·licitada ho permet, la llei preveu la possibilitat d'assolir una sentència de conformitat en el mateix jutjat de guàrdia amb una rebaixa automàtica d'un terç de la condemna (per exemple, reduint els mesos de retirada del carnet de conduir). L'advocat revisa primer l'atestat i els marges d'error de l'etilòmetre per confirmar si convé conformar-se o anar a judici per demanar l'absolució.",
            },
            {
              q: "Quina diferència hi ha entre presentar una denúncia i una querella criminal?",
              a:
                "La denúncia és la posada en coneixement d'uns fets presumptament delictius davant la policia o el jutjat. La querella criminal, en canvi, es redacta i signa per advocat i procurador i permet que la víctima o perjudicat es constitueixi des del primer dia com a acusació particular en el procediment, podent proposar proves, intervenir en les declaracions i reclamar tant la condemna penal com la indemnització civil.",
            },
            {
              q: "Com s'actua davant una ordre de protecció o denúncia per violència de gènere?",
              a:
                "Quan s'activa un procediment davant el Jutjat de Violència sobre la Dona de Granollers, se celebra amb caràcter urgent una compareixença per decidir sobre l'ordre de protecció (allunyament, prohibició de comunicació) i, si hi ha fills menors, mesures civils provisionals d'habitatge, custòdia i aliments. Comptar amb assistència lletrada immediata i proves documentals o testificals en aquesta compareixença inicial és decisiu.",
            },
            {
              q: "Pot una empresa ser condemnada penalment i com la protegeix el Corporate Compliance?",
              a:
                "Sí. Des de la reforma de l'article 31 bis del Codi Penal, les societats mercantils poden respondre penalment per certs delictes comesos en el seu benefici pels seus administradors o treballadors (estafes, delictes fiscals, corrupció, blanqueig, etc.). Disposar d'un programa de Corporate Compliance eficaç i implantat abans de la comissió dels fets pot eximir o atenuar la responsabilitat penal de l'empresa.",
            },
            {
              q: "Si és la meva primera condemna penal inferior a 2 anys, hauré d'entrar a presó?",
              a:
                "Amb caràcter general, l'article 80 del Codi Penal permet sol·licitar la suspensió de l'execució de les penes privatives de llibertat que no superin els 2 anys quan el condemnat delinqueix per primera vegada i s'han satisfet o assumit compromisos de pagament de les responsabilitats civils, evitant així l'ingrés penitenciari sota determinades condicions.",
            },
          ],
          disclaimer:
            "Nota informativa: la informació anterior és de caràcter general; davant una detenció o emergència en curs truqui immediatament al 112 i contacti amb el despatx al 938 795 876 o WhatsApp +34 668 556 252.",
        },
        contact: {
          kicker: "CONSULTA PENAL CONFIDENCIAL",
          title1: "Parlem de la teva",
          title2: "defensa o acusació.",
          lead:
            "Contacta amb el nostre departament penal a Granollers. Tractarem el teu assumpte sota el més estricte secret professional.",
          formHeading: "Sol·licitar Consulta de Dret Penal",
          lblArea: "Assumpte de la consulta penal",
          areaOptions: [
            ["penal", "Defensa Penal, Citació Judicial o Judici Ràpid"],
            ["penal", "Acusació Particular (Denúncia o Querella Criminal)"],
            ["violencia", "Violència Masclista, de Gènere o Ordre de Protecció"],
            ["compliance", "Dret Penal Econòmic i Corporate Compliance"],
          ],
          lblMsg: "Breu explicació del cas (indica si hi ha data de citació propera) *",
          phMsg: "Explica'ns breument els fets i si ja tens una citació policial o judicial amb data assignada...",
          submit: "Envia la consulta penal",
          waText: "Hola, volia sol·licitar una consulta amb el Departament de Dret Penal d'ARS Advocats a Granollers.",
        },
      },

      es: {
        title: "Abogados Penalistas en Granollers | Defensa Penal y Compliance | ARS Advocats",
        description:
          "Abogados penalistas en el centro de Granollers (ARS Advocats). Asistencia al detenido, defensa penal y acusación particular, juicios rápidos, violencia de género, delitos económicos y Corporate Compliance.",
        keywords:
          "abogado penalista Granollers, abogados penalistas Granollers, derecho penal Granollers, asistencia al detenido Granollers, juicio rápido Granollers, violencia de género Granollers, compliance penal, ARS Advocats, Roger Subirana",
        ogImageAlt: "ARS Advocats — Abogados Penalistas en el centro de Granollers",
        breadcrumbCurrent: "Derecho Penal y Defensa Judicial",
        hero: {
          badge: "Departamento de Derecho Penal · Granollers y Vallès Oriental",
          h1_1: "Abogados Penalistas",
          h1_2: "en el centro de Granollers",
          h1_3: "defensa penal rigurosa e inmediata.",
          lead:
            "En <strong>ARS Advocats i Assessors</strong> contamos con un departamento especializado en <strong>Derecho Penal y Procesal Penal en Granollers</strong> (Carrer de Barcelona, 7, 1r), dirigido por el socio director <strong>Roger Subirana</strong> junto con la abogada <strong>Anna Camps</strong> y la asistente legal <strong>Dana Costa</strong>. Ejercemos la defensa penal y la acusación particular ante los <strong>Juzgados de Instrucción, de lo Penal y de Violencia sobre la Mujer de Granollers</strong> y la Audiencia Provincial de Barcelona.",
          ctaPrimary: "Solicitar Consulta Penal",
          ctaSecondary: "Preguntas frecuentes",
          asideKicker: "Actuación desde el primer minuto",
          asideTitle: "La importancia de la primera declaración",
          asideDesc:
            "En la jurisdicción penal, las primeras actuaciones en comisaría o en el juzgado de instrucción marcan todo el procedimiento. Preparar la estrategia antes de declarar resulta decisivo.",
          asidePoints: [
            "<strong>Asistencia al detenido y juzgado de guardia:</strong> intervención letrada en comisaría y en los Juzgados de Granollers.",
            "<strong>Defensa y acusación particular:</strong> representación tanto de personas investigadas como de víctimas y perjudicados.",
            "<strong>Derecho penal económico y Compliance:</strong> defensa de empresas y administradores en delitos societarios y patrimoniales.",
          ],
          asidePhoneLabel: "Teléfono de atención directa:",
        },
        services: {
          kicker: "ÁREAS DE ACTUACIÓN PENAL",
          title: "Defensa penal, acusación particular, violencia de género y delitos económicos",
          subtitle:
            "Desplegamos una defensa técnica exhaustiva en todas las fases del proceso penal: instrucción, juicio oral, recursos y ejecución de sentencias.",
          pillars: [
            {
              id: "defensa-penal",
              title: "Asistencia al Detenido y Defensa en Juicios Penales",
              intro:
                "Intervenimos desde la citación policial o judicial para garantizar los derechos fundamentales del investigado y construir una línea de defensa sólida en cualquier tipo de delito.",
              items: [
                "<strong>Asistencia en comisaría y juzgado de guardia:</strong> asesoramiento previo y asistencia en declaraciones policiales y judiciales en Granollers.",
                "<strong>Juicios rápidos y delitos leves:</strong> alcoholemias y seguridad vial, lesiones, amenazas, hurtos y daños.",
                "<strong>Procedimiento abreviado y sumario:</strong> defensa en delitos contra el patrimonio, la salud pública, falsedades o la libertad.",
                "<strong>Acusación particular:</strong> redacción de denuncias y querellas criminales y reclamación de la indemnización civil derivada del delito.",
              ],
            },
            {
              id: "violencia-genero",
              title: "Violencia Machista, de Género y Doméstica",
              intro:
                "Brindamos asistencia jurídica especializada, urgente y sensible en procedimientos ante el Juzgado de Violencia sobre la Mujer de Granollers, coordinando las medidas penales y civiles.",
              items: [
                "<strong>Órdenes de protección y alejamiento:</strong> solicitud u oposición fundada en comparecencias urgentes de orden de protección.",
                "<strong>Medidas civiles asociadas:</strong> atribución urgente de vivienda, guarda y custodia de hijos menores y pensión de alimentos.",
                "<strong>Acompañamiento integral a la víctima:</strong> personación como acusación particular desde la denuncia hasta el juicio oral.",
                "<strong>Defensa técnica penal:</strong> ejercicio del derecho de defensa con rigor probatorio en procedimientos del ámbito familiar.",
              ],
            },
            {
              id: "compliance-penal",
              title: "Derecho Penal Económico y Corporate Compliance",
              intro:
                "Defendemos a sociedades mercantiles, administradores y particulares en delitos económicos complejos e implantamos programas de prevención penal corporativa.",
              items: [
                "<strong>Estafas, apropiaciones indebidas y administración desleal:</strong> querellas y defensa en delitos patrimoniales e informáticos.",
                "<strong>Delitos societarios, insolvencias punibles y falsedad documental:</strong> defensa de órganos de administración y socios.",
                "<strong>Corporate Compliance (art. 31 bis CP):</strong> prevención de la responsabilidad penal de la persona jurídica y canales éticos.",
                "<strong>Delitos contra Hacienda, Seguridad Social y trabajadores:</strong> siniestralidad laboral y delitos económicos.",
              ],
            },
            {
              id: "recursos-ejecucion",
              title: "Recursos Penales y Ejecución de Sentencias",
              intro:
                "Analizamos sentencias condenatorias o autos de instrucción para interponer recursos y tramitamos alternativas al ingreso en prisión en fase de ejecución.",
              items: [
                "<strong>Recursos de reforma, apelación y casación:</strong> impugnación de autos y sentencias ante la Audiencia Provincial y el TSJC.",
                "<strong>Suspensión y sustitución de penas:</strong> solicitud de suspensión de ejecución de penas privativas de libertad.",
                "<strong>Responsabilidad civil e indultos:</strong> negociación de fraccionamientos, reparación del daño y atenuantes cualificadas.",
                "<strong>Cancelación de antecedentes penales y policiales:</strong> tramitación una vez cumplidos los plazos legales.",
              ],
            },
          ],
        },
        process: {
          kicker: "METODOLOGÍA PROCESAL PENAL",
          title: "Cómo abordamos un procedimiento penal en Granollers",
          subtitle:
            "El proceso penal exige rapidez, absoluta confidencialidad y una estrategia probatoria rigurosa desde la primera citación.",
          steps: [
            {
              num: "01",
              title: "Examen inmediato del atestado o actuaciones",
              desc:
                "Analizamos el atestado policial, la denuncia o las diligencias previas del juzgado antes de cualquier declaración para definir si conviene declarar, acogerse al derecho a guardar silencio o aportar pruebas de descargo.",
            },
            {
              num: "02",
              title: "Instrucción y práctica de diligencias",
              desc:
                "Proponemos diligencias de prueba (testificales, periciales, documentales), solicitamos el sobreseimiento y archivo cuando no existen indicios suficientes o formulamos el escrito de acusación o defensa.",
            },
            {
              num: "03",
              title: "Juicio oral, conformidades o recursos",
              desc:
                "Evaluamos si resulta ventajosa una conformidad con rebaja de pena o ejercemos la defensa íntegra en el juicio oral ante los Juzgados de lo Penal de Granollers o la Audiencia Provincial.",
            },
          ],
        },
        partner: {
          kicker: "EQUIPO DE DERECHO PENAL",
          role: "Socio Director · Derecho Penal, Civil y Familia (con Anna Camps y Dana Costa)",
          photoAlt: "Roger Subirana - Socio Director y Abogado Penalista en ARS Advocats Granollers",
          p1:
            "El área penal está dirigida por <strong>Roger Subirana</strong> (Licenciado en Derecho UB, Máster en Abogacía ICAB y Diputado de la Junta de Gobierno del <strong>ICAVOR</strong>), junto con la abogada <strong>Anna Camps</strong> (Licenciada en Derecho UAB, Posgrado en Práctica Jurídica Civil y Penal) y la asistente legal <strong>Dana Costa</strong> (Graduada en Derecho y Máster en Derecho Penal y Ciencias Penales UB / UPF).",
          p2:
            "Esta estructura de equipo permite conjugar la respuesta inmediata en citaciones urgentes ante el partido judicial de Granollers con el estudio técnico y jurisprudencial profundo de los procedimientos penales más complejos.",
          badge: "Equipo especializado en Litigación Penal y Ciencias Penales",
          ctaConsult: "Contactar con el Departamento Penal",
          ctaTeam: "Conocer a todo el equipo de ARS",
        },
        faq: {
          kicker: "PREGUNTAS FRECUENTES DE DERECHO PENAL",
          title: "Dudas habituales ante una citación judicial, detención o denuncia en Granollers",
          subtitle:
            "Orientación práctica sobre cómo actuar ante una citación como investigado, un juicio rápido o la presentación de una querella.",
          items: [
            {
              q: "¿Qué debo hacer si recibo una citación para declarar como investigado en los Juzgados de Granollers?",
              a:
                "Es fundamental contactar con un abogado penalista en cuanto se recibe la citación para que se persone en el juzgado de instrucción y obtenga copia completa de las actuaciones antes del día señalado. Conocer exactamente qué hechos se investigan y qué pruebas obran en el expediente es indispensable para preparar la declaración con plenas garantías.",
            },
            {
              q: "¿Cómo funciona un juicio rápido (por ejemplo, por alcoholemia o lesiones) y la rebaja de un tercio de la pena?",
              a:
                "En los juicios rápidos tramitados ante el Juzgado de Guardia de Granollers, si los hechos están acreditados y la pena solicitada lo permite, la ley contempla alcanzar una sentencia de conformidad en el propio juzgado de guardia con una reducción automática de un tercio de la condena (por ejemplo, reduciendo el tiempo de retirada del permiso de conducir). El abogado revisa previamente el atestado y los márgenes de error del etilómetro para valorar si conviene conformarse o acudir a juicio oral.",
            },
            {
              q: "¿Qué diferencia existe entre presentar una denuncia y una querella criminal?",
              a:
                "La denuncia comunica unos hechos presuntamente delictivos ante la policía o el juzgado. La querella criminal, en cambio, se interpone mediante abogado y procurador y permite que la víctima o perjudicado se persone desde el primer momento como acusación particular en la causa, pudiendo proponer pruebas, participar en los interrogatorios y reclamar tanto la condena penal como la indemnización civil.",
            },
            {
              q: "¿Cómo se tramita una orden de protección o denuncia por violencia de género?",
              a:
                "Al incoarse un procedimiento ante el Juzgado de Violencia sobre la Mujer de Granollers, se convoca con carácter urgente una comparecencia para resolver sobre la orden de protección (alejamiento, prohibición de comunicación) y, si existen hijos menores, medidas civiles provisionales de vivienda, custodia y alimentos. Contar con dirección letrada inmediata y pruebas en esa comparecencia inicial resulta determinante.",
            },
            {
              q: "¿Puede una empresa ser condenada penalmente y cómo la protege el Corporate Compliance?",
              a:
                "Sí. Conforme al artículo 31 bis del Código Penal, las sociedades mercantiles pueden ser penalmente responsables por determinados delitos cometidos en su beneficio por sus administradores o empleados (estafas, delitos fiscales, insolvencias punibles, blanqueo, etc.). Contar con un programa de Corporate Compliance eficaz e implantado antes de los hechos puede eximir o atenuar la responsabilidad penal de la empresa.",
            },
            {
              q: "Si es mi primera condena penal inferior a 2 años, ¿tendré que ingresar en prisión?",
              a:
                "Con carácter general, el artículo 80 del Código Penal permite solicitar la suspensión de la ejecución de las penas privativas de libertad que no superen los 2 años cuando el penado delinque por primera vez y se han satisfecho o garantizado las responsabilidades civiles, evitando así el ingreso en prisión bajo el cumplimiento de determinadas reglas de conducta.",
            },
          ],
          disclaimer:
            "Nota informativa: la información anterior tiene carácter orientativo; ante una detención o urgencia en curso llame al 112 y contacte directamente con el despacho en el 938 795 876 o WhatsApp +34 668 556 252.",
        },
        contact: {
          kicker: "CONSULTA PENAL CONFIDENCIAL",
          title1: "Hablemos de tu",
          title2: "defensa o acusación.",
          lead:
            "Contacta con nuestro departamento penal en Granollers. Analizaremos tu asunto bajo el más estricto secreto profesional.",
          formHeading: "Solicitar Consulta de Derecho Penal",
          lblArea: "Asunto de la consulta penal",
          areaOptions: [
            ["penal", "Defensa Penal, Citación Judicial o Juicio Rápido"],
            ["penal", "Acusación Particular (Denuncia o Querella Criminal)"],
            ["violencia", "Violencia Machista, de Género u Orden de Protección"],
            ["compliance", "Derecho Penal Económico y Corporate Compliance"],
          ],
          lblMsg: "Breve explicación del caso (indica si tienes fecha de citación próxima) *",
          phMsg: "Explícanos brevemente los hechos y si ya cuentas con una citación policial o judicial con fecha asignada...",
          submit: "Enviar consulta penal",
          waText: "Hola, quería solicitar una consulta con el Departamento de Derecho Penal de ARS Advocats en Granollers.",
        },
      },

      en: {
        title: "Criminal Defense Lawyers in Granollers (Barcelona) | Compliance | ARS Advocats",
        description:
          "Criminal defense lawyers in downtown Granollers (ARS Advocats). Detainee assistance, criminal trials, private prosecution, fast-track trials, gender violence, white-collar crime, and Corporate Compliance.",
        keywords:
          "criminal lawyer Granollers, criminal defense lawyer Barcelona, detainee assistance Granollers, fast track trial Spain, corporate compliance lawyer Granollers, ARS Advocats, Roger Subirana",
        ogImageAlt: "ARS Advocats — Criminal Defense Lawyers in Granollers",
        breadcrumbCurrent: "Criminal Law & Defense",
        hero: {
          badge: "Criminal Law & Compliance Department · Granollers & Barcelona",
          h1_1: "Criminal Defense Lawyers",
          h1_2: "in downtown Granollers",
          h1_3: "rigorous & immediate representation.",
          lead:
            "At <strong>ARS Advocats i Assessors</strong>, our specialized <strong>Criminal & Procedural Law Department in Granollers</strong> (Carrer de Barcelona, 7, 1r) is led by Managing Partner <strong>Roger Subirana</strong> alongside attorney <strong>Anna Camps</strong> and legal assistant <strong>Dana Costa</strong>. We provide criminal defense and private prosecution before the <strong>Examining, Criminal, and Domestic Violence Courts of Granollers</strong> and the Provincial Court of Barcelona.",
          ctaPrimary: "Request Criminal Law Consultation",
          ctaSecondary: "Frequently asked questions",
          asideKicker: "Early-stage criminal defense",
          asideTitle: "Why your initial statement is critical",
          asideDesc:
            "In Spanish criminal proceedings, initial statements at the police station or examining court shape the entire case. Preparing your defense strategy beforehand is decisive.",
          asidePoints: [
            "<strong>Police & duty-court assistance:</strong> legal counsel at police precincts and the Duty Courts of Granollers.",
            "<strong>Defense & private prosecution:</strong> representing both investigated individuals and crime victims.",
            "<strong>White-collar crime & Compliance:</strong> defending companies and directors in corporate and financial offenses.",
          ],
          asidePhoneLabel: "Direct phone line:",
        },
        services: {
          kicker: "CRIMINAL LAW PRACTICE SCOPE",
          title: "Criminal Defense, Private Prosecution, Domestic Violence & White-Collar Crime",
          subtitle:
            "We deliver thorough technical representation across every stage of criminal proceedings: pre-trial investigation, trial, appeals, and sentence enforcement.",
          pillars: [
            {
              id: "criminal-defense",
              title: "Detainee Assistance & Criminal Trial Defense",
              intro:
                "We intervene from the earliest police or judicial summons to safeguard constitutional rights and build a robust defense across all offense categories.",
              items: [
                "<strong>Police precinct & duty court assistance:</strong> pre-interview counsel and representation at judicial hearings in Granollers.",
                "<strong>Fast-track trials & minor offenses:</strong> DUI/road safety offenses, bodily injury, threats, theft, and property damage.",
                "<strong>Indictable & serious offenses:</strong> defense in property crimes, public health offenses, forgery, or offenses against personal liberty.",
                "<strong>Private prosecution (acusación particular):</strong> filing criminal complaints (querellas) and claiming civil damages.",
              ],
            },
            {
              id: "gender-violence",
              title: "Gender, Machista & Domestic Violence Proceedings",
              intro:
                "We provide urgent, sensitive, and specialized representation before the Violence Against Women Court of Granollers, coordinating criminal and family measures.",
              items: [
                "<strong>Restraining & protection orders:</strong> petitioning for or contesting urgent protection orders at initial hearings.",
                "<strong>Associated civil measures:</strong> urgent attribution of the family home, child custody, and child support.",
                "<strong>Comprehensive victim representation:</strong> acting as private prosecutor from initial complaint through trial.",
                "<strong>Technical criminal defense:</strong> rigorous evidentiary defense in domestic and family-related allegations.",
              ],
            },
            {
              id: "corporate-compliance",
              title: "White-Collar Crime & Corporate Compliance",
              intro:
                "We defend corporations, directors, and individuals in complex economic crimes and design corporate criminal prevention programs.",
              items: [
                "<strong>Fraud, embezzlement & breach of fiduciary duty:</strong> criminal complaints and defense in financial and cyber offenses.",
                "<strong>Corporate offenses, punishable insolvency & forgery:</strong> defending company directors and shareholders.",
                "<strong>Corporate Compliance (Art. 31 bis Criminal Code):</strong> corporate criminal liability prevention and whistleblowing channels.",
                "<strong>Tax, Social Security & workplace safety offenses:</strong> corporate defense in workplace accidents and tax crimes.",
              ],
            },
            {
              id: "appeals-execution",
              title: "Criminal Appeals & Sentence Suspension",
              intro:
                "We challenge adverse rulings before appellate courts and petition for alternatives to custodial sentences during the enforcement phase.",
              items: [
                "<strong>Appeals & cassation:</strong> challenging pre-trial orders and judgments before the Barcelona Provincial Court and TSJC.",
                "<strong>Suspension of prison sentences:</strong> petitioning for suspended execution of sentences under two years.",
                "<strong>Civil liability & mitigation:</strong> negotiating payment schedules and restitution mitigating factors.",
                "<strong>Expungement of criminal records:</strong> canceling criminal and police records once statutory periods elapse.",
              ],
            },
          ],
        },
        process: {
          kicker: "OUR CRIMINAL DEFENSE METHODOLOGY",
          title: "How we handle a criminal case in Granollers",
          subtitle:
            "Criminal proceedings demand swift action, strict confidentiality, and meticulous evidentiary strategy from day one.",
          steps: [
            {
              num: "01",
              title: "Immediate review of the police report & court file",
              desc:
                "We enter an appearance before the examining court to obtain the full case file prior to your hearing, determining whether to testify, invoke the right to silence, or submit exculpatory evidence.",
            },
            {
              num: "02",
              title: "Pre-trial investigation & evidencemotions",
              desc:
                "We request witness examinations, expert reports, and documentary evidence, petitioning for dismissal (sobreseimiento) when allegations lack evidentiary support.",
            },
            {
              num: "03",
              title: "Trial advocacy, plea settlements or appeals",
              desc:
                "We assess whether a negotiated plea with sentence reduction is advantageous or conduct a full trial defense before the Criminal Courts of Granollers or the Provincial Court.",
            },
          ],
        },
        partner: {
          kicker: "CRIMINAL LAW TEAM",
          role: "Managing Partner · Criminal, Civil & Family Law (with Anna Camps & Dana Costa)",
          photoAlt: "Roger Subirana - Managing Partner and Criminal Lawyer at ARS Advocats Granollers",
          p1:
            "Our Criminal Law Department is led by <strong>Roger Subirana</strong> (Law Degree UB, Master's in Advocacy ICAB, and Governing Board Member of <strong>ICAVOR</strong>), alongside attorney <strong>Anna Camps</strong> (Law Degree UAB, Postgraduate Diploma in Civil & Criminal Practice) and legal assistant <strong>Dana Costa</strong> (Law Degree UPF and Master's in Criminal Law & Criminal Sciences UB / UPF).",
          p2:
            "This dedicated team structure combines rapid response at urgent court hearings in Granollers with deep doctrinal and evidentiary preparation for complex criminal litigation.",
          badge: "Specialized Team in Criminal Litigation & Criminal Sciences",
          ctaConsult: "Contact the Criminal Law Department",
          ctaTeam: "Meet the full ARS team",
        },
        faq: {
          kicker: "CRIMINAL LAW FAQ",
          title: "Frequently asked questions on court summons, fast-track trials & defense",
          subtitle:
            "Practical information on your rights and procedural steps before the criminal courts of Granollers and Catalonia.",
          items: [
            {
              q: "What should I do if I receive a summons to testify as an investigated person in Granollers?",
              a:
                "Contact a criminal defense lawyer immediately so they can enter a formal appearance in the examining court and obtain a full copy of the court file before your hearing date. Knowing the exact allegations and existing evidence is essential to prepare your defense safely.",
            },
            {
              q: "How does a fast-track trial (juicio rápido) work and what is the one-third sentence reduction?",
              a:
                "In fast-track trials heard before the Duty Court of Granollers (common in DUI/road safety or minor injury cases), Spanish law allows a negotiated conformity judgment directly at the duty court with an automatic one-third reduction of the penalty (such as reducing a driving ban by one-third). Your lawyer first inspects the police report and breathalyzer calibration margins to advise whether to settle or proceed to trial.",
            },
            {
              q: "What is the difference between a police complaint (denuncia) and a formal criminal complaint (querella)?",
              a:
                "A denuncia simply reports suspected criminal facts to the police or court. A querella is drafted and filed by a lawyer and court representative (procurador), making the victim a formal party (private prosecutor) to the proceedings from day one with the right to propose evidence, question witnesses, and claim both criminal penalties and civil compensation.",
            },
            {
              q: "How are restraining orders and domestic violence hearings handled?",
              a:
                "When a proceeding is opened before the Violence Against Women Court of Granollers, an urgent hearing is held to decide on a protection order (restraining and no-contact orders) and, where minor children are involved, provisional civil measures regarding housing, custody, and support. Immediate legal representation and documentary or witness evidence at that first hearing are crucial.",
            },
            {
              q: "Can a company be held criminally liable in Spain, and how does Corporate Compliance help?",
              a:
                "Yes. Under Article 31 bis of the Spanish Criminal Code, corporations can face criminal liability for certain offenses committed for their benefit by directors or employees (such as fraud, tax offenses, or money laundering). Having an effective Corporate Compliance program implemented prior to any offense can exempt or mitigate corporate criminal liability.",
            },
            {
              q: "Will a first-time criminal sentence of two years or less result in prison time?",
              a:
                "Generally, Article 80 of the Spanish Criminal Code allows first-time offenders sentenced to prison terms not exceeding two years to petition for suspension of the custodial sentence, provided civil liabilities are satisfied or a payment commitment is approved by the court.",
            },
          ],
          disclaimer:
            "Informational notice: the answers above provide general guidance; in the event of an active detention or ongoing emergency, call 112 immediately and contact our office at +34 938 795 876 or WhatsApp +34 668 556 252.",
        },
        contact: {
          kicker: "CONFIDENTIAL CRIMINAL CONSULTATION",
          title1: "Let's discuss your",
          title2: "criminal defense or claim.",
          lead:
            "Contact our Criminal Law Department in Granollers. Every inquiry is handled under strict attorney-client privilege.",
          formHeading: "Request Criminal Law Consultation",
          lblArea: "Criminal law inquiry topic",
          areaOptions: [
            ["penal", "Criminal Defense, Court Summons or Fast-Track Trial"],
            ["penal", "Private Prosecution (Filing a Criminal Complaint)"],
            ["violencia", "Domestic/Gender Violence or Protection Order"],
            ["compliance", "White-Collar Crime & Corporate Compliance"],
          ],
          lblMsg: "Brief summary of your matter (indicate any upcoming hearing date) *",
          phMsg: "Briefly describe the situation and whether you have an upcoming police or court summons date...",
          submit: "Send criminal law inquiry",
          waText: "Hello, I would like to request a Criminal Law consultation at ARS Advocats in Granollers.",
        },
      },
    },
  },
];
