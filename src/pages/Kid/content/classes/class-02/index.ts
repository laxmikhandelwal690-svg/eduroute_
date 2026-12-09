import { ch, note, vid, type ClassContent } from '../types';

/** Class 2 */
export const CLASS_02: ClassContent = {
  id: 'class-02',
  label: 'Class 2',
  emoji: '🎈',
  ageGroup: 'junior',
  tagline: 'Three-digit numbers & growing readers',
  chapters: [
    ch(
      'c2-m1',
      'Mathematics',
      '🧮',
      'Numbers up to 999',
      'Place value of three-digit numbers.',
      [
        note('c2-m1n1', 'Key points', [
          'Hundreds, tens, ones: 356 = 3 h + 5 t + 6 o',
          'Skip counting: 2s, 5s, 10s, 100s',
          'Number line helps to add and subtract',
          'Expanded form: 480 = 400 + 80',
        ]),
      ],
      [vid('c2-m1v1', 'Three digit numbers class 2', 'place value class 2 three digit numbers', '7m')],
    ),
    ch(
      'c2-m2',
      'Mathematics',
      '🧮',
      'Multiplication tables 2–10',
      'Tables are the shortcut to fast maths.',
      [
        note('c2-m2n1', 'Tables strategy', [
          'Learn 2, 5, 10 first — patterns are easy',
          '3 × 4 = 4 + 4 + 4 (repeated addition)',
          'Table of 10 always ends in 0',
          'Practise 5 minutes daily — no cramming',
        ]),
      ],
      [vid('c2-m2v1', 'Times tables 2 to 10', 'multiplication tables 2 to 10 class 2', '9m')],
    ),
    ch(
      'c2-e1',
      'English',
      '📚',
      'Tenses: past, present, future',
      'When did it happen? — verb tense basics.',
      [
        note('c2-e1n1', 'Key points', [
          'Present: I play every day',
          'Past: I played yesterday (-ed)',
          'Future: I will play tomorrow',
          'Time words help: now / yesterday / tomorrow',
        ]),
      ],
      [vid('c2-e1v1', 'Tenses for Class 2', 'past present future tense class 2', '8m')],
    ),
    ch(
      'c2-e2',
      'English',
      '📚',
      'Comprehension & spelling',
      'Understand passages and spell tricky words.',
      [
        note('c2-e2n1', 'Key points', [
          'Read once for meaning, once for details',
          'Spell by chunks: bed-room, sun-flow-er',
          'Write 5 new words in a copy daily',
        ]),
      ],
      [vid('c2-e2v1', 'Reading comprehension class 2', 'reading comprehension class 2 kids', '7m')],
    ),
    ch(
      'c2-s1',
      'EVS',
      '🌿',
      'Plants, animals & water',
      'How living things live and grow.',
      [
        note('c2-s1n1', 'Key points', [
          'Plant parts: root, stem, leaves, flower',
          'Herbivores eat plants; carnivores eat meat',
          'Water cycle basics: evaporation → clouds → rain',
          'Save water — close the tap 🚰',
        ]),
      ],
      [vid('c2-s1v1', 'Plants and animals class 2', 'plants animals EVS class 2', '7m')],
    ),
    ch(
      'c2-h1',
      'हिन्दी',
      '📝',
      'वाक्य व रचना',
      'शुद्ध वर्णन और छोटे वाक्य।',
      [
        note('c2-h1n1', 'मुख्य बातें', [
          'मात्रा सही लगाएँ: कक्षा, बगीचा',
          'एक ही अर्थ के पर्यायवाची शब्द सीखें',
          '3–4 वाक्यों का छोटा वर्णन लिखें',
        ]),
      ],
      [vid('c2-h1v1', 'हिन्दी कक्षा 2 वाक्य रचना', 'हिन्दी कक्षा 2 वाक्य रचना', '6m')],
    ),
  ],
  dashboard: {
  "headline": "Class 2 high-flyer \ud83c\udf88",
  "focus": "Today: learn times tables 2 to 5!",
  "subjects": [
    {
      "emoji": "\ud83e\uddee",
      "name": "Mathematics",
      "note": "3-digit numbers"
    },
    {
      "emoji": "\ud83d\udcda",
      "name": "English",
      "note": "Tenses"
    },
    {
      "emoji": "\ud83c\udf3f",
      "name": "EVS",
      "note": "Plants & water"
    },
    {
      "emoji": "\ud83d\udcdd",
      "name": "\u0939\u093f\u0928\u094d\u0926\u0940",
      "note": "\u0936\u0941\u0926\u094d\u0927 \u0935\u0930\u094d\u0923\u0928"
    }
  ],
  "features": [
    {
      "id": "class-02-f1",
      "emoji": "\ud83d\udcda",
      "title": "My Class",
      "note": "Chapters, notes & videos",
      "to": "/kid/classes/class-02"
    },
    {
      "id": "class-02-f2",
      "emoji": "\ud83c\udfac",
      "title": "Lesson videos",
      "note": "Watch each topic",
      "to": "/kid/videos"
    },
    {
      "id": "class-02-f3",
      "emoji": "\ud83e\udde0",
      "title": "Practice quiz",
      "note": "Tables & grammar",
      "to": "/kid/practice"
    },
    {
      "id": "class-02-f4",
      "emoji": "\ud83e\udd16",
      "title": "Ask Buddy",
      "note": "Doubts, instantly",
      "to": "/kid/buddy"
    },
    {
      "id": "class-02-f5",
      "emoji": "\u2b50",
      "title": "My stars",
      "note": "See your rewards",
      "to": "/kid/rewards"
    }
  ],
  "tip": "Tables in 5-minute daily bursts stick better than cramming the night before."
},
};
