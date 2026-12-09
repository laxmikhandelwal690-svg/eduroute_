import { ch, note, vid, type ClassContent } from '../types';

/** Class 4 */
export const CLASS_04: ClassContent = {
  id: 'class-04',
  label: 'Class 4',
  emoji: '🧭',
  ageGroup: 'junior',
  tagline: 'Multiplication mastery & our country',
  chapters: [
    ch(
      'c4-m1',
      'Mathematics',
      '🧮',
      'Multiplication & division',
      'Tables to two-digit numbers and sharing equally.',
      [
        note('c4-m1n1', 'Key points', [
          'Multiply digit-by-digit, then add the rows',
          'Division is the opposite of multiplication',
          'Remainder is what is left over',
          'Check: quotient × divisor + remainder = dividend',
        ]),
      ],
      [vid('c4-m1v1', 'Multiplication class 4', 'multiplication two digit numbers class 4', '9m')],
    ),
    ch(
      'c4-m2',
      'Mathematics',
      '🧮',
      'Perimeter & area',
      'Distance around vs space inside.',
      [
        note('c4-m2n1', 'Key points', [
          'Perimeter of rectangle = 2 × (length + breadth)',
          'Area of rectangle = length × breadth',
          'Perimeter in cm, area in cm²',
          'Count squares inside to check area',
        ]),
      ],
      [vid('c4-m2v1', 'Perimeter and area class 4', 'perimeter and area class 4', '8m')],
    ),
    ch(
      'c4-e1',
      'English',
      '📚',
      'Adjectives & adverbs',
      'Describe things and how actions happen.',
      [
        note('c4-e1n1', 'Key points', [
          'Adjective describes a noun: tall boy, red ball',
          'Adverb describes a verb: she runs fast',
          '-ly often makes an adverb: quick → quickly',
          'Comparatives: tall → taller → tallest',
        ]),
      ],
      [vid('c4-e1v1', 'Adjectives adverbs class 4', 'adjectives and adverbs class 4 english', '7m')],
    ),
    ch(
      'c4-e2',
      'English',
      '📚',
      'Story writing',
      'Write a short story with a beginning, middle and end.',
      [
        note('c4-e2n1', 'Story plan', [
          'Beginning: who & where (introduce characters)',
          'Middle: a problem or adventure',
          'End: how it is solved + a lesson',
          'Use dialogue: “Run!” he shouted.',
        ]),
      ],
      [vid('c4-e2v1', 'Story writing for Class 4', 'story writing tips class 4', '8m')],
    ),
    ch(
      'c4-s1',
      'Social Science',
      '🌍',
      'Maps & continents',
      'Read maps and know the seven continents.',
      [
        note('c4-s1n1', 'Key points', [
          'Map keys/symbols explain what colours mean',
          'Compass: N-S-E-W (North up on most maps)',
          'Seven continents: Asia, Africa, N. America, S. America, Antarctica, Europe, Australia',
          'India is in Asia, in the northern hemisphere',
        ]),
      ],
      [vid('c4-s1v1', 'Maps and continents class 4', 'continents and maps class 4 social science', '8m')],
    ),
    ch(
      'c4-h1',
      'हिन्दी',
      '📝',
      'संधि व समास',
      'शब्दों को जोड़ने और तोड़ने के नियम।',
      [
        note('c4-h1n1', 'मुख्य बातें', [
          'स्वर संधि: देव + अद्भुत = देवाद्भुत',
          'व्यंजन संधि: नर + इंद्र = नरेंद्र',
          'तत्पुरुष समास: राजा का पुत्र = राजपुत्र',
          'अनेकार्थक शब्द: फल, वृक्ष',
        ]),
      ],
      [vid('c4-h1v1', 'संधि समास कक्षा 4', 'संधि और समास कक्षा 4 हिन्दी', '8m')],
    ),
  ],
  dashboard: {
  "headline": "Class 4 pathfinder \ud83e\udded",
  "focus": "Today: find the perimeter of your study table!",
  "subjects": [
    {
      "emoji": "\ud83e\uddee",
      "name": "Mathematics",
      "note": "Perimeter & area"
    },
    {
      "emoji": "\ud83d\udcda",
      "name": "English",
      "note": "Adjectives & stories"
    },
    {
      "emoji": "\ud83c\udf0d",
      "name": "Social Science",
      "note": "Maps & continents"
    },
    {
      "emoji": "\ud83d\udcdd",
      "name": "\u0939\u093f\u0928\u094d\u0926\u0940",
      "note": "\u0938\u0902\u0927\u093f \u0938\u092e\u093e\u0938"
    }
  ],
  "features": [
    {
      "id": "class-04-f1",
      "emoji": "\ud83d\udcda",
      "title": "My Class",
      "note": "Chapters, notes & videos",
      "to": "/kid/classes/class-04"
    },
    {
      "id": "class-04-f2",
      "emoji": "\ud83c\udfac",
      "title": "Lesson videos",
      "note": "Watch each topic",
      "to": "/kid/videos"
    },
    {
      "id": "class-04-f3",
      "emoji": "\ud83e\udde0",
      "title": "Practice quiz",
      "note": "Maths & maps",
      "to": "/kid/practice"
    },
    {
      "id": "class-04-f4",
      "emoji": "\ud83e\udd16",
      "title": "Ask Buddy",
      "note": "Doubts, instantly",
      "to": "/kid/buddy"
    },
    {
      "id": "class-04-f5",
      "emoji": "\u2b50",
      "title": "My stars",
      "note": "See your rewards",
      "to": "/kid/rewards"
    }
  ],
  "tip": "Learn one map skill a day \u2014 continents, compass, scale \u2014 and Social Science becomes easy marks."
},
};
