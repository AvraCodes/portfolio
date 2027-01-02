// Single source of truth for every word and link on the site.
// Facts come from the résumé (public/avra-paul-resume.pdf) and the previous site; keep them in sync.

export const site = {
  name: "Avra Paul",
  first: "Avra",
  last: "Paul",
  role: "Data scientist & AI engineer",
  url: "https://portfolioavra.vercel.app",
  description:
    "Avra Paul is a data scientist and AI engineer studying data science at IIT Madras. AI agents, data pipelines and the full-stack products around them.",
  email: "avrapaul17@gmail.com",
  phone: "+91 62901 57592",
  resume: "/avra-paul-resume.pdf",
  github: "https://github.com/AvraCodes",
  linkedin: "https://www.linkedin.com/in/avra-paul-1924631b5/",
  issue: "No. 01",
  season: "Winter 2026",
};

export const shareImage = {
  url: new URL("/avra-paul-cover.png", site.url).href,
  width: 1200,
  height: 630,
  type: "image/png",
  alt: `${site.name}, ${site.role}, in a black-and-white portrait framed by crimson waves`,
};

export const hero = {
  headline: ["Data scientist", "& AI engineer"],
  standfirst:
    "I’m a data engineering intern at SteelEye and a data science student at IIT Madras.",
  availability: "Available for internships and freelance work",
};

export type Plate = { src: string; w: number; h: number; alt: string };

export type Project = {
  slug: string;
  title: string;
  kind: string;
  deck: string;
  preview: string;
  role: string;
  stack: string[];
  live?: string;
  code?: string;
  cover?: Plate;
  plates: Plate[];
  facts: { k: string; v: string }[];
  problem: string;
  built: string[];
  hood: string;
};

const P = "/work";

