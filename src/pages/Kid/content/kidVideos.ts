/**
 * 🧒 KID-ONLY video lesson library (Nursery → Class 12).
 * Separate from the college catalogue: the kid Videos page only reads
 * from this folder. `topic` drives the real YouTube search action
 * (same honest pattern the app uses for DSA topic videos).
 */
import type { AgeGroupKey } from '../../../design/ageGroups';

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

export type KidVideo = {
  id: string;
  title: string;
  /** YouTube search topic — the real "watch" action */
  topic: string;
  duration: string;
  category: string;
  /** Which age groups this lesson is for */
  ageGroups: AgeGroupKey[];
  thumbnail: string;
  /** Source track label shown on the card */
  track: string;
};

export const KID_VIDEOS: KidVideo[] = [
  /* Magic kids */
  { id: 'v1', title: 'Alphabet Song A–Z', topic: 'alphabet song A to Z for kids', duration: '4m', category: 'English', ageGroups: ['magic'], thumbnail: img(0), track: 'Alphabet Adventures' },
  { id: 'v2', title: 'Counting 1 to 20 with balloons', topic: 'counting 1 to 20 for kids nursery', duration: '5m', category: 'Maths', ageGroups: ['magic'], thumbnail: img(1), track: 'Number Fun' },
  { id: 'v3', title: 'Rhyme: Twinkle Twinkle Little Star', topic: 'twinkle twinkle little star nursery rhyme', duration: '3m', category: 'Rhymes', ageGroups: ['magic'], thumbnail: img(2), track: 'Rhymes & Good Habits' },
  { id: 'v4', title: 'Story: The Lion and the Mouse', topic: 'lion and the mouse story for kids', duration: '7m', category: 'Stories', ageGroups: ['magic', 'junior'], thumbnail: img(3), track: 'Story Time' },
  { id: 'v5', title: 'Colours & Shapes song', topic: 'colours and shapes song for kids', duration: '4m', category: 'Pre-School', ageGroups: ['magic'], thumbnail: img(4), track: 'Number Fun' },

  /* Junior 1–5 */
  { id: 'v6', title: 'Addition tricks for fast mental maths', topic: 'addition tricks for kids class 1 to 5', duration: '8m', category: 'Maths', ageGroups: ['junior'], thumbnail: img(5), track: 'Maths Mastery' },
  { id: 'v7', title: 'Times tables 2 to 5', topic: 'times tables 2 to 5 for kids', duration: '9m', category: 'Maths', ageGroups: ['junior'], thumbnail: img(6), track: 'Maths Mastery' },
  { id: 'v8', title: 'The water cycle explained', topic: 'water cycle for kids class 4 5', duration: '7m', category: 'EVS', ageGroups: ['junior', 'explorer'], thumbnail: img(7), track: 'EVS & Science' },
  { id: 'v9', title: 'Spelling rules that really help', topic: 'spelling rules for kids English', duration: '8m', category: 'English', ageGroups: ['junior'], thumbnail: img(0), track: 'English Reading & Grammar' },
  { id: 'v10', title: 'हिन्दी कविता: आसमान में चाँद', topic: 'हिन्दी कविता बच्चों के लिए चाँद', duration: '4m', category: 'हिन्दी', ageGroups: ['junior'], thumbnail: img(1), track: 'हिन्दी आधार' },

  /* Explorer 6–8 */
  { id: 'v11', title: 'Photosynthesis in 6 minutes', topic: 'photosynthesis explained class 8', duration: '6m', category: 'Science', ageGroups: ['explorer', 'excellence'], thumbnail: img(2), track: 'Science Explorer' },
  { id: 'v12', title: "Newton's laws of motion", topic: "newton's laws of motion class 8 explained", duration: '9m', category: 'Science', ageGroups: ['explorer', 'excellence'], thumbnail: img(3), track: 'Science Explorer' },
  { id: 'v13', title: 'Fractions made easy', topic: 'fractions for class 6 7 explained', duration: '8m', category: 'Maths', ageGroups: ['explorer', 'junior'], thumbnail: img(4), track: 'Maths Explorer' },
  { id: 'v14', title: 'Your first program: thinking in steps', topic: 'intro to programming for beginners kids', duration: '10m', category: 'Computers', ageGroups: ['explorer', 'junior'], thumbnail: img(5), track: 'Coding & Computer Basics' },
  { id: 'v15', title: 'Indus Valley Civilization', topic: 'indus valley civilization class 8', duration: '9m', category: 'Social Science', ageGroups: ['explorer', 'excellence'], thumbnail: img(6), track: 'Science Explorer' },

  /* Excellence 9–10 */
  { id: 'v16', title: 'Electricity: circuits & Ohm’s law basics', topic: 'electricity class 10 ohm law explained', duration: '11m', category: 'Science', ageGroups: ['excellence'], thumbnail: img(7), track: 'Board Science Booster' },
  { id: 'v17', title: 'Quadratic equations — full method', topic: 'quadratic equations class 10 tricks', duration: '12m', category: 'Maths', ageGroups: ['excellence', 'senior'], thumbnail: img(0), track: 'Board Maths Booster' },
  { id: 'v18', title: 'Board exam revision plan (4 weeks)', topic: 'class 10 board exam study plan', duration: '8m', category: 'Study Tips', ageGroups: ['excellence'], thumbnail: img(1), track: 'Board Prep' },

  /* Senior 11–12 */
  { id: 'v19', title: "Kinematics: motion graphs made simple", topic: 'kinematics motion graphs jee class 11', duration: '12m', category: 'Physics', ageGroups: ['senior'], thumbnail: img(2), track: 'PCM Foundation' },
  { id: 'v20', title: 'Mole concept in 10 minutes', topic: 'mole concept class 11 chemistry', duration: '10m', category: 'Chemistry', ageGroups: ['senior'], thumbnail: img(3), track: 'PCB Foundation' },
  { id: 'v21', title: 'Supply & demand, simply explained', topic: 'supply and demand economics class 11', duration: '9m', category: 'Economics', ageGroups: ['senior'], thumbnail: img(4), track: 'Commerce & Arts' },
  { id: 'v22', title: 'Human physiology revision sprint', topic: 'human physiology neet revision', duration: '13m', category: 'Biology', ageGroups: ['senior'], thumbnail: img(5), track: 'PCB Foundation' },
];
