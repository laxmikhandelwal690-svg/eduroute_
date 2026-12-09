import { ch, note, vid, type ClassContent } from './types';

/** Class 8 */
export const CLASS_08: ClassContent = {
  id: 'class-08',
  label: 'Class 8',
  emoji: '⚙️',
  ageGroup: 'explorer',
  tagline: 'Forces, compounds & the freedom struggle',
  chapters: [
    ch(
      'c8-m1',
      'Mathematics',
      '📐',
      'Linear equations in one variable',
      'Solve for x step by step.',
      [
        note('c8-m1n1', 'Key points', [
          'Goal: get x alone on one side',
          'Same number added/subtracted both sides keeps equality',
          '2x + 3 = 11 → 2x = 8 → x = 4',
          'Check by substituting back',
        ]),
      ],
      [vid('c8-m1v1', 'Linear equations class 8', 'linear equations in one variable class 8', '9m')],
    ),
    ch(
      'c8-m2',
      'Mathematics',
      '📐',
      'Mensuration — area & volume',
      'Formulas for 2D and 3D shapes.',
      [
        note('c8-m2n1', 'Formula card', [
          'Circle area = πr², circumference = 2πr',
          'Cuboid volume = l × b × h',
          'Cylinder volume = πr²h',
          'Write the formula first, then substitute',
        ]),
      ],
      [vid('c8-m2v1', 'Mensuration class 8', 'mensuration area volume class 8', '10m')],
    ),
    ch(
      'c8-s1',
      'Science',
      '🧪',
      'Chemical effects & combustion',
      'Electricity in solutions and how burning works.',
      [
        note('c8-s1n1', 'Key points', [
          'Pure water does not conduct; impure/acidic water does',
          'Electroplating protects metals from rust',
          'Combustion needs fuel + oxygen + heat (fire triangle)',
          'Slow combustion: rusting; rapid: burning',
        ]),
      ],
      [vid('c8-s1v1', 'Chemical effects class 8', 'chemical effects of electric current class 8', '9m')],
    ),
    ch(
      'c8-s2',
      'Science',
      '🧪',
      'Force & pressure',
      'Pushes, pulls and the pressure they create.',
      [
        note('c8-s2n1', 'Key points', [
          'Force changes state of motion or shape',
          'Pressure = force ÷ area (smaller area = more pressure)',
          'Atmospheric pressure is measured by a barometer',
          'Liquids exert pressure in all directions',
        ]),
      ],
      [vid('c8-s2v1', 'Force and pressure class 8', 'force and pressure class 8 science', '8m')],
    ),
    ch(
      'c8-ss1',
      'Social Science',
      '🇮🇳',
      'India’s freedom struggle',
      'From 1857 to the Quit India Movement.',
      [
        note('c8-ss1n1', 'Key milestones', [
          '1857 — First War of Independence',
          '1919 — Jallianwala Bagh massacre',
          '1930 — Dandi March (Salt Satyagraha)',
          '1942 — Quit India Movement; freedom in 1947',
        ]),
      ],
      [vid('c8-ss1v1', 'Freedom struggle class 8', 'indian freedom struggle class 8 history', '11m')],
    ),
    ch(
      'c8-e1',
      'English',
      '📖',
      'Reported speech & editing',
      'Tell what others said and fix errors.',
      [
        note('c8-e1n1', 'Key points', [
          'Direct → reported: “I am tired,” she said → she said she was tired',
          'Tense often shifts one step back',
          'Editing check: spelling, grammar, punctuation',
          'Read once for meaning, once for errors',
        ]),
      ],
      [vid('c8-e1v1', 'Reported speech class 8', 'reported speech class 8 english', '9m')],
    ),
  ],
};
