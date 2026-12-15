// Textos en español. Mismas claves, en el mismo orden, que gl.js y en.js.
export default {
  ui: {
    documentTitle: 'Mindmap — Test de personalidad DISC',
    appName: 'Mindmap',
    languageLabel: 'Idioma',
    languages: { gl: 'Galego', es: 'Español', en: 'English' },
    styleLabel: '{colour} · {name}',
    welcome: {
      title: '¿Cómo sueles actuar?',
      intro:
        'DISC describe cuatro estilos de comportamiento, cada uno con un color: rojo (Dominancia), amarillo (Influencia), verde (Estabilidad) y azul (Conciencia). Descubre cuáles destacan en ti, cómo eres en un día bueno y en uno malo, y cómo comunicarte con cada uno de los demás.',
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
      goodDay: 'En un día bueno',
      badDay: 'En un día malo',
      communicateHeading: 'Cómo comunicarte con los demás',
      communicateShared: 'Cómo comunicarte con esta persona',
      yourColour: 'Tu color',
      pickColour: 'Elige tu color para ver cómo os comunicáis, o haz el test para descubrirlo.',
      withColour: 'Con {label}',
      pairCommunicate: 'Cómo comunicarte',
      pairBadDay: 'Su día malo, contigo',
      pairClash: 'Dónde chocáis',
      pairComplement: 'Qué os aportáis',
      fourColours: 'Los cuatro colores',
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
      colour: 'Rojo',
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
      goodDay: [
        'Decides con rapidez y pones las cosas en marcha.',
        'Tomas el mando cuando el grupo necesita una dirección.',
        'Afrontas los problemas de frente y mantienes el foco en el objetivo.',
      ],
      badDay: [
        'Presionas para ir rápido y dejas de escuchar.',
        'Tu franqueza suena brusca o impaciente.',
        'Decides por los demás sin preguntarles.',
      ],
    },
    I: {
      colour: 'Amarillo',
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
      goodDay: [
        'Contagias energía y sumas a la gente.',
        'Compartes ideas con entusiasmo y conectas con facilidad.',
        'Ves el lado bueno y levantas el ánimo.',
      ],
      badDay: [
        'Hablas más de lo que escuchas.',
        'Saltas de una idea a otra y dejas cosas a medias.',
        'Pasas por alto los detalles y prometes más de lo que puedes cumplir.',
      ],
    },
    S: {
      colour: 'Verde',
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
      goodDay: [
        'Escuchas con paciencia y la gente se siente escuchada.',
        'Eres alguien con quien se puede contar, día tras día.',
        'Mantienes al grupo tranquilo y trabajando en equipo.',
      ],
      badDay: [
        'Te cuestan los cambios, sobre todo los repentinos.',
        'Dices que sí cuando quieres decir que no.',
        'Te guardas el desacuerdo hasta que se acumula.',
      ],
    },
    C: {
      colour: 'Azul',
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
      goodDay: [
        'Piensas las cosas a fondo y cuidas los detalles.',
        'Aportas orden, método y criterios claros.',
        'Detectas los problemas que a otras personas se les escapan.',
      ],
      badDay: [
        'Te bloqueas esperando más información antes de decidir.',
        'Tu ojo para los fallos se convierte en crítica hacia ti o hacia los demás.',
        'Te retiras y te quedas en silencio cuando las cosas se complican.',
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
  pairs: {
    D: {
      D: {
        communicate: [
          'Habla tan claro como sueles: di lo que quieres en una frase.',
          'Acordad quién decide qué antes de empezar.',
          'Elige tus batallas: no hace falta ganar cada punto.',
        ],
        theirBadDay:
          'Se vuelve cortante e intenta imponer su visión, igual que podrías hacer tú. No subas el tono: recuerda el objetivo común y propón una decisión.',
        clash:
          'Dos personas que quieren liderar: podéis acabar compitiendo por el control en lugar de avanzar.',
        complement:
          'En equipo avanzáis rápido y conseguís resultados; repartid el terreno para que cada cual lidere algo.',
      },
      I: {
        communicate: [
          'Deja espacio a sus ideas antes de decidir.',
          'Muestra algo de calidez: un reconocimiento llega lejos.',
          'Convierte su entusiasmo en un siguiente paso concreto.',
        ],
        theirBadDay:
          'Habla mucho, se dispersa y se pone a la defensiva si siente que no se le escucha. Escucha un minuto y luego lleva la conversación hacia una sola decisión.',
        clash:
          'Tu prisa por los resultados choca con su necesidad de hablar las cosas y de mantener el buen ambiente.',
        complement:
          'Tú marcas el rumbo y esa persona suma a la gente: tus objetivos encuentran apoyo.',
      },
      S: {
        communicate: [
          'Baja el ritmo y explica el porqué, no solo el qué.',
          'Dale tiempo antes de pedirle una respuesta.',
          'Anuncia los cambios con antelación y di qué se mantiene.',
        ],
        theirBadDay:
          'Se queda en silencio, dice que sí por fuera y se resiste por dentro. Pregúntale de forma directa y tranquila qué le preocupa, y espera la respuesta.',
        clash:
          'Tu ritmo y tu franqueza pueden sentirse como presión; su prudencia puede parecerte lentitud.',
        complement:
          'Tú abres camino y esa persona hace que dure: decisiones que el equipo sigue de verdad.',
      },
      C: {
        communicate: [
          'Trae datos, no solo convicción.',
          'Concreta: fechas, cifras, criterios.',
          'Toma sus preguntas como cuidado, no como resistencia.',
        ],
        theirBadDay:
          'Le saca fallos a todo o se retira. No le metas prisa: acordad qué información falta y cuándo estará lista.',
        clash: 'Tú quieres decidir ya; esa persona quiere estar segura antes.',
        complement:
          'Tú aportas decisión y esa persona, rigor: elecciones rápidas que se sostienen.',
      },
    },
    I: {
      D: {
        communicate: [
          'Empieza por la conclusión y luego la historia.',
          'Ve al grano: una idea, una propuesta.',
          'Llega con opciones y una petición clara.',
        ],
        theirBadDay: 'Se impacienta y te corta. No es personal: ve al grano y di qué necesitas.',
        clash: 'Tus historias y su prisa: esa persona oye rodeos y tú oyes frialdad.',
        complement: 'Tu energía y su empuje: ideas que se convierten en resultados.',
      },
      I: {
        communicate: [
          'Disfrutad de la energía y luego apuntad lo que acordáis.',
          'Haced turnos: escuchar también conquista.',
          'Elegid una idea y llevadla hasta el final en equipo.',
        ],
        theirBadDay:
          'Se dispersa, dramatiza o le duele quedarse fuera. Reconoce cómo se siente y ayuda a concretar un siguiente paso.',
        clash: 'Muchas ideas y poco seguimiento: podéis dejar cosas a medias.',
        complement: 'Os contagiáis energía: ideal para arrancar proyectos y atraer a gente.',
      },
      S: {
        communicate: [
          'Baja un poco el volumen y el ritmo.',
          'Pregunta y escucha: su opinión llega si le dejas espacio.',
          'Haz seguimiento: cumple lo que prometes.',
        ],
        theirBadDay:
          'Se retira y dice que sí sin pensarlo de verdad. Busca un momento tranquilo y pregúntale a solas cómo lo ve.',
        clash:
          'Tus ganas de novedad y su necesidad de estabilidad: tú cambias los planes y esa persona necesita ver que se mantienen.',
        complement:
          'Tú pones el entusiasmo y esa persona la constancia: planes que ilusionan y además duran.',
      },
      C: {
        communicate: [
          'Apoya tus ideas con datos y ejemplos.',
          'Ponlo por escrito: quiere revisarlo con calma.',
          'Respeta su tiempo para pensar antes de responder.',
        ],
        theirBadDay:
          'Se distancia, critica y desmonta tus ideas. No te lo tomes como algo personal: pregunta qué punto concreto le preocupa y trabaja sobre eso.',
        clash: 'Tu espontaneidad y su prudencia: esa persona ve improvisación; tú, un freno.',
        complement: 'Tú pones la chispa y esa persona el método: ideas bien ejecutadas.',
      },
    },
    S: {
      D: {
        communicate: [
          'Di lo que piensas con claridad, aunque incomode.',
          'Ve al grano: valora la brevedad.',
          'Si no estás de acuerdo, dilo en el momento, no después.',
        ],
        theirBadDay:
          'Exige, corta y te presiona para decidir rápido. Respira, no te lo tomes como un ataque y di con calma qué puedes hacer y cuándo.',
        clash: 'Su rapidez y su franqueza pueden abrumarte; tu calma puede parecerle lentitud.',
        complement:
          'Esa persona aporta decisión y tú, cohesión: las cosas avanzan sin romper el equipo.',
      },
      I: {
        communicate: [
          'Súmate a su entusiasmo y luego pide el plan concreto.',
          'Cuéntale cómo te sientes: valora la franqueza.',
          'Acordad los siguientes pasos y quién hace qué.',
        ],
        theirBadDay:
          'Habla mucho, salta de una cosa a otra o promete de más. Pregunta cuál es la prioridad para centrar la conversación.',
        clash: 'Sus cambios constantes y tu necesidad de un plan estable.',
        complement:
          'Esa persona pone la energía y tú la constancia: un ambiente animado y estable.',
      },
      S: {
        communicate: [
          'Di lo que piensas de verdad: armonía no es lo mismo que acuerdo.',
          'Poned plazos, aunque sean flexibles.',
          'Animaos a probar algo nuevo.',
        ],
        theirBadDay:
          'Se cierra y evita el conflicto, igual que podrías hacer tú. Da el primer paso: nombra el problema con amabilidad y propón un pequeño cambio.',
        clash:
          'Ninguna de las dos partes busca el conflicto, así que los problemas pueden acumularse sin hablarse.',
        complement: 'Confianza, paciencia y lealtad: un equipo tranquilo y fiable.',
      },
      C: {
        communicate: [
          'Prepárate: llega con la información que te va a pedir.',
          'Concreta: valora la exactitud.',
          'Acordad los pasos y respetadlos.',
        ],
        theirBadDay:
          'Critica, se distancia y señala cada error. Pregunta qué nivel espera y acordadlo con calma.',
        clash:
          'Tú cuidas la relación y esa persona la calidad: puede que sientas que te juzga, y que piense que evitas los puntos difíciles.',
        complement: 'Paciencia y rigor: trabajo cuidado y bien hecho en buen ambiente.',
      },
    },
    C: {
      D: {
        communicate: [
          'Dale primero la conclusión, y los detalles solo si los pide.',
          'Sé breve: una página, no diez.',
          'Acepta decidir con el 80 % de la información.',
        ],
        theirBadDay:
          'Se impacienta y quiere una respuesta ya. Dale hoy tu mejor respuesta y di qué confirmarás después.',
        clash: 'Tu necesidad de certeza y su urgencia por decidir.',
        complement: 'Esa persona empuja a actuar y tú te aseguras de que sea lo correcto.',
      },
      I: {
        communicate: [
          'Pon más calidez: empieza por la persona y luego los datos.',
          'No tumbes sus ideas: propón cómo mejorarlas.',
          'Que sea breve y visual.',
        ],
        theirBadDay:
          'Se dispersa, dramatiza o le duelen las críticas. Reconoce primero lo bueno y luego plantea el punto que más importa.',
        clash: 'Su improvisación y tu método: tú ves caos y esa persona ve frialdad.',
        complement: 'Esa persona aporta entusiasmo y contactos; tú, orden y calidad.',
      },
      S: {
        communicate: [
          'Interésate por cómo está, no solo por la tarea.',
          'Explica los cambios paso a paso.',
          'Pide su opinión: no siempre la da si no se la piden.',
        ],
        theirBadDay:
          'Se queda en silencio y acepta sin convencimiento. Pregúntale en privado y dale tiempo para responder.',
        clash:
          'Pocos choques, porque el ritmo es tranquilo en las dos partes. El riesgo es que nadie saque los temas incómodos.',
        complement: 'Método y paciencia: trabajo fiable y constante en el tiempo.',
      },
      C: {
        communicate: [
          'Acordad los criterios antes de revisar los detalles.',
          'Poned un límite: basta de análisis, toca decidir.',
          'Reconoced el buen trabajo, no solo los errores.',
        ],
        theirBadDay:
          'Critica y se cierra, igual que podrías hacer tú. Lleva la conversación de vuelta a los hechos y a una fecha límite.',
        clash: 'Análisis sin fin: dos perfeccionistas pueden bloquearse.',
        complement: 'Rigor y precisión: resultados muy sólidos.',
      },
    },
  },
  notice:
    'Mindmap es una herramienta de reflexión personal, no un test psicométrico validado. Los estilos describen tendencias, no capacidades ni tipos, y no deben usarse para procesos de selección ni diagnósticos. Afirmaciones adaptadas en parte del International Personality Item Pool (dominio público).',
};