export const projects: Project[] = [
  {
    slug: "zoya",
    title: "Zoya",
    kind: "CBT chat prototype",
    preview: "Zoya weaves PHQ-9 and GAD-7 questions into everyday conversation.",
    deck: "Zoya is a prototype chat assistant based on cognitive behavioural therapy (CBT). It uses Qwen3-4B to guide the conversation.",
    role: "Co-developer",
    stack: ["Qwen3-4B", "FastAPI", "Next.js"],
    plates: [],
    facts: [
      { k: "Stage", v: "Prototype" },
      { k: "Questionnaires", v: "PHQ-9 and GAD-7" },
      { k: "In progress", v: "Safety classifier and model fine-tuning" },
    ],
    problem: "How do you ask a structured set of questions without making the conversation feel like a form?",
    built: [
      "We built a chat interface around Qwen3-4B.",
      "Zoya brings questions from the PHQ-9 and GAD-7 into the conversation as it unfolds.",
    ],
    hood: "We’re still fine-tuning the model and building the safety classifier. This is a prototype, and the example above is an illustration of the design.",
  },
  {
    slug: "alvyn",
    preview: "Alvyn turns questions about spreadsheets into charts. It writes and runs Python, then retries if the script fails.",
    title: "Alvyn",
    kind: "AI data analyst agent",
    deck: "Ask a question about a dataset and Alvyn writes the Python to answer it. If the script fails, it reads the error and tries again.",
    role: "Design, build and deployment",
    stack: ["FastAPI", "Gemini", "pandas", "matplotlib", "DuckDB", "Next.js"],
    live: "https://alvyn-v2.vercel.app",
    code: "https://github.com/AvraCodes/Alvyn-V2",
    cover: { src: `${P}/alvyn/landing.png`, w: 1920, h: 1080, alt: "Alvyn's landing page, with a prompt box for questions about data" },
    plates: [],
    facts: [
      { k: "Input", v: "A question, with files or links" },
      { k: "Output", v: "JSON findings with rendered charts" },
      { k: "Repair", v: "Up to three tries per script" },
    ],
    problem:
      "Most analysis starts with an afternoon of finding data and writing throwaway scripts before a single chart exists. Alvyn removes that afternoon.",
    built: [
      "An agent that reads the question, profiles each file it is given and writes a Python script to answer it.",
      "A repair loop: when the script fails, the error goes back to the model, which fixes the code and runs it again.",
      "An API that returns structured JSON with the charts embedded as images, and a web page to ask from.",
    ],
    hood:
      "Gemini writes the analysis, a separate Python process runs it with a time limit, and pandas, DuckDB and matplotlib do the work. Playwright fetches pages when the data sits behind a link.",
  },
  {
    slug: "adrian",
    preview: "Adrian runs 13 privacy checks on a website and flags issues such as tracking before consent.",
    title: "Project Adrian",
    kind: "Privacy compliance scanner",
    deck: "Adrian opens a website in a real browser and finds where it falls short of India’s privacy law, with the evidence and the fix.",
    role: "Design and build, with AI coding agents",
    stack: ["Python", "FastAPI", "PostgreSQL", "Playwright", "Next.js", "Docker", "Azure"],
    code: "https://github.com/AvraCodes/Project_Adrian",
    cover: { src: `${P}/adrian/report.webp`, w: 1280, h: 800, alt: "Adrian's report on its own test shop, scoring 22 out of 100 with the worst problems listed first" },
    plates: [{ src: `${P}/adrian/home.webp`, w: 1280, h: 800, alt: "Adrian's home page, with a box for a website address" }],
    facts: [
      { k: "Checks", v: "13, run on up to 30 pages" },
      { k: "Output", v: "A score, the evidence and a list of fixes" },
      { k: "Tests", v: "350+, run on every change" },
    ],
    problem:
      "Most of what goes wrong with consent is easy to miss: a box that is already ticked, a tracker that fires before anyone agrees. A small business should see those faults on its own pages, in plain words.",
    built: [
      "A crawler that opens each page in Chromium and records what it finds as evidence.",
      "Thirteen checks in plain code. What they can’t prove is marked for a person to review and costs half the points.",
      "Scheduled re-scans that show what changed since the last report.",
    ],
    hood:
      "A PostgreSQL job queue feeds the Playwright workers, with retries when a scan fails. An LLM can help grade privacy notices, and the score itself comes from fixed rules. Adrian finds gaps. It is not legal advice.",
  },
  {
    slug: "coco",
    preview: "A Mac app that explains suspicious texts in one sentence. In a test of 64 synthetic messages, coco caught all 46 scams without a false alarm.",
    title: "coco",
    kind: "Scam-catching Mac app",
    deck: "A tiny doberman in the Mac menu bar that checks messages for scams, explains each warning in one sentence and refuses orders hidden in the text.",
    role: "Design and build",
    stack: ["Swift", "SwiftUI", "Claude API", "Python"],
    code: "https://github.com/AvraCodes/coco",
    plates: [],
    facts: [
      { k: "Made for", v: "Claude Builders competition" },
      { k: "Tested on", v: "64 synthetic messages kept out of tuning" },
      { k: "Result", v: "46 of 46 scams caught, no false alarms" },
    ],
    problem:
      "Scam texts work by rushing people. Your KYC expires today. Your power is cut tonight. The warning should arrive with the message and say why, before anyone taps the link.",
    built: [
      "Rules that run on the Mac first, then a redactor that swaps codes, names and account numbers for placeholders before anything is sent.",
      "Three Claude models in turn: one triages, one classifies, and a skeptic argues that the message is genuine.",
      "A final call made by plain code. The models that read messages have no tools, so a scam text can’t give them orders.",
    ],
    hood:
      "Every network request goes through one gate and is logged where the user can read it. On the test set the rules alone missed 13 of 46 scams, and the full pipeline missed none. coco has not been scored on real Indian scam texts yet.",
  },
  {
    slug: "skynet",
    preview: "Skynet tracks training flights from scheduling to sign-off and blocks dispatch when an aircraft has an unresolved defect.",
    title: "AIRMAN Skynet",
    kind: "Flight-operations platform",
    deck: "Sortie dispatch, aircraft readiness and maintenance defects in one system, audited end to end across six roles.",
    role: "Full-stack build",
    stack: ["FastAPI", "PostgreSQL", "SQLAlchemy", "React", "TypeScript", "TanStack Query", "Pytest"],
    live: "https://airman-two.vercel.app",
    code: "https://github.com/AvraCodes/Airman",
    cover: { src: `${P}/skynet/dashboard.png`, w: 2940, h: 1912, alt: "Skynet's operations dashboard listing sorties, aircraft status and defects" },
    plates: [{ src: `${P}/skynet/login.png`, w: 2940, h: 1912, alt: "Skynet's sign-in screen with role selection" }],
    facts: [
      { k: "Roles", v: "Admin, dispatcher, instructor, CFI, cadet, maintenance officer" },
      { k: "Lifecycle", v: "Scheduled, released, airborne, landed, approved, closed" },
      { k: "Status", v: "A working demo with made-up flights" },
    ],
    problem:
      "Flight schools run on rules: an aircraft with an open defect cannot fly, a sortie cannot close without approval. Those rules belong on the server, not in a form.",
    built: [
      "Role-based access for six roles, with a UI that only shows what each role may do.",
      "A sortie lifecycle from scheduling to closure, with every transition checked against business rules.",
      "Aircraft grounding, defect recovery and a central audit log for every safety-relevant action.",
    ],
    hood:
      "A normalised PostgreSQL schema behind a FastAPI service layer, with SQLAlchemy models, protected routes and Pytest coverage of the refusals. The React and TypeScript front end uses TanStack Query, and state transitions are enforced server-side.",
  },
  {
    slug: "job-queue",
    title: "Async Job Queues",
    kind: "Background processing",
    preview: "A live dashboard tracks background jobs as Python workers process them by priority.",
    deck: "A Redis-backed queue for background tasks, with concurrent Python workers and a live dashboard for tracking failures and retries.",
    role: "System design and implementation",
    stack: ["Python", "FastAPI", "Redis", "PostgreSQL", "WebSockets", "React", "Docker Compose"],
    plates: [],
    facts: [
      { k: "Priorities", v: "High, normal and low" },
      { k: "Recovery", v: "Retries and a dead-letter queue" },
      { k: "Deployment", v: "Docker Compose starts the API, workers, Redis and PostgreSQL together." },
    ],
    problem:
      "Once an API accepts a background job, how do you tell whether it’s waiting, running or stuck?",
    built: [
      "A FastAPI endpoint that puts incoming jobs into Redis queues by priority.",
      "Async Python workers that process jobs concurrently and retry failed tasks.",
      "A React dashboard that receives job updates over WebSockets.",
    ],
    hood:
      "Redis holds pending work while PostgreSQL records job history. When a job exhausts its retries, it moves to a dead-letter queue for review. The other jobs can keep moving.",
  },
  {
    slug: "brewweb",
    preview: "I founded BrewWeb and built sites for a café, a dance academy and a consultancy.",
    title: "BrewWeb",
    kind: "Web studio, founder",
    deck: "The studio I founded to design and build websites for clients: a cafe, a dance academy and a growth consultancy so far.",
    role: "Founder, full-stack developer",
    stack: ["Next.js", "React", "GSAP", "Three.js"],
    live: "https://brew-web.vercel.app",
    code: "https://github.com/AvraCodes/BrewWeb",
    cover: { src: `${P}/brewweb/nrityam.webp`, w: 1920, h: 1080, alt: "The home page of Nrityam, a Bharatanatyam academy, built by BrewWeb" },
    plates: [
      { src: `${P}/brewweb/noir.webp`, w: 1920, h: 1200, alt: "Noir Cafe's home page, built by BrewWeb" },
      { src: `${P}/brewweb/geodisha.webp`, w: 1920, h: 1200, alt: "GeoDisha Digital's home page, built by BrewWeb" },
    ],
    facts: [
      { k: "Clients", v: "Noir Cafe, Nrityam and GeoDisha Digital" },
      { k: "Status", v: "All three sites are live" },
      { k: "Involvement", v: "First call to launch" },
    ],
    problem:
      "Three clients with almost nothing in common. One template would have made them look like the same business, so each site got its own type, colour and way of moving.",
    built: [
      "Noir Cafe: a dark, full-screen home page that leads with the menu.",
      "Nrityam: a site for an academy that teaches Bharatanatyam online.",
      "GeoDisha Digital: a growth consultancy’s site with an interactive 3D globe.",
    ],
    hood:
      "Next.js and React, with GSAP for movement and Three.js where a site needs real-time 3D. Each layout changes with the width of the screen instead of shrinking to fit it.",
  },
];

