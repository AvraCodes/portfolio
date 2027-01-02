import { site } from "@/content/site";
import { parseContributions } from "./contributions";

export const username = new URL(site.github).pathname.slice(1);

export async function readCalendar(live = false) {
  const response = await fetch(`https://github.com/users/${username}/contributions`, {
    headers: { "Accept-Language": "en" },
    ...(live ? { cache: "no-store" as const } : { next: { revalidate: 21600 } }),
    signal: AbortSignal.timeout(5000),
  });
  if (!response.ok) throw Error(`GitHub returned ${response.status}`);
  return parseContributions(await response.text());
}
