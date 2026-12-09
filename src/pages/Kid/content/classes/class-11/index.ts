import { ch, note, vid, type ClassContent } from '../types';

/** Class 11 — stream foundations (PCM / PCB / Commerce / Arts) */
export const CLASS_11: ClassContent = {
  id: 'class-11',
  label: 'Class 11',
  emoji: '🎓',
  ageGroup: 'senior',
  tagline: 'Stream foundations begin',
  chapters: [
    ch(
      'c11-ph',
      'Physics',
      '⚛️',
      'Units, dimensions & kinematics',
      'Measurement standards and motion in a line.',
      [
        note('c11-phn1', 'Key points', [
          'SI units: m, kg, s, A, K, mol, cd',
          'Dimensional formula: [M], [L], [T]',
          'v = u + at, s = ut + ½at², v² = u² + 2as',
          'Graph slope: v–t slope = acceleration',
        ]),
      ],
      [vid('c11-phv1', 'Kinematics class 11', 'kinematics motion class 11 physics', '13m')],
    ),
    ch(
      'c11-ch',
      'Chemistry',
      '🧪',
      'Mole concept & atomic structure',
      'Counting particles and reading the atom.',
      [
        note('c11-chn1', 'Key points', [
          '1 mole = 6.022 × 10²³ particles',
          'Moles = mass ÷ molar mass',
          'Quantum numbers describe electron state',
          'Aufbau: electrons fill lower energy orbitals first',
        ]),
      ],
      [vid('c11-chv1', 'Mole concept class 11', 'mole concept class 11 chemistry', '12m')],
    ),
    ch(
      'c11-ma',
      'Mathematics',
      '📐',
      'Sets, relations & functions',
      'The language of modern mathematics.',
      [
        note('c11-man1', 'Key points', [
          'Set: well-defined collection (roster & set-builder forms)',
          'Subset A ⊆ B: every element of A is in B',
          'Relation: subset of A × B',
          'Function: each input has exactly one output',
        ]),
      ],
      [vid('c11-mav1', 'Sets relations functions class 11', 'sets relations and functions class 11', '13m')],
    ),
    ch(
      'c11-bi',
      'Biology',
      '🧬',
      'The living world & cell',
      'Classification and the unit of life.',
      [
        note('c11-bin1', 'Key points', [
          'Five kingdom classification: Monera, Protista, Fungi, Plantae, Animalia',
          'Cell theory: all cells come from pre-existing cells',
          'Prokaryote = no nucleus; eukaryote = true nucleus',
          'Cell organelles: nucleus, mitochondria, ribosomes',
        ]),
      ],
      [vid('c11-biv1', 'Cell unit of life class 11', 'cell the unit of life class 11 biology', '12m')],
    ),
    ch(
      'c11-co',
      'Accountancy',
      '📊',
      'Accounting fundamentals',
      'Rules of debit/credit and the accounting equation.',
      [
        note('c11-con1', 'Key points', [
          'Assets = Liabilities + Capital',
          'Debit what comes in, credit what goes out',
          'Golden rules: personal, real, nominal accounts',
          'Journal → ledger → trial balance',
        ]),
      ],
      [vid('c11-cov1', 'Accountancy class 11 basics', 'accountancy fundamentals class 11', '12m')],
    ),
    ch(
      'c11-ec',
      'Economics',
      '📈',
      'Statistics & Indian economy basics',
      'Collect data and understand key indicators.',
      [
        note('c11-ecn1', 'Key points', [
          'Mean, median, mode — three averages',
          'GDP growth measures economic health',
          'Inflation = general rise in prices',
          'Demand law: price ↑, quantity demanded ↓',
        ]),
      ],
      [vid('c11-ecv1', 'Statistics economics class 11', 'statistics for economics class 11', '11m')],
    ),
    ch(
      'c11-hu',
      'History & Geography',
      '🏛️',
      'Ancient India & physical geography',
      'Civilisations and the shape of the land.',
      [
        note('c11-hun1', 'Key points', [
          'Indus Valley: Harappa, Mohenjo-daro, planned drains',
          'Vedic period: early & later Vedic society',
          'Physiographic divisions: mountains, plains, plateau, coast, islands',
          'Monsoon mechanism: differential heating of land & sea',
        ]),
      ],
      [vid('c11-huv1', 'Ancient india class 11 history', 'ancient india harappan class 11', '13m')],
    ),
  ],
  dashboard: {
  "headline": "Class 11 stream builder \ud83c\udf93",
  "focus": "Pick your stream focus \u2014 PCM, PCB, Commerce or Arts \u2014 and start today.",
  "subjects": [
    {
      "emoji": "\u269b\ufe0f",
      "name": "Physics",
      "note": "Kinematics & units"
    },
    {
      "emoji": "\ud83e\uddea",
      "name": "Chemistry",
      "note": "Mole & atomic structure"
    },
    {
      "emoji": "\ud83d\udcca",
      "name": "Commerce",
      "note": "Accountancy basics"
    },
    {
      "emoji": "\ud83c\udfdb\ufe0f",
      "name": "Arts",
      "note": "History & geography"
    }
  ],
  "features": [
    {
      "id": "class-11-f1",
      "emoji": "\ud83d\udcda",
      "title": "My Class",
      "note": "Chapters, notes & videos",
      "to": "/kid/classes/class-11"
    },
    {
      "id": "class-11-f2",
      "emoji": "\ud83c\udfac",
      "title": "Stream videos",
      "note": "PCM \u00b7 PCB \u00b7 Commerce \u00b7 Arts",
      "to": "/kid/videos"
    },
    {
      "id": "class-11-f3",
      "emoji": "\ud83e\udde0",
      "title": "Practice quiz",
      "note": "Foundation questions",
      "to": "/kid/practice"
    },
    {
      "id": "class-11-f4",
      "emoji": "\ud83e\udd16",
      "title": "Ask Buddy",
      "note": "Doubts, instantly",
      "to": "/kid/buddy"
    },
    {
      "id": "class-11-f5",
      "emoji": "\u2b50",
      "title": "My stars",
      "note": "See your rewards",
      "to": "/kid/rewards"
    }
  ],
  "tip": "Class 11 marks your stream for life \u2014 master the fundamentals before chasing entrance exams."
},
};
