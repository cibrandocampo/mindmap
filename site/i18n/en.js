// English texts. Same keys, in the same order, as gl.js and es.js.
export default {
  ui: {
    documentTitle: 'Mindmap — DISC personality test',
    appName: 'Mindmap',
    languageLabel: 'Language',
    languages: { gl: 'Galego', es: 'Español', en: 'English' },
    styleLabel: '{colour} · {name}',
    welcome: {
      title: 'How do you tend to act?',
      intro:
        'DISC describes four behavioural styles, each with a colour: red (Dominance), yellow (Influence), green (Steadiness) and blue (Conscientiousness). Find out which ones stand out in you, how you act on a good and on a bad day, and how to communicate with each of the others.',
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
      goodDay: 'On a good day',
      badDay: 'On a bad day',
      communicateHeading: 'Communicating with the others',
      communicateShared: 'How to communicate with this person',
      yourColour: 'Your colour',
      pickColour:
        'Pick your colour to see how the two of you communicate, or take the test to find it out.',
      withColour: 'With {label}',
      pairCommunicate: 'How to communicate',
      pairBadDay: 'Their bad day, with you',
      pairClash: 'Where you clash',
      pairComplement: 'What you bring each other',
      fourColours: 'The four colours',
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
      colour: 'Red',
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
      goodDay: [
        'You decide quickly and get things moving.',
        'You take charge when the group needs direction.',
        'You face problems head-on and keep the focus on the goal.',
      ],
      badDay: [
        'You push for speed and stop listening.',
        'Your directness comes across as blunt or impatient.',
        'You decide for others without asking them.',
      ],
    },
    I: {
      colour: 'Yellow',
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
      goodDay: [
        'You bring energy and get people on board.',
        'You share ideas with enthusiasm and connect easily.',
        'You find the bright side and lift the mood.',
      ],
      badDay: [
        'You talk more than you listen.',
        'You jump from idea to idea and leave things half done.',
        'You gloss over details and promise more than you can deliver.',
      ],
    },
    S: {
      colour: 'Green',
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
      goodDay: [
        'You listen with patience and people feel heard.',
        'You are someone others can count on, day after day.',
        'You keep the group calm and working together.',
      ],
      badDay: [
        'Changes are hard for you, especially sudden ones.',
        'You say yes when you mean no.',
        'You keep your disagreement to yourself until it builds up.',
      ],
    },
    C: {
      colour: 'Blue',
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
      goodDay: [
        'You think things through and get the details right.',
        'You bring order, method and clear criteria.',
        'You spot the problems others miss.',
      ],
      badDay: [
        'You get stuck waiting for more information before deciding.',
        'Your eye for flaws turns into criticism of yourself or others.',
        'You withdraw and go quiet when things get messy.',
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
  pairs: {
    D: {
      D: {
        communicate: [
          'Be as clear as you usually are: say what you want in one sentence.',
          'Agree who decides what before you start.',
          'Pick your battles: not every point needs winning.',
        ],
        theirBadDay:
          'They turn sharp and try to impose their view, just as you might. Don’t raise the stakes: name the goal you share and propose a decision.',
        clash:
          'Two people who want to lead: you can end up competing for control instead of moving forward.',
        complement:
          'Together you move fast and get results; split the ground so that each of you leads something.',
      },
      I: {
        communicate: [
          'Leave room for their ideas before you decide.',
          'Show some warmth: a word of recognition goes a long way.',
          'Turn their enthusiasm into a concrete next step.',
        ],
        theirBadDay:
          'They talk a lot, scatter and get defensive if they feel unheard. Listen for a minute, then steer the conversation to a single decision.',
        clash:
          'Your hurry for results meets their need to talk things over and keep the mood good.',
        complement: 'You set the direction and they bring people along: your goals find support.',
      },
      S: {
        communicate: [
          'Slow down and explain the why, not only the what.',
          'Give them time before asking for an answer.',
          'Announce changes in advance and say what stays the same.',
        ],
        theirBadDay:
          'They go quiet, agree on the surface and resist underneath. Ask them, directly and calmly, what worries them, and wait for the answer.',
        clash:
          'Your pace and directness can feel like pressure; their caution can look like slowness to you.',
        complement: 'You open the way and they make it last: decisions the team really follows.',
      },
      C: {
        communicate: [
          'Bring data, not just conviction.',
          'Be specific: dates, figures, criteria.',
          'Take their questions as care, not as resistance.',
        ],
        theirBadDay:
          'They pick holes in everything or withdraw. Don’t rush them: agree what information is missing and when it will be ready.',
        clash: 'You want to decide now; they want to be sure first.',
        complement: 'You bring decision and they bring rigour: quick choices that hold up.',
      },
    },
    I: {
      D: {
        communicate: [
          'Open with the conclusion, then the story.',
          'Get to the point: one idea, one proposal.',
          'Come with options and a clear request.',
        ],
        theirBadDay:
          'They grow impatient and cut you short. It isn’t personal: get to the point and say what you need.',
        clash: 'Your stories and their hurry: they hear detours, you hear coldness.',
        complement: 'Your energy and their drive: ideas that turn into results.',
      },
      I: {
        communicate: [
          'Enjoy the energy, then write down what you agreed.',
          'Take turns: listening wins people over too.',
          'Pick one idea and see it through together.',
        ],
        theirBadDay:
          'They scatter, dramatise or feel hurt if left out. Acknowledge how they feel and help them land on one next step.',
        clash: 'Lots of ideas and little follow-up: you can both leave things half done.',
        complement: 'You fire each other up: ideal for starting projects and bringing people in.',
      },
      S: {
        communicate: [
          'Lower the volume and the pace a little.',
          'Ask and listen: their opinion comes if you leave room for it.',
          'Follow through: keep the promises you make.',
        ],
        theirBadDay:
          'They withdraw and say yes without really meaning it. Find a calm moment and ask them, one to one, how they see it.',
        clash:
          'Your appetite for novelty and their need for stability: you change plans, they need to see them hold.',
        complement:
          'You bring the enthusiasm and they bring the constancy: plans that excite and also last.',
      },
      C: {
        communicate: [
          'Back your ideas with facts and examples.',
          'Put it in writing: they want to review it calmly.',
          'Respect their time to think before they answer.',
        ],
        theirBadDay:
          'They grow distant, critical and take your ideas apart. Don’t take it personally: ask which point worries them and work on that.',
        clash: 'Your spontaneity and their caution: they see improvisation, you see a brake.',
        complement:
          'You bring the spark and they bring the method: ideas that are well carried out.',
      },
    },
    S: {
      D: {
        communicate: [
          'Say what you think clearly, even if it feels uncomfortable.',
          'Get to the point: they value brevity.',
          'If you disagree, say so at the time, not later.',
        ],
        theirBadDay:
          'They demand, cut in and push you to decide fast. Breathe, don’t take it as an attack, and say calmly what you can do and when.',
        clash:
          'Their speed and directness can overwhelm you; your calm can look like slowness to them.',
        complement:
          'They bring decision and you bring cohesion: things move forward without breaking the team.',
      },
      I: {
        communicate: [
          'Join their enthusiasm, then ask for the concrete plan.',
          'Tell them how you feel: they value openness.',
          'Agree on the next steps and who does what.',
        ],
        theirBadDay:
          'They talk a lot, jump from one thing to another or overpromise. Help them focus by asking what the priority is.',
        clash: 'Their constant changes and your need for a steady plan.',
        complement:
          'They bring the energy and you bring the constancy: a lively and stable atmosphere.',
      },
      S: {
        communicate: [
          'Say what you really think: harmony is not the same as agreement.',
          'Set deadlines, even flexible ones.',
          'Encourage each other to try something new.',
        ],
        theirBadDay:
          'They close up and avoid the conflict, just as you might. Take the first step: name the problem kindly and suggest a small change.',
        clash: 'Neither of you looks for conflict, so problems can build up unspoken.',
        complement: 'Trust, patience and loyalty: a calm and reliable team.',
      },
      C: {
        communicate: [
          'Prepare: come with the information they will ask for.',
          'Be specific: they value accuracy.',
          'Agree on the steps and keep to them.',
        ],
        theirBadDay:
          'They criticise, keep their distance and point out every mistake. Ask what standard they expect and agree on it calmly.',
        clash:
          'You look after the relationship, they look after the quality: you may feel judged, and they may think you avoid the hard points.',
        complement: 'Patience and rigour: careful, well-done work in a good atmosphere.',
      },
    },
    C: {
      D: {
        communicate: [
          'Give them the conclusion first, and the details only if they ask.',
          'Be brief: one page, not ten.',
          'Accept deciding with 80 % of the information.',
        ],
        theirBadDay:
          'They grow impatient and want an answer now. Give them your best answer today and say what you will confirm later.',
        clash: 'Your need for certainty and their urgency to decide.',
        complement: 'They push for action and you make sure it is the right one.',
      },
      I: {
        communicate: [
          'Add some warmth: start with the person, then the data.',
          'Don’t shoot their ideas down: suggest how to improve them.',
          'Keep it short and visual.',
        ],
        theirBadDay:
          'They scatter, dramatise or take criticism to heart. Recognise the good part first, then raise the one point that matters most.',
        clash: 'Their improvisation and your method: you see chaos, they see coldness.',
        complement: 'They bring enthusiasm and contacts; you bring order and quality.',
      },
      S: {
        communicate: [
          'Show interest in how they are, not only in the task.',
          'Explain changes step by step.',
          'Ask for their opinion: they don’t always give it unless asked.',
        ],
        theirBadDay:
          'They go quiet and go along without being convinced. Ask them in private and give them time to answer.',
        clash:
          'Few clashes, since you both keep a calm pace. The risk is that nobody raises the uncomfortable issues.',
        complement: 'Method and patience: reliable work that holds steady over time.',
      },
      C: {
        communicate: [
          'Agree on the criteria before reviewing the details.',
          'Set a limit: enough analysis, time to decide.',
          'Recognise the good work, not only the mistakes.',
        ],
        theirBadDay:
          'They criticise and close up, just as you might. Bring the conversation back to the facts and to a deadline.',
        clash: 'Endless analysis: two perfectionists can stall each other.',
        complement: 'Rigour and precision: very solid results.',
      },
    },
  },
  notice:
    'Mindmap is a tool for self-reflection, not a validated psychometric test. Styles describe tendencies, not abilities or types, and should not be used for hiring or diagnosis. Statements adapted in part from the International Personality Item Pool (public domain).',
};
