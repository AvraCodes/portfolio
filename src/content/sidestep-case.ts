// The bytes and the filter's rules are from docs/HOW-IT-WORKS.md in the Sidestep repository.
export const buttons = [
  { name: "Left", mask: "01", does: "Left click", how: "macOS reads this bit by itself." },
  { name: "Right", mask: "02", does: "Right click", how: "macOS reads this bit by itself." },
  { name: "Middle", mask: "04", does: "Middle click", how: "macOS reads this bit by itself." },
  { name: "Back", mask: "08", does: "Back", how: "Sidestep reads the bit and sends ⌘[ to the app in front." },
  { name: "Forward", mask: "10", does: "Forward", how: "Sidestep reads the bit and sends ⌘] to the app in front." },
] as const;
export const DECLARED = 3; // the mouse tells macOS that it has three buttons

/** Three made-up clicks on a worn switch: [ms, down]. The second follows quickly; the first and last bounce late. */
export const CLICKS = [0, 250, 600];
export const trace: [ms: number, down: boolean][] = [
  [0, true], [6, false], [12, true], [84, false], [90, true], [96, false],
  [250, true], [256, false], [262, true], [330, false],
  [600, true], [606, false], [612, true], [686, false], [692, true], [698, false],
];

/** A press counts only if the button is up and the last accepted press was at least `wait` ms ago. */
export function presses(wait: number) {
  const accepted: number[] = [];
  let down = false;
  for (const [ms, pressed] of trace) {
    if (!pressed) down = false;
    else if (!down && ms - (accepted.at(-1) ?? -Infinity) >= wait) { accepted.push(ms); down = true; }
  }
  return accepted;
}
