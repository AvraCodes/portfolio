// Adrian's findings for the test shop that the project ships with its own tests, and its scoring rules.
// Source: backend/src/adrian/reporting/score.py and backend/tests/checks/test_fixture_sites.py in the Project_Adrian repository.
export const pages = ["Home", "Sign up", "Kids Club", "Privacy notice", "Contact"] as const;
type Finding = { id: string; page: (typeof pages)[number]; title: string; fix: string; severity: keyof typeof WEIGHTS; result: "fail" | "review" | "tip" };

const WEIGHTS = { critical: 15, high: 8, medium: 4, low: 1 };
/** A finding that a person still has to confirm costs half. A tip is free. Each problem here is on one page, so the rule for repeated pages never applies. */
export const cost = ({ severity, result }: Finding) => (result === "tip" ? 0 : WEIGHTS[severity] * (result === "review" ? 0.5 : 1));

/** 100 minus every open finding, rounded once, with halves going to the even number. */
export function score(open: Finding[]) {
  const exact = Math.max(0, 100 - open.reduce((sum, finding) => sum + cost(finding), 0)), low = Math.floor(exact);
  return exact - low === 0.5 ? low + (low % 2) : Math.round(exact);
}

export const findings: Finding[] = [
  { id: "C03", page: "Home", severity: "critical", result: "fail", title: "No privacy notice where personal data is collected", fix: "Explain how you use the data and link to the privacy notice near the submit button." },
  { id: "C05", page: "Home", severity: "high", result: "review", title: "Trackers load before consent", fix: "Load Meta Pixel only after the visitor accepts tracking." },
  { id: "C06", page: "Home", severity: "medium", result: "review", title: "No reject option on the cookie banner", fix: "Put a Reject all button on the first screen of the cookie banner." },
  { id: "C04", page: "Sign up", severity: "critical", result: "fail", title: "A consent box is pre-ticked", fix: "Leave the marketing checkbox unchecked so visitors can opt in." },
  { id: "C11", page: "Sign up", severity: "critical", result: "fail", title: "Personal data is sent without encryption", fix: "Send the account form to an HTTPS address." },
  { id: "C01", page: "Kids Club", severity: "low", result: "tip", title: "Privacy notice is missing or hard to find", fix: "Add a privacy notice link to the Kids Club footer." },
  { id: "C03", page: "Kids Club", severity: "high", result: "review", title: "No privacy notice where personal data is collected", fix: "Explain how you use the data and link to the privacy notice near the submit button." },
  { id: "C09", page: "Kids Club", severity: "high", result: "review", title: "Children’s data may lack a parent’s consent", fix: "Before collecting child data, verify that a parent or guardian is an adult and has agreed." },
  { id: "C02", page: "Privacy notice", severity: "high", result: "review", title: "Privacy notice may be missing required items", fix: "List each type of data collected and explain why you need it." },
  { id: "C07", page: "Privacy notice", severity: "high", result: "review", title: "No clear way to withdraw consent", fix: "Explain in the privacy notice how visitors can withdraw consent." },
  { id: "C12", page: "Privacy notice", severity: "low", result: "review", title: "Privacy notice doesn’t explain tracking", fix: "Explain what trackers collect, how you use it and how visitors can refuse tracking." },
  { id: "C13", page: "Privacy notice", severity: "low", result: "review", title: "Privacy notice is in English only", fix: "Link to a version of the notice in an Indian language your customers use." },
  { id: "C08", page: "Contact", severity: "high", result: "fail", title: "No contact for privacy questions", fix: "Publish a contact for privacy questions and grievances on the privacy and contact pages." },
  { id: "C10", page: "Contact", severity: "medium", result: "review", title: "Asks for sensitive IDs without saying why", fix: "Remove the Aadhaar field unless necessary and explain its purpose beside it if retained." },
];
