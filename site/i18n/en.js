// English texts. Same keys, in the same order, as gl.js and es.js.
export default {
  ui: {
    documentTitle: 'Mindmap — DISC personality test',
    appName: 'Mindmap',
    languageLabel: 'Language',
    languages: { gl: 'Galego', es: 'Español', en: 'English' },
    welcome: {
      title: 'How do you tend to act?',
      intro:
        'DISC describes four behavioural styles: Dominance, Influence, Steadiness and Conscientiousness. Everyone has a bit of each; this test shows which ones stand out in you.',
      length:
        '32 statements, about 5 minutes. There are no right or wrong answers: go with your first impression.',
      privacy: 'Your answers never leave this page. Nothing is stored or sent.',
      start: 'Start',
    },
    question: {
      progress: '{n} / {total}',
      progressLabel: 'Statement {n} of {total}',
      back: 'Back',
    },
    result: {
      sharedBanner: 'This is a result someone shared with you.',
      yourStyle: 'Your style',
      scoresHeading: 'Your scores',
      strengths: 'Strengths',
      watchOuts: 'Watch out for',
      fourStyles: 'The four styles',
      share: 'Share',
      shareTitle: 'My DISC result on Mindmap',
      copied: 'Link copied',
      copyLabel: 'Copy this link to share your result',
      takeAgain: 'Take it again',
      takeTest: 'Take the test',
      chartTitle: 'Your position on the DISC chart',
      chartDesc:
        'Dominance {D}%, Influence {I}%, Steadiness {S}%, Conscientiousness {C}%. Result: {result}.',
      axes: {
        task: 'Task-focused',
        people: 'People-focused',
        active: 'Active pace',
        measured: 'Measured pace',
      },
    },
  },
  scale: ['Strongly disagree', 'Disagree', 'Neutral', 'Agree', 'Strongly agree'],
  questions: {
    q01: 'I take charge when a group needs direction.',
    q02: 'I enjoy meeting new people.',
    q03: 'I am patient with others.',
    q04: 'I like things to be well organised.',
    q05: 'I prefer a steady pace to constant change.',
    q06: 'I prefer others to set the direction.',
    q07: 'I follow a plan when I work.',
    q08: 'I start conversations with people I don’t know.',
    q09: 'I often decide on impulse.',
    q10: 'I listen carefully before giving my opinion.',
    q11: 'I bring energy to a group.',
    q12: 'I say what I think, even if it causes friction.',
    q13: 'I prefer to stay in the background.',
    q14: 'I check my work carefully for mistakes.',
    q15: 'I enjoy competing.',
    q16: 'I value cooperation more than competition.',
    q17: 'I enjoy taking on tough challenges.',
    q18: 'I get impatient when things move slowly.',
    q19: 'I want to have all the facts before I decide.',
    q20: 'I am comfortable being the centre of attention.',
    q21: 'A bit of mess doesn’t bother me.',
    q22: 'I find it easy to get others excited about an idea.',
    q23: 'I am happy to let others make the decisions.',
    q24: 'I like helping others get their work done.',
    q25: 'I like to be the one who sets the goals.',
    q26: 'I follow the rules, even when nobody is checking.',
    q27: 'I enjoy a lively debate.',
    q28: 'At social events I talk with many different people.',
    q29: 'I feel comfortable with familiar routines.',
    q30: 'I prefer to work on my own.',
    q31: 'I set high standards for the quality of my work.',
    q32: 'I push hard to get results.',
  },
  styles: {
    D: {
      name: 'Dominance',
      tagline: 'Directness, decisiveness and a focus on results.',
      description:
        'You tend to go straight to the point and to move things forward. You like challenges, decide quickly and feel comfortable taking responsibility when a situation needs someone to lead.',
      strengths: [
        'Making decisions under pressure',
        'Taking the initiative',
        'Keeping the focus on the goal',
        'Facing problems head-on',
      ],
      watchOuts: [
        'Deciding before hearing everyone out',
        'A pace that can overwhelm others',
        'Directness that can sound abrupt',
      ],
    },
    I: {
      name: 'Influence',
      tagline: 'Sociability, enthusiasm and a focus on people.',
      description:
        'You tend to connect easily and to bring energy to a group. You enjoy sharing ideas, persuading and working with others, and you look for an atmosphere that is positive and lively.',
      strengths: [
        'Building relationships quickly',
        'Motivating and inspiring others',
        'Communicating ideas with enthusiasm',
        'Adapting to new situations',
      ],
      watchOuts: [
        'Losing track of the details',
        'Optimism that underestimates risks',
        'Starting more than you finish',
      ],
    },
    S: {
      name: 'Steadiness',
      tagline: 'Calm, reliability and a focus on cooperation.',
      description:
        'You tend to bring calm and consistency. You value good relationships, listen with patience and like to support others, preferring a steady pace and clear expectations to constant change.',
      strengths: [
        'Being someone others can count on',
        'Listening with patience',
        'Creating a cooperative atmosphere',
        'Keeping a steady pace over time',
      ],
      watchOuts: [
        'Resisting sudden changes',
        'Finding it hard to say no',
        'Keeping disagreement to yourself',
      ],
    },
    C: {
      name: 'Conscientiousness',
      tagline: 'Care, precision and a focus on quality.',
      description:
        'You tend to think things through and to look after the details. You value accuracy, follow clear criteria and like to have the information you need before acting.',
      strengths: [
        'Analysing problems in depth',
        'Paying attention to detail',
        'Working in a systematic way',
        'Keeping high quality standards',
      ],
      watchOuts: [
        'Perfectionism that slows you down',
        'Waiting for every fact before deciding',
        'Being too critical of yourself or others',
      ],
    },
  },
  results: {
    balanced: {
      title: 'A balanced profile',
      text: 'No style clearly stands out in your answers: you draw on all four depending on the situation. That flexibility is a strength in itself.',
    },
    between: 'Between {a} and {b}',
  },
  notice:
    'Mindmap is a tool for self-reflection, not a validated psychometric test. Styles describe tendencies, not abilities or types, and should not be used for hiring or diagnosis. Statements adapted in part from the International Personality Item Pool (public domain).',
};
