// Textos en galego. As mesmas claves, na mesma orde, ca es.js e en.js.
export default {
  ui: {
    documentTitle: 'Mindmap — Test de personalidade DISC',
    appName: 'Mindmap',
    leaveTest: 'Perderás as túas respostas. Queres saír do test?',
    languageLabel: 'Idioma',
    languages: { gl: 'Galego', es: 'Español', en: 'English' },
    styleLabel: '{colour} · {name}',
    welcome: {
      title: 'Como adoitas actuar no traballo?',
      intro:
        'DISC describe catro estilos de comportamento, cada un cunha cor: vermello (Dominancia), amarelo (Influencia), verde (Estabilidade) e azul (Conciencia). Descobre cales destacan en ti, como es nun día bo e nun malo, e como comunicarte con cada un dos demais.',
      length:
        '25 situacións de traballo, uns 7 minutos. Elixe o que farías de forma natural, non o que cres que deberías facer. Non hai respostas boas nin malas.',
      privacy: 'As túas respostas nunca saen desta páxina. Non se garda nin se envía nada.',
      start: 'Comezar',
    },
    question: {
      progress: '{n} / {total}',
      progressLabel: 'Situación {n} de {total}',
      back: 'Atrás',
    },
    result: {
      yourStyle: 'O teu estilo',
      scoresHeading: 'As túas puntuacións',
      share: 'Compartir',
      copied: 'Ligazón copiada',
      copyFailed: 'Non se puido copiar. Copia o enderezo da barra do navegador: funciona igual.',
      takeAgain: 'Repetir o test',
      chartTitle: 'A túa posición no gráfico DISC',
      chartDesc:
        'Dominancia {D} %, Influencia {I} %, Estabilidade {S} %, Conciencia {C} %. Resultado: {result}.',
      axes: {
        task: 'Orientación á tarefa',
        people: 'Orientación ás persoas',
        extraversion: 'Extroversión',
        introversion: 'Introversión',
      },
      goodDay: 'Nun día bo',
      badDay: 'Nun día malo',
      communicateHeading: 'Como comunicarte con…',
      pairCommunicate: 'Que funciona',
      pairBadDay: 'O seu día malo, contigo',
      pairClash: 'Onde chocades',
      pairComplement: 'Que vos achegades',
      fourColours: 'As catro cores',
      howComputed: 'Como se calcula?',
      howIntro:
        'Cada porcentaxe indica que parte das túas 25 respostas foi dese estilo; entre os catro suman 100. O gráfico non te sitúa polo máis alto: combina os catro. En horizontal compara vermello + amarelo (extroversión) con verde + azul (introversión); en vertical, vermello + azul (tarefa) con amarelo + verde (persoas).',
      howCentre: 'Se o punto cae dentro do círculo central, o perfil é equilibrado.',
      howPace: 'Horizontal: ({D} + {I}) − ({S} + {C}) = {value}\u00a0→ {side}',
      howFocus: 'Vertical: ({D} + {C}) − ({I} + {S}) = {value}\u00a0→ {side}',
      howResult: 'Resultado: {result}',
      onAxis: 'sobre o eixe',
    },
  },
  questions: {
    q01: {
      situation: 'Un proxecto atrásase e o equipo non sabe como resolvelo. Que fas?',
      D: 'Marco un plan e reparto as tarefas',
      I: 'Contaxio ánimo para que o equipo se implique',
      S: 'Manteño a calma e apoio a quen o necesita',
      C: 'Analizo as causas do atraso',
    },
    q02: {
      situation: 'Nunha reunión, alguén cuestiona unha proposta túa. Como reaccionas?',
      D: 'Defendo a miña postura con firmeza',
      I: 'Intento gañar o seu apoio con entusiasmo',
      S: 'Escoito con calma antes de responder',
      C: 'Comprobo se os datos apoian a miña proposta',
    },
    q03: {
      situation: 'As prioridades do equipo cambian de forma inesperada. Que é o primeiro que fas?',
      D: 'Decido o que se deixa e o que se pon en marcha',
      I: 'Falo coa xente para que se sume ao cambio',
      S: 'Procuro que o cambio sexa gradual',
      C: 'Estudo que consecuencias ten o cambio',
    },
    q04: {
      situation: 'Alguén do equipo ten dificultades cunha tarefa e pídeche axuda. Que fas?',
      D: 'Propóñolle unha solución directa',
      I: 'Doulle ánimos para que recupere a confianza',
      S: 'Dedícolle tempo e escoito o que lle preocupa',
      C: 'Reviso a tarefa a fondo para atopar o fallo',
    },
    q05: {
      situation: 'Tes varias tarefas importantes e pouco tempo. Como te organizas?',
      D: 'Empezo polo que dá resultados máis rápido',
      I: 'Implico outras persoas para avanzar con máis enerxía',
      S: 'Avanzo a un ritmo constante, tarefa a tarefa',
      C: 'Ordeno as tarefas segundo os seus requisitos e prazos',
    },
    q06: {
      situation: 'Nunha reunión, ninguén toma a iniciativa. Que fas?',
      D: 'Tomo o mando e propoño unha dirección',
      I: 'Lanzo ideas para animar a conversa',
      S: 'Convido a falar a quen aínda non interveu',
      C: 'Fago preguntas concretas para aclarar o obxectivo',
    },
    q07: {
      situation: 'Recibes críticas sobre un traballo teu. Que é o primeiro que fas?',
      D: 'Cambio canto antes o que non funciona',
      I: 'Coméntoas abertamente e con optimismo',
      S: 'Tomo un tempo para asimilalas',
      C: 'Pido exemplos concretos do que falla',
    },
    q08: {
      situation: 'O equipo debe tomar unha decisión e as opinións están moi divididas. Que fas?',
      D: 'Impulso unha opción para pechar o debate',
      I: 'Intento entusiasmar o equipo cunha opción',
      S: 'Busco un acordo que todo o mundo acepte',
      C: 'Comparo as opcións con criterios obxectivos',
    },
    q09: {
      situation: 'Asígnanche unha tarefa na que tes pouca experiencia. Como empezas?',
      D: 'Lánzome e aprendo sobre a marcha',
      I: 'Busco ideas falando con outras persoas',
      S: 'Avanzo paso a paso, sen precipitarme',
      C: 'Investigo a fondo como se fai ben',
    },
    q10: {
      situation: 'Unha reunión desvíase do tema. Que fas?',
      D: 'Interrompo para volver ao obxectivo',
      I: 'Aproveito as novas ideas que xorden',
      S: 'Espero a que haxa unha pausa para retomar o tema',
      C: 'Resumo os puntos que quedan por resolver',
    },
    q11: {
      situation: 'Alguén non cumpre un compromiso que afecta ao teu traballo. Que fas?',
      D: 'Dígolle sen rodeos que o resolva',
      I: 'Intento que recupere a motivación',
      S: 'Doulle marxe para que se explique',
      C: 'Reviso o que se acordara exactamente',
    },
    q12: {
      situation: 'Presentas unha proposta a persoas que non coñecen o teu traballo. Como o fas?',
      D: 'Vou ao gran e céntrome nos resultados',
      I: 'Conto a idea con entusiasmo e exemplos',
      S: 'Explico con calma como axudará a cada persoa',
      C: 'Expoño os datos que apoian a proposta',
    },
    q13: {
      situation: 'Chega unha ferramenta nova que cambia a forma de traballar. Que fas?',
      D: 'Próboa de contado para sacarlle partido',
      I: 'Animo outras persoas a descubrila comigo',
      S: 'Adáptome pouco a pouco, con tempo',
      C: 'Estudo as súas vantaxes e os seus límites antes de usala',
    },
    q14: {
      situation: 'Alguén se queixa con enfado do traballo do teu equipo. Que fas?',
      D: 'Propoño unha solución de inmediato',
      I: 'Intento recuperar a súa confianza con simpatía',
      S: 'Escoito con paciencia ata que se calme',
      C: 'Comprobo o que ocorreu antes de contestar',
    },
    q15: {
      situation: 'Alguén propón unha idea arriscada que podería saír moi ben. Como reaccionas?',
      D: 'Impulso a idea se o beneficio o merece',
      I: 'Ilusiónome e animo o equipo a intentalo',
      S: 'Prefiro unha opción máis segura e coñecida',
      C: 'Pido que se analicen os riscos',
    },
    q16: {
      situation:
        'Incorpóraste a un equipo no que a xente case non se coñece. Que fas ao principio?',
      D: 'Propoño obxectivos para empezar a avanzar',
      I: 'Inicio conversas con todo o mundo',
      S: 'Vou creando confianza pouco a pouco',
      C: 'Observo como se organiza o equipo',
    },
    q17: {
      situation: 'Unha tarefa faise dunha forma pouco eficiente. Que fas?',
      D: 'Cambio o proceso canto antes',
      I: 'Convenzo o equipo de que hai unha forma mellor',
      S: 'Suxiro cambios pequenos e doados de asumir',
      C: 'Analizo onde se perde o tempo',
    },
    q18: {
      situation: 'Dúas persoas do equipo teñen un desacordo que afecta ao ambiente. Que fas?',
      D: 'Abordo o conflito de fronte',
      I: 'Rebaixo a tensión con proximidade e bo humor',
      S: 'Procuro que as dúas partes se escoiten',
      C: 'Separo os feitos das opinións',
    },
    q19: {
      situation: 'Coordinas un proxecto con varias persoas e datas de entrega. En que te centras?',
      D: 'En acadar os obxectivos canto antes',
      I: 'En manter a motivación do equipo',
      S: 'En que o equipo traballe con estabilidade e apoio',
      C: 'En definir o plan e os criterios de calidade',
    },
    q20: {
      situation: 'Alguén che entrega un traballo terminado con algúns erros. Que fas?',
      D: 'Digo claramente o que hai que corrixir',
      I: 'Destaco o bo e animo a melloralo',
      S: 'Axúdolle a revisalo con paciencia',
      C: 'Sinalo cada erro e explico por que o é',
    },
    q21: {
      situation: 'O equipo consegue un gran resultado tras semanas de esforzo. Que fas?',
      D: 'Céntrome no seguinte obxectivo',
      I: 'Organizo unha celebración con todo o equipo',
      S: 'Agradezo en privado o apoio de cada persoa',
      C: 'Reviso o que funcionou e o que non',
    },
    q22: {
      situation:
        'Ofrécenche unha responsabilidade con máis autonomía para decidir. Que che importa máis?',
      D: 'Ter liberdade para decidir',
      I: 'Poder ilusionar outras persoas coas miñas ideas',
      S: 'Contar cun contorno estable e con apoio',
      C: 'Coñecer ben o alcance e os criterios',
    },
    q23: {
      situation: 'Explicas un procedemento a alguén que o fará por primeira vez. Como o fas?',
      D: 'Explícolle o esencial para que empece xa',
      I: 'Cóntollo de forma amena, con anécdotas',
      S: 'Vou paso a paso, ao ritmo desa persoa',
      C: 'Doulle instrucións detalladas e precisas',
    },
    q24: {
      situation: 'Úneste a un equipo que xa ten os seus propios costumes. Que fas ao principio?',
      D: 'Busco o que podo mellorar desde o primeiro día',
      I: 'Participo con ganas nas actividades do grupo',
      S: 'Adáptome aos seus costumes pouco a pouco',
      C: 'Aprendo as normas e os procesos de traballo',
    },
    q25: {
      situation: 'Termina un proxecto e o equipo quere mellorar para o próximo. En que te centras?',
      D: 'En como lograr mellores resultados',
      I: 'En reunir ideas que ilusionen o equipo',
      S: 'En como se sentiu o equipo',
      C: 'Nos erros que podemos evitar',
    },
  },
  styles: {
    D: {
      colour: 'Vermello',
      name: 'Dominancia',
      tagline: 'Franqueza, decisión e foco nos resultados.',
      description:
        'Tendes a ir ao gran e a facer avanzar as cousas. Gústanche os retos, decides con rapidez e resúltache natural asumir a responsabilidade cando unha situación precisa de alguén que a lidere.',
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
    'Mindmap é unha ferramenta de reflexión persoal, non un test psicométrico validado. Os estilos describen tendencias, non capacidades nin tipos, e non se deben usar en procesos de selección nin diagnósticos.',
};
