/** Captures in public/work/brewweb/sites, smallest first. */
export const screens = [
  { id: "phone", name: "Phone", width: 390, height: 750 },
  { id: "tablet", name: "Tablet", width: 820, height: 880 },
  { id: "desktop", name: "Desktop", width: 1440, height: 810 },
] as const;

/** `changes` follows the order of `screens`. */
export const sites = [
  {
    id: "noir", name: "Noir Cafe", href: "https://noir-ivory.vercel.app/",
    changes: ["The links fold into one menu button. The offer badge and the cart step aside.", "The line down the side goes. The rest moves closer in.", "The links float around the menu, and one line runs down the side."],
  },
  {
    id: "nrityam", name: "Nrityam", href: "https://nrityam-two.vercel.app/",
    changes: ["The menu folds into a button, and the headline breaks into three lines.", "The Enroll button leaves the bar. Every link stays.", "The whole menu fits, and the headline gets two long lines."],
  },
  {
    id: "geodisha", name: "GeoDisha", href: "https://www.geodishadigital.ai/",
    changes: ["The globe takes the screen. The headline waits just below it.", "The globe moves above the headline.", "The headline sits on the left, the globe on the right."],
  },
] as const;
