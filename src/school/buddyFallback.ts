export function buddyFallback(message: string, senior: boolean): string {
  const lower = message.toLowerCase();
  if (lower.includes("score my debate")) {
    const argument = message.replace(/score my debate argument:\s*/i, "");
    const claim = /think|should|believe|must|ought|could/i.test(argument);
    const evidence = /because|example|evidence|study|data|since/i.test(
      argument,
    );
    const counter = /however|although|some|but|counter|while/i.test(argument);
    const points =
      (claim ? 3 : 0) +
      (evidence ? 3 : 0) +
      (counter ? 3 : 0) +
      (argument.split(/\s+/).length >= 30 ? 1 : 0);
    return `Demo rubric score: ${points}/10. Claim ${claim ? "✓" : "missing"} (3), evidence cue ${evidence ? "✓" : "missing"} (3), counterargument cue ${counter ? "✓" : "missing"} (3), 30+ words ${argument.split(/\s+/).length >= 30 ? "✓" : "missing"} (1). This offline keyword rubric cannot judge truth or argument quality. Which concrete example would make your case stronger?`;
  }
  if (senior) {
    if (/commerce|profit|finance|account/.test(lower))
      return "Strategy: Profit = Revenue − Expenses. Separate fixed and variable costs before calculating. Common error: confusing revenue with profit. Micro-drill: revenue ₹900, costs ₹650. Calculate the difference, then verify the units.";
    if (/humanities|law|legal|policy/.test(lower))
      return "Exam strategy: identify the principle → mark relevant facts → apply only that principle → eliminate unsupported conclusions. For legal-tech paths, pair a law or policy foundation with data literacy. UPSC CSE is a post-graduation route.";
    if (/biology|neet|cell/.test(lower))
      return "Biology strategy: use structure → function → consequence. Mitochondria support aerobic ATP production. Common error: confusing protein synthesis at ribosomes with energy production. Recall the concept once, then test it with a fresh question.";
    return "Strict strategy: write the known quantities, choose the governing rule, and check units. Motion: s = vt (constant speed). Power rule: d(xⁿ)/dx = nxⁿ⁻¹. For parallel paths, compare required subjects, official eligibility, and a small real project—not just an exam rank.";
  }
  if (/budget|money|sponsor/.test(lower))
    return "Game-master hint: split the fest into income, essential costs, and a safety reserve. Which expense buys the least value? Try changing one number, then predict what happens before you calculate. I will guide your thinking, not choose for you.";
  if (/robot|science|code/.test(lower))
    return "Game-master hint: what is the smallest thing you can test safely? Change one variable at a time. If the robot has power but does not move, what evidence would separate a software issue from a motor issue?";
  return "Game-master hint: start with what makes you curious. What would you try first, and why? Name one piece of evidence that could change your mind. Careers are experiments to explore—not labels you must accept. Direct answers stay locked; your reasoning leads.";
}
