import test from "node:test";
import assert from "node:assert/strict";
import { activityStreak } from "../src/school/dashboardModel.ts";
test("Activity streak uses unique local dates, accepts yesterday, rejects gaps and future entries", () => {
  const now = new Date(2026, 11, 10, 12).getTime();
  const day = (n) => new Date(2026, 11, 10 - n, 10).getTime();
  assert.equal(activityStreak([], now), 0);
  assert.equal(activityStreak([day(0), day(0), day(1), day(2)], now), 3);
  assert.equal(activityStreak([day(1), day(2)], now), 2);
  assert.equal(activityStreak([day(2)], now), 0);
  assert.equal(activityStreak([day(-1)], now), 0);
});
