import { ch, note, vid, type ClassContent } from '../types';

/** Class 1 */
export const CLASS_01: ClassContent = {
  id: 'class-01',
  label: 'Class 1',
  emoji: '🎒',
  ageGroup: 'junior',
  tagline: 'Numbers up to 99 & first reading',
  chapters: [
    ch(
      'c1-m1',
      'Mathematics',
      '🧮',
      'Numbers up to 99',
      'Counting, place value and comparing numbers.',
      [
        note('c1-m1n1', 'Key points', [
          'Tens and ones: 47 = 4 tens + 7 ones',
          'Ascending: 12, 25, 47 — smallest first',
          'Descending: 76, 50, 19 — biggest first',
          'Greater than (>) and less than (<) signs',
        ]),
      ],
      [vid('c1-m1v1', 'Place value for Class 1', 'place value tens and ones class 1', '7m')],
    ),
    ch(
      'c1-m2',
      'Mathematics',
      '🧮',
      'Addition & subtraction within 20',
      'Fast facts and simple word problems.',
      [
        note('c1-m2n1', 'Key points', [
          'Number bonds: 7 + 3 = 10, 8 + 2 = 10',
          'Missing number: 5 + □ = 9 → 4',
          'Take away using fingers and pictures',
          'Read the word problem twice before solving',
        ]),
      ],
      [vid('c1-m2v1', 'Addition and subtraction class 1', 'addition subtraction within 20 class 1', '8m')],
    ),
    ch(
      'c1-e1',
      'English',
      '📚',
      'Reading short stories',
      'Read small passages and answer simple questions.',
      [
        note('c1-e1n1', 'How to read well', [
          'Point at each word as you read it',
          'New words: sound them out letter by letter',
          'After reading: who? what? where? — answer aloud',
        ]),
      ],
      [vid('c1-e1v1', 'Reading practice for Class 1', 'short story reading practice class 1', '7m')],
    ),
    ch(
      'c1-e2',
      'English',
      '📚',
      'Nouns & action words',
      'Name words and doing words.',
      [
        note('c1-e2n1', 'Key points', [
          'Noun = name of person/place/thing: Ravi, Delhi, ball',
          'Verb = action: run, eat, write',
          'Add “-ing” to show doing now: run → running',
          'A / an / the come before nouns (a ball, an apple)',
        ]),
      ],
      [vid('c1-e2v1', 'Nouns and verbs for Class 1', 'nouns and verbs for class 1 kids', '6m')],
    ),
    ch(
      'c1-s1',
      'EVS',
      '🌿',
      'My body & my family',
      'Parts of the body and people at home.',
      [
        note('c1-s1n1', 'Key points', [
          'Head, arms, legs, fingers, toes',
          'Five senses help us explore',
          'Family: parents, brother, sister, grandparents',
          'Keep body clean — bathe, brush, trim nails',
        ]),
      ],
      [vid('c1-s1v1', 'Parts of body for Class 1', 'parts of the body for class 1', '6m')],
    ),
    ch(
      'c1-h1',
      'हिन्दी',
      '📝',
      'वर्णमाला व शब्द',
      'पहले वाक्य और छोटी कविताएँ।',
      [
        note('c1-h1n1', 'मुख्य बातें', [
          'स्वर और व्यंजन दोबारा दोहराएँ',
          '2–3 शब्दों के वाक्य बनाएँ: “मैं खेलता हूँ”',
          'आम की कविता याद करें',
        ]),
      ],
      [vid('c1-h1v1', 'हिन्दी कक्षा 1 पाठ', 'हिन्दी कक्षा 1 वाक्य बनाना', '6m')],
    ),
  ],
  dashboard: {
  "headline": "Class 1 explorer, reporting in \ud83c\udf92",
  "focus": "Today: master numbers up to 99!",
  "subjects": [
    {
      "emoji": "\ud83e\uddee",
      "name": "Mathematics",
      "note": "Numbers to 99"
    },
    {
      "emoji": "\ud83d\udcda",
      "name": "English",
      "note": "Short stories"
    },
    {
      "emoji": "\ud83c\udf3f",
      "name": "EVS",
      "note": "My body & family"
    },
    {
      "emoji": "\ud83d\udcdd",
      "name": "\u0939\u093f\u0928\u094d\u0926\u0940",
      "note": "\u0935\u093e\u0915\u094d\u092f \u0930\u091a\u0928\u093e"
    }
  ],
  "features": [
    {
      "id": "class-01-f1",
      "emoji": "\ud83d\udcda",
      "title": "My Class",
      "note": "Chapters, notes & videos",
      "to": "/kid/classes/class-01"
    },
    {
      "id": "class-01-f2",
      "emoji": "\ud83c\udfac",
      "title": "Lesson videos",
      "note": "Watch each topic",
      "to": "/kid/videos"
    },
    {
      "id": "class-01-f3",
      "emoji": "\ud83e\udde0",
      "title": "Practice quiz",
      "note": "Maths & EVS quiz",
      "to": "/kid/practice"
    },
    {
      "id": "class-01-f4",
      "emoji": "\ud83e\udd16",
      "title": "Ask Buddy",
      "note": "Doubts, instantly",
      "to": "/kid/buddy"
    },
    {
      "id": "class-01-f5",
      "emoji": "\u2b50",
      "title": "My stars",
      "note": "See your rewards",
      "to": "/kid/rewards"
    }
  ],
  "tip": "Use your fingers for addition \u2014 then check by counting objects around you."
},
};
