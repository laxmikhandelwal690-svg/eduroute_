import { ch, note, vid, type ClassContent } from '../types';

/** Nursery — first playful steps: letters, numbers, rhymes, habits. */
export const CLASS_NURSERY: ClassContent = {
  id: 'nursery',
  label: 'Nursery',
  emoji: '🧸',
  ageGroup: 'magic',
  tagline: 'First letters, numbers & rhymes',
  chapters: [
    ch(
      'nur-1',
      'Alphabet',
      '🔤',
      'Letter sounds A–M',
      'Meet the first half of the alphabet and their sounds.',
      [
        note('nur-1n1', 'Letters to know', [
          'A a, B b, C c, D d, E e, F f, G g',
          'H h, I i, J j, K k, L l, M m',
          'Each letter has a SOUND — say it out loud',
          'A is for Apple 🍎 — “aah” sound',
        ]),
        note('nur-1n2', 'Fun practice', [
          'Point at a letter and say its sound',
          'Find letters on cereal boxes & signs',
          'Trace A, B, C in the air with your finger',
        ]),
      ],
      [vid('nur-1v1', 'Alphabet song A–M', 'alphabet song A to M for nursery', '4m')],
    ),
    ch(
      'nur-2',
      'Numbers',
      '🔢',
      'Counting 1–10',
      'Count, touch and say numbers from 1 to 10.',
      [
        note('nur-2n1', 'Numbers to know', [
          '1 2 3 4 5 6 7 8 9 10',
          'Count with fingers 🖐️ — one hand is 5',
          'Count toys, steps, biscuits out loud',
          'Biggest here is 10, smallest is 1',
        ]),
      ],
      [vid('nur-2v1', 'Counting 1 to 10 for kids', 'counting 1 to 10 nursery class', '5m')],
    ),
    ch(
      'nur-3',
      'Rhymes',
      '🎵',
      'My first rhymes',
      'Sing along with classic nursery rhymes.',
      [
        note('nur-3n1', 'Rhymes to sing', [
          'Twinkle, Twinkle, Little Star ⭐',
          'Johnny Johnny Yes Papa',
          'The Wheel on the Bus',
          'Clap on the beat while you sing!',
        ]),
      ],
      [
        vid('nur-3v1', 'Twinkle Twinkle Little Star', 'twinkle twinkle little star nursery rhyme', '3m'),
        vid('nur-3v2', 'Johny Johny Yes Papa rhyme', 'johny johny yes papa rhyme', '3m'),
      ],
    ),
    ch(
      'nur-4',
      'Good Habits',
      '🌱',
      'Daily good habits',
      'Small habits that keep us happy and healthy.',
      [
        note('nur-4n1', 'Every day', [
          'Brush twice a day 🪥',
          'Wash hands before eating',
          'Say “please” and “thank you”',
          'Sleep on time and share toys',
        ]),
      ],
      [vid('nur-4v1', 'Good habits song for kids', 'good habits song for kids nursery', '4m')],
    ),
  ],
  dashboard: {
  "headline": "Little steps, big smiles \ud83e\uddf8",
  "focus": "Today: sing the alphabet and count to 10!",
  "subjects": [
    {
      "emoji": "\ud83d\udd24",
      "name": "Alphabet",
      "note": "A\u2013M sounds"
    },
    {
      "emoji": "\ud83d\udd22",
      "name": "Numbers",
      "note": "Count 1\u201310"
    },
    {
      "emoji": "\ud83c\udfb5",
      "name": "Rhymes",
      "note": "Sing along"
    },
    {
      "emoji": "\ud83c\udfa8",
      "name": "Colours",
      "note": "Red, blue, green"
    }
  ],
  "features": [
    {
      "id": "nursery-f1",
      "emoji": "\ud83d\udcda",
      "title": "My Class",
      "note": "Chapters, notes & videos",
      "to": "/kid/classes/nursery"
    },
    {
      "id": "nursery-f2",
      "emoji": "\ud83c\udfac",
      "title": "Alphabet videos",
      "note": "Songs & cartoons",
      "to": "/kid/videos"
    },
    {
      "id": "nursery-f3",
      "emoji": "\ud83e\udde9",
      "title": "Play practice",
      "note": "Fun little quiz",
      "to": "/kid/practice"
    },
    {
      "id": "nursery-f4",
      "emoji": "\ud83e\udd16",
      "title": "Ask Buddy",
      "note": "Your learning friend",
      "to": "/kid/buddy"
    },
    {
      "id": "nursery-f5",
      "emoji": "\u2b50",
      "title": "My stars",
      "note": "See your rewards",
      "to": "/kid/rewards"
    }
  ],
  "tip": "Learn through play \u2014 10 minutes of rhymes beats an hour of sitting still."
},
};
