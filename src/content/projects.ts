export const workIntro = "Eight projects across AI, data and software. Open one to see how it works.";
export const projects = [
  {
    slug: "alvyn", name: "Alvyn", type: "AI data analyst", built: "FastAPI, Gemini, pandas, matplotlib",
    blurb: "Ask a question about a dataset and Alvyn writes Python to answer it. If the script fails, it reads the error and tries again.",
    alt: "A scan line runs along a stem plot of 64 made-up message risk scores.",
  },
  {
    slug: "zoya", name: "Zoya", type: "Mental health agent, prototype", built: "FastAPI, Next.js, Qwen",
    blurb: "A chat assistant for mental health support, still in development. It gets to know how you write, then works screening questions into the conversation. Built with Nomesh Singh.",
    alt: "Lavender and coral threads twist into one slow wave.",
  },
  {
    slug: "adrian", name: "Project Adrian", type: "Privacy scanner", built: "FastAPI, Chromium",
    blurb: "Adrian opens a site in Chromium and checks how it collects personal data against India’s privacy law. Each finding points to a fix.",
    alt: "Nested outlines turn into the shape of a shield.",
  },
  {
    slug: "comment-category-prediction", name: "Comment Category Prediction", type: "Kaggle competition", built: "scikit-learn, LightGBM",
    blurb: "It sorts online comments into four groups: normal, hate, offensive and threat. It reached 90% precision.",
    alt: "A moving field of squares, dots and diamonds on a light background.",
  },
  {
    slug: "coco", name: "coco", type: "macOS app", built: "Swift, SwiftUI",
    blurb: "A fake parcel text swaps two letters for zeros. From the Mac menu bar, coco flags the message and explains the trick in one sentence.",
    alt: "Overlapping amber rings turn around an open center, like an iris.",
  },
  {
    slug: "skynet", name: "Skynet", type: "Flight operations", built: "FastAPI, React, PostgreSQL",
    blurb: "A dispatcher clicks Release. If the aircraft has an open defect, Skynet blocks the flight until maintenance clears it and the aircraft returns to service.",
    alt: "Fine blue and violet outlines fold into the shape of a wing.",
  },
  {
    slug: "sidestep", name: "Sidestep", type: "macOS utility", built: "Swift, IOHIDManager",
    blurb: "The mouse sends five button bits. macOS reads three. Sidestep picks up the other two and turns them into Back and Forward.",
    alt: "A row of mint arrowheads moves sideways in a wave.",
  },
  {
    slug: "brewweb", name: "BrewWeb", type: "Web studio · Founder", built: "Next.js, React, GSAP",
    blurb: "I founded BrewWeb, a web studio. Our clients include Noir Cafe, Nrityam and GeoDisha.",
    alt: "Three violet petals twist around an open center.",
  },
] as const;

export type Project = (typeof projects)[number];
export type Slug = Project["slug"];
/** For the index and the position label, where the full name is too long. */
export const shortName = ({ slug, name }: Project) => (slug === "comment-category-prediction" ? "Kaggle" : slug === "adrian" ? "Adrian" : name);
export const number = (n: number) => String(n).padStart(2, "0");
