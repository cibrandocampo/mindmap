// Textos en español. Mismas claves, en el mismo orden, que gl.js y en.js.
export default {
  ui: {
    documentTitle: 'Mindmap — Test de personalidad DISC',
    appName: 'Mindmap',
    leaveTest: 'Perderás tus respuestas. ¿Quieres salir del test?',
    languageLabel: 'Idioma',
    languages: { gl: 'Galego', es: 'Español', en: 'English' },
    styleLabel: '{colour} · {name}',
    welcome: {
      title: '¿Cómo sueles actuar en el trabajo?',
      intro:
        'DISC describe cuatro estilos de comportamiento, cada uno con un color: rojo (Dominancia), amarillo (Influencia), verde (Estabilidad) y azul (Conciencia). Descubre cuáles destacan en ti, cómo eres en un día bueno y en uno malo, y cómo comunicarte con cada uno de los demás.',
      length:
        '25 situaciones de trabajo, unos 7 minutos. Elige lo que harías de forma natural, no lo que crees que deberías hacer. No hay respuestas buenas ni malas.',
      privacy: 'Tus respuestas nunca salen de esta página. No se guarda ni se envía nada.',
      start: 'Empezar',
    },
    question: {
      progress: '{n} / {total}',
      progressLabel: 'Situación {n} de {total}',
      back: 'Atrás',
    },
    result: {
      yourStyle: 'Tu estilo',
      scoresHeading: 'Tus puntuaciones',
      share: 'Compartir',
      copied: 'Enlace copiado',
      copyFailed:
        'No se ha podido copiar. Copia la dirección de la barra del navegador: funciona igual.',
      takeAgain: 'Repetir el test',
      chartTitle: 'Tu posición en el gráfico DISC',
      chartDesc:
        'Dominancia {D} %, Influencia {I} %, Estabilidad {S} %, Conciencia {C} %. Resultado: {result}.',
      axes: {
        task: 'Orientación a la tarea',
        people: 'Orientación a las personas',
        extraversion: 'Extroversión',
        introversion: 'Introversión',
      },
      goodDay: 'En un día bueno',
      badDay: 'En un día malo',
      communicateHeading: 'Cómo comunicarte con…',
      pairCommunicate: 'Qué funciona',
      pairBadDay: 'Su día malo, contigo',
      pairClash: 'Dónde chocáis',
      pairComplement: 'Qué os aportáis',
      fourColours: 'Los cuatro colores',
      howComputed: '¿Cómo se calcula?',
      howIntro:
        'Cada porcentaje indica qué parte de tus 25 respuestas fue de ese estilo; entre los cuatro suman 100. El gráfico no te sitúa por el más alto: combina los cuatro. En horizontal compara rojo + amarillo (extroversión) con verde + azul (introversión); en vertical, rojo + azul (tarea) con amarillo + verde (personas).',
      howCentre: 'Si el punto cae dentro del círculo central, el perfil es equilibrado.',
      howPace: 'Horizontal: ({D} + {I}) − ({S} + {C}) = {value}\u00a0→ {side}',
      howFocus: 'Vertical: ({D} + {C}) − ({I} + {S}) = {value}\u00a0→ {side}',
      howResult: 'Resultado: {result}',
      onAxis: 'sobre el eje',
    },
  },
  questions: {
    q01: {
      situation: 'Un proyecto se retrasa y el equipo no sabe cómo resolverlo. ¿Qué haces?',
      D: 'Marco un plan y reparto las tareas',
      I: 'Contagio ánimo para que el equipo se implique',
      S: 'Mantengo la calma y apoyo a quien lo necesita',
      C: 'Analizo las causas del retraso',
    },
    q02: {
      situation: 'En una reunión, alguien cuestiona una propuesta tuya. ¿Cómo reaccionas?',
      D: 'Defiendo mi postura con firmeza',
      I: 'Intento ganarme su apoyo con entusiasmo',
      S: 'Escucho con calma antes de responder',
      C: 'Compruebo si los datos respaldan mi propuesta',
    },
    q03: {
      situation:
        'Las prioridades del equipo cambian de forma inesperada. ¿Qué es lo primero que haces?',
      D: 'Decido qué se deja y qué se pone en marcha',
      I: 'Hablo con la gente para que se sume al cambio',
      S: 'Procuro que el cambio sea gradual',
      C: 'Estudio qué consecuencias tiene el cambio',
    },
    q04: {
      situation: 'Alguien del equipo tiene dificultades con una tarea y te pide ayuda. ¿Qué haces?',
      D: 'Le propongo una solución directa',
      I: 'Le doy ánimos para que recupere la confianza',
      S: 'Le dedico tiempo y escucho lo que le preocupa',
      C: 'Reviso la tarea a fondo para encontrar el fallo',
    },
    q05: {
      situation: 'Tienes varias tareas importantes y poco tiempo. ¿Cómo te organizas?',
      D: 'Empiezo por lo que da resultados más rápido',
      I: 'Implico a otras personas para avanzar con más energía',
      S: 'Avanzo a un ritmo constante, tarea a tarea',
      C: 'Ordeno las tareas según sus requisitos y plazos',
    },
    q06: {
      situation: 'En una reunión, nadie toma la iniciativa. ¿Qué haces?',
      D: 'Tomo el mando y propongo una dirección',
      I: 'Lanzo ideas para animar la conversación',
      S: 'Invito a hablar a quien todavía no ha intervenido',
      C: 'Hago preguntas concretas para aclarar el objetivo',
    },
    q07: {
      situation: 'Recibes críticas sobre un trabajo tuyo. ¿Qué es lo primero que haces?',
      D: 'Cambio cuanto antes lo que no funciona',
      I: 'Las comento abiertamente y con optimismo',
      S: 'Me tomo un tiempo para asimilarlas',
      C: 'Pido ejemplos concretos de lo que falla',
    },
    q08: {
      situation:
        'El equipo debe tomar una decisión y las opiniones están muy divididas. ¿Qué haces?',
      D: 'Impulso una opción para cerrar el debate',
      I: 'Intento entusiasmar al equipo con una opción',
      S: 'Busco un acuerdo que todo el mundo acepte',
      C: 'Comparo las opciones con criterios objetivos',
    },
    q09: {
      situation: 'Te asignan una tarea en la que tienes poca experiencia. ¿Cómo empiezas?',
      D: 'Me lanzo y aprendo sobre la marcha',
      I: 'Busco ideas hablando con otras personas',
      S: 'Avanzo paso a paso, sin precipitarme',
      C: 'Investigo a fondo cómo se hace bien',
    },
    q10: {
      situation: 'Una reunión se desvía del tema. ¿Qué haces?',
      D: 'Interrumpo para volver al objetivo',
      I: 'Aprovecho las nuevas ideas que surgen',
      S: 'Espero a que haya una pausa para retomar el tema',
      C: 'Resumo los puntos que quedan por resolver',
    },
    q11: {
      situation: 'Alguien no cumple un compromiso que afecta a tu trabajo. ¿Qué haces?',
      D: 'Le digo sin rodeos que lo resuelva',
      I: 'Intento que recupere la motivación',
      S: 'Le doy margen para que se explique',
      C: 'Reviso qué se había acordado exactamente',
    },
    q12: {
      situation: 'Presentas una propuesta a personas que no conocen tu trabajo. ¿Cómo lo haces?',
      D: 'Voy al grano y me centro en los resultados',
      I: 'Cuento la idea con entusiasmo y ejemplos',
      S: 'Explico con calma cómo ayudará a cada persona',
      C: 'Expongo los datos que respaldan la propuesta',
    },
    q13: {
      situation: 'Llega una herramienta nueva que cambia la forma de trabajar. ¿Qué haces?',
      D: 'La pruebo enseguida para sacarle partido',
      I: 'Animo a otras personas a descubrirla conmigo',
      S: 'Me adapto poco a poco, con tiempo',
      C: 'Estudio sus ventajas y sus límites antes de usarla',
    },
    q14: {
      situation: 'Alguien se queja con enfado del trabajo de tu equipo. ¿Qué haces?',
      D: 'Propongo una solución de inmediato',
      I: 'Intento recuperar su confianza con simpatía',
      S: 'Escucho con paciencia hasta que se calme',
      C: 'Compruebo qué ha ocurrido antes de contestar',
    },
    q15: {
      situation: 'Alguien propone una idea arriesgada que podría salir muy bien. ¿Cómo reaccionas?',
      D: 'Impulso la idea si el beneficio lo merece',
      I: 'Me ilusiono y animo al equipo a intentarlo',
      S: 'Prefiero una opción más segura y conocida',
      C: 'Pido que se analicen los riesgos',
    },
    q16: {
      situation:
        'Te incorporas a un equipo en el que la gente apenas se conoce. ¿Qué haces al principio?',
      D: 'Propongo objetivos para empezar a avanzar',
      I: 'Inicio conversaciones con todo el mundo',
      S: 'Voy creando confianza poco a poco',
      C: 'Observo cómo se organiza el equipo',
    },
    q17: {
      situation: 'Una tarea se hace de una forma poco eficiente. ¿Qué haces?',
      D: 'Cambio el proceso cuanto antes',
      I: 'Convenzo al equipo de que hay una forma mejor',
      S: 'Sugiero cambios pequeños y fáciles de asumir',
      C: 'Analizo dónde se pierde el tiempo',
    },
    q18: {
      situation: 'Dos personas del equipo tienen un desacuerdo que afecta al ambiente. ¿Qué haces?',
      D: 'Abordo el conflicto de frente',
      I: 'Rebajo la tensión con cercanía y buen humor',
      S: 'Procuro que las dos partes se escuchen',
      C: 'Separo los hechos de las opiniones',
    },
    q19: {
      situation:
        'Coordinas un proyecto con varias personas y fechas de entrega. ¿En qué te centras?',
      D: 'En alcanzar los objetivos cuanto antes',
      I: 'En mantener la motivación del equipo',
      S: 'En que el equipo trabaje con estabilidad y apoyo',
      C: 'En definir el plan y los criterios de calidad',
    },
    q20: {
      situation: 'Alguien te entrega un trabajo terminado con algunos errores. ¿Qué haces?',
      D: 'Digo claramente qué hay que corregir',
      I: 'Destaco lo bueno y animo a mejorarlo',
      S: 'Le ayudo a revisarlo con paciencia',
      C: 'Señalo cada error y explico por qué lo es',
    },
    q21: {
      situation: 'El equipo consigue un gran resultado tras semanas de esfuerzo. ¿Qué haces?',
      D: 'Me centro en el siguiente objetivo',
      I: 'Organizo una celebración con todo el equipo',
      S: 'Agradezco en privado el apoyo de cada persona',
      C: 'Reviso qué ha funcionado y qué no',
    },
    q22: {
      situation:
        'Te ofrecen una responsabilidad con más autonomía para decidir. ¿Qué te importa más?',
      D: 'Tener libertad para decidir',
      I: 'Poder ilusionar a otras personas con mis ideas',
      S: 'Contar con un entorno estable y con apoyo',
      C: 'Conocer bien el alcance y los criterios',
    },
    q23: {
      situation: 'Explicas un procedimiento a alguien que lo hará por primera vez. ¿Cómo lo haces?',
      D: 'Le explico lo esencial para que empiece ya',
      I: 'Se lo cuento de forma amena, con anécdotas',
      S: 'Voy paso a paso, al ritmo de esa persona',
      C: 'Le doy instrucciones detalladas y precisas',
    },
    q24: {
      situation:
        'Te unes a un equipo que ya tiene sus propias costumbres. ¿Qué haces al principio?',
      D: 'Busco qué puedo mejorar desde el primer día',
      I: 'Participo con ganas en las actividades del grupo',
      S: 'Me adapto a sus costumbres poco a poco',
      C: 'Aprendo las normas y los procesos de trabajo',
    },
    q25: {
      situation:
        'Termina un proyecto y el equipo quiere mejorar para el próximo. ¿En qué te centras?',
      D: 'En cómo lograr mejores resultados',
      I: 'En reunir ideas que ilusionen al equipo',
      S: 'En cómo se ha sentido el equipo',
      C: 'En los errores que podemos evitar',
    },
  },
  styles: {
    D: {
      colour: 'Rojo',
      name: 'Dominancia',
      tagline: 'Franqueza, decisión y foco en los resultados.',
      description:
        'Tiendes a ir al grano y a hacer avanzar las cosas. Te gustan los retos, decides con rapidez y te resulta natural asumir la responsabilidad cuando una situación necesita a alguien que la lidere.',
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
    'Mindmap es una herramienta de reflexión personal, no un test psicométrico validado. Los estilos describen tendencias, no capacidades ni tipos, y no deben usarse para procesos de selección ni diagnósticos.',
};
