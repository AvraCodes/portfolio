import { site } from "@/content/site";
import snapshot from "@/content/github-snapshot.json";
import { readCalendar, username } from "@/lib/github";
import { ContributionCalendar } from "./ContributionCalendar";

export async function GitHubActivity() {
  let calendar = snapshot;
  try {
    calendar = await readCalendar();
  } catch (error) {
    // A dated copy of the public calendar keeps the page usable during outages.
    console.warn("Using the saved GitHub contribution calendar", error);
  }
  return <ContributionCalendar {...calendar} profile={site.github} username={username} />;
}
