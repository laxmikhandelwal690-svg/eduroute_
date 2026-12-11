import type { Stream } from "./data";
export const revisionSheets: Record<
  Stream,
  { title: string; rules: string[]; traps: string[]; check: string }[]
> = {
  Science: [
    {
      title: "Rotational Motion",
      rules: [
        "Pure rolling: v = ωR (no slipping).",
        "Total K = ½Mv² + ½Iω².",
        "Disc: I = ½MR²; thin hoop: I = MR², about their symmetry axes.",
        "Fixed-axis rotation with constant I: τ = Iα.",
      ],
      traps: [
        "Do not use v = ωR when slipping occurs.",
        "Moment of inertia depends on both mass distribution and the chosen axis.",
        "The disc and hoop do not have equal rolling kinetic energy at the same M and v.",
      ],
      check: "Disc rolling at v: K = ¾Mv². Hoop: K = Mv².",
    },
    {
      title: "Electrostatics & Science Recall",
      rules: [
        "Point charge in vacuum: E = k|q|/r², directed away from +q.",
        "Point-charge potential: V = kq/r, with reference V = 0 at infinity.",
        "Superposition: add electric field vectors, not only magnitudes.",
        "Chemistry: n = mass / molar mass. Biology: Aa × Aa gives 1:2:1 genotypes.",
      ],
      traps: [
        "E is a vector; V is a scalar. Opposite fields can cancel where potentials do not.",
        "1/r² is field scaling, not potential scaling.",
        "Genotype and phenotype ratios differ under complete dominance.",
      ],
      check: "At 2r: field E/4; potential V/2.",
    },
  ],
  Commerce: [
    {
      title: "Partnership Accounting",
      rules: [
        "Divide divisible profit using the agreed profit-sharing ratio.",
        "Follow the deed for interest, salary, commission and adjustments.",
        "Interest on drawings: P × r × t; track withdrawal timing.",
        "For a single beginning-of-year withdrawal, t = 1 full year.",
      ],
      traps: [
        "Do not assume equal profit sharing when a ratio is given.",
        "Do not apply the six-month average to every drawings problem.",
        "Appropriation and an ordinary charge against profit are not interchangeable; read the question and applicable rules.",
      ],
      check:
        "A:B = 3:2; profit ₹50,000 → B receives ₹20,000 before other adjustments.",
    },
    {
      title: "Quantitative & Economic Foundations",
      rules: [
        "Assets = liabilities + equity.",
        "Successive change: final = original × (1+a) × (1+b), using signed decimal changes.",
        "Own-price change: movement along demand, ceteris paribus.",
        "A non-price determinant can shift demand.",
      ],
      traps: [
        "+10% then −10% does not return to the original base.",
        "Revenue is not profit; deduct the relevant costs.",
        "A movement along a curve is not a shift of the curve.",
      ],
      check: "100 × 1.10 × 0.90 = 99: a 1% fall.",
    },
  ],
  Humanities: [
    {
      title: "Legal Maxims & Critical Reasoning",
      rules: [
        "Audi alteram partem: hear the other side.",
        "Nemo judex in causa sua: no one should judge their own cause.",
        "Identify conclusion → evidence → necessary assumption.",
        "Apply the principle supplied in the passage before importing outside assumptions.",
      ],
      traps: [
        "Legal maxims aid reasoning but are not substitutes for the complete applicable law.",
        "A statement being plausible does not make it a necessary assumption.",
        "A shared set does not prove two subsets overlap.",
      ],
      check:
        "All poets are readers; some readers are teachers → no necessary poet–teacher overlap.",
    },
    {
      title: "Constitution & Data Interpretation",
      rules: [
        "Article 32: Supreme Court remedies for enforcement of Fundamental Rights.",
        "Article 226: High Court writ jurisdiction.",
        "Percentage = part / whole × 100.",
        "UPSC CSE requires graduation and other current eligibility conditions.",
      ],
      traps: [
        "Do not confuse Articles 32 and 226.",
        "Use the full population stated as the percentage denominator.",
        "Class 11–12 practice is foundation building, not immediate UPSC exam eligibility.",
      ],
      check: "80/200 × 100 = 40%.",
    },
  ],
};
