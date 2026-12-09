import { ch, note, vid, type ClassContent } from '../types';

/** Class 10 — board year */
export const CLASS_10: ClassContent = {
  id: 'class-10',
  label: 'Class 10',
  emoji: '🎓',
  ageGroup: 'excellence',
  tagline: 'Board year — revision & practice',
  chapters: [
    ch(
      'c10-m1',
      'Mathematics',
      '📐',
      'Quadratic equations & AP',
      'Roots of quadratics and arithmetic progressions.',
      [
        note('c10-m1n1', 'Key points', [
          'Quadratic: ax² + bx + c = 0, a ≠ 0',
          'Discriminant D = b² − 4ac decides real roots',
          'AP: aₙ = a + (n−1)d; sum Sₙ = n/2 [2a + (n−1)d]',
          'Factorise first; formula only if needed',
        ]),
      ],
      [vid('c10-m1v1', 'Quadratic equations class 10', 'quadratic equations class 10 tricks', '12m')],
    ),
    ch(
      'c10-m2',
      'Mathematics',
      '📐',
      'Trigonometry & coordinate geometry',
      'Ratios, identities and straight lines.',
      [
        note('c10-m2n1', 'Formula card', [
          'sin²θ + cos²θ = 1',
          'tan θ = sin θ / cos θ',
          'Distance formula: √[(x₂−x₁)² + (y₂−y₁)²]',
          'Section formula for internal division',
        ]),
      ],
      [vid('c10-m2v1', 'Trigonometry class 10', 'trigonometry class 10 basics', '12m')],
    ),
    ch(
      'c10-s1',
      'Science',
      '⚡',
      'Electricity & magnetism',
      'Current, resistance and magnetic effects.',
      [
        note('c10-s1n1', 'Key points', [
          'Ohm’s law: V = IR',
          'Series: R = R₁+R₂+R₃; parallel: 1/R = 1/R₁+1/R₂',
          'Power P = VI = I²R',
          'Magnetic field lines emerge from N and enter S',
        ]),
      ],
      [vid('c10-s1v1', 'Electricity class 10', 'electricity ohms law class 10', '12m')],
    ),
    ch(
      'c10-s2',
      'Science',
      '🧪',
      'Chemical reactions & acids',
      'Types of reactions and pH in daily life.',
      [
        note('c10-s2n1', 'Key points', [
          'Combination, decomposition, displacement, double displacement',
          'Oxidation = gain of oxygen; reduction = loss',
          'pH < 7 acidic, = 7 neutral, > 7 basic',
          'Acid + base → salt + water (neutralisation)',
        ]),
      ],
      [vid('c10-s2v1', 'Chemical reactions class 10', 'chemical reactions class 10 chemistry', '11m')],
    ),
    ch(
      'c10-s3',
      'Science',
      '🌿',
      'Life processes & reproduction',
      'How living organisms function and reproduce.',
      [
        note('c10-s3n1', 'Key points', [
          'Life processes: nutrition, respiration, transport, excretion',
          'Double circulation: pulmonary + systemic',
          'Photosynthesis: CO₂ + H₂O → glucose + O₂ (light)',
          'Reproduction: asexual vs sexual',
        ]),
      ],
      [vid('c10-s3v1', 'Life processes class 10', 'life processes class 10 biology', '12m')],
    ),
    ch(
      'c10-e1',
      'English',
      '📖',
      'Board writing formats',
      'Letters, reports and analytical paragraphs.',
      [
        note('c10-e1n1', 'Marks-winning structure', [
          'Follow the exact format markers expect',
          'Introduction — body — conclusion every time',
          'Word limit: don’t overshoot, don’t undershoot',
          'Leave 5 minutes to proofread',
        ]),
      ],
      [vid('c10-e1v1', 'Board english writing class 10', 'class 10 english writing formats board', '10m')],
    ),
    ch(
      'c10-ss1',
      'Social Science',
      '🗳️',
      'Economics & the modern world',
      'Sectors of the economy and globalisation.',
      [
        note('c10-ss1n1', 'Key points', [
          'Primary: agriculture; Secondary: manufacturing; Tertiary: services',
          'GDP = value of final goods & services produced',
          'Liberalisation = fewer government controls',
          'MNCs operate across many countries',
        ]),
      ],
      [vid('c10-ss1v1', 'Economics class 10', 'sectors economy class 10 social science', '11m')],
    ),
  ],
  dashboard: {
  "headline": "Class 10 board warrior \ud83c\udf93",
  "focus": "Board season ahead \u2014 revise V = IR and the quadratic formula today!",
  "subjects": [
    {
      "emoji": "\ud83d\udcd0",
      "name": "Mathematics",
      "note": "Quadratics & trigonometry"
    },
    {
      "emoji": "\u26a1",
      "name": "Science",
      "note": "Electricity & life processes"
    },
    {
      "emoji": "\ud83d\uddf3\ufe0f",
      "name": "Social Science",
      "note": "Economics & modern world"
    },
    {
      "emoji": "\ud83d\udcd6",
      "name": "English",
      "note": "Board writing formats"
    }
  ],
  "features": [
    {
      "id": "class-10-f1",
      "emoji": "\ud83d\udcda",
      "title": "My Class",
      "note": "Chapters, notes & videos",
      "to": "/kid/classes/class-10"
    },
    {
      "id": "class-10-f2",
      "emoji": "\ud83c\udfac",
      "title": "Board videos",
      "note": "Topic explainers",
      "to": "/kid/videos"
    },
    {
      "id": "class-10-f3",
      "emoji": "\ud83e\udde0",
      "title": "Practice quiz",
      "note": "Board-level questions",
      "to": "/kid/practice"
    },
    {
      "id": "class-10-f4",
      "emoji": "\ud83e\udd16",
      "title": "Ask Buddy",
      "note": "Doubts, instantly",
      "to": "/kid/buddy"
    },
    {
      "id": "class-10-f5",
      "emoji": "\u2b50",
      "title": "My stars",
      "note": "See your rewards",
      "to": "/kid/rewards"
    }
  ],
  "tip": "Solve one previous-year question set every Sunday \u2014 patterns repeat more than you think.",
  "countdown": {
    "label": "March board season"
  }
},
};
