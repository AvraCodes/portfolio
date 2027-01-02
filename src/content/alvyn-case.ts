import { risks } from "./risks";

// Recorded by running the retry code in Alvyn-V2 (api/index.py) with a stand-in for the model.
export const TRIES = 3;
export const file = `scores.csv: CSV (64 rows x 1 columns), columns: ['risk']
"sample_data": ${JSON.stringify(risks.slice(0, 3).map((risk) => ({ risk }))).replace(/([:,])/g, "$1 ")}`;
export const above = (limit: number) => risks.filter((risk) => risk > limit).length;
export const script = (limit: number) => `import json
import pandas as pd

df = pd.read_csv("scores.csv")
above = df[df["risk"] > ${limit}]
print(json.dumps({"above_${limit}": len(above)}))`;

/** What a script can do. `told` is what Alvyn sends back to Gemini, and an ending without it is final. */
export const endings: { name: string; out: string; told?: string; failed?: string }[] = [
  { name: "Prints JSON", out: `{"above_50": ${above(50)}}` },
  { name: "Crashes", out: "NameError: name 'json' is not defined. Did you forget to import 'json'?", told: "Script failed with error: … NameError: name 'json' is not defined. Did you forget to import 'json'?", failed: '{"error": "… NameError: name \'json\' is not defined. …", …}' },
  { name: "Prints a sentence", out: `${above(50)} messages score above 50`, told: `Script executed but returned invalid JSON. Output: ${above(50)} messages score above 50`, failed: '{"error": "Invalid JSON output", …}' },
  { name: "Never stops", out: "No output after five minutes", failed: '{"error": "Script execution timed out"}' },
];

/** The state of a run, from the endings picked so far. */
export function run(picked: number[]) {
  const last = endings[picked.at(-1) ?? -1], tries = picked.length;
  if (!last) return { over: false, says: `Try 1 of ${TRIES}` };
  if (!last.failed) return { over: true, says: `Answered on try ${tries}` };
  if (!last.told) return { over: true, says: "Stopped after five minutes" };
  return tries < TRIES ? { over: false, says: `Try ${tries + 1} of ${TRIES}` } : { over: true, says: `Gave up after ${TRIES} tries` };
}
