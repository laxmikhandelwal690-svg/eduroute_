export type CreationInput = {
  rules: boolean[];
  price: number;
  packaging: number;
  discount: number;
  priority: string[];
};
export const defaultCreation = (): CreationInput => ({
  rules: [false, false, false],
  price: 30,
  packaging: 4,
  discount: 0,
  priority: ["Streetlights", "EV Chargers", "Metro Transit", "Hospital ICU"],
});
export function evaluateCreation(grade: number, input: CreationInput) {
  const sold = Math.min(
    100,
    Math.max(0, Math.round(130 - input.price * (1 - input.discount / 100) * 2)),
  );
  const revenue = Math.round(sold * input.price * (1 - input.discount / 100));
  const cost = 100 * (8 + input.packaging);
  const profit = revenue - cost;
  const waste = 100 - sold;
  const safe =
    grade === 6
      ? input.rules.every(Boolean)
      : grade === 7
        ? profit > 0 && waste <= 35 && input.packaging >= 3
        : input.priority[0] === "Hospital ICU" &&
          input.priority[1] === "Metro Transit";
  return {
    safe,
    sold,
    revenue,
    cost,
    profit,
    waste,
    water: input.rules.every(Boolean) ? 68 : 96,
    served: input.priority.slice(0, 2),
  };
}
export const creationIdentity = (grade: number) =>
  `creation-crystal:v1:${grade}`;
