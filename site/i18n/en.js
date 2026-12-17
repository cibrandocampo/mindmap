// English texts. Same keys, in the same order, as gl.js and es.js.
export default {
  ui: {
    documentTitle: 'Mindmap — DISC personality test',
    appName: 'Mindmap',
    leaveTest: 'You will lose your answers. Leave the test?',
    languageLabel: 'Language',
    languages: { gl: 'Galego', es: 'Español', en: 'English' },
    styleLabel: '{colour} · {name}',
    welcome: {
      title: 'How do you tend to act at work?',
      intro:
        'DISC describes four behavioural styles, each with a colour: red (Dominance), yellow (Influence), green (Steadiness) and blue (Conscientiousness). Find out which ones stand out in you, how you act on a good and on a bad day, and how to communicate with each of the others.',
      length:
        '25 work situations, about 7 minutes. Choose what you would naturally do, not what you think you should do. There are no right or wrong answers.',
      privacy: 'Your answers never leave this page. Nothing is stored or sent.',
      start: 'Start',
    },
    question: {
      progress: '{n} / {total}',
      progressLabel: 'Situation {n} of {total}',
      back: 'Back',
    },
    result: {
      yourStyle: 'Your style',
      scoresHeading: 'Your scores',
      share: 'Share',
      copied: 'Link copied',
      copyFailed:
        'Couldn’t copy it. Copy the address from the browser bar: it works just the same.',
      takeAgain: 'Take it again',
      chartTitle: 'Your position on the DISC chart',
      chartDesc:
        'Dominance {D}%, Influence {I}%, Steadiness {S}%, Conscientiousness {C}%. Result: {result}.',
      axes: {
        task: 'Task-focused',
        people: 'People-focused',
        extraversion: 'Extraversion',
        introversion: 'Introversion',
      },
      goodDay: 'On a good day',
      badDay: 'On a bad day',
      communicateHeading: 'How to communicate with…',
      pairCommunicate: 'What works',
      pairBadDay: 'Their bad day, with you',
      pairClash: 'Where you clash',
      pairComplement: 'What you bring each other',
      fourColours: 'The four colours',
      howComputed: 'How is this worked out?',
      howIntro:
        'Each percentage is the share of your 25 answers that went to that style; the four add up to 100. The chart does not place you by the highest one: it combines all four. Across, it weighs red + yellow (extraversion) against green + blue (introversion); up, red + blue (task) against yellow + green (people).',
      howCentre: 'A point inside the circle in the centre is a balanced profile.',
      howPace: 'Across: ({D} + {I}) − ({S} + {C}) = {value}\u00a0→ {side}',
      howFocus: 'Up: ({D} + {C}) − ({I} + {S}) = {value}\u00a0→ {side}',
      howResult: 'Result: {result}',
      onAxis: 'on the axis',
    },
  },
  questions: {
    q01: {
      situation:
        'A project is running late and the team doesn’t know how to fix it. What do you do?',
      D: 'I set out a plan and hand out the tasks',
      I: 'I lift the mood to get the team on board',
      S: 'I stay calm and support whoever needs it',
      C: 'I analyse what caused the delay',
    },
    q02: {
      situation: 'In a meeting, someone questions a proposal of yours. How do you react?',
      D: 'I defend my position firmly',
      I: 'I try to win them over with enthusiasm',
      S: 'I listen calmly before I reply',
      C: 'I check whether the data backs my proposal',
    },
    q03: {
      situation: 'The team’s priorities change unexpectedly. What do you do first?',
      D: 'I decide what to drop and what to start',
      I: 'I talk to people to get them behind the change',
      S: 'I try to make the change gradual',
      C: 'I study what consequences the change has',
    },
    q04: {
      situation:
        'Someone on the team is struggling with a task and asks you for help. What do you do?',
      D: 'I suggest a direct solution',
      I: 'I encourage them so they regain confidence',
      S: 'I give them time and listen to what worries them',
      C: 'I go through the task in depth to find the fault',
    },
    q05: {
      situation: 'You have several important tasks and little time. How do you organise yourself?',
      D: 'I start with whatever gets results fastest',
      I: 'I involve other people to move forward with more energy',
      S: 'I work at a steady pace, task by task',
      C: 'I order the tasks by requirements and deadlines',
    },
    q06: {
      situation: 'In a meeting, nobody takes the initiative. What do you do?',
      D: 'I take charge and propose a direction',
      I: 'I throw out ideas to liven up the conversation',
      S: 'I invite anyone who hasn’t spoken yet to join in',
      C: 'I ask specific questions to clarify the goal',
    },
    q07: {
      situation: 'You get criticism on a piece of your work. What do you do first?',
      D: 'I change what isn’t working as soon as I can',
      I: 'I talk about it openly and with optimism',
      S: 'I take some time to absorb it',
      C: 'I ask for specific examples of what is wrong',
    },
    q08: {
      situation: 'The team has to make a decision and opinions are deeply divided. What do you do?',
      D: 'I push one option to close the debate',
      I: 'I try to get the team excited about one option',
      S: 'I look for an agreement everyone can accept',
      C: 'I compare the options against objective criteria',
    },
    q09: {
      situation: 'You are given a task you have little experience with. How do you start?',
      D: 'I jump in and learn as I go',
      I: 'I look for ideas by talking to other people',
      S: 'I go step by step, without rushing',
      C: 'I research in depth how to do it well',
    },
    q10: {
      situation: 'A meeting drifts off topic. What do you do?',
      D: 'I interrupt to get back to the goal',
      I: 'I make the most of the new ideas that come up',
      S: 'I wait for a pause to return to the topic',
      C: 'I sum up the points still to be resolved',
    },
    q11: {
      situation: 'Someone fails to keep a commitment that affects your work. What do you do?',
      D: 'I tell them plainly to sort it out',
      I: 'I try to get them motivated again',
      S: 'I give them room to explain',
      C: 'I check exactly what had been agreed',
    },
    q12: {
      situation: 'You present a proposal to people who don’t know your work. How do you do it?',
      D: 'I get to the point and focus on the results',
      I: 'I share the idea with enthusiasm and examples',
      S: 'I calmly explain how it will help each person',
      C: 'I set out the data that supports the proposal',
    },
    q13: {
      situation: 'A new tool arrives that changes the way you work. What do you do?',
      D: 'I try it straight away to get the most out of it',
      I: 'I encourage others to discover it with me',
      S: 'I adapt little by little, in my own time',
      C: 'I study its strengths and limits before using it',
    },
    q14: {
      situation: 'Someone complains angrily about your team’s work. What do you do?',
      D: 'I offer a solution immediately',
      I: 'I try to win back their trust by being friendly',
      S: 'I listen patiently until they calm down',
      C: 'I check what happened before I reply',
    },
    q15: {
      situation: 'Someone suggests a risky idea that could turn out very well. How do you react?',
      D: 'I push the idea if the gain is worth it',
      I: 'I get excited and encourage the team to try it',
      S: 'I prefer a safer, more familiar option',
      C: 'I ask for the risks to be analysed',
    },
    q16: {
      situation: 'You join a team whose members barely know each other. What do you do at first?',
      D: 'I propose goals so we can start moving forward',
      I: 'I strike up conversations with everyone',
      S: 'I build trust little by little',
      C: 'I observe how the team is organised',
    },
    q17: {
      situation: 'A task is being done inefficiently. What do you do?',
      D: 'I change the process as soon as possible',
      I: 'I convince the team there is a better way',
      S: 'I suggest small changes that are easy to take on',
      C: 'I analyse where the time is being lost',
    },
    q18: {
      situation:
        'Two people on the team have a disagreement that affects the atmosphere. What do you do?',
      D: 'I tackle the conflict head-on',
      I: 'I ease the tension with warmth and good humour',
      S: 'I try to get both sides to listen to each other',
      C: 'I separate the facts from the opinions',
    },
    q19: {
      situation:
        'You coordinate a project with several people and deadlines. What do you focus on?',
      D: 'Reaching the goals as soon as possible',
      I: 'Keeping the team motivated',
      S: 'Giving the team stability and support',
      C: 'Defining the plan and the quality criteria',
    },
    q20: {
      situation: 'Someone hands you a finished piece of work with some mistakes. What do you do?',
      D: 'I say clearly what needs correcting',
      I: 'I highlight what is good and encourage improvement',
      S: 'I patiently help them go over it',
      C: 'I point out each mistake and explain why it is one',
    },
    q21: {
      situation: 'The team achieves a great result after weeks of effort. What do you do?',
      D: 'I focus on the next goal',
      I: 'I organise a celebration with the whole team',
      S: 'I thank each person privately for their support',
      C: 'I review what worked and what didn’t',
    },
    q22: {
      situation:
        'You are offered a responsibility with more autonomy to decide. What matters most to you?',
      D: 'Being free to decide',
      I: 'Being able to inspire other people with my ideas',
      S: 'Having a stable environment and support',
      C: 'Knowing the scope and the criteria well',
    },
    q23: {
      situation:
        'You explain a procedure to someone who will do it for the first time. How do you do it?',
      D: 'I explain the essentials so they can start now',
      I: 'I make it entertaining, with anecdotes',
      S: 'I go step by step, at their pace',
      C: 'I give them detailed, precise instructions',
    },
    q24: {
      situation:
        'You join a team that already has its own ways of doing things. What do you do at first?',
      D: 'I look for what I can improve from day one',
      I: 'I join in the group’s activities with enthusiasm',
      S: 'I adapt to their ways little by little',
      C: 'I learn the rules and the work processes',
    },
    q25: {
      situation: 'A project ends and the team wants to do better next time. What do you focus on?',
      D: 'How to get better results',
      I: 'Gathering ideas that excite the team',
      S: 'How the team has felt',
      C: 'The mistakes we can avoid',
    },
  },
  styles: {
    D: {
      colour: 'Red',
      name: 'Dominance',
      tagline: 'Directness, decisiveness and a focus on results.',
      description:
        'You tend to go straight to the point and to move things forward. You like challenges, decide quickly and feel comfortable taking responsibility when a situation needs someone to lead.',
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
    'Mindmap is a tool for self-reflection, not a validated psychometric test. Styles describe tendencies, not abilities or types, and should not be used for hiring or diagnosis.',
};
