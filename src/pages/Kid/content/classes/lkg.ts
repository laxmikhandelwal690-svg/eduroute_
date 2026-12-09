import { ch, note, vid, type ClassContent } from './types';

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
};
