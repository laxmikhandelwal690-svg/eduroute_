/**
 * 🧒 KID-ONLY course catalogue (Nursery → Class 12).
 * New folder, new content: the college catalogue in src/data/mockData.ts
 * is NEVER imported by the kid section — the two stay fully separate.
 * Shape matches the shared Course type so the kid UI can render it.
 */
import type { Course } from '../../../types';
import type { AgeGroupKey } from '../../../design/ageGroups';

export type KidCourse = Course & { ageGroups: AgeGroupKey[] };

const IMG = [
  'https://images.unsplash.com/photo-1507608616759-54f48f0af0ee?auto=format&fit=crop&w=1600&q=85',
  'https://images.unsplash.com/photo-1511578314322-379afb476865?w=1600&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&auto=format&fit=crop&q=60',
  'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80',
  'https://images.unsplash.com/photo-1571645163064-77faa9676a46?q=80&w=1170&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1616499535171-a3ca97f87a7d?q=80&w=1170&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&auto=format&fit=crop&q=80',
];

const img = (i: number) => IMG[i % IMG.length];

const lesson = (id: string, title: string, duration: string, type: 'video' | 'reading' | 'quiz' = 'video') => ({
  id,
  title,
  duration,
  type,
  completed: false,
});

export const KID_COURSES: KidCourse[] = [
  /* ---------- Nursery · LKG · UKG ---------- */
  {
    id: 'k1',
    title: 'Alphabet Adventures A–Z',
    description: 'Letter sounds, phonics and playful recognition for early readers.',
    instructor: 'EduRoute Kids',
    thumbnail: img(0),
    duration: '4 hours',
    level: 'Beginner',
    category: 'Pre-School',
    rating: 4.9,
    students: 4820,
    price: 0,
    ageGroups: ['magic'],
    modules: [
      {
        id: 'k1m1',
        title: 'Letter sounds A–M',
        lessons: [
          lesson('k1l1', 'Meet the letters A, B, C', '6m'),
          lesson('k1l2', 'Sound it out: D to H', '7m'),
          lesson('k1l3', 'Sing along: I to M', '5m', 'reading'),
        ],
      },
      {
        id: 'k1m2',
        title: 'Letter sounds N–Z',
        lessons: [
          lesson('k1l4', 'Letters N to R', '6m'),
          lesson('k1l5', 'Letters S to W', '6m'),
          lesson('k1l6', 'Finish strong: X, Y, Z', '5m', 'reading'),
        ],
      },
      {
        id: 'k1m3',
        title: 'Phonics fun',
        lessons: [
          lesson('k1l7', 'First word sounds', '7m'),
          lesson('k1l8', 'Rhyme time with letters', '6m', 'quiz'),
        ],
      },
    ],
  },
  {
    id: 'k2',
    title: 'Number Fun 1–50',
    description: 'Counting, number recognition, shapes and patterns through play.',
    instructor: 'EduRoute Kids',
    thumbnail: img(1),
    duration: '3.5 hours',
    level: 'Beginner',
    category: 'Pre-School',
    rating: 4.9,
    students: 5130,
    price: 0,
    ageGroups: ['magic'],
    modules: [
      {
        id: 'k2m1',
        title: 'Counting & numbers',
        lessons: [
          lesson('k2l1', 'Count 1 to 10', '6m'),
          lesson('k2l2', 'Count 11 to 30', '7m'),
          lesson('k2l3', 'Count 31 to 50', '7m'),
        ],
      },
      {
        id: 'k2m2',
        title: 'Shapes & patterns',
        lessons: [
          lesson('k2l4', 'Circle, square, triangle', '6m'),
          lesson('k2l5', 'What comes next? Patterns', '6m', 'reading'),
        ],
      },
    ],
  },
  {
    id: 'k3',
    title: 'Rhymes & Good Habits',
    description: 'Classic nursery rhymes, story time and everyday good habits.',
    instructor: 'EduRoute Kids',
    thumbnail: img(2),
    duration: '3 hours',
    level: 'Beginner',
    category: 'Pre-School',
    rating: 4.8,
    students: 6010,
    price: 0,
    ageGroups: ['magic'],
    modules: [
      {
        id: 'k3m1',
        title: 'Nursery rhymes',
        lessons: [
          lesson('k3l1', 'Twinkle twinkle little star', '4m'),
          lesson('k3l2', 'Johny Johny yes papa', '4m'),
          lesson('k3l3', 'Wheel on the bus', '4m'),
        ],
      },
      {
        id: 'k3m2',
        title: 'Story time',
        lessons: [
          lesson('k3l4', 'The lion and the mouse', '8m', 'reading'),
          lesson('k3l5', 'Good habits song', '5m', 'reading'),
        ],
      },
    ],
  },

  /* ---------- Class 1–5 ---------- */
  {
    id: 'k4',
    title: 'Maths Mastery Class 1–5',
    description: 'Numbers, addition, subtraction, shapes and measurement made simple.',
    instructor: 'EduRoute Kids',
    thumbnail: img(3),
    duration: '8 hours',
    level: 'Beginner',
    category: 'Junior School',
    rating: 4.9,
    students: 7420,
    price: 0,
    ageGroups: ['junior'],
    modules: [
      {
        id: 'k4m1',
        title: 'Big numbers',
        lessons: [
          lesson('k4l1', 'Place value up to 9999', '9m'),
          lesson('k4l2', 'Comparing & ordering numbers', '8m'),
          lesson('k4l3', 'Rounding to nearest 10', '7m', 'reading'),
        ],
      },
      {
        id: 'k4m2',
        title: 'Addition & subtraction',
        lessons: [
          lesson('k4l4', 'Addition with carrying', '10m'),
          lesson('k4l5', 'Subtraction with borrowing', '10m'),
          lesson('k4l6', 'Word problems practice', '9m', 'quiz'),
        ],
      },
      {
        id: 'k4m3',
        title: 'Shapes & measures',
        lessons: [
          lesson('k4l7', '2D and 3D shapes', '7m'),
          lesson('k4l8', 'Length, weight & time', '8m'),
        ],
      },
    ],
  },
  {
    id: 'k5',
    title: 'English Reading & Grammar 1–5',
    description: 'Reading practice, grammar basics and confident writing skills.',
    instructor: 'EduRoute Kids',
    thumbnail: img(4),
    duration: '7 hours',
    level: 'Beginner',
    category: 'Junior School',
    rating: 4.8,
    students: 6890,
    price: 0,
    ageGroups: ['junior'],
    modules: [
      {
        id: 'k5m1',
        title: 'Reading practice',
        lessons: [
          lesson('k5l1', 'Reading short stories', '9m'),
          lesson('k5l2', 'Finding the main idea', '8m', 'reading'),
        ],
      },
      {
        id: 'k5m2',
        title: 'Grammar basics',
        lessons: [
          lesson('k5l3', 'Nouns & pronouns', '9m'),
          lesson('k5l4', 'Verbs & tenses', '10m'),
          lesson('k5l5', 'Articles & prepositions', '8m'),
        ],
      },
      {
        id: 'k5m3',
        title: 'Writing skills',
        lessons: [
          lesson('k5l6', 'Sentence building', '8m'),
          lesson('k5l7', 'My daily diary', '7m', 'reading'),
        ],
      },
    ],
  },
  {
    id: 'k6',
    title: 'EVS & Science 1–5',
    description: 'Our body, plants, animals and the environment around us.',
    instructor: 'EduRoute Kids',
    thumbnail: img(5),
    duration: '6 hours',
    level: 'Beginner',
    category: 'Junior School',
    rating: 4.9,
    students: 5540,
    price: 0,
    ageGroups: ['junior'],
    modules: [
      {
        id: 'k6m1',
        title: 'Our body & hygiene',
        lessons: [
          lesson('k6l1', 'Parts of our body', '8m'),
          lesson('k6l2', 'Healthy habits & hygiene', '7m'),
        ],
      },
      {
        id: 'k6m2',
        title: 'Plants & animals',
        lessons: [
          lesson('k6l3', 'Parts of a plant', '8m'),
          lesson('k6l4', 'Animals and their homes', '8m'),
        ],
      },
      {
        id: 'k6m3',
        title: 'Our environment',
        lessons: [
          lesson('k6l5', 'Water & air around us', '7m'),
          lesson('k6l6', 'Keeping our planet clean', '6m', 'reading'),
        ],
      },
    ],
  },
  {
    id: 'k7',
    title: 'हिन्दी आधार (Class 1–5)',
    description: 'वर्णमाला, पठन-लेखन और सुंदर कविताएँ — हिन्दी की मज़ेदार शुरुआत।',
    instructor: 'EduRoute Kids',
    thumbnail: img(6),
    duration: '5 hours',
    level: 'Beginner',
    category: 'Junior School',
    rating: 4.8,
    students: 4310,
    price: 0,
    ageGroups: ['junior'],
    modules: [
      {
        id: 'k7m1',
        title: 'वर्णमाला',
        lessons: [
          lesson('k7l1', 'स्वर और व्यंजन', '8m'),
          lesson('k7l2', 'मात्राएँ और शब्द', '8m'),
        ],
      },
      {
        id: 'k7m2',
        title: 'पठन व लेखन',
        lessons: [
          lesson('k7l3', 'छोटी कहानी पढ़ें', '9m', 'reading'),
          lesson('k7l4', 'वाक्य बनाना सीखें', '7m'),
        ],
      },
      {
        id: 'k7m3',
        title: 'कविताएँ',
        lessons: [
          lesson('k7l5', 'आसमान में चाँद', '5m'),
          lesson('k7l6', 'बंदर और मोर', '5m', 'reading'),
        ],
      },
    ],
  },

  /* ---------- Class 6–8 ---------- */
  {
    id: 'k8',
    title: 'Science Explorer Class 6–8',
    description: 'Physics, chemistry and biology fundamentals with clear explanations.',
    instructor: 'EduRoute Kids',
    thumbnail: img(7),
    duration: '9 hours',
    level: 'Intermediate',
    category: 'Middle School',
    rating: 4.9,
    students: 8120,
    price: 0,
    ageGroups: ['explorer'],
    modules: [
      {
        id: 'k8m1',
        title: 'Physics basics',
        lessons: [
          lesson('k8l1', 'Motion & forces', '11m'),
          lesson('k8l2', 'Work, energy & power', '10m'),
          lesson('k8l3', 'Light & sound', '9m'),
        ],
      },
      {
        id: 'k8m2',
        title: 'Chemistry basics',
        lessons: [
          lesson('k8l4', 'Atoms & molecules', '11m'),
          lesson('k8l5', 'Acids, bases & salts', '10m'),
          lesson('k8l6', 'Changes around us', '8m'),
        ],
      },
      {
        id: 'k8m3',
        title: 'Biology basics',
        lessons: [
          lesson('k8l7', 'Cells — the building blocks', '10m'),
          lesson('k8l8', 'Photosynthesis', '9m'),
          lesson('k8l9', 'Human body systems', '11m'),
        ],
      },
    ],
  },
  {
    id: 'k9',
    title: 'Maths Explorer Class 6–8',
    description: 'Fractions, algebra introduction and geometry with worked examples.',
    instructor: 'EduRoute Kids',
    thumbnail: img(0),
    duration: '8 hours',
    level: 'Intermediate',
    category: 'Middle School',
    rating: 4.8,
    students: 7760,
    price: 0,
    ageGroups: ['explorer'],
    modules: [
      {
        id: 'k9m1',
        title: 'Fractions & decimals',
        lessons: [
          lesson('k9l1', 'Comparing fractions', '10m'),
          lesson('k9l2', 'Operations on fractions', '11m'),
          lesson('k9l3', 'Decimals in daily life', '9m'),
        ],
      },
      {
        id: 'k9m2',
        title: 'Algebra introduction',
        lessons: [
          lesson('k9l4', 'Variables & expressions', '10m'),
          lesson('k9l5', 'Simple equations', '11m'),
          lesson('k9l6', 'Patterns to formulas', '9m'),
        ],
      },
      {
        id: 'k9m3',
        title: 'Geometry',
        lessons: [
          lesson('k9l7', 'Lines, angles & triangles', '10m'),
          lesson('k9l8', 'Area & perimeter', '9m'),
        ],
      },
    ],
  },
  {
    id: 'k10',
    title: 'Coding & Computer Basics',
    description: 'How computers work, first programs, and friendly AI literacy.',
    instructor: 'EduRoute Kids',
    thumbnail: img(2),
    duration: '6 hours',
    level: 'Beginner',
    category: 'Middle School',
    rating: 4.9,
    students: 6450,
    price: 0,
    ageGroups: ['explorer', 'junior'],
    modules: [
      {
        id: 'k10m1',
        title: 'How computers work',
        lessons: [
          lesson('k10l1', 'Hardware & software', '8m'),
          lesson('k10l2', 'Inside the internet', '8m'),
        ],
      },
      {
        id: 'k10m2',
        title: 'Intro to programming',
        lessons: [
          lesson('k10l3', 'Thinking in steps', '10m'),
          lesson('k10l4', 'Your first block code', '12m'),
          lesson('k10l5', 'Loops & conditions', '11m'),
        ],
      },
      {
        id: 'k10m3',
        title: 'AI literacy',
        lessons: [
          lesson('k10l6', 'What is Artificial Intelligence?', '9m'),
          lesson('k10l7', 'Using AI responsibly', '8m', 'reading'),
        ],
      },
    ],
  },

  /* ---------- Class 9–10 ---------- */
  {
    id: 'k11',
    title: 'Board Science Booster 9–10',
    description: 'NCERT-aligned physics, chemistry and biology revision with key points.',
    instructor: 'EduRoute Kids',
    thumbnail: img(3),
    duration: '10 hours',
    level: 'Intermediate',
    category: 'Board Prep',
    rating: 4.9,
    students: 9240,
    price: 0,
    ageGroups: ['excellence'],
    modules: [
      {
        id: 'k11m1',
        title: 'Physics revision',
        lessons: [
          lesson('k11l1', 'Force & laws of motion', '12m'),
          lesson('k11l2', 'Electricity & circuits', '11m'),
          lesson('k11l3', 'Light — reflection & refraction', '12m'),
        ],
      },
      {
        id: 'k11m2',
        title: 'Chemistry revision',
        lessons: [
          lesson('k11l4', 'Chemical reactions', '11m'),
          lesson('k11l5', 'Acids, bases, salts — deep dive', '10m'),
          lesson('k11l6', 'Periodic table essentials', '12m'),
        ],
      },
      {
        id: 'k11m3',
        title: 'Biology revision',
        lessons: [
          lesson('k11l7', 'Life processes', '12m'),
          lesson('k11l8', 'Heredity & evolution', '11m'),
        ],
      },
    ],
  },
  {
    id: 'k12',
    title: 'Board Maths Booster 9–10',
    description: 'Algebra, geometry, trigonometry and solved practice papers.',
    instructor: 'EduRoute Kids',
    thumbnail: img(4),
    duration: '9 hours',
    level: 'Intermediate',
    category: 'Board Prep',
    rating: 4.9,
    students: 8890,
    price: 0,
    ageGroups: ['excellence'],
    modules: [
      {
        id: 'k12m1',
        title: 'Algebra',
        lessons: [
          lesson('k12l1', 'Polynomials & identities', '11m'),
          lesson('k12l2', 'Linear equations in two variables', '12m'),
          lesson('k12l3', 'Quadratic equations — basics', '12m'),
        ],
      },
      {
        id: 'k12m2',
        title: 'Geometry & trigonometry',
        lessons: [
          lesson('k12l4', 'Triangles & circles', '11m'),
          lesson('k12l5', 'Trigonometry ratios', '12m'),
          lesson('k12l6', 'Coordinate geometry', '10m'),
        ],
      },
      {
        id: 'k12m3',
        title: 'Practice papers',
        lessons: [
          lesson('k12l7', 'Sample paper walkthrough 1', '15m'),
          lesson('k12l8', 'Sample paper walkthrough 2', '15m', 'quiz'),
        ],
      },
    ],
  },

  /* ---------- Class 11–12 ---------- */
  {
    id: 'k13',
    title: 'PCM Foundation (JEE basics)',
    description: 'Physics, chemistry and mathematics foundations for science PCM students.',
    instructor: 'EduRoute Kids',
    thumbnail: img(5),
    duration: '12 hours',
    level: 'Advanced',
    category: 'Senior Stream',
    rating: 4.9,
    students: 7310,
    price: 0,
    ageGroups: ['senior'],
    modules: [
      {
        id: 'k13m1',
        title: 'Physics',
        lessons: [
          lesson('k13l1', 'Units, dimensions & measurement', '12m'),
          lesson('k13l2', 'Kinematics — motion in a line', '14m'),
          lesson('k13l3', "Newton's laws of motion", '13m'),
        ],
      },
      {
        id: 'k13m2',
        title: 'Chemistry',
        lessons: [
          lesson('k13l4', 'Mole concept & stoichiometry', '13m'),
          lesson('k13l5', 'Atomic structure', '12m'),
          lesson('k13l6', 'Chemical bonding', '13m'),
        ],
      },
      {
        id: 'k13m3',
        title: 'Mathematics',
        lessons: [
          lesson('k13l7', 'Sets, relations & functions', '13m'),
          lesson('k13l8', 'Trigonometric identities', '12m'),
        ],
      },
    ],
  },
  {
    id: 'k14',
    title: 'PCB Foundation (NEET basics)',
    description: 'Physics, chemistry and biology foundations for medical aspirants.',
    instructor: 'EduRoute Kids',
    thumbnail: img(6),
    duration: '12 hours',
    level: 'Advanced',
    category: 'Senior Stream',
    rating: 4.9,
    students: 6980,
    price: 0,
    ageGroups: ['senior'],
    modules: [
      {
        id: 'k14m1',
        title: 'Physics',
        lessons: [
          lesson('k14l1', 'Units & measurement', '12m'),
          lesson('k14l2', 'Laws of motion & friction', '13m'),
          lesson('k14l3', 'Work, energy & power', '12m'),
        ],
      },
      {
        id: 'k14m2',
        title: 'Chemistry',
        lessons: [
          lesson('k14l4', 'Mole concept', '13m'),
          lesson('k14l5', 'Atomic structure', '12m'),
          lesson('k14l6', 'Periodic classification', '11m'),
        ],
      },
      {
        id: 'k14m3',
        title: 'Biology',
        lessons: [
          lesson('k14l7', 'The living world & classification', '13m'),
          lesson('k14l8', 'Cell — unit of life', '12m'),
          lesson('k14l9', 'Human physiology essentials', '14m'),
        ],
      },
    ],
  },
  {
    id: 'k15',
    title: 'Commerce & Arts Foundation',
    description: 'Accountancy, business, economics plus history, geography & more.',
    instructor: 'EduRoute Kids',
    thumbnail: img(7),
    duration: '10 hours',
    level: 'Advanced',
    category: 'Senior Stream',
    rating: 4.8,
    students: 5420,
    price: 0,
    ageGroups: ['senior'],
    modules: [
      {
        id: 'k15m1',
        title: 'Commerce subjects',
        lessons: [
          lesson('k15l1', 'Accountancy — fundamentals', '13m'),
          lesson('k15l2', 'Business studies basics', '12m'),
          lesson('k15l3', 'Financial literacy for teens', '11m'),
        ],
      },
      {
        id: 'k15m2',
        title: 'Economics',
        lessons: [
          lesson('k15l4', 'Micro vs macro economics', '12m'),
          lesson('k15l5', 'Supply, demand & markets', '12m'),
        ],
      },
      {
        id: 'k15m3',
        title: 'Arts & humanities',
        lessons: [
          lesson('k15l6', 'History — ancient India', '13m'),
          lesson('k15l7', 'Geography — physical features', '12m'),
        ],
      },
    ],
  },
];
