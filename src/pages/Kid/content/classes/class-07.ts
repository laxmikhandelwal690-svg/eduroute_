import { ch, note, vid, type ClassContent } from './types';

/** Class 7 */
export const CLASS_07: ClassContent = {
  id: 'class-07',
  label: 'Class 7',
  emoji: '⚗️',
  ageGroup: 'explorer',
  tagline: 'Algebra begins, acids & the Mughals',
  chapters: [
    ch(
      'c7-m1',
      'Mathematics',
      '📐',
      'Algebraic expressions',
      'Letters stand for unknown numbers.',
      [
        note('c7-m1n1', 'Key points', [
          'Term: 3x, 5, −7 are all terms',
          'Like terms add: 3x + 2x = 5x',
          'Coefficient: number before the letter (3 in 3x)',
          'Substitute x = 2 to find value: 3x + 1 = 7',
        ]),
      ],
      [vid('c7-m1v1', 'Algebraic expressions class 7', 'algebraic expressions class 7 maths', '9m')],
    ),
    ch(
      'c7-m2',
      'Mathematics',
      '📐',
      'Lines & angles',
      'Types of angles and parallel lines.',
      [
        note('c7-m2n1', 'Key points', [
          'Acute < 90°, right = 90°, obtuse > 90°, straight = 180°',
          'Vertically opposite angles are equal',
          'Complementary add to 90°, supplementary to 180°',
          'Interior angles on the same side of a transversal sum to 180°',
        ]),
      ],
      [vid('c7-m2v1', 'Lines and angles class 7', 'lines and angles class 7 geometry', '8m')],
    ),
    ch(
      'c7-s1',
      'Science',
      '🧪',
      'Acids, bases & salts',
      'The sour, bitter and neutral world of chemistry.',
      [
        note('c7-s1n1', 'Key points', [
          'Acid: sour taste, turns blue litmus red',
          'Base: bitter taste, slippery feel, red → blue litmus',
          'Neutralisation: acid + base → salt + water',
          'Antacid treats excess stomach acid',
        ]),
      ],
      [vid('c7-s1v1', 'Acids bases salts class 7', 'acids bases and salts class 7', '9m')],
    ),
    ch(
      'c7-s2',
      'Science',
      '🧪',
      'Heat & temperature',
      'Why things get hot and how we measure it.',
      [
        note('c7-s2n1', 'Key points', [
          'Heat flows from hot to cold until equal',
          'Temperature = average kinetic energy',
          'Clinical thermometer reads 35–42°C',
          'Conduction, convection, radiation — three transfer modes',
        ]),
      ],
      [vid('c7-s2v1', 'Heat and temperature class 7', 'heat temperature class 7 science', '8m')],
    ),
    ch(
      'c7-ss1',
      'Social Science',
      '🏰',
      'The Mughal Empire',
      'Key rulers and their contributions.',
      [
        note('c7-ss1n1', 'Timeline', [
          'Babur — founded the empire (1526, Panipat)',
          'Akbar — religious tolerance, Din-i-Ilahi',
          'Shah Jahan — Taj Mahal',
          'Aurangzeb — largest empire, later declined',
        ]),
      ],
      [vid('c7-ss1v1', 'Mughal empire class 7', 'mughal empire class 7 history', '10m')],
    ),
    ch(
      'c7-e1',
      'English',
      '📖',
      'Tenses & voice revision',
      'Master all tenses and active/passive basics.',
      [
        note('c7-e1n1', 'Key points', [
          '12 tenses: 3 times × 4 aspects (simple, continuous, perfect, perfect continuous)',
          'Present perfect: I have finished',
          'Passive with be + past participle',
          'Keep the tense same when converting',
        ]),
      ],
      [vid('c7-e1v1', 'All tenses class 7', 'all tenses english class 7', '10m')],
    ),
  ],
};
