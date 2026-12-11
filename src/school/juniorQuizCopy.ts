// Compatibility export. Live English/Hinglish copy lives beside each grade scenario.
import { gradeDecks } from "./gradeContent";
export const hinglishScenarios = gradeDecks[6].scenarios.map(
  (scenario) => scenario.hinglish,
);
