export function activityStreak(timestamps: number[], now = Date.now()) {
  const day = (time: number) => {
    const d = new Date(time);
    return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000;
  };
  const days = new Set(
    timestamps.filter((t) => Number.isFinite(t) && t <= now).map(day),
  );
  let today = day(now),
    count = 0;
  if (!days.has(today)) today--;
  while (days.has(today)) {
    count++;
    today--;
  }
  return count;
}
