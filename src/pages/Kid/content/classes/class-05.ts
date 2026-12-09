import { ch, note, vid, type ClassContent } from './types';

/** Class 5 */
export const CLASS_05: ClassContent = {
  id: 'class-05',
  label: 'Class 5',
  emoji: '🏆',
  ageGroup: 'junior',
  tagline: 'Decimals, ratios & junior mastery',
  chapters: [
    ch(
      'c5-m1',
      'Mathematics',
      '🧮',
      'Fractions & decimals',
      'Compare fractions and read decimal numbers.',
      [
        note('c5-m1n1', 'Key points', [
          'Equivalent fractions: ½ = 2/4 = 4/8',
          'Like denominators: add only the top numbers',
          'Decimals: 0.5 = 5/10 — the dot is the point',
          'Money uses decimals: ₹12.50 = 12 rupees 50 paise',
        ]),
      ],
      [vid('c5-m1v1', 'Fractions and decimals class 5', 'fractions and decimals class 5', '9m')],
    ),
    ch(
      'c5-m2',
      'Mathematics',
      '🧮',
      'Measurement & data',
      'Length, weight, capacity and simple graphs.',
      [
        note('c5-m2n1', 'Key points', [
          '1 m = 100 cm, 1 km = 1000 m',
          '1 kg = 1000 g, 1 L = 1000 mL',
          'Bar graphs: taller bar = more',
          'Read the scale before answering',
        ]),
      ],
      [vid('c5-m2v1', 'Measurement class 5', 'measurement length weight class 5', '8m')],
    ),
    ch(
      'c5-e1',
      'English',
      '📚',
      'Active & passive voice',
      'Same sentence, two different focuses.',
      [
        note('c5-e1n1', 'Key points', [
          'Active: Ravi ate the apple (doer first)',
          'Passive: The apple was eaten by Ravi',
          'Verb changes: eat → was eaten + by',
          'Use passive when the action matters more',
        ]),
      ],
      [vid('c5-e1v1', 'Active passive voice class 5', 'active and passive voice class 5', '9m')],
    ),
    ch(
      'c5-e2',
      'English',
      '📚',
      'Comprehension & vocabulary',
      'Infer meaning and grow your word bank.',
      [
        note('c5-e2n1', 'Key points', [
          'Context clues: meaning hides near the word',
          'Synonyms: big/huge, small/tiny',
          'Antonyms: big/small, happy/sad',
          'Answers must be in complete sentences',
        ]),
      ],
      [vid('c5-e2v1', 'Vocabulary class 5 english', 'vocabulary building class 5', '7m')],
    ),
    ch(
      'c5-s1',
      'Science',
      '🔬',
      'Matter & living things',
      'States of matter and how living things survive.',
      [
        note('c5-s1n1', 'Key points', [
          'States: solid, liquid, gas (heat changes them)',
          'Dissolving: solute + solvent = solution',
          'Food chain: sun → plants → animals',
          'Habitats: place where an organism lives',
        ]),
      ],
      [vid('c5-s1v1', 'States of matter class 5', 'states of matter class 5 science', '8m')],
    ),
    ch(
      'c5-h1',
      'हिन्दी',
      '📝',
      'मुहावरे व लोकोक्तियाँ',
      'अर्थ पहचानना और सही प्रयोग करना।',
      [
        note('c5-h1n1', 'उदाहरण', [
          'आसमान की बात करना — व्यर्थ बात',
          'नाक में दम करना — परेशान करना',
          'अंधा बांटे रेवड़ी — सबको बराबर बाँटना',
          'मुहावरे वाक्य में प्रयोग करें',
        ]),
      ],
      [vid('c5-h1v1', 'मुहावरे कक्षा 5', 'मुहावरे और लोकोक्तियाँ कक्षा 5', '7m')],
    ),
  ],
};
