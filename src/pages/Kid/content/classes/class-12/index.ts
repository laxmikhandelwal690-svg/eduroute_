import { ch, note, vid, type ClassContent } from '../types';

/** Class 12 — board year across all streams */
export const CLASS_12: ClassContent = {
  id: 'class-12',
  label: 'Class 12',
  emoji: '🏛️',
  ageGroup: 'senior',
  tagline: 'Final board year & future paths',
  chapters: [
    ch(
      'c12-ph',
      'Physics',
      '⚛️',
      'Electrostatics & current electricity',
      'Charges, fields, circuits and their laws.',
      [
        note('c12-phn1', 'Key points', [
          "Coulomb's law: F = kq₁q₂/r²",
          'Electric field E = F/q; potential V = W/q',
          'Gauss’s law: flux depends on enclosed charge',
          "Kirchhoff's laws: junction & loop rules",
        ]),
      ],
      [vid('c12-phv1', 'Electrostatics class 12', 'electrostatics class 12 physics', '14m')],
    ),
    ch(
      'c12-ch',
      'Chemistry',
      '🧪',
      'Solutions & electrochemistry',
      'Concentration, colligative properties and cells.',
      [
        note('c12-chn1', 'Key points', [
          'Molarity, molality, mole fraction',
          "Raoult's law: vapour pressure lowers with solute",
          'Nernst equation links E and concentration',
          'Electrolytic vs galvanic cells',
        ]),
      ],
      [vid('c12-chv1', 'Solutions class 12 chemistry', 'solutions and electrochemistry class 12', '13m')],
    ),
    ch(
      'c12-ma',
      'Mathematics',
      '📐',
      'Calculus — differentiation & integration',
      'Rates of change and areas under curves.',
      [
        note('c12-man1', 'Core toolkit', [
          'd/dx (xⁿ) = n·xⁿ⁻¹',
          'Chain rule: d/dx f(g(x)) = f′(g(x))·g′(x)',
          '∫xⁿ dx = xⁿ⁺¹/(n+1) + C',
          'Definite integral = F(b) − F(a)',
        ]),
      ],
      [vid('c12-mav1', 'Calculus class 12', 'differentiation integration class 12', '14m')],
    ),
    ch(
      'c12-bi',
      'Biology',
      '🧬',
      'Genetics, evolution & health',
      'Heredity, natural selection and human health.',
      [
        note('c12-bin1', 'Key points', [
          'Mendel’s laws: dominance & segregation',
          'DNA → RNA → protein (central dogma)',
          'Natural selection: variation + survival of fitter',
          'Immunity: innate vs adaptive; vaccines train memory cells',
        ]),
      ],
      [vid('c12-biv1', 'Genetics class 12 biology', 'genetics and evolution class 12', '13m')],
    ),
    ch(
      'c12-co',
      'Business Studies & Accountancy',
      '💼',
      'Management & financial statements',
      'How businesses plan, lead and report.',
      [
        note('c12-con1', 'Key points', [
          'Functions: planning, organising, staffing, directing, controlling',
          'Financial statements: Trading, P&L, Balance Sheet',
          'Balance sheet shows assets = liabilities + capital',
          'Marketing mix: 4Ps — product, price, place, promotion',
        ]),
      ],
      [vid('c12-cov1', 'Business studies class 12', 'business studies class 12 management', '12m')],
    ),
    ch(
      'c12-ec',
      'Economics',
      '📈',
      'Macroeconomics essentials',
      'National income, money and fiscal policy.',
      [
        note('c12-ecn1', 'Key points', [
          'GDP = C + I + G + (X − M)',
          'Inflation types: demand-pull, cost-push',
          'Repo rate = RBI lends to banks; CRR = cash banks keep',
          'Fiscal policy = government spending & taxes',
        ]),
      ],
      [vid('c12-ecv1', 'Macroeconomics class 12', 'macroeconomics class 12 national income', '13m')],
    ),
    ch(
      'c12-pa',
      'Political Science & Psychology',
      '🗳️',
      'World order & the human mind',
      'International institutions and psychology basics.',
      [
        note('c12-pan1', 'Key points', [
          'UN founded 1945; Security Council has 5 permanent members',
          'Cold War: two blocs, non-alignment movement',
          'Memory: sensory → short-term → long-term',
          'Learning: classical & operant conditioning',
        ]),
      ],
      [vid('c12-pav1', 'Political science class 12', 'world order cold war class 12', '12m')],
    ),
  ],
  dashboard: {
  "headline": "Class 12 final sprint \ud83c\udfdb\ufe0f",
  "focus": "Board year: one calculus problem + one physics revision daily.",
  "subjects": [
    {
      "emoji": "\u269b\ufe0f",
      "name": "Physics",
      "note": "Electrostatics & circuits"
    },
    {
      "emoji": "\ud83e\uddea",
      "name": "Chemistry",
      "note": "Solutions & cells"
    },
    {
      "emoji": "\ud83d\udcd0",
      "name": "Mathematics",
      "note": "Calculus toolkit"
    },
    {
      "emoji": "\ud83d\udcbc",
      "name": "Commerce & Arts",
      "note": "Business, economics, pol-science"
    }
  ],
  "features": [
    {
      "id": "class-12-f1",
      "emoji": "\ud83d\udcda",
      "title": "My Class",
      "note": "Chapters, notes & videos",
      "to": "/kid/classes/class-12"
    },
    {
      "id": "class-12-f2",
      "emoji": "\ud83c\udfac",
      "title": "Board videos",
      "note": "Topic explainers",
      "to": "/kid/videos"
    },
    {
      "id": "class-12-f3",
      "emoji": "\ud83e\udde0",
      "title": "Practice quiz",
      "note": "Board-level questions",
      "to": "/kid/practice"
    },
    {
      "id": "class-12-f4",
      "emoji": "\ud83e\udd16",
      "title": "Ask Buddy",
      "note": "Study plan & doubts",
      "to": "/kid/buddy"
    },
    {
      "id": "class-12-f5",
      "emoji": "\u2b50",
      "title": "My stars",
      "note": "See your rewards",
      "to": "/kid/rewards"
    }
  ],
  "tip": "Revise notes weekly, not yearly \u2014 spaced repetition is the board topper\u2019s secret.",
  "countdown": {
    "label": "March board season"
  }
},
};
