/**
 * 🧒 KID-ONLY quiz banks (Nursery → Class 12).
 * Separate from the college assessment banks in src/pages/Assessments —
 * the kid Practice page only ever reads from this folder.
 */
import type { AgeGroupKey } from '../../../design/ageGroups';

export type KidQuestion = {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
};

export type KidQuiz = {
  id: string;
  title: string;
  category: string;
  level: string;
  time: string;
  timeSeconds: number;
  points: number;
  ageGroups: AgeGroupKey[];
  bank: KidQuestion[];
};

export const KID_QUIZZES: KidQuiz[] = [
  /* ---------- Nursery · LKG · UKG ---------- */
  {
    id: 'q-alpha',
    title: 'Alphabet Quiz',
    category: 'English',
    level: 'Beginner',
    time: '5m',
    timeSeconds: 300,
    points: 50,
    ageGroups: ['magic'],
    bank: [
      { id: 'a1', question: 'Which letter does "Apple" start with?', options: ['A', 'B', 'C', 'D'], correctAnswer: 'A' },
      { id: 'a2', question: 'What comes after B?', options: ['A', 'C', 'D', 'Z'], correctAnswer: 'C' },
      { id: 'a3', question: 'Which letter sounds like "mmm"?', options: ['N', 'M', 'W', 'S'], correctAnswer: 'M' },
      { id: 'a4', question: 'Pick the small letter of A:', options: ['a', 'b', 'd', 'o'], correctAnswer: 'a' },
      { id: 'a5', question: 'Which word starts with "Ba"?', options: ['Cat', 'Ball', 'Dog', 'Sun'], correctAnswer: 'Ball' },
      { id: 'a6', question: 'What comes before D?', options: ['B', 'C', 'E', 'F'], correctAnswer: 'C' },
      { id: 'a7', question: 'Which letter is in the word "SUN"?', options: ['P', 'S', 'T', 'R'], correctAnswer: 'S' },
      { id: 'a8', question: 'How many letters are in the English alphabet?', options: ['20', '26', '30', '10'], correctAnswer: '26' },
    ],
  },
  {
    id: 'q-numbers',
    title: 'Numbers 1–10 Quiz',
    category: 'Maths',
    level: 'Beginner',
    time: '5m',
    timeSeconds: 300,
    points: 50,
    ageGroups: ['magic'],
    bank: [
      { id: 'n1', question: 'What number comes after 3?', options: ['2', '4', '5', '1'], correctAnswer: '4' },
      { id: 'n2', question: 'How many stars: ⭐⭐⭐ ?', options: ['2', '3', '4', '5'], correctAnswer: '3' },
      { id: 'n3', question: 'Which is the biggest number?', options: ['7', '2', '9', '5'], correctAnswer: '9' },
      { id: 'n4', question: 'What is 2 + 1 ?', options: ['2', '3', '4', '1'], correctAnswer: '3' },
      { id: 'n5', question: 'Count: 1, 2, 3, ... ?', options: ['4', '5', '6', '7'], correctAnswer: '4' },
      { id: 'n6', question: 'Which shape has 3 sides?', options: ['Circle', 'Square', 'Triangle', 'Star'], correctAnswer: 'Triangle' },
      { id: 'n7', question: 'What is 5 − 1 ?', options: ['3', '4', '6', '5'], correctAnswer: '4' },
      { id: 'n8', question: 'How many fingers on one hand?', options: ['3', '4', '5', '6'], correctAnswer: '5' },
    ],
  },

  /* ---------- Class 1–5 ---------- */
  {
    id: 'q-jmath',
    title: 'Maths Fun Quiz',
    category: 'Maths',
    level: 'Beginner',
    time: '8m',
    timeSeconds: 480,
    points: 80,
    ageGroups: ['junior'],
    bank: [
      { id: 'm1', question: 'What is 15 + 27 ?', options: ['42', '41', '43', '40'], correctAnswer: '42' },
      { id: 'm2', question: 'What is 60 − 25 ?', options: ['35', '36', '34', '30'], correctAnswer: '35' },
      { id: 'm3', question: 'Which number is a multiple of 5?', options: ['12', '20', '13', '17'], correctAnswer: '20' },
      { id: 'm4', question: 'How many sides does a rectangle have?', options: ['3', '4', '5', '6'], correctAnswer: '4' },
      { id: 'm5', question: 'What is half of 24 ?', options: ['10', '12', '14', '16'], correctAnswer: '12' },
      { id: 'm6', question: 'Which is the smallest 3-digit number?', options: ['100', '101', '99', '110'], correctAnswer: '100' },
      { id: 'm7', question: 'What is 8 × 6 ?', options: ['42', '48', '54', '56'], correctAnswer: '48' },
      { id: 'm8', question: 'A dozen equals...?', options: ['10', '12', '15', '20'], correctAnswer: '12' },
    ],
  },
  {
    id: 'q-jevs',
    title: 'EVS Quiz',
    category: 'EVS',
    level: 'Beginner',
    time: '6m',
    timeSeconds: 360,
    points: 60,
    ageGroups: ['junior'],
    bank: [
      { id: 'e1', question: 'Which do we use to breathe?', options: ['Nose', 'Ear', 'Knee', 'Elbow'], correctAnswer: 'Nose' },
      { id: 'e2', question: 'Plants absorb which gas?', options: ['Oxygen', 'Carbon dioxide', 'Smoke', 'Helium'], correctAnswer: 'Carbon dioxide' },
      { id: 'e3', question: 'Which is a natural source of light?', options: ['Bulb', 'Sun', 'Torch', 'TV'], correctAnswer: 'Sun' },
      { id: 'e4', question: 'Where do bees live?', options: ['Nest', 'Hive', 'Den', 'Burrow'], correctAnswer: 'Hive' },
      { id: 'e5', question: 'We should save...?', options: ['Water', 'Dust', 'Plastic', 'Noise'], correctAnswer: 'Water' },
      { id: 'e6', question: 'Which season is hottest in India?', options: ['Winter', 'Summer', 'Autumn', 'Monsoon-free cool'], correctAnswer: 'Summer' },
    ],
  },
  {
    id: 'q-hindi',
    title: 'हिन्दी क्विज़',
    category: 'हिन्दी',
    level: 'Beginner',
    time: '6m',
    timeSeconds: 360,
    points: 60,
    ageGroups: ['junior'],
    bank: [
      { id: 'h1', question: '"आम" शब्द किस अक्षर से शुरू होता है?', options: ['अ', 'आ', 'इ', 'ई'], correctAnswer: 'आ' },
      { id: 'h2', question: 'निम्न में से कौन सा व्यंजन है?', options: ['क', 'आ', 'इ', 'ऊ'], correctAnswer: 'क' },
      { id: 'h3', question: '"सूरज" का पर्यायवाची क्या है?', options: ['चाँद', 'रवि', 'तारा', 'बादल'], correctAnswer: 'रवि' },
      { id: 'h4', question: 'किसके पास पंख होते हैं?', options: ['मछली', 'पक्षी', 'बिल्ली', 'घोड़ा'], correctAnswer: 'पक्षी' },
      { id: 'h5', question: '"पानी" किस ऋतु में बरसता है?', options: ['शीत ऋतु', 'वर्षा ऋतु', 'ग्रीष्म', 'शरद'], correctAnswer: 'वर्षा ऋतु' },
      { id: 'h6', question: 'दिवाली किस मास में आती है?', options: ['जनवरी', 'अक्टूबर-नवंबर', 'जुलाई', 'मार्च'], correctAnswer: 'अक्टूबर-नवंबर' },
    ],
  },

  /* ---------- Class 6–8 ---------- */
  {
    id: 'q-sci68',
    title: 'Science Explorer Quiz',
    category: 'Science',
    level: 'Intermediate',
    time: '8m',
    timeSeconds: 480,
    points: 80,
    ageGroups: ['explorer'],
    bank: [
      { id: 's1', question: 'What is the unit of speed?', options: ['metre', 'metre/second', 'kilogram', 'newton'], correctAnswer: 'metre/second' },
      { id: 's2', question: 'Which gas do plants release during photosynthesis?', options: ['Carbon dioxide', 'Nitrogen', 'Oxygen', 'Hydrogen'], correctAnswer: 'Oxygen' },
      { id: 's3', question: 'The smallest unit of matter is...?', options: ['Atom', 'Molecule', 'Cell', 'Particle'], correctAnswer: 'Atom' },
      { id: 's4', question: 'Force is measured in...?', options: ['Joule', 'Newton', 'Watt', 'Volt'], correctAnswer: 'Newton' },
      { id: 's5', question: 'Which acid is found in lemon?', options: ['Acetic', 'Citric', 'Lactic', 'Sulphuric'], correctAnswer: 'Citric' },
      { id: 's6', question: 'Blood is pumped by which organ?', options: ['Lungs', 'Brain', 'Heart', 'Liver'], correctAnswer: 'Heart' },
      { id: 's7', question: 'Sound cannot travel through...?', options: ['Air', 'Water', 'Vacuum', 'Steel'], correctAnswer: 'Vacuum' },
      { id: 's8', question: 'Which is a renewable source of energy?', options: ['Coal', 'Petrol', 'Solar', 'Natural gas'], correctAnswer: 'Solar' },
    ],
  },
  {
    id: 'q-comp',
    title: 'Computer Basics Quiz',
    category: 'Computers',
    level: 'Beginner',
    time: '6m',
    timeSeconds: 360,
    points: 60,
    ageGroups: ['explorer', 'junior'],
    bank: [
      { id: 'c1', question: 'CPU stands for...?', options: ['Central Processing Unit', 'Computer Personal Unit', 'Central Program Utility', 'Core Processing User'], correctAnswer: 'Central Processing Unit' },
      { id: 'c2', question: 'Which is an input device?', options: ['Monitor', 'Keyboard', 'Speaker', 'Printer'], correctAnswer: 'Keyboard' },
      { id: 'c3', question: 'What do we use to browse the internet?', options: ['Browser', 'Calculator', 'Notepad', 'Antivirus'], correctAnswer: 'Browser' },
      { id: 'c4', question: 'A byte equals how many bits?', options: ['4', '8', '16', '32'], correctAnswer: '8' },
      { id: 'c5', question: 'Which of these is a search engine?', options: ['Google', 'USB', 'HTML', 'Firefox file'], correctAnswer: 'Google' },
      { id: 'c6', question: 'Files are stored in...?', options: ['Folders', 'Mice', 'Screens', 'Cables'], correctAnswer: 'Folders' },
    ],
  },

  /* ---------- Class 9–10 ---------- */
  {
    id: 'q-board-sci',
    title: 'Board Science Quiz',
    category: 'Science',
    level: 'Intermediate',
    time: '8m',
    timeSeconds: 480,
    points: 100,
    ageGroups: ['excellence'],
    bank: [
      { id: 'b1', question: 'SI unit of electric current is...?', options: ['Volt', 'Ampere', 'Ohm', 'Watt'], correctAnswer: 'Ampere' },
      { id: 'b2', question: "Newton's first law is also called...?", options: ['Law of inertia', 'Law of gravitation', 'Law of action', 'Law of momentum'], correctAnswer: 'Law of inertia' },
      { id: 'b3', question: 'pH of a neutral solution is...?', options: ['0', '7', '10', '14'], correctAnswer: '7' },
      { id: 'b4', question: 'Which blood group is the universal donor?', options: ['A', 'B', 'AB', 'O'], correctAnswer: 'O' },
      { id: 'b5', question: 'Energy can neither be created nor...?', options: ['transferred', 'destroyed', 'converted', 'measured'], correctAnswer: 'destroyed' },
      { id: 'b6', question: 'Photosynthesis occurs in...?', options: ['Mitochondria', 'Chloroplast', 'Ribosome', 'Nucleus'], correctAnswer: 'Chloroplast' },
      { id: 'b7', question: 'The bending of light is called...?', options: ['Reflection', 'Refraction', 'Diffraction', 'Dispersion only'], correctAnswer: 'Refraction' },
      { id: 'b8', question: 'Which metal is liquid at room temperature?', options: ['Sodium', 'Mercury', 'Aluminium', 'Iron'], correctAnswer: 'Mercury' },
    ],
  },
  {
    id: 'q-board-math',
    title: 'Board Maths Quiz',
    category: 'Maths',
    level: 'Intermediate',
    time: '8m',
    timeSeconds: 480,
    points: 100,
    ageGroups: ['excellence'],
    bank: [
      { id: 'z1', question: 'The roots of x² − 5x + 6 = 0 are...?', options: ['2 & 3', '−2 & −3', '1 & 6', '5 & 1'], correctAnswer: '2 & 3' },
      { id: 'z2', question: 'sin 30° equals...?', options: ['1', '1/2', '√3/2', '0'], correctAnswer: '1/2' },
      { id: 'z3', question: 'The sum of angles of a triangle is...?', options: ['90°', '180°', '270°', '360°'], correctAnswer: '180°' },
      { id: 'z4', question: '√144 = ?', options: ['10', '11', '12', '14'], correctAnswer: '12' },
      { id: 'z5', question: 'The circumference formula of a circle is...?', options: ['2πr', 'πr²', 'πd²', '4πr'], correctAnswer: '2πr' },
      { id: 'z6', question: 'The median of 2, 4, 6, 8, 10 is...?', options: ['4', '6', '8', '5'], correctAnswer: '6' },
    ],
  },

  /* ---------- Class 11–12 ---------- */
  {
    id: 'q-pcm',
    title: 'PCM Foundation Quiz',
    category: 'Science PCM',
    level: 'Advanced',
    time: '8m',
    timeSeconds: 480,
    points: 120,
    ageGroups: ['senior'],
    bank: [
      { id: 'p1', question: "Dimension of force is...?", options: ['MLT⁻²', 'ML²T⁻²', 'MLT⁻¹', 'ML⁰T⁻²'], correctAnswer: 'MLT⁻²' },
      { id: 'p2', question: 'One mole contains how many particles?', options: ['6.022×10²³', '3.14×10⁸', '9.8×10⁹', '1.6×10⁻¹⁹'], correctAnswer: '6.022×10²³' },
      { id: 'p3', question: 'The slope of a position–time graph gives...?', options: ['Acceleration', 'Velocity', 'Force', 'Displacement'], correctAnswer: 'Velocity' },
      { id: 'p4', question: 'Which quantum number describes orbital shape?', options: ['n', 'l', 'mₗ', 'mₛ'], correctAnswer: 'l' },
      { id: 'p5', question: 'If f(x) = x², then f′(x) = ...?', options: ['x', '2x', 'x³', '2'], correctAnswer: '2x' },
      { id: 'p6', question: 'SI unit of pressure is...?', options: ['Pascal', 'Newton', 'Joule', 'Watt'], correctAnswer: 'Pascal' },
    ],
  },
  {
    id: 'q-comm',
    title: 'Commerce Basics Quiz',
    category: 'Commerce',
    level: 'Advanced',
    time: '7m',
    timeSeconds: 420,
    points: 120,
    ageGroups: ['senior'],
    bank: [
      { id: 'cm1', question: 'The accounting equation is...?', options: ['Assets = Liabilities + Equity', 'Assets = Equity − Liabilities', 'Equity = Assets + Liabilities', 'Liabilities = Assets × Equity'], correctAnswer: 'Assets = Liabilities + Equity' },
      { id: 'cm2', question: 'GST stands for...?', options: ['General Sales Tax', 'Goods and Services Tax', 'Gross Standard Tax', 'Government Service Tax'], correctAnswer: 'Goods and Services Tax' },
      { id: 'cm3', question: 'Which is a fixed asset?', options: ['Cash', 'Machinery', 'Debtors', 'Stock'], correctAnswer: 'Machinery' },
      { id: 'cm4', question: 'Demand usually ____ when price rises.', options: ['rises', 'falls', 'stays same', 'doubles'], correctAnswer: 'falls' },
      { id: 'cm5', question: 'A cheque is a...?', options: ['Credit instrument', 'Debit instrument', 'Payment order', 'Invoice'], correctAnswer: 'Payment order' },
      { id: 'cm6', question: 'Profit = ...?', options: ['Revenue − Expenses', 'Assets − Equity', 'Sales × Cost', 'Capital + Loss'], correctAnswer: 'Revenue − Expenses' },
    ],
  },
];