export const brief: { title: string; note: string; stack: string; live?: string; code?: string }[] = [
  {
    title: "Comment Category Prediction",
    note: "A Kaggle entry that classifies online comments into four categories.",
    stack: "scikit-learn, LightGBM, TF-IDF",
    code: "https://github.com/AvraCodes/MLP-proj",
  },
];

export const experience = [
  {
    org: "SteelEye",
    role: "Data engineer intern",
    when: "October 2026 to present",
    note: "I trace failures and write Python fixes for a financial surveillance pipeline serving over 90 enterprise tenants.",
  },
  {
    org: "ConglomerateIT",
    role: "Data science & AI intern",
    when: "On-site, 3 months",
    note: "I automated parts of the hiring process in Python and identified delays in the workflow.",
  },
  {
    org: "BrewWeb",
    role: "Founder, full-stack developer",
    when: "Ongoing",
    note: "I design and build websites for small businesses.",
  },
];

export const education = [
  { school: "IIT Madras", degree: "BS in Data Science & Applications", detail: "CGPA 8.0", year: "2027" },
  { school: "University of Kalyani", degree: "B.Tech in Information Technology", detail: "CGPA 8.2", year: "2027" },
];

export const letter = [
  "Ads kept interrupting my music, so I built an app that mutes them. My mouse’s side buttons didn’t work on my Mac, so I built an app for that too.",
  "That’s mostly how I learn: I bite off more than I can chew, then learn how to chew it. It’s how I ended up doing two degrees at once, and building a tiny doberman that lives in the menu bar and catches scam texts.",
  "By day I’m a data engineering intern at SteelEye, working out why pipelines break and fixing them. I like that part more than I probably should.",
];
