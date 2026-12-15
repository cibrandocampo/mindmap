// Textos en español. Mismas claves, en el mismo orden, que gl.js y en.js.
export default {
  ui: {
    documentTitle: 'Mindmap — Test de personalidad DISC',
    appName: 'Mindmap',
    languageLabel: 'Idioma',
    languages: { gl: 'Galego', es: 'Español', en: 'English' },
    welcome: {
      title: '¿Cómo sueles actuar?',
      intro:
        'DISC describe cuatro estilos de comportamiento: Dominancia, Influencia, Estabilidad y Conciencia. Todo el mundo tiene un poco de cada uno; este test muestra cuáles destacan en ti.',
      length:
        '32 afirmaciones, unos 5 minutos. No hay respuestas buenas ni malas: déjate llevar por tu primera impresión.',
      privacy: 'Tus respuestas nunca salen de esta página. No se guarda ni se envía nada.',
      start: 'Empezar',
    },
    question: {
      progress: '{n} / {total}',
      progressLabel: 'Afirmación {n} de {total}',
      back: 'Atrás',
    },
    result: {
      sharedBanner: 'Este es un resultado que alguien ha compartido contigo.',
      yourStyle: 'Tu estilo',
      scoresHeading: 'Tus puntuaciones',
      strengths: 'Puntos fuertes',
      watchOuts: 'A tener en cuenta',
      fourStyles: 'Los cuatro estilos',
      share: 'Compartir',
      shareTitle: 'Mi resultado DISC en Mindmap',
      copied: 'Enlace copiado',
      copyLabel: 'Copia este enlace para compartir tu resultado',
      takeAgain: 'Repetir el test',
      takeTest: 'Hacer el test',
      chartTitle: 'Tu posición en el gráfico DISC',
      chartDesc:
        'Dominancia {D} %, Influencia {I} %, Estabilidad {S} %, Conciencia {C} %. Resultado: {result}.',
      axes: {
        task: 'Orientación a la tarea',
        people: 'Orientación a las personas',
        active: 'Ritmo activo',
        measured: 'Ritmo pausado',
      },
    },
  },
  scale: [
    'Totalmente en desacuerdo',
    'En desacuerdo',
    'Neutral',
    'De acuerdo',
    'Totalmente de acuerdo',
  ],
  questions: {
    q01: 'Tomo las riendas cuando un grupo necesita dirección.',
    q02: 'Disfruto conociendo a gente nueva.',
    q03: 'Tengo paciencia con los demás.',
    q04: 'Me gusta que las cosas estén bien organizadas.',
    q05: 'Prefiero un ritmo estable a los cambios constantes.',
    q06: 'Prefiero que otras personas marquen el rumbo.',
    q07: 'Sigo un plan cuando trabajo.',
    q08: 'Inicio conversaciones con personas que no conozco.',
    q09: 'A menudo decido por impulso.',
    q10: 'Escucho con atención antes de dar mi opinión.',
    q11: 'Aporto energía a un grupo.',
    q12: 'Digo lo que pienso, aunque genere roces.',
    q13: 'Prefiero quedarme en segundo plano.',
    q14: 'Reviso mi trabajo con cuidado para evitar errores.',
    q15: 'Disfruto compitiendo.',
    q16: 'Valoro más la cooperación que la competencia.',
    q17: 'Me gusta afrontar retos difíciles.',
    q18: 'Me impaciento cuando las cosas van despacio.',
    q19: 'Quiero tener toda la información antes de decidir.',
    q20: 'Estar en el centro de atención me resulta cómodo.',
    q21: 'Un poco de desorden no me molesta.',
    q22: 'Me resulta fácil entusiasmar a otras personas con una idea.',
    q23: 'No me importa que otras personas tomen las decisiones.',
    q24: 'Me gusta ayudar a los demás a sacar adelante su trabajo.',
    q25: 'Me gusta ser quien fija los objetivos.',
    q26: 'Cumplo las normas aunque nadie lo compruebe.',
    q27: 'Disfruto de un buen debate.',
    q28: 'En las reuniones sociales hablo con muchas personas distintas.',
    q29: 'Me siento a gusto con las rutinas conocidas.',
    q30: 'Prefiero trabajar por mi cuenta.',
    q31: 'Me pongo un listón alto en la calidad de mi trabajo.',
    q32: 'Me esfuerzo mucho por conseguir resultados.',
  },
  styles: {
    D: {
      name: 'Dominancia',
      tagline: 'Franqueza, decisión y foco en los resultados.',
      description:
        'Tiendes a ir al grano y a hacer avanzar las cosas. Te gustan los retos, decides con rapidez y te resulta natural asumir la responsabilidad cuando una situación necesita a alguien que la lidere.',
      strengths: [
        'Tomar decisiones bajo presión',
        'Tomar la iniciativa',
        'Mantener el foco en el objetivo',
        'Afrontar los problemas de frente',
      ],
      watchOuts: [
        'Decidir antes de escuchar a todo el mundo',
        'Un ritmo que puede abrumar a los demás',
        'Una franqueza que puede sonar brusca',
      ],
    },
    I: {
      name: 'Influencia',
      tagline: 'Sociabilidad, entusiasmo y foco en las personas.',
      description:
        'Tiendes a conectar con facilidad y a aportar energía al grupo. Disfrutas compartiendo ideas, convenciendo y trabajando con otras personas, y buscas un ambiente positivo y animado.',
      strengths: [
        'Crear relaciones con rapidez',
        'Motivar e inspirar a los demás',
        'Comunicar ideas con entusiasmo',
        'Adaptarte a situaciones nuevas',
      ],
      watchOuts: [
        'Perder de vista los detalles',
        'Un optimismo que subestima los riesgos',
        'Empezar más cosas de las que terminas',
      ],
    },
    S: {
      name: 'Estabilidad',
      tagline: 'Calma, fiabilidad y foco en la cooperación.',
      description:
        'Tiendes a aportar calma y constancia. Valoras las buenas relaciones, escuchas con paciencia y te gusta apoyar a los demás; prefieres un ritmo estable y expectativas claras a los cambios constantes.',
      strengths: [
        'Ser alguien con quien se puede contar',
        'Escuchar con paciencia',
        'Crear un ambiente de cooperación',
        'Mantener un ritmo constante en el tiempo',
      ],
      watchOuts: [
        'Resistirte a los cambios repentinos',
        'Que te cueste decir que no',
        'Guardarte los desacuerdos',
      ],
    },
    C: {
      name: 'Conciencia',
      tagline: 'Cuidado, precisión y foco en la calidad.',
      description:
        'Tiendes a pensar las cosas a fondo y a cuidar los detalles. Valoras la precisión, sigues criterios claros y te gusta tener la información necesaria antes de actuar.',
      strengths: [
        'Analizar los problemas en profundidad',
        'Prestar atención al detalle',
        'Trabajar de forma sistemática',
        'Mantener un alto nivel de calidad',
      ],
      watchOuts: [
        'Un perfeccionismo que te frena',
        'Esperar a tener todos los datos para decidir',
        'Una exigencia excesiva contigo o con los demás',
      ],
    },
  },
  results: {
    balanced: {
      title: 'Un perfil equilibrado',
      text: 'Ningún estilo destaca claramente en tus respuestas: recurres a los cuatro según la situación. Esa flexibilidad ya es un punto fuerte.',
    },
    between: 'Entre {a} y {b}',
  },
  notice:
    'Mindmap es una herramienta de reflexión personal, no un test psicométrico validado. Los estilos describen tendencias, no capacidades ni tipos, y no deben usarse para procesos de selección ni diagnósticos. Afirmaciones adaptadas en parte del International Personality Item Pool (dominio público).',
};
