import { ch, note, vid, type ClassContent } from '../types';

/** Class 3 */
export const CLASS_03: ClassContent = {
  id: 'class-03',
  label: 'Class 3',
  emoji: '📚',
  ageGroup: 'junior',
  tagline: 'Fractions intro, maps & full sentences',
  chapters: [
    ch(
      'c3-m1',
      'Mathematics',
      '🧮',
      'Addition & subtraction up to 1000',
      'Column method with carrying and borrowing.',
      [
        note('c3-m1n1', 'Key points', [
          'Line up ones under ones, tens under tens',
          'Carry when a column crosses 9',
          'Borrow when the top digit is smaller',
          'Check by doing the opposite operation',
        ]),
      ],
      [vid('c3-m1v1', 'Carrying and borrowing class 3', 'addition subtraction with carrying class 3', '8m')],
    ),
    ch(
      'c3-m2',
      'Mathematics',
      '🧮',
      'Introduction to fractions',
      'Parts of a whole — half, quarter, one-third.',
      [
        note('c3-m2n1', 'Key points', [
          'Fraction = part ÷ whole (numerator / denominator)',
          '½ of 8 = 4 — half means divide by 2',
          '¼ of 12 = 3 — quarter means divide by 4',
          'Bigger denominator = smaller pieces',
        ]),
      ],
      [vid('c3-m2v1', 'Fractions for Class 3', 'introduction to fractions class 3', '8m')],
    ),
    ch(
      'c3-e1',
      'English',
      '📚',
      'Sentence structure & punctuation',
      'Build correct sentences and punctuate them.',
      [
        note('c3-e1n1', 'Key points', [
          'Every sentence starts with a capital letter',
          'Subject + verb: “The boy runs.”',
          'Question mark (?) for questions',
          'Exclamation (!) for surprise or emotion',
        ]),
      ],
      [vid('c3-e1v1', 'Punctuation for Class 3', 'punctuation marks class 3 english', '7m')],
    ),
    ch(
      'c3-e2',
      'English',
      '📚',
      'Reading comprehension',
      'Answer questions from a short passage.',
      [
        note('c3-e2n1', 'Exam trick', [
          'Underline key words in the question',
          'Find the answer line in the passage first',
          'Answer in full sentences, not just “yes”',
        ]),
      ],
      [vid('c3-e2v1', 'Compass reading class 3', 'reading comprehension class 3 passage', '8m')],
    ),
    ch(
      'c3-s1',
      'EVS',
      '🌿',
      'Our environment & safety',
      'Weather, plants around us and staying safe.',
      [
        note('c3-s1n1', 'Key points', [
          'Seasons: summer, monsoon, winter',
          'Trees give oxygen — plant more 🌳',
          'Never touch matches or sockets',
          'Emergency numbers: 112',
        ]),
      ],
      [vid('c3-s1v1', 'Environment class 3 EVS', 'our environment class 3 EVS', '7m')],
    ),
    ch(
      'c3-h1',
      'हिन्दी',
      '📝',
      'पत्र व वर्णन',
      'सरल पत्र लेखन और दृश्य वर्णन।',
      [
        note('c3-h1n1', 'पत्र के भाग', [
          'प्रिय / सेवा में, संबोधन',
          'विषय, मुख्य बात, धन्यवाद',
          'दिनांक और हस्ताक्षर',
        ]),
      ],
      [vid('c3-h1v1', 'हिन्दी पत्र लेखन कक्षा 3', 'हिन्दी पत्र लेखन कक्षा 3', '7m')],
    ),
  ],
  dashboard: {
  "headline": "Class 3 big thinker \ud83d\udcda",
  "focus": "Today: what is half of 24?",
  "subjects": [
    {
      "emoji": "\ud83e\uddee",
      "name": "Mathematics",
      "note": "Fractions intro"
    },
    {
      "emoji": "\ud83d\udcda",
      "name": "English",
      "note": "Punctuation"
    },
    {
      "emoji": "\ud83c\udf3f",
      "name": "EVS",
      "note": "Environment & safety"
    },
    {
      "emoji": "\ud83d\udcdd",
      "name": "\u0939\u093f\u0928\u094d\u0926\u0940",
      "note": "\u092a\u0924\u094d\u0930 \u0932\u0947\u0916\u0928"
    }
  ],
  "features": [
    {
      "id": "class-03-f1",
      "emoji": "\ud83d\udcda",
      "title": "My Class",
      "note": "Chapters, notes & videos",
      "to": "/kid/classes/class-03"
    },
    {
      "id": "class-03-f2",
      "emoji": "\ud83c\udfac",
      "title": "Lesson videos",
      "note": "Watch each topic",
      "to": "/kid/videos"
    },
    {
      "id": "class-03-f3",
      "emoji": "\ud83e\udde0",
      "title": "Practice quiz",
      "note": "Fractions & grammar",
      "to": "/kid/practice"
    },
    {
      "id": "class-03-f4",
      "emoji": "\ud83e\udd16",
      "title": "Ask Buddy",
      "note": "Doubts, instantly",
      "to": "/kid/buddy"
    },
    {
      "id": "class-03-f5",
      "emoji": "\u2b50",
      "title": "My stars",
      "note": "See your rewards",
      "to": "/kid/rewards"
    }
  ],
  "tip": "Draw the fraction before solving \u2014 pictures make maths almost impossible to get wrong."
},
};
