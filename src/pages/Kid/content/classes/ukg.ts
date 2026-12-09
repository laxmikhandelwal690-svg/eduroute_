import { ch, note, vid, type ClassContent } from './types';

/** UKG — school readiness: sight words, numbers to 50, EVS and Hindi start. */
export const CLASS_UKG: ClassContent = {
  id: 'ukg',
  label: 'UKG',
  emoji: '⭐',
  ageGroup: 'magic',
  tagline: 'Ready for Class 1!',
  chapters: [
    ch(
      'ukg-1',
      'English',
      '🔤',
      'Sight words & short sentences',
      'Recognise common words fast and read small sentences.',
      [
        note('ukg-1n1', 'Sight words', [
          'the, and, is, my, I, see, can, go, like, you',
          'Read 5 words every day out loud',
          'Make a tiny sentence: “I see a cat.”',
        ]),
        note('ukg-1n2', 'Writing', [
          'Write A–Z neatly on four-line paper',
          'Capital letter at the start of a sentence',
          'Full stop (.) at the end',
        ]),
      ],
      [vid('ukg-1v1', 'Sight words for kids', 'sight words kindergarten reading', '6m')],
    ),
    ch(
      'ukg-2',
      'Maths',
      '🔢',
      'Numbers to 50 & simple addition',
      'Count big and add with your fingers.',
      [
        note('ukg-2n1', 'Number work', [
          'Count 1 to 50 clearly',
          'Before / after numbers: 7 → 8 → 9',
          'Add using objects: 3 blocks + 2 blocks = 5',
          'Subtract by taking away: 5 − 2 = 3',
        ]),
      ],
      [vid('ukg-2v1', 'Addition for kindergarten', 'addition for kindergarten kids', '6m')],
    ),
    ch(
      'ukg-3',
      'EVS',
      '🌿',
      'My world around me',
      'Family, body, animals and safety.',
      [
        note('ukg-3n1', 'Know your world', [
          'Family members: parents, grandparents, siblings',
          'Five senses: see 👀, hear 👂, smell 👃, taste 👅, touch ✋',
          'Farm animals & their sounds',
          'Traffic rules: hold an adult’s hand 🚦',
        ]),
      ],
      [vid('ukg-3v1', 'Five senses for kids', 'five senses for kindergarten', '5m')],
    ),
    ch(
      'ukg-4',
      'हिन्दी',
      '📝',
      'हिन्दी की शुरुआत',
      'वर्णमाला और पहले शब्द।',
      [
        note('ukg-4n1', 'पहले कदम', [
          'स्वर: अ आ इ ई उ ऊ ए ऐ ओ औ',
          'व्यंजन: क ख ग घ ङ च छ ज झ',
          'अपना नाम लिखना सीखें',
          'आम, अमरूद जैसे शब्द पढ़ें',
        ]),
      ],
      [vid('ukg-4v1', 'हिन्दी वर्णमाला बच्चों के लिए', 'हिन्दी वर्णमाला UKG के लिए', '6m')],
    ),
  ],
};
