import { site } from "@/content/site";
import snapshot from "@/content/github-snapshot.json";
import { parseContributions } from "@/lib/contributions";
import { ContributionCalendar } from "./ContributionCalendar";

export async function GitHubActivity() {
  const username = new URL(site.github).pathname.slice(1);
  let calendar = snapshot;
  try {
    const response = await fetch(`https://github.com/users/${username}/contributions`, {
      headers: { "Accept-Language": "en" },
      next: { revalidate: 21600 },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) throw Error(`GitHub returned ${response.status}`);
    calendar = parseContributions(await response.text());
  } catch (error) {
    // A dated copy of the public calendar keeps the page usable during outages.
    console.warn("Using the saved GitHub contribution calendar", error);
  }
  return <ContributionCalendar {...calendar} profile={site.github} username={username} />;
}
