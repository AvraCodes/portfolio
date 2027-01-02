// Thresholds and the decision rule are from Main.py in the MLP-proj repository. The counts are the rows of its submission.csv.
export const groups = [
  { name: "Normal", threshold: 0.96, predicted: 56621 },
  { name: "Hate", threshold: 0.74, predicted: 7884 },
  { name: "Offensive", threshold: 0.82, predicted: 34496 },
  { name: "Threat", threshold: 0.7, predicted: 2999 },
] as const;

const best = (scores: number[]) => scores.indexOf(Math.max(...scores));
/** Each score is divided by its group's threshold, and the highest result wins. */
export const decide = (scores: number[], tuned: boolean) => best(tuned ? scores.map((score, i) => score / groups[i].threshold) : scores);

/** Sets one score and shrinks or grows the others, so that the four still add up to 100. */
export function move(scores: number[], index: number, value: number) {
  const rest = 100 - scores[index];
  const empty = rest < 1e-6; // after many moves the others are rarely at exactly zero
  return scores.map((score, i) => (i === index ? value : empty ? (100 - value) / (scores.length - 1) : (score * (100 - value)) / rest));
}
