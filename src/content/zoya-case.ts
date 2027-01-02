// The pacing in Zoya's code: questionnaire.py, session.py, config.py and orchestrator.py.
export const WORDS = 500, EVERY = 3;
export const FORMS = [{ name: "PHQ-9", about: "Mood", count: 9 }, { name: "GAD-7", about: "Worry", count: 7 }];
const QUESTIONS = FORMS.reduce((sum, { count }) => sum + count, 0);

/** Every message of one chat. The one that reaches 500 words already counts towards the first question. */
export function chat(wordsEach: number) {
  const listening = Math.ceil(WORDS / wordsEach) - 1;
  return Array.from({ length: listening + QUESTIONS * EVERY }, (_, i) => {
    const turn = i + 1 - listening;
    return turn <= 0 ? "listen" : turn % EVERY ? "talk" : turn / EVERY <= FORMS[0].count ? "mood" : "worry";
  });
}

/** What happens to one message, and whether that step is real yet. */
export const steps = [
  { name: "Safety check", text: "Should read the message before anything else. For now it lets everything through.", state: "Placeholder" },
  { name: "Listening", text: "Counts words and minutes until it knows enough about how you write.", state: "Built" },
  { name: "Question", text: "On every third message after that, picks the next one of the sixteen.", state: "Built" },
  { name: "Reply", text: "Qwen3-4B, which we host ourselves, answers and works the question in.", state: "Built" },
  { name: "Safety check", text: "Should read the reply before it is sent. For now it lets everything through.", state: "Placeholder" },
  { name: "Research", text: "Finds passages from papers to support a reply.", state: "Not connected" },
];
