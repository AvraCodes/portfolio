export const services = {
  title: "I build",
  intro: "I write the code that checks a message for a scam, the rules that block flight release for a grounded plane, and the screens that show why.",
  stack: "Stack",
  caption: "Tools I use",
  // `also` is a second project of the same kind. Its picture takes turns with the first in the hover trail.
  rows: [
    { title: ["AI agents"], slug: "coco", also: "zoya",
      text: "coco checks messages for scams. A second agent argues the case for a genuine message.",
      tags: "Swift, SwiftUI" },
    { title: ["Data and", "back-end systems"], slug: "skynet", also: "adrian",
      text: "Skynet tracks aircraft defects and blocks flight release while an aircraft is grounded.",
      tags: "FastAPI, PostgreSQL" },
    { title: ["Data science", "tools"], slug: "alvyn", also: "comment-category-prediction",
      text: "Alvyn turns questions into Python charts. If the code fails, it uses the error to try again.",
      tags: "Python, pandas, Matplotlib" },
    { title: ["Web apps"], slug: "adrian", also: "brewweb",
      text: "Adrian checks which trackers load before a visitor gives consent and explains how to fix the issue.",
      tags: "Chromium, FastAPI, PostgreSQL" },
    { title: ["Mac apps"], slug: "sidestep", also: "coco",
      text: "Sidestep reads the side buttons on a mouse so you can go back and forward on a Mac.",
      tags: "Swift, IOHIDManager" },
  ],
};
