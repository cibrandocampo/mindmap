# Mindmap — 25 work situations instead of 32 statements

> **Implemented** (2026-12-17) on `feat/work-situations`, tasks T016–T020. Deviations, asked for by the maintainer on
> seeing it: the balanced radius is 15 points, not 30; the split bar sits above the chart, sorted from
> highest to lowest, and shows the percentages, with the list under the chart; the chart is at most 26rem wide,
> with rounded corners, and each quadrant is as strong as its style's share.

## Context

The first version asks 32 first-person statements on a 1–5 agreement scale. That scale was chosen over
the maintainer's reference, a test of situations with four answers, partly because the reference had
been described wrongly as "groups of adjectives". The maintainer wants the original idea: a concrete
situation with four answers of its own, one per style, of which you choose one.

They supplied a 32-situation draft. It was cut to 25 (no near-duplicates, shorter answers, styles kept
further apart) and **they approved the Spanish text**, reproduced in the appendix.

## Decisions confirmed with the user

| Topic | Decision | Why |
|-------|----------|-----|
| Format | 25 situations, four answers each (one per style), choose one | More natural than a scale; nobody can agree with everything |
| Text | The Spanish in the appendix is approved; Galician and English are translated from it | Written to fit the DISC styles, with care for syntax |
| Order of the answers | Shuffled per situation, fixed in the bank (the appendix order) | The colour cannot be guessed from the position |
| Setting | Work; the welcome says so in its title and text | The 25 situations happen at work |
| "Between two styles" | Removed, with its texts | With 25 answers the point cannot fall exactly on an axis |
| Chart scale | The point uses the whole chart; the balanced circle is drawn twice as large | Percentages now add up to 100, so on the old scale it would stay in the inner half |
| Scores | One bar split into the four colours replaces the four separate bars | The percentages now share out 100, so one bar shows the split at a glance; asked on approving the plan |

Decided while planning, as sensible defaults:

- **The balanced rule keeps its 30 points.** In a simulation of 40,000 invented people, 19 % come out
  balanced, against 25 % with today's test. Only the drawing scale changes.
- **The link format stays** `#r=D-I-S-C`, so links already shared still open.
- **Answers keep a number, 1–4**, matching the keys that choose them. Not letters: "C" and "D" would
  read as styles.
- **The IPIP credit goes** from the notice and the README: none of its statements remain.

## Design

### Bank and texts

- `site/js/questions.js`: `QUESTIONS` is 25 items `{ id, order }`; `order` is the four styles as shown,
  for example `['C', 'D', 'S', 'I']`. `style` and `reversed` go.
- `site/i18n/*.js`: `questions.q01 = { situation, D, I, S, C }`. Answers are keyed by style, so a
  translation cannot shift the scoring. `scale` goes.

### Scoring

```
answers { q01: 'D', … } ─► count per style ─► × 4 = percentages (add up to 100) ─► result
                                                        │
                                                        └─► #r=D-I-S-C
```

- An answer is a style. `styleScores` and `toPercentages` become one function from answers to
  percentages; a missing or unknown answer throws.
- 25 answers make each one worth exactly 4 %, with no rounding. As 25 is odd,
  `xn = D + I − S − C` and `yn = D + C − I − S` are never 0.
- `resultFromPercentages` returns `style` or `balanced`. The balanced test stays `xn² + yn² < 30²`.
- `position` is `{ xn / 100, yn / 100 }` and `BALANCED_RADIUS` becomes 0.3, so a pure style reaches its
  corner and the drawn circle still matches the rule.
- **Old links**: their percentages do not add up to 100.
  - Same balanced or style result as today.
  - The point is drawn further out; past the edge `toSvgPoint` already clamps it.
  - One exactly on an axis used to read "between"; zero now counts as positive (extraversion, task),
    so it shows one style.
- `defaultColour`: the result's style; when balanced, the highest percentage.

### What the user sees

- **Welcome**: "¿Cómo sueles actuar en el trabajo?"; "25 situaciones de trabajo, unos 7 minutos. Elige lo
  que harías de forma natural, no lo que crees que deberías hacer." It keeps "no right or wrong answers".
- **Question**: the situation as the heading, then four answer buttons. The existing behaviour stays:
  advance after 300 ms, Back, progress, focus on the heading, leave confirmation. Keys are 1–4.

```
7 / 25  ▬▬▬▬▬▬────────────────
Recibes críticas sobre un trabajo tuyo. ¿Qué es lo primero que haces?
[ 1  Pido ejemplos concretos de lo que falla      ]
[ 2  Las comento abiertamente y con optimismo     ]
[ 3  Me tomo un tiempo para asimilarlas           ]
[ 4  Cambio cuanto antes lo que no funciona       ]
[ Atrás ]
```

