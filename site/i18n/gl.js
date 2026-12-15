// Textos en galego. As mesmas claves, na mesma orde, ca es.js e en.js.
export default {
  ui: {
    documentTitle: 'Mindmap — Test de personalidade DISC',
    appName: 'Mindmap',
    languageLabel: 'Idioma',
    languages: { gl: 'Galego', es: 'Español', en: 'English' },
    styleLabel: '{colour} · {name}',
    welcome: {
      title: 'Como adoitas actuar?',
      intro:
        'DISC describe catro estilos de comportamento, cada un cunha cor: vermello (Dominancia), amarelo (Influencia), verde (Estabilidade) e azul (Conciencia). Descobre cales destacan en ti, como es nun día bo e nun malo, e como comunicarte con cada un dos demais.',
      length:
        '32 afirmacións, uns 5 minutos. Non hai respostas boas nin malas: déixate levar pola túa primeira impresión.',
      privacy: 'As túas respostas nunca saen desta páxina. Non se garda nin se envía nada.',
      start: 'Comezar',
    },
    question: {
      progress: '{n} / {total}',
      progressLabel: 'Afirmación {n} de {total}',
      back: 'Atrás',
    },
    result: {
      sharedBanner: 'Este é un resultado que alguén compartiu contigo.',
      yourStyle: 'O teu estilo',
      scoresHeading: 'As túas puntuacións',
      strengths: 'Puntos fortes',
      watchOuts: 'Para ter en conta',
      fourStyles: 'Os catro estilos',
      share: 'Compartir',
      shareTitle: 'O meu resultado DISC en Mindmap',
      copied: 'Ligazón copiada',
      copyLabel: 'Copia esta ligazón para compartir o teu resultado',
      takeAgain: 'Repetir o test',
      takeTest: 'Facer o test',
      chartTitle: 'A túa posición no gráfico DISC',
      chartDesc:
        'Dominancia {D} %, Influencia {I} %, Estabilidade {S} %, Conciencia {C} %. Resultado: {result}.',
      axes: {
        task: 'Orientación á tarefa',
        people: 'Orientación ás persoas',
        active: 'Ritmo activo',
        measured: 'Ritmo pausado',
      },
      goodDay: 'Nun día bo',
      badDay: 'Nun día malo',
      communicateHeading: 'Como comunicarte coas demais persoas',
      communicateShared: 'Como comunicarte con esta persoa',
      yourColour: 'A túa cor',
      pickColour: 'Escolle a túa cor para ver como vos comunicades, ou fai o test para descubrila.',
      withColour: 'Con {label}',
      pairCommunicate: 'Como comunicarte',
      pairBadDay: 'O seu día malo, contigo',
      pairClash: 'Onde chocades',
      pairComplement: 'Que vos achegades',
      fourColours: 'As catro cores',
    },
  },
  scale: [
    'Totalmente en desacordo',
    'En desacordo',
    'Neutral',
    'De acordo',
    'Totalmente de acordo',
  ],
  questions: {
    q01: 'Tomo as rendas cando un grupo necesita dirección.',
    q02: 'Desfruto coñecendo xente nova.',
    q03: 'Teño paciencia coas demais persoas.',
    q04: 'Gústame que as cousas estean ben organizadas.',
    q05: 'Prefiro un ritmo estable aos cambios constantes.',
    q06: 'Prefiro que outras persoas marquen o rumbo.',
    q07: 'Sigo un plan cando traballo.',
    q08: 'Inicio conversas con persoas que non coñezo.',
    q09: 'Moitas veces decido por impulso.',
    q10: 'Escoito con atención antes de dar a miña opinión.',
    q11: 'Achego enerxía a un grupo.',
    q12: 'Digo o que penso, aínda que xere roces.',
    q13: 'Prefiro quedar nun segundo plano.',
    q14: 'Reviso o meu traballo con coidado para evitar erros.',
    q15: 'Desfruto competindo.',
    q16: 'Valoro máis a cooperación que a competencia.',
    q17: 'Gústame afrontar retos difíciles.',
    q18: 'Impaciéntome cando as cousas van amodo.',
    q19: 'Quero ter toda a información antes de decidir.',
    q20: 'Estar no centro de atención resúltame cómodo.',
    q21: 'Un pouco de desorde non me molesta.',
    q22: 'Resúltame doado entusiasmar outras persoas cunha idea.',
    q23: 'Non me importa que outras persoas tomen as decisións.',
    q24: 'Gústame axudar as demais persoas a sacar adiante o seu traballo.',
    q25: 'Gústame ser quen fixa os obxectivos.',
    q26: 'Cumpro as normas aínda que ninguén o comprobe.',
    q27: 'Desfruto dun bo debate.',
    q28: 'Nos encontros sociais falo con moitas persoas distintas.',
    q29: 'Síntome a gusto coas rutinas coñecidas.',
    q30: 'Prefiro traballar pola miña conta.',
    q31: 'Póñome un listón alto na calidade do meu traballo.',
    q32: 'Esfórzome moito por conseguir resultados.',
  },
  styles: {
    D: {
      colour: 'Vermello',
      name: 'Dominancia',
      tagline: 'Franqueza, decisión e foco nos resultados.',
      description:
        'Tendes a ir ao gran e a facer avanzar as cousas. Gústanche os retos, decides con rapidez e resúltache natural asumir a responsabilidade cando unha situación precisa de alguén que a lidere.',
      strengths: [
        'Tomar decisións baixo presión',
        'Tomar a iniciativa',
        'Manter o foco no obxectivo',
        'Afrontar os problemas de fronte',
      ],
      watchOuts: [
        'Decidir antes de escoitar a todo o mundo',
        'Un ritmo que pode abafar as demais persoas',
        'Unha franqueza que pode soar brusca',
      ],
      goodDay: [
        'Decides con rapidez e pos as cousas en marcha.',
        'Tomas o mando cando o grupo precisa un rumbo.',
        'Afrontas os problemas de fronte e mantés o foco no obxectivo.',
      ],
      badDay: [
        'Presionas para ir rápido e deixas de escoitar.',
        'A túa franqueza soa brusca ou impaciente.',
        'Decides polas demais persoas sen preguntarlles.',
      ],
    },
    I: {
      colour: 'Amarelo',
      name: 'Influencia',
      tagline: 'Sociabilidade, entusiasmo e foco nas persoas.',
      description:
        'Tendes a conectar con facilidade e a achegar enerxía ao grupo. Desfrutas compartindo ideas, convencendo e traballando con outras persoas, e buscas un ambiente positivo e animado.',
      strengths: [
        'Crear relacións con rapidez',
        'Motivar e inspirar as demais persoas',
        'Comunicar ideas con entusiasmo',
        'Adaptarte a situacións novas',
      ],
      watchOuts: [
        'Perder de vista os detalles',
        'Un optimismo que subestima os riscos',
        'Comezar máis cousas das que rematas',
      ],
      goodDay: [
        'Contaxias enerxía e sumas a xente.',
        'Compartes ideas con entusiasmo e conectas con facilidade.',
        'Ves o lado bo e levantas o ánimo.',
      ],
      badDay: [
        'Falas máis do que escoitas.',
        'Saltas dunha idea a outra e deixas cousas a medias.',
        'Pasas por alto os detalles e prometes máis do que podes cumprir.',
      ],
    },
    S: {
      colour: 'Verde',
      name: 'Estabilidade',
      tagline: 'Calma, fiabilidade e foco na cooperación.',
      description:
        'Tendes a achegar calma e constancia. Valoras as boas relacións, escoitas con paciencia e gústache apoiar as demais persoas; prefires un ritmo estable e expectativas claras aos cambios constantes.',
      strengths: [
        'Ser alguén con quen se pode contar',
        'Escoitar con paciencia',
        'Crear un ambiente de cooperación',
        'Manter un ritmo constante no tempo',
      ],
      watchOuts: [
        'Resistirte aos cambios repentinos',
        'Que che custe dicir que non',
        'Gardar para ti os desacordos',
      ],
      goodDay: [
        'Escoitas con paciencia e a xente séntese escoitada.',
        'Es alguén con quen se pode contar, día tras día.',
        'Mantés o grupo tranquilo e traballando en equipo.',
      ],
      badDay: [
        'Cústanche os cambios, sobre todo os repentinos.',
        'Dis que si cando queres dicir que non.',
        'Gardas o desacordo para ti ata que se acumula.',
      ],
    },
    C: {
      colour: 'Azul',
      name: 'Conciencia',
      tagline: 'Coidado, precisión e foco na calidade.',
      description:
        'Tendes a pensar as cousas a fondo e a coidar os detalles. Valoras a precisión, segues criterios claros e gústache ter a información necesaria antes de actuar.',
      strengths: [
        'Analizar os problemas en profundidade',
        'Prestar atención ao detalle',
        'Traballar de xeito sistemático',
        'Manter un alto nivel de calidade',
      ],
      watchOuts: [
        'Un perfeccionismo que te frea',
        'Agardar a ter todos os datos para decidir',
        'Unha esixencia excesiva contigo ou coas demais persoas',
      ],
      goodDay: [
        'Pensas as cousas a fondo e coidas os detalles.',
        'Achegas orde, método e criterios claros.',
        'Detectas os problemas que a outras persoas se lles escapan.',
      ],
      badDay: [
        'Bloquéaste agardando máis información antes de decidir.',
        'O teu ollo para os fallos convértese en crítica cara a ti ou cara ás demais persoas.',
        'Retíraste e quedas en silencio cando as cousas se complican.',
      ],
    },
  },
  results: {
    balanced: {
      title: 'Un perfil equilibrado',
      text: 'Ningún estilo destaca claramente nas túas respostas: recorres aos catro segundo a situación. Esa flexibilidade xa é un punto forte.',
    },
    between: 'Entre {a} e {b}',
  },
  pairs: {
    D: {
      D: {
        communicate: [
          'Fala tan claro como adoitas: di o que queres nunha frase.',
          'Acordade quen decide que antes de comezar.',
          'Escolle as túas batallas: non fai falta gañar cada punto.',
        ],
        theirBadDay:
          'Vólvese cortante e tenta impor a súa visión, igual que poderías facer ti. Non subas o ton: lembra o obxectivo común e propón unha decisión.',
        clash:
          'Dúas persoas que queren liderar: podedes acabar competindo polo control en vez de avanzar.',
        complement:
          'En equipo avanzades rápido e conseguides resultados; repartide o terreo para que cada cal lidere algo.',
      },
      I: {
        communicate: [
          'Deixa espazo ás súas ideas antes de decidir.',
          'Amosa algo de calidez: un recoñecemento chega lonxe.',
          'Converte o seu entusiasmo nun seguinte paso concreto.',
        ],
        theirBadDay:
          'Fala moito, dispérsase e ponse á defensiva se sente que non se lle escoita. Escoita un minuto e despois leva a conversa cara a unha soa decisión.',
        clash:
          'A túa présa polos resultados choca coa súa necesidade de falar as cousas e de manter o bo ambiente.',
        complement: 'Ti marcas o rumbo e esa persoa suma a xente: os teus obxectivos atopan apoio.',
      },
      S: {
        communicate: [
          'Baixa o ritmo e explica o porqué, non só o que.',
          'Dálle tempo antes de pedirlle unha resposta.',
          'Anuncia os cambios con antelación e di que se mantén.',
        ],
        theirBadDay:
          'Queda en silencio, di que si por fóra e resístese por dentro. Pregúntalle de xeito directo e tranquilo que lle preocupa, e agarda a resposta.',
        clash:
          'O teu ritmo e a túa franqueza poden sentirse como presión; a súa prudencia pódeche parecer lentitude.',
        complement:
          'Ti abres camiño e esa persoa fai que dure: decisións que o equipo segue de verdade.',
      },
      C: {
        communicate: [
          'Trae datos, non só convicción.',
          'Concreta: datas, cifras, criterios.',
          'Toma as súas preguntas como coidado, non como resistencia.',
        ],
        theirBadDay:
          'Sácalle fallos a todo ou retírase. Non lle metas présa: acordade que información falta e cando estará lista.',
        clash: 'Ti queres decidir xa; esa persoa quere estar segura antes.',
        complement: 'Ti achegas decisión e esa persoa, rigor: eleccións rápidas que se sosteñen.',
      },
    },
    I: {
      D: {
        communicate: [
          'Comeza pola conclusión e despois a historia.',
          'Vai ao gran: unha idea, unha proposta.',
          'Chega con opcións e unha petición clara.',
        ],
        theirBadDay: 'Impaciéntase e córtache. Non é persoal: vai ao gran e di que precisas.',
        clash: 'As túas historias e a súa présa: esa persoa oe rodeos e ti oes frialdade.',
        complement: 'A túa enerxía e o seu empuxe: ideas que se converten en resultados.',
      },
      I: {
        communicate: [
          'Gozade da enerxía e despois apuntade o que acordades.',
          'Facede quendas: escoitar tamén conquista.',
          'Escollede unha idea e levádea ata o final en equipo.',
        ],
        theirBadDay:
          'Dispérsase, dramatiza ou dóelle quedar fóra. Recoñece como se sente e axúdalle a aterrar nun seguinte paso.',
        clash: 'Moitas ideas e pouco seguimento: podedes deixar cousas a medias.',
        complement: 'Contaxiádesvos enerxía: ideal para arrincar proxectos e atraer xente.',
      },
      S: {
        communicate: [
          'Baixa un pouco o volume e o ritmo.',
          'Pregunta e escoita: a súa opinión chega se lle deixas espazo.',
          'Fai seguimento: cumpre o que prometes.',
        ],
        theirBadDay:
          'Retírase e di que si sen pensalo de verdade. Busca un momento tranquilo e pregúntalle a soas como o ve.',
        clash:
          'As túas ganas de novidade e a súa necesidade de estabilidade: ti cambias os plans e esa persoa precisa ver que se manteñen.',
        complement:
          'Ti pos o entusiasmo e esa persoa a constancia: plans que ilusionan e ademais duran.',
      },
      C: {
        communicate: [
          'Apoia as túas ideas con datos e exemplos.',
          'Ponlo por escrito: quere revisalo con calma.',
          'Respecta o seu tempo para pensar antes de responder.',
        ],
        theirBadDay:
          'Distánciase, critica e desmonta as túas ideas. Non o tomes como algo persoal: pregunta que punto concreto lle preocupa e traballa sobre iso.',
        clash: 'A túa espontaneidade e a súa prudencia: esa persoa ve improvisación; ti, un freo.',
        complement: 'Ti pos a faísca e esa persoa o método: ideas ben executadas.',
      },
    },
    S: {
      D: {
        communicate: [
          'Di o que pensas con claridade, aínda que incomode.',
          'Vai ao gran: valora a brevidade.',
          'Se non estás de acordo, dio no momento, non despois.',
        ],
        theirBadDay:
          'Esixe, corta e presiónate para decidir rápido. Respira, non o tomes como un ataque e di con calma que podes facer e cando.',
        clash:
          'A súa rapidez e a súa franqueza poden abafarte; a túa calma pódelle parecer lentitude.',
        complement:
          'Esa persoa achega decisión e ti, cohesión: as cousas avanzan sen romper o equipo.',
      },
      I: {
        communicate: [
          'Súmate ao seu entusiasmo e despois pide o plan concreto.',
          'Cóntalle como te sentes: valora a franqueza.',
          'Acordade os seguintes pasos e quen fai que.',
        ],
        theirBadDay:
          'Fala moito, salta dunha cousa a outra ou promete de máis. Axúdalle a centrarse preguntando cal é a prioridade.',
        clash: 'Os seus cambios constantes e a túa necesidade dun plan estable.',
        complement: 'Esa persoa pon a enerxía e ti a constancia: un ambiente animado e estable.',
      },
      S: {
        communicate: [
          'Di o que pensas de verdade: harmonía non é o mesmo que acordo.',
          'Poñede prazos, aínda que sexan flexibles.',
          'Animádevos a probar algo novo.',
        ],
        theirBadDay:
          'Péchase e evita o conflito, igual que poderías facer ti. Dá o primeiro paso: nomea o problema con amabilidade e propón un pequeno cambio.',
        clash:
          'Ningunha das dúas partes busca o conflito, así que os problemas poden acumularse sen falalos.',
        complement: 'Confianza, paciencia e lealdade: un equipo tranquilo e fiable.',
      },
      C: {
        communicate: [
          'Prepárate: chega coa información que che vai pedir.',
          'Concreta: valora a exactitude.',
          'Acordade os pasos e respectádeos.',
        ],
        theirBadDay:
          'Critica, distánciase e sinala cada erro. Pregunta que nivel espera e acordádeo con calma.',
        clash:
          'Ti coidas a relación e esa persoa a calidade: pode que sintas que te xulga, e que pense que evitas os puntos difíciles.',
        complement: 'Paciencia e rigor: traballo coidado e ben feito nun bo ambiente.',
      },
    },
    C: {
      D: {
        communicate: [
          'Dálle primeiro a conclusión, e os detalles só se os pide.',
          'Sé breve: unha páxina, non dez.',
          'Acepta decidir co 80 % da información.',
        ],
        theirBadDay:
          'Impaciéntase e quere unha resposta xa. Dálle hoxe a túa mellor resposta e di que confirmarás despois.',
        clash: 'A túa necesidade de certeza e a súa urxencia por decidir.',
        complement: 'Esa persoa empuxa a actuar e ti asegúraste de que sexa o correcto.',
      },
      I: {
        communicate: [
          'Pon máis calidez: comeza pola persoa e despois os datos.',
          'Non tombes as súas ideas: propón como melloralas.',
          'Que sexa breve e visual.',
        ],
        theirBadDay:
          'Dispérsase, dramatiza ou dóenlle as críticas. Recoñece primeiro o bo e despois expón o punto que máis importa.',
        clash: 'A súa improvisación e o teu método: ti ves caos e esa persoa ve frialdade.',
        complement: 'Esa persoa achega entusiasmo e contactos; ti, orde e calidade.',
      },
      S: {
        communicate: [
          'Interésate por como está, non só pola tarefa.',
          'Explica os cambios paso a paso.',
          'Pide a súa opinión: non sempre a dá se non lla piden.',
        ],
        theirBadDay:
          'Queda en silencio e acepta sen convencemento. Pregúntalle en privado e dálle tempo para responder.',
        clash:
          'Poucos choques, porque o ritmo é tranquilo nas dúas partes. O risco é que ninguén saque os temas incómodos.',
        complement: 'Método e paciencia: traballo fiable e constante no tempo.',
      },
      C: {
        communicate: [
          'Acordade os criterios antes de revisar os detalles.',
          'Poñede un límite: abonda de análise, toca decidir.',
          'Recoñecede o bo traballo, non só os erros.',
        ],
        theirBadDay:
          'Critica e péchase, igual que poderías facer ti. Leva a conversa de volta aos feitos e a unha data límite.',
        clash: 'Análise sen fin: dúas persoas perfeccionistas poden bloquearse.',
        complement: 'Rigor e precisión: resultados moi sólidos.',
      },
    },
  },
  notice:
    'Mindmap é unha ferramenta de reflexión persoal, non un test psicométrico validado. Os estilos describen tendencias, non capacidades nin tipos, e non se deben usar en procesos de selección nin diagnósticos. Afirmacións adaptadas en parte do International Personality Item Pool (dominio público).',
};
