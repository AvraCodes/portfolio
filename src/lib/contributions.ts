// GitHub renders its public calendar by weekday. Join the tooltips by id, then
// sort by date so the first seven entries form the first week of the chart.
export function parseContributions(html: string) {
  const counts = new Map<string, number>();
  for (const [, id, value] of html.matchAll(/<tool-tip\b[^>]*\bfor="([^"]+)"[^>]*>\s*(No|[\d,]+) contributions? on /gi)) {
    counts.set(id, value.toLowerCase() === "no" ? 0 : Number(value.replaceAll(",", "")));
  }
  const days = [];
  for (const [cell, date] of html.matchAll(/<td\b[^>]*\bdata-date="(\d{4}-\d{2}-\d{2})"[^>]*>/g)) {
    const id = cell.match(/\bid="([^"]+)"/)?.[1];
    const level = cell.match(/\bdata-level="([0-4])"/)?.[1];
    const count = counts.get(id ?? "");
    if (!level || count === undefined || !Number.isSafeInteger(count)) throw Error("Missing GitHub day");
    days.push({ date, count, level });
  }
  days.sort((a, b) => a.date.localeCompare(b.date));
  const total = days.reduce((sum, day) => sum + day.count, 0);
  const reported = html.match(/id="js-contribution-activity-description"[^>]*>\s*([\d,]+)\s+contributions?/i)?.[1];
  if (days.length < 365 || days.length > 371 || total !== Number(reported?.replaceAll(",", ""))) {
    throw Error("Incomplete GitHub calendar");
  }
  const start = Date.parse(days[0].date);
  if (new Date(start).getUTCDay() !== 0 || days.some((d, i) => Date.parse(d.date) !== start + i * 86400000)) {
    throw Error("Unexpected GitHub date range");
  }
  return { start, counts: days.map(d => d.count), levels: days.map(d => d.level).join("") };
}
