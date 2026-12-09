import { ch, note, vid, type ClassContent } from '../types';

/** LKG — sounds, shapes, counting fun and stories. */
export const CLASS_LKG: ClassContent = {
  id: 'lkg',
  label: 'LKG',
  emoji: '🌼',
  ageGroup: 'magic',
  tagline: 'Sounds, shapes & counting fun',
  chapters: [
    ch(
      'lkg-1',
      'Alphabet',
      '🔤',
      'Letter sounds N–Z',
      'Finish the alphabet and start blending sounds.',
      [
        note('lkg-1n1', 'Letters to know', [
          'N n, O o, P p, Q q, R r, S s, T t',
          'U u, V v, W w, X x, Y y, Z z',
          'B + A-T = BAT! Blend the sounds',
          'Capitals (A) and small letters (a) match',
        ]),
      ],
      [vid('lkg-1v1', 'Alphabet N to Z for kids', 'alphabet N to Z sounds for kids', '4m')],
    ),
    ch(
      'lkg-2',
      'Numbers',
      '🔢',
      'Numbers 11–20 & shapes',
      'Count beyond ten and meet basic shapes.',
      [
        note('lkg-2n1', 'Numbers 11–20', [
          '11 12 13 14 15 16 17 18 19 20',
          '11 has two ones — “eleven”',
          'Count coins or beads in groups of 10',
        ]),
        note('lkg-2n2', 'Shapes', [
          'Circle ⭕ — round, no corners',
          'Square ⬛ — 4 equal sides',
          'Triangle 🔺 — 3 sides',
          'Rectangle — 2 long, 2 short sides',
        ]),
      ],
      [vid('lkg-2v1', 'Shapes and colours for kids', 'shapes colours song LKG', '4m')],
    ),
    ch(
      'lkg-3',
      'Rhymes',
      '🎵',
      'Action rhymes',
      'Rhymes with claps, jumps and actions.',
      [
        note('lkg-3n1', 'Sing & act', [
          'Head, Shoulders, Knees and Toes',
          'If You Are Happy and You Know It',
          'Wheels on the Bus — do the actions!',
        ]),
      ],
      [vid('lkg-3v1', 'Action rhymes for kids', 'action rhymes for kids LKG', '4m')],
    ),
    ch(
      'lkg-4',
      'Stories',
      '📖',
      'Tiny story time',
      'Short stories with a little lesson.',
      [
        note('lkg-4n1', 'Stories to hear', [
          'The Lion and the Mouse — kindness wins',
          'The Thirsty Crow — think smart',
          'Tortoise and Hare — slow and steady',
        ]),
      ],
      [vid('lkg-4v1', 'The Thirsty Crow story', 'thirsty crow story for kids', '5m')],
    ),
  ],
  dashboard: {
  "headline": "Ready, set, learn \ud83c\udf3c",
  "focus": "Today: trace letters N\u2013Z and count to 20!",
  "subjects": [
    {
      "emoji": "\ud83d\udd24",
      "name": "Letter sounds",
      "note": "N\u2013Z"
    },
    {
      "emoji": "\ud83d\udd22",
      "name": "Numbers 11\u201320",
      "note": "Count big!"
    },
    {
      "emoji": "\ud83d\udcd6",
      "name": "Stories",
      "note": "Tiny tales"
    },
    {
      "emoji": "\ud83c\udf3f",
      "name": "My world",
      "note": "Body & family"
    }
  ],
  "features": [
    {
      "id": "lkg-f1",
      "emoji": "\ud83d\udcda",
      "title": "My Class",
      "note": "Chapters, notes & videos",
      "to": "/kid/classes/lkg"
    },
    {
      "id": "lkg-f2",
      "emoji": "\ud83c\udfac",
      "title": "Story videos",
      "note": "Watch & listen",
      "to": "/kid/videos"
    },
    {
      "id": "lkg-f3",
      "emoji": "\ud83e\udde9",
      "title": "Practice play",
      "note": "Quick quiz time",
      "to": "/kid/practice"
    },
    {
      "id": "lkg-f4",
      "emoji": "\ud83e\udd16",
      "title": "Ask Buddy",
      "note": "Your learning friend",
      "to": "/kid/buddy"
    },
    {
      "id": "lkg-f5",
      "emoji": "\u2b50",
      "title": "My stars",
      "note": "See your rewards",
      "to": "/kid/rewards"
    }
  ],
  "tip": "Read one small story every day \u2014 even if you just look at the pictures first."
},
};
