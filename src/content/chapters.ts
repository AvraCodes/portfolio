// One entry per section id. `from` and `to` are seconds on the HUD clock, which scroll position drives.
export const chapters = [
  { id: "identity", number: "02", name: "Identity", from: 1.8, to: 5.6 },
  { id: "work", number: "04", name: "Selected work", from: 5.6, to: 7 },
  { id: "method", number: "05", name: "Method", from: 7, to: 11.6 },
  { id: "services", number: "06", name: "Services", from: 11.6, to: 14 },
  { id: "about", number: "07", name: "About", from: 14, to: 16.8 },
  { id: "contact", number: "08", name: "Contact", from: 16.8, to: 18 },
] as const;

// The second half of the hero counts as its own chapter.
export const role = { number: "03", name: "Role" };
export const total = 18;

export const navLinks = chapters
  .filter(({ id }) => ["work", "services", "about", "contact"].includes(id))
  .map((chapter) => ({ ...chapter, name: chapter.id === "work" ? "Work" : chapter.name }));
