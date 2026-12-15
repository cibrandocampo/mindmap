// Textos en galego. As mesmas claves, na mesma orde, ca es.js e en.js.
export default {
  ui: {
    documentTitle: 'Mindmap — Test de personalidade DISC',
    appName: 'Mindmap',
    languageLabel: 'Idioma',
    languages: { gl: 'Galego', es: 'Español', en: 'English' },
    welcome: {
      title: 'Como adoitas actuar?',
      intro:
        'DISC describe catro estilos de comportamento: Dominancia, Influencia, Estabilidade e Conciencia. Todo o mundo ten un pouco de cada un; este test amosa cales destacan en ti.',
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
    },
    I: {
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
    },
    S: {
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
    },
    C: {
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
    },
  },
  results: {
    balanced: {
      title: 'Un perfil equilibrado',
      text: 'Ningún estilo destaca claramente nas túas respostas: recorres aos catro segundo a situación. Esa flexibilidade xa é un punto forte.',
    },
    between: 'Entre {a} e {b}',
  },
  notice:
    'Mindmap é unha ferramenta de reflexión persoal, non un test psicométrico validado. Os estilos describen tendencias, non capacidades nin tipos, e non se deben usar en procesos de selección nin diagnósticos. Afirmacións adaptadas en parte do International Personality Item Pool (dominio público).',
};
