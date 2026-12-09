import { ch, note, vid, type ClassContent } from '../types';

/** Class 9 */
export const CLASS_09: ClassContent = {
  id: 'class-09',
  label: 'Class 9',
  emoji: '🎯',
  ageGroup: 'excellence',
  tagline: 'Foundations for board excellence',
  chapters: [
    ch(
      'c9-m1',
      'Mathematics',
      '📐',
      'Polynomials & identities',
      'Expand, factorise and use standard identities.',
      [
        note('c9-m1n1', 'Key points', [
          'Degree = highest power (x² + 3x + 1 is quadratic)',
          '(a+b)² = a² + 2ab + b²',
          '(a−b)² = a² − 2ab + b²',
          'a² − b² = (a+b)(a−b)',
        ]),
      ],
      [vid('c9-m1v1', 'Polynomials class 9', 'polynomials class 9 maths', '11m')],
    ),
    ch(
      'c9-m2',
      'Mathematics',
      '📐',
      'Linear equations in two variables',
      'Lines, solutions and graphing.',
      [
        note('c9-m2n1', 'Key points', [
          'Form: ax + by + c = 0',
          'A solution is a pair (x, y) that satisfies the equation',
          'Every solution lies on the straight line',
          'To graph: pick x, find y, plot two points',
        ]),
      ],
      [vid('c9-m2v1', 'Linear equations two variables class 9', 'linear equations in two variables class 9', '10m')],
    ),
    ch(
      'c9-s1',
      'Science',
      '⚛️',
      'Motion & laws of motion',
      'Describe motion and Newton’s three laws.',
      [
        note('c9-s1n1', 'Key points', [
          'v = u + at, s = ut + ½at², v² = u² + 2as',
          'Law 1: inertia — body resists change in motion',
          'Law 2: F = ma',
          'Law 3: every action has an equal opposite reaction',
        ]),
      ],
      [vid('c9-s1v1', 'Laws of motion class 9', 'newtons laws of motion class 9 physics', '12m')],
    ),
    ch(
      'c9-s2',
      'Science',
      '🧪',
      'Matter — atoms & molecules',
      'Pure substances, particles and the mole.',
      [
        note('c9-s2n1', 'Key points', [
          'Elements: one kind of atom; compounds: fixed ratio',
          'Law of conservation of mass — mass never created/destroyed',
          'Atomicity: He = mono, O₂ = di, O₃ = tri',
          'Molar mass in g/mol = atomic/molecular weight',
        ]),
      ],
      [vid('c9-s2v1', 'Atoms and molecules class 9', 'atoms and molecules class 9 chemistry', '11m')],
    ),
    ch(
      'c9-s3',
      'Science',
      '🌿',
      'Tissues & the living world',
      'Plant and animal tissues and their work.',
      [
        note('c9-s3n1', 'Key points', [
          'Meristematic tissue = growth areas',
          'Epidermis protects the plant surface',
          'Connective tissue connects & supports (blood, bone)',
          'Nervous tissue transmits impulses fast',
        ]),
      ],
      [vid('c9-s3v1', 'Tissues class 9 biology', 'tissues class 9 biology', '10m')],
    ),
    ch(
      'c9-ss1',
      'Social Science',
      '📜',
      'Democracy & the Constitution',
      'How India’s democracy and Constitution work.',
      [
        note('c9-ss1n1', 'Key points', [
          'Democracy = of the people, for the people, by the people',
          'Constitution = supreme law of the land',
          'Fundamental Rights: equality, freedom, religion, etc.',
          'Universal adult franchise: 18+ can vote',
        ]),
      ],
      [vid('c9-ss1v1', 'Democracy class 9 political science', 'democracy and constitution class 9', '11m')],
    ),
    ch(
      'c9-e1',
      'English',
      '📖',
      'Literature & writing skills',
      'Answer long questions and write formal letters.',
      [
        note('c9-e1n1', 'Answer framework', [
          'Introduction: context in 1–2 lines',
          'Body: 2–3 points with examples from the text',
          'Conclusion: summarise the message',
          'Formal letters: sender’s address, date, subject, salutation',
        ]),
      ],
      [vid('c9-e1v1', 'Letter writing class 9', 'formal letter writing class 9 english', '9m')],
    ),
  ],
  dashboard: {
  "headline": "Class 9 foundation mode \ud83c\udfaf",
  "focus": "Today: revise Newton\u2019s three laws in your own words.",
  "subjects": [
    {
      "emoji": "\ud83d\udcd0",
      "name": "Mathematics",
      "note": "Polynomials & lines"
    },
    {
      "emoji": "\u269b\ufe0f",
      "name": "Science",
      "note": "Motion & tissues"
    },
    {
      "emoji": "\ud83d\udcdc",
      "name": "Social Science",
      "note": "Democracy & Constitution"
    },
    {
      "emoji": "\ud83d\udcd6",
      "name": "English",
      "note": "Long answers & letters"
    }
  ],
  "features": [
    {
      "id": "class-09-f1",
      "emoji": "\ud83d\udcda",
      "title": "My Class",
      "note": "Chapters, notes & videos",
      "to": "/kid/classes/class-09"
    },
    {
      "id": "class-09-f2",
      "emoji": "\ud83c\udfac",
      "title": "Lesson videos",
      "note": "Watch each topic",
      "to": "/kid/videos"
    },
    {
      "id": "class-09-f3",
      "emoji": "\ud83e\udde0",
      "title": "Practice quiz",
      "note": "Physics & algebra",
      "to": "/kid/practice"
    },
    {
      "id": "class-09-f4",
      "emoji": "\ud83e\udd16",
      "title": "Ask Buddy",
      "note": "Doubts, instantly",
      "to": "/kid/buddy"
    },
    {
      "id": "class-09-f5",
      "emoji": "\u2b50",
      "title": "My stars",
      "note": "See your rewards",
      "to": "/kid/rewards"
    }
  ],
  "tip": "Write answers in points \u2014 examiners award marks for keywords, not paragraphs."
},
};
