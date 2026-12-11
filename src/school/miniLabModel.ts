/** Fictional teaching models: not engineering instructions or demand forecasts. */
export function testFloodRules(rules: boolean[]) {
  return [
    {
      name: "Rising water",
      condition: "Water is HIGH",
      expected: "Pump ON",
      actual: rules[0] ? "Pump ON" : "Pump OFF",
      pass: rules[0] === true,
      explanation: "The high-water rule must turn the pump on.",
    },
    {
      name: "Tank is dry",
      condition: "Water is LOW",
      expected: "Pump OFF",
      actual: rules[1] ? "Pump OFF" : "Pump ON",
      pass: rules[1] === true,
      explanation:
        "The low-water rule must stop the pump, not leave it running.",
    },
    {
      name: "Sensor fault",
      condition: "Sensor reports a FAULT",
      expected: "Pump OFF + alert",
      actual: rules[2] ? "Pump OFF + alert" : "Pump ON, no alert",
      pass: rules[2] === true,
      explanation: "The fault rule must stop the pump and alert a human.",
    },
  ];
}
export function simulateStall(
  ticketPrice: number,
  stallBudget: number,
  events: { marketingBoost?: boolean; competitorDiscount?: boolean } = {},
) {
  const price = Math.max(
    10,
    Math.min(100, Number.isFinite(ticketPrice) ? ticketPrice : 30),
  );
  const budget = Math.max(
    1000,
    Math.min(10000, Number.isFinite(stallBudget) ? stallBudget : 3000),
  );
  const crowd = Math.round(
    Math.max(
      20,
      Math.min(
        300,
        (260 - 2 * price + 0.007 * budget + (events.marketingBoost ? 60 : 0)) *
          (events.competitorDiscount ? 0.75 : 1),
      ),
    ),
  );
  const revenue = crowd * price;
  const marketingCost = events.marketingBoost ? 750 : 0;
  const totalCost = budget + marketingCost;
  const profit = revenue - totalCost;
  return {
    crowd,
    revenue,
    profit,
    margin: Math.round((profit / revenue) * 100),
    budget,
    price,
    marketingCost,
    totalCost,
  };
}
export function testEnergyRules(
  rules: boolean[],
  priority: "safety" | "energy",
) {
  const cases = [
    {
      name: "People arrive after dark",
      people: true,
      day: false,
      alarm: false,
      before: false,
      expected: true,
    },
    {
      name: "Everyone leaves after dark",
      people: false,
      day: false,
      alarm: false,
      before: true,
      expected: false,
    },
    {
      name: "Fire alarm in an empty bright corridor",
      people: false,
      day: true,
      alarm: true,
      before: false,
      expected: true,
    },
    {
      name: "Bright daylight with people present",
      people: true,
      day: true,
      alarm: false,
      before: true,
      expected: false,
    },
  ];
  return cases.map((test) => {
    const safety = () => (rules[2] && test.alarm ? true : undefined);
    const energy = () =>
      rules[3] && test.day
        ? false
        : rules[1] && !test.people
          ? false
          : undefined;
    const first = priority === "safety" ? safety() : energy();
    const second = priority === "safety" ? energy() : safety();
    const on =
      first ?? second ?? (rules[0] && test.people ? true : test.before);
    return {
      name: test.name,
      expected: test.expected ? "Lights ON" : "Lights OFF",
      actual: on ? "Lights ON" : "Lights OFF",
      pass: on === test.expected,
    };
  });
}