- **Result**: same screen. "How is this worked out?" says that each percentage is the share of your 25
  answers that went to that style, and no longer mentions falling between two styles.
- **Scores**: one bar, as wide as the column, split in D I S C order, with a thin gap between colours.
  Under it, a list with each style's swatch, "Rojo · Dominancia" and its percentage.
  - The list carries the information, so colour is never alone and a narrow or 0 % part still reads. The
    bar is decoration for assistive tech, as the bars are today.
  - For an old link, whose numbers do not add up to 100, the parts are drawn in proportion to their sum.

```
Tus puntuaciones
[██████ D ██████|████ I ████|█ S █|██ C ██]
■ Rojo · Dominancia        40 %
■ Amarillo · Influencia    28 %
■ Verde · Estabilidad      12 %
■ Azul · Conciencia        20 %
```

- Deployment does not change: static files on GitHub Pages.

## Scope

### Included

- Bank, scoring, question screen, chart scale, welcome, explanation and notice texts in gl, es and en.
- One split bar for the scores.
- Removing the scale, the reversed items and the "between" result.
- Tests, and the docs that describe the old test: README, `CLAUDE.md`, `MEMORY.md`, and the
  `disc-model`, `frontend-patterns`, `architecture` and `test-discipline` skills.

### Not included

- The style, good/bad day and pair texts; the share format; the visual system.
- Offering both formats, or random order on each visit.
- Validating the test with a sample of people.

## Affected areas

| Area | Impact |
|------|--------|
| site/js (modules) | `questions.js`, `scoring.js`, `screens/question.js`, `screens/result.js` (no "between", one split bar), `main.js` (the new scoring call). `quiz.js` only its comments. `chart.js` and `share.js` unchanged |
| site/css | `.scale` renamed for what it now holds; room for a longer heading and two- or three-line answers; the split bar and its list |
| site/i18n (gl, es, en) | `questions` reshaped (125 texts per language); `scale` and `results.between` removed; welcome, progress label, explanation and notice reworded |
| questions / scoring (`disc-model`) | Questions and Scoring sections rewritten |
| tests/unit | questions, scoring, i18n, question, quiz, result, chart-render |
| tests/e2e | `helpers/answers.js`, quiz, result, matrix |
| dev/ Docker, CI, Pages | none |

## Implementation order

The bank, texts, scoring and question screen depend on each other: changing one alone breaks the site,
so they land in one commit.

1. **Remove "between" and rescale the chart**: independent of the questions, and the site keeps working.
2. **The new test**: bank, approved Spanish, Galician and English translations, scoring, question screen,
   welcome and explanation texts, unit and E2E tests.
3. **One split bar** for the scores, with its list, unit and E2E checks and a screenshot critique.
4. **Docs**: README, `CLAUDE.md`, `MEMORY.md` and the skills.

## Testing strategy

- **Unit**
  - Bank: 25 items (an odd number), each order a permutation of the four styles, and each style 6 or 7
    times in each position.
  - Scoring: all answers for one style give 100 and its corner; 7-6-6-6 is balanced; percentages always
    add up to 100; missing and unknown answers throw.
  - Old links: over the whole 0…100 step-10 grid, the same result as the previous rule, except on an axis.
  - i18n: each question has a situation and four answers, all different, in the three languages.
- Split bar (unit): part widths follow the percentages, a 0 % style has no part but stays in the list, an
  old link's parts fill the bar, and `#r=0-0-0-0` does not break.
- **E2E**: the full test in each language by key and by click; a choice scores for the style **shown** on
  that button; Back and a language switch keep the answer; an old link opens; axe, 320 px, 640 px, the
  privacy guards.
- **Manual (NEEDS USER)**: the Galician and English wording on the running site, and a look on a phone.

## Refuting

- **Nothing else depends on the 1–5 value.** `quiz.js:25` stores whatever it is given; only
  `scoring.js:14-26` and `screens/question.js` interpret it. `main.js:84` is the only caller.
- **Old links keep their result.** The decision at `scoring.js:47` uses integers and a radius of 30
  points. Dividing by 100 with a 0.3 radius is the same test; only the drawing moves.
- **Clamping exists**: `chart.js:9-17` limits positions to −1…1, which old links can now exceed.
- **The balanced circle follows the constant** (`chart.js:71`), so it grows without touching the chart.
- **"Between" is used in** `scoring.js:51-55,65`, `result.js:20-23,134-158`, the three dictionaries and
  four test files. All are in scope.
