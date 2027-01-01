export const workIntro = "Six projects across AI, data and software. Open a project to see how it works.";
export const projects = [
  {
    slug: "coco", name: "coco", type: "macOS app", built: "Swift, SwiftUI",
    blurb: "A fake parcel text swaps two letters for zeros. From the Mac menu bar, coco flags the message and explains the trick in one sentence.",
    caption: "Synthetic example", alt: "Three panels show a flagged message, the Doberman and a magnified domain. Two zeros stand in for the letters oo in Moonpost.",
  },
  {
    slug: "skynet", name: "Skynet", type: "Flight operations", built: "FastAPI, React, PostgreSQL",
    blurb: "A dispatcher clicks Release. If the aircraft has an open defect, Skynet blocks the flight until maintenance clears it and the aircraft returns to service.",
    caption: "Simulated flight", alt: "A split-flap board refuses release of a grounded aircraft before tracking a training flight through closure.",
  },
  {
    slug: "sidestep", name: "Sidestep", type: "macOS utility", built: "Swift, IOHIDManager",
    blurb: "The mouse sends five button bits. macOS reads three. Sidestep picks up the other two and turns them into Back and Forward.",
    caption: "HID report", alt: "A mouse beside the Sidestep setup screen, with the last two of five button bits highlighted in cyan.",
  },
  {
    slug: "adrian", name: "Adrian", type: "Privacy scanner", built: "FastAPI, Chromium",
    blurb: "Adrian opens a site in Chromium and checks how it collects personal data against India’s privacy law. Each finding points to a fix.",
    caption: "Test shop", alt: "A test shop scan on three phone screens finds pre-ticked consent and scores the site 22 out of 100.",
  },
  {
    slug: "brewweb", name: "BrewWeb", type: "Web studio · Founder", built: "Next.js, React, GSAP",
    blurb: "I founded BrewWeb, a web studio. Our clients include Noir Cafe, Nrityam and GeoDisha. Here’s a look at all three sites.",
    caption: "Three client sites", alt: "Three browser slats show Noir Cafe’s coffee, a Nrityam dancer and GeoDisha’s orange globe.",
  },
  {
    slug: "alvyn", name: "Alvyn", type: "AI data analyst", built: "FastAPI, Gemini, pandas, matplotlib",
    blurb: "Ask a question about a dataset and Alvyn writes Python to answer it. If the script fails, it reads the error and tries again.",
    caption: "Illustration, 64 coco test scores", alt: "A Python KeyError is corrected and letters fall into a plot of 64 synthetic message risk scores.",
  },
] as const;

export type Project = (typeof projects)[number];
export type Slug = Project["slug"];
export const number = (n: number) => String(n).padStart(2, "0");

export const mouse = { system: "macOS" };
export const parcel = ["See you on Friday.", "Your parcel is on hold.", "Pay at m00npost.example", "Message received."];
export const flight = {
  label: "FLIGHT STATUS", code: "ZZ–X7", aircraft: "SIM–X", refusal: "RELEASE REFUSED", cause: "OPEN DEFECT / AIRCRAFT GROUNDED",
  steps: [
    ["SCHEDULED", "DISPATCHER"], ["RELEASED", "DISPATCHER"], ["AIRBORNE", "DISPATCHER"],
    ["LANDED", "DISPATCHER"], ["TRAINING SUBMITTED", "INSTRUCTOR"], ["TRAINING APPROVED", "CFI"], ["CLOSED", "CFI"],
  ],
};
export const shop = {
  name: "Bad Shop", consent: "Send me product updates", action: "Create account",
  score: 22, pages: [
    ["Privacy", "Data collected", "C02 REVIEW"],
    ["Contact", "Aadhaar number", "C10 REVIEW"],
    ["Sign up", "Email", "C04 / PRE-TICKED"],
  ],
};
export const clients = ["Noir Cafe", "Nrityam", "GeoDisha"];
export const python = {
  exception: "KeyError", read: "df = pd.read_json(path, lines=True)", error: 'df["risks"]', fix: 'plt.stem(df["risk"])',
  risks: [100,50,40,100,100,100,100,0,50,25,0,50,40,75,100,100,90,25,90,100,50,75,25,50,50,55,90,60,0,100,35,100,45,45,0,55,15,75,50,50,50,25,0,30,15,50,0,0,0,35,0,0,0,0,0,0,0,0,0,0,0,0,15,0],
};
