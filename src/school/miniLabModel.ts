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
export function simulateStall(ticketPrice: number, stallBudget: number) {
  const price = Math.max(
    10,
    Math.min(100, Number.isFinite(ticketPrice) ? ticketPrice : 30),
  );
  const budget = Math.max(
    1000,
    Math.min(10000, Number.isFinite(stallBudget) ? stallBudget : 3000),
  );
  const crowd = Math.round(
    Math.max(20, Math.min(300, 260 - 2 * price + 0.007 * budget)),
  );
  const revenue = crowd * price;
  const profit = revenue - budget;
  return {
    crowd,
    revenue,
    profit,
    margin: Math.round((profit / revenue) * 100),
    budget,
    price,
  };
}