- **The highest percentage can still differ from the result's colour**: 32-36-0-32 is D with I highest.
  The "How is this worked out?" explanation is still needed.
- **Found while refuting**: shortening the chart's range was the one visible side effect of the new
  percentages. It became a question to the user.

- **The split bar works for old links too**: `share.js:17-21` accepts any four numbers from 0 to 100, so the
  bar divides by their sum, and an all-zero link draws an empty bar.

Alternatives rejected:

- **32 situations**: about 10 % would fall exactly on an axis in the simulation, and several repeated
  each other.
- **"Most" and "least" like me**: more information per situation, but twice the taps and no automatic
  advance.
- **A new link format**: the percentages are enough, and old links would stop working.
- **Positions normalised by the sum of the percentages**: more formula, only to draw old links closer in.

## Risks

- **Fits the theory, not validated.** The notice already says so and stays.
- **Socially desirable answers**: patient, listening answers (S) may attract more people. The texts were
  balanced for this; only real use will tell.
- **People without a job** must imagine the situations. Accepted; the welcome says it is about work.
- **Results before and after are not comparable**: the percentages now share out 100. For an old link,
  the "share of your answers" explanation does not describe how its numbers were obtained.
- **Reading time**: about 1,000 words against 220. The welcome says 7 minutes, an estimate.
- **Galician quality**: drafted by Claude; the user reviews it.

## Appendix: approved Spanish text

In display order; the letter is the style each answer scores.

1. **Un proyecto se retrasa y el equipo no sabe cómo resolverlo. ¿Qué haces?**
   - C: Analizo las causas del retraso
   - D: Marco un plan y reparto las tareas
   - S: Mantengo la calma y apoyo a quien lo necesita
   - I: Contagio ánimo para que el equipo se implique

2. **En una reunión, alguien cuestiona una propuesta tuya. ¿Cómo reaccionas?**
   - I: Intento ganarme su apoyo con entusiasmo
   - S: Escucho con calma antes de responder
   - C: Compruebo si los datos respaldan mi propuesta
   - D: Defiendo mi postura con firmeza

3. **Las prioridades del equipo cambian de forma inesperada. ¿Qué es lo primero que haces?**
   - S: Procuro que el cambio sea gradual
   - I: Hablo con la gente para que se sume al cambio
   - D: Decido qué se deja y qué se pone en marcha
   - C: Estudio qué consecuencias tiene el cambio

4. **Alguien del equipo tiene dificultades con una tarea y te pide ayuda. ¿Qué haces?**
   - D: Le propongo una solución directa
   - C: Reviso la tarea a fondo para encontrar el fallo
   - I: Le doy ánimos para que recupere la confianza
   - S: Le dedico tiempo y escucho lo que le preocupa

5. **Tienes varias tareas importantes y poco tiempo. ¿Cómo te organizas?**
   - I: Implico a otras personas para avanzar con más energía
   - C: Ordeno las tareas según sus requisitos y plazos
   - D: Empiezo por lo que da resultados más rápido
   - S: Avanzo a un ritmo constante, tarea a tarea

6. **En una reunión, nadie toma la iniciativa. ¿Qué haces?**
   - S: Invito a hablar a quien todavía no ha intervenido
   - D: Tomo el mando y propongo una dirección
   - C: Hago preguntas concretas para aclarar el objetivo
   - I: Lanzo ideas para animar la conversación

7. **Recibes críticas sobre un trabajo tuyo. ¿Qué es lo primero que haces?**
   - C: Pido ejemplos concretos de lo que falla
   - I: Las comento abiertamente y con optimismo
   - S: Me tomo un tiempo para asimilarlas
   - D: Cambio cuanto antes lo que no funciona

8. **El equipo debe tomar una decisión y las opiniones están muy divididas. ¿Qué haces?**
   - D: Impulso una opción para cerrar el debate
   - S: Busco un acuerdo que todo el mundo acepte
   - I: Intento entusiasmar al equipo con una opción
   - C: Comparo las opciones con criterios objetivos

9. **Te asignan una tarea en la que tienes poca experiencia. ¿Cómo empiezas?**
   - S: Avanzo paso a paso, sin precipitarme
   - C: Investigo a fondo cómo se hace bien
   - I: Busco ideas hablando con otras personas
   - D: Me lanzo y aprendo sobre la marcha

10. **Una reunión se desvía del tema. ¿Qué haces?**
   - I: Aprovecho las nuevas ideas que surgen
   - D: Interrumpo para volver al objetivo
   - C: Resumo los puntos que quedan por resolver
   - S: Espero a que haya una pausa para retomar el tema

