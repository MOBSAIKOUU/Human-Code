export function summarizeReadings(readings) {
  const summaries = new Map();

  for (const { sensor, value } of readings) {
    const summary = summaries.get(sensor);
    if (summary === undefined) {
      summaries.set(sensor, { count: 1, total: value });
    } else {
      summary.count += 1;
      summary.total += value;
    }
  }

  return summaries;
}
