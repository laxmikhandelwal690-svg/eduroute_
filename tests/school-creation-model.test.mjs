import assert from "node:assert/strict";
import test from "node:test";
import {
  defaultCreation,
  evaluateCreation,
  creationIdentity,
} from "../src/school/creationModel.ts";
test("Dam requires all three safeguards", () => {
  const x = defaultCreation();
  assert.equal(evaluateCreation(6, x).safe, false);
  x.rules = [true, true, true];
  assert.equal(evaluateCreation(6, x).safe, true);
  for (let i = 0; i < 3; i++) {
    x.rules = [true, true, true];
    x.rules[i] = false;
    assert.equal(evaluateCreation(6, x).safe, false);
  }
});
test("Startup accounts for entire batch cost, waste and eco-packaging", () => {
  const x = defaultCreation();
  const r = evaluateCreation(7, x);
  assert.equal(r.safe, true);
  assert.equal(r.cost, 1200);
  assert.equal(r.sold, 70);
  assert.equal(r.profit, 900);
  assert.equal(evaluateCreation(7, { ...x, price: 60 }).safe, false);
  assert.equal(evaluateCreation(7, { ...x, packaging: 0 }).safe, false);
});
test("Only ICU followed by Metro satisfies priority policy", () => {
  const x = defaultCreation();
  assert.equal(evaluateCreation(8, x).safe, false);
  assert.equal(
    evaluateCreation(8, {
      ...x,
      priority: [
        "Hospital ICU",
        "Metro Transit",
        "EV Chargers",
        "Streetlights",
      ],
    }).safe,
    true,
  );
  assert.notEqual(creationIdentity(6), creationIdentity(7));
});