11. **Alguien no cumple un compromiso que afecta a tu trabajo. ¿Qué haces?**
   - C: Reviso qué se había acordado exactamente
   - S: Le doy margen para que se explique
   - D: Le digo sin rodeos que lo resuelva
   - I: Intento que recupere la motivación

12. **Presentas una propuesta a personas que no conocen tu trabajo. ¿Cómo lo haces?**
   - D: Voy al grano y me centro en los resultados
   - I: Cuento la idea con entusiasmo y ejemplos
   - C: Expongo los datos que respaldan la propuesta
   - S: Explico con calma cómo ayudará a cada persona

13. **Llega una herramienta nueva que cambia la forma de trabajar. ¿Qué haces?**
   - S: Me adapto poco a poco, con tiempo
   - C: Estudio sus ventajas y sus límites antes de usarla
   - D: La pruebo enseguida para sacarle partido
   - I: Animo a otras personas a descubrirla conmigo

14. **Alguien se queja con enfado del trabajo de tu equipo. ¿Qué haces?**
   - I: Intento recuperar su confianza con simpatía
   - C: Compruebo qué ha ocurrido antes de contestar
   - S: Escucho con paciencia hasta que se calme
   - D: Propongo una solución de inmediato

15. **Alguien propone una idea arriesgada que podría salir muy bien. ¿Cómo reaccionas?**
   - D: Impulso la idea si el beneficio lo merece
   - S: Prefiero una opción más segura y conocida
   - C: Pido que se analicen los riesgos
   - I: Me ilusiono y animo al equipo a intentarlo

16. **Te incorporas a un equipo en el que la gente apenas se conoce. ¿Qué haces al principio?**
   - C: Observo cómo se organiza el equipo
   - I: Inicio conversaciones con todo el mundo
   - D: Propongo objetivos para empezar a avanzar
   - S: Voy creando confianza poco a poco

17. **Una tarea se hace de una forma poco eficiente. ¿Qué haces?**
   - S: Sugiero cambios pequeños y fáciles de asumir
   - D: Cambio el proceso cuanto antes
   - I: Convenzo al equipo de que hay una forma mejor
   - C: Analizo dónde se pierde el tiempo

18. **Dos personas del equipo tienen un desacuerdo que afecta al ambiente. ¿Qué haces?**
   - I: Rebajo la tensión con cercanía y buen humor
   - D: Abordo el conflicto de frente
   - S: Procuro que las dos partes se escuchen
   - C: Separo los hechos de las opiniones

19. **Coordinas un proyecto con varias personas y fechas de entrega. ¿En qué te centras?**
   - C: En definir el plan y los criterios de calidad
   - S: En que el equipo trabaje con estabilidad y apoyo
   - I: En mantener la motivación del equipo
   - D: En alcanzar los objetivos cuanto antes

20. **Alguien te entrega un trabajo terminado con algunos errores. ¿Qué haces?**
   - D: Digo claramente qué hay que corregir
   - C: Señalo cada error y explico por qué lo es
   - S: Le ayudo a revisarlo con paciencia
   - I: Destaco lo bueno y animo a mejorarlo

21. **El equipo consigue un gran resultado tras semanas de esfuerzo. ¿Qué haces?**
   - S: Agradezco en privado el apoyo de cada persona
   - I: Organizo una celebración con todo el equipo
   - C: Reviso qué ha funcionado y qué no
   - D: Me centro en el siguiente objetivo

22. **Te ofrecen una responsabilidad con más autonomía para decidir. ¿Qué te importa más?**
   - C: Conocer bien el alcance y los criterios
   - D: Tener libertad para decidir
   - I: Poder ilusionar a otras personas con mis ideas
   - S: Contar con un entorno estable y con apoyo

23. **Explicas un procedimiento a alguien que lo hará por primera vez. ¿Cómo lo haces?**
   - I: Se lo cuento de forma amena, con anécdotas
   - S: Voy paso a paso, al ritmo de esa persona
   - D: Le explico lo esencial para que empiece ya
   - C: Le doy instrucciones detalladas y precisas

24. **Te unes a un equipo que ya tiene sus propias costumbres. ¿Qué haces al principio?**
   - D: Busco qué puedo mejorar desde el primer día
   - I: Participo con ganas en las actividades del grupo
   - S: Me adapto a sus costumbres poco a poco
   - C: Aprendo las normas y los procesos de trabajo

25. **Termina un proyecto y el equipo quiere mejorar para el próximo. ¿En qué te centras?**
   - S: En cómo se ha sentido el equipo
   - C: En los errores que podemos evitar
   - D: En cómo lograr mejores resultados
   - I: En reunir ideas que ilusionen al equipo
