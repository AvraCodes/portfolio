import { readCalendar } from "@/lib/github";

export async function GET() {
  try {
    const calendar = await readCalendar(true);
    return Response.json({ ...calendar, checked: Date.now() }, {
      headers: { "Cache-Control": "public, max-age=0, s-maxage=30" },
    });
  } catch {
    return Response.json({ error: "Calendar unavailable" }, {
      status: 503, headers: { "Cache-Control": "no-store" },
    });
  }
}
