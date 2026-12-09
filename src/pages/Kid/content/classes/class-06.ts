import { ch, note, vid, type ClassContent } from './types';

/** Class 6 */
export const CLASS_06: ClassContent = {
  id: 'class-06',
  label: 'Class 6',
  emoji: '🔭',
  ageGroup: 'explorer',
  tagline: 'Integers, cells & our past',
  chapters: [
    ch(
      'c6-m1',
      'Mathematics',
      '📐',
      'Integers & number line',
      'Numbers below zero and operations on them.',
      [
        note('c6-m1n1', 'Key points', [
          'Integers: … −3, −2, −1, 0, 1, 2, 3 …',
          'Left of zero = negative, right = positive',
          'Adding a negative: 5 + (−2) = 3',
          'Subtracting a negative: 5 − (−2) = 7',
        ]),
      ],
      [vid('c6-m1v1', 'Integers class 6', 'integers number line class 6 maths', '9m')],
    ),
    ch(
      'c6-m2',
      'Mathematics',
      '📐',
      'Ratio & proportion',
      'Compare two quantities and find equal ratios.',
      [
        note('c6-m2n1', 'Key points', [
          'Ratio: a : b (read “a to b”)',
          'Simplify: 4 : 6 = 2 : 3',
          'Proportion: 2:3 = 4:6 (cross products equal)',
          'Unitary method: find value of one first',
        ]),
      ],
      [vid('c6-m2v1', 'Ratio and proportion class 6', 'ratio and proportion class 6', '9m')],
    ),
    ch(
      'c6-s1',
      'Science',
      '🔬',
      'The living world — cells',
      'Every living thing is built from cells.',
      [
        note('c6-s1n1', 'Key points', [
          'Cell = smallest unit of life',
          'Plant cell has a cell wall; animal cell does not',
          'Tissues → organs → organ systems',
          'Microscope is needed to see most cells',
        ]),
      ],
      [vid('c6-s1v1', 'Cells class 6 science', 'cell unit of life class 6', '8m')],
    ),
    ch(
      'c6-s2',
      'Science',
      '🔬',
      'Motion & measurement',
      'How we measure distance and describe movement.',
      [
        note('c6-s2n1', 'Key points', [
          'Standard units: metre, centimetre, kilometre',
          '1 m = 100 cm, 1 km = 1000 m',
          'Rectilinear motion: straight line (a car on a road)',
          'Measure with a ruler from the zero mark',
        ]),
      ],
      [vid('c6-s2v1', 'Motion and measurement class 6', 'motion and measurement class 6 science', '8m')],
    ),
    ch(
      'c6-ss1',
      'Social Science',
      '🗺️',
      'Maps & the Earth',
      'Globe, latitudes and reading maps.',
      [
        note('c6-ss1n1', 'Key points', [
          'Equator divides Earth into N & S hemispheres',
          'Prime meridian divides E & W',
          'Scale shows real distance on a map',
          'Physical maps show mountains, rivers, plains',
        ]),
      ],
      [vid('c6-ss1v1', 'Maps class 6 social science', 'globe latitudes maps class 6', '9m')],
    ),
    ch(
      'c6-e1',
      'English',
      '📖',
      'Grammar: subject–verb agreement',
      'Singular subjects take singular verbs.',
      [
        note('c6-e1n1', 'Key points', [
          'The boy runs (singular) / The boys run (plural)',
          '“Each, every, either” take singular verbs',
          'Collective nouns usually take singular verbs',
          'Read the whole sentence before choosing',
        ]),
      ],
      [vid('c6-e1v1', 'Subject verb agreement class 6', 'subject verb agreement class 6 english', '7m')],
    ),
  ],
};
