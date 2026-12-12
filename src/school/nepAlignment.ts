export type NepPillarId = "experiential" | "computational" | "multidisciplinary" | "multilingual" | "competency";

export type NepPillar = {
  id: NepPillarId;
  label: { en: string; hi: string };
  short: string;
};

export const NEP_PILLARS: NepPillar[] = [
  { id: "experiential", short: "Experiential Learning", label: { en: "Experiential Learning", hi: "Anubhav se seekhna" } },
  { id: "computational", short: "Computational Thinking (from Grade 6)", label: { en: "Computational Thinking from Grade 6", hi: "Grade 6 se Computational Thinking" } },
  { id: "multidisciplinary", short: "Multidisciplinary Flexibility", label: { en: "Multidisciplinary Flexibility", hi: "Multidisciplinary flexibility" } },
  { id: "multilingual", short: "Multilingual & Competency-Based", label: { en: "Multilingual & Competency-Based Assessment", hi: "Multilingual aur competency-based assessment" } },
];

export type NepActivityMap = {
  id: string;
  title: { en: string; hi: string };
  grades: string;
  pillars: NepPillarId[];
  note: { en: string; hi: string };
};

export const NEP_LAB_ACTIVITIES: NepActivityMap[] = [
  {
    id: "junior-living-worlds",
    title: { en: "3D Living Worlds + Climate Lab", hi: "3D Living Worlds + Climate Lab" },
    grades: "6–8",
    pillars: ["experiential", "multidisciplinary", "multilingual", "competency"],
    note: {
      en: "Students predict, test real weather-fed simulations, and see cause/effect in a 3D world.",
      hi: "Students predict karte hain, real weather-fed simulation test karte hain, aur 3D world mein cause/effect dekhte hain.",
    },
  },
  {
    id: "junior-logic-xray",
    title: { en: "Algorithm & Logic X-Ray Builder", hi: "Algorithm & Logic X-Ray Builder" },
    grades: "6–8",
    pillars: ["computational", "experiential", "competency"],
    note: {
      en: "IF/ELSE/LOOP blocks make computational thinking visible with step-by-step execution traces.",
      hi: "IF/ELSE/LOOP blocks computational thinking ko step-by-step trace ke saath visible banate hain.",
    },
  },
  {
    id: "voice-sim",
    title: { en: "Speak-to-Simulate (EN/Hinglish)", hi: "Speak-to-Simulate (EN/Hinglish)" },
    grades: "6–12",
    pillars: ["multilingual", "experiential", "computational"],
    note: {
      en: "Voice/text commands in English or Hinglish control simulations with deterministic, transparent feedback.",
      hi: "English ya Hinglish voice/text commands simulations ko deterministic, transparent feedback ke saath control karte hain.",
    },
  },
  {
    id: "decider-optics",
    title: { en: "3D Optics, Waves & Earth-Systems Studio", hi: "3D Optics, Waves & Earth-Systems Studio" },
    grades: "9–10",
    pillars: ["experiential", "multidisciplinary", "competency"],
    note: {
      en: "Hands-on ray/wave experiments connect physics, math, and earth systems with live telemetry.",
      hi: "Hands-on ray/wave experiments physics, math aur earth systems ko live telemetry se jodte hain.",
    },
  },
  {
    id: "sketch-curve",
    title: { en: "Sketch-a-Curve Math & Motion Analyzer", hi: "Sketch-a-Curve Math & Motion Analyzer" },
    grades: "9–12",
    pillars: ["experiential", "computational", "competency"],
    note: {
      en: "Students draw a curve, see mathematical fit/classification, and launch it into a simulation.",
      hi: "Students curve draw karte hain, mathematical fit/classification dekhte hain, aur simulation mein launch karte hain.",
    },
  },
  {
    id: "senior-physics",
    title: { en: "3D Vector, Field & Projectile Inspector", hi: "3D Vector, Field & Projectile Inspector" },
    grades: "11–12",
    pillars: ["experiential", "computational", "competency"],
    note: {
      en: "Interactive 3D math/physics inspection builds conceptual reasoning and exam-error awareness.",
      hi: "Interactive 3D math/physics inspection conceptual reasoning aur exam-error awareness banati hai.",
    },
  },
  {
    id: "career-constellation",
    title: { en: "Multidisciplinary Career Constellation", hi: "Multidisciplinary Career Constellation" },
    grades: "9–12",
    pillars: ["multidisciplinary", "competency"],
    note: {
      en: "STEM + Arts + Economics + Vocational skills connect to modern careers without forcing one silo.",
      hi: "STEM + Arts + Economics + Vocational skills modern careers se judte hain bina ek silo force kiye.",
    },
  },
  {
    id: "parakh-passport",
    title: { en: "PARAKH Holistic Skill Passport + QR", hi: "PARAKH Holistic Skill Passport + QR" },
    grades: "6–12",
    pillars: ["competency", "multidisciplinary", "multilingual"],
    note: {
      en: "A competency snapshot with offline QR summary for exhibition/jury review; not a certificate.",
      hi: "Exhibition/jury review ke liye offline QR summary wala competency snapshot; certificate nahi.",
    },
  },
];

export function nepActivitiesForGrade(grade: number) {
  return NEP_LAB_ACTIVITIES.filter((activity) => {
    if (activity.id === "junior-living-worlds" || activity.id === "junior-logic-xray") return grade <= 8;
    if (activity.id === "decider-optics") return grade >= 9 && grade <= 10;
    if (activity.id === "senior-physics") return grade >= 11;
    if (activity.id === "sketch-curve" || activity.id === "career-constellation") return grade >= 9;
    return true;
  });
}
