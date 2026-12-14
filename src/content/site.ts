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
  email: "eminentavra9836@gmail.com",
  resume: "/avra-paul-resume.pdf",
  github: "https://github.com/AvraCodes",
  linkedin: "https://www.linkedin.com/in/avra-paul-1924631b5/",
  timezone: "Asia/Kolkata",
  issue: "No. 01",
  season: "Winter 2026",
};

export const hero = {
  headline: "Data scientist & AI engineer.",
  standfirst:
    "Studying data science at IIT Madras, class of 2027. I build AI agents, data pipelines and the full-stack products around them.",
  availability: "Open to internships and freelance work",
};

// Cover lines: what a magazine would sell this issue on. Each links to a feature.
export const coverLines = [
  { lead: "The analyst", rest: "that answers in charts", href: "/work/alvyn" },
  { lead: "Six roles,", rest: "one flight-ops system", href: "/work/skynet" },
  { lead: "Dead letters,", rest: "retries and a live dashboard", href: "/work/job-queue" },
  { lead: "Inside the studio", rest: "I co-founded", href: "/work/brewweb" },
];

export type Plate = { src: string; w: number; h: number; alt: string };

export type Project = {
  slug: string;
  title: string;
  kind: string;
  deck: string;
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
    slug: "alvyn",
    title: "Alvyn",
    kind: "AI data analyst agent",
    deck: "Ask in plain English. Alvyn finds the data, cleans it, runs the analysis and hands back the charts.",
    role: "Design, build and deployment",
    stack: ["Python", "Flask", "OpenAI API", "Plotly", "React"],
    live: "https://alvyn-v2.vercel.app",
    code: "https://github.com/AvraCodes/Alvyn-V2",
    cover: { src: `${P}/alvyn/landing.png`, w: 1920, h: 1080, alt: "Alvyn's landing page, with a prompt box for questions about data" },
    plates: [],
    facts: [
      { k: "Input", v: "A question in natural language" },
      { k: "Output", v: "Structured JSON insights with rendered charts" },
      { k: "Runs on", v: "Vercel serverless functions" },
    ],
    problem:
      "Most analysis starts with an afternoon of finding, scraping and cleaning data before a single chart exists. Alvyn removes that afternoon.",
    built: [
      "An agent that takes a natural-language question, then scrapes and cleans the data it needs on its own.",
      "ETL steps for data that arrives in a different shape every time.",
      "A REST API that returns structured JSON findings with base64-encoded charts, consumed by a React front end.",
    ],
    hood:
      "The OpenAI API resolves each question into a plan of data steps; Python does the collection, cleaning and analysis; Plotly renders the result. The whole thing deploys as serverless functions on Vercel.",
  },
  {
    slug: "skynet",
    title: "AIRMAN Skynet",
    kind: "Flight-operations platform",
    deck: "Sortie dispatch, aircraft readiness and maintenance defects in one system, audited end to end across six roles.",
    role: "Full-stack build",
    stack: ["FastAPI", "PostgreSQL", "SQLAlchemy", "React", "TypeScript", "TanStack Query", "Pytest"],
    live: "https://airman-two.vercel.app",
    cover: { src: `${P}/skynet/dashboard.png`, w: 2940, h: 1912, alt: "Skynet's operations dashboard listing sorties, aircraft status and defects" },
    plates: [{ src: `${P}/skynet/login.png`, w: 2940, h: 1912, alt: "Skynet's sign-in screen with role selection" }],
    facts: [
      { k: "Roles", v: "Admin, dispatcher, instructor, CFI, cadet, maintenance officer" },
      { k: "Lifecycle", v: "Scheduled, released, airborne, landed, approved, closed" },
      { k: "Tests", v: "Backend covered with Pytest" },
    ],
    problem:
      "Flight schools run on rules: an aircraft with an open defect cannot fly, a sortie cannot close without approval. Those rules belong on the server, not in a form.",
    built: [
      "Role-based access for six roles, with a UI that only shows what each role may do.",
      "A sortie lifecycle from scheduling to closure, with every transition checked against business rules.",
      "Aircraft grounding, defect recovery and a central audit log for every safety-relevant action.",
    ],
    hood:
      "A normalised PostgreSQL schema behind a FastAPI service layer, with SQLAlchemy models and protected routes. The React and TypeScript front end uses TanStack Query, and state transitions are enforced server-side.",
  },
  {
    slug: "geodisha",
    title: "GeoDisha Digital",
    kind: "Corporate analytics platform",
    deck: "A brand and analytics platform that turns demand signals into live dashboards, built with real-time 3D and choreographed motion.",
    role: "Front-end design and build",
    stack: ["Next.js", "React", "TypeScript", "Three.js", "Framer Motion", "Tailwind CSS"],
    live: "https://geodisha-digital.vercel.app",
    cover: { src: `${P}/geodisha/home.png`, w: 2940, h: 1912, alt: "GeoDisha Digital's home page with a 3D scene and analytics widgets" },
    plates: [{ src: `${P}/geodisha/dashboard.png`, w: 2940, h: 1912, alt: "GeoDisha Digital's dashboard widgets" }],
    facts: [
      { k: "Scope", v: "Brand identity and corporate platform" },
      { k: "3D", v: "Interactive real-time scenes" },
      { k: "Motion", v: "Framer Motion transitions throughout" },
    ],
    problem:
      "Corporate sites tend to explain data with stock photos. GeoDisha needed one that shows its intent and demand data as the product itself.",
    built: [
      "Interactive 3D elements that respond to the visitor from the first second.",
      "Dashboards and widgets that translate demand signals into readable visuals.",
      "A custom theme of gradients, dark and warm palettes, and grid-precise widgets.",
    ],
    hood:
      "Next.js and TypeScript on the front end, Three.js for real-time 3D, and Framer Motion for transitions and micro-interactions.",
  },
  {
    slug: "brewweb",
    title: "BrewWeb",
    kind: "Web studio, co-founded",
    deck: "The studio I co-founded to build fast, honest websites and web apps for cafés, restaurants and startups.",
    role: "Co-founder, full-stack developer",
    stack: ["React", "Next.js", "Node.js", "REST APIs"],
    live: "https://brew-web.vercel.app",
    cover: { src: `${P}/brewweb/landing.png`, w: 1920, h: 1080, alt: "BrewWeb's landing page" },
    plates: [
      { src: `${P}/brewweb/noir.png`, w: 1920, h: 1080, alt: "Noir Cafe's landing page, built by BrewWeb" },
      { src: `${P}/brewweb/about.png`, w: 1920, h: 1080, alt: "BrewWeb's about page" },
    ],
    facts: [
      { k: "Clients", v: "Cafés, restaurants and early-stage startups" },
      { k: "Selected work", v: "Noir Cafe, Datawise" },
      { k: "Involvement", v: "Requirements to deployment" },
    ],
    problem:
      "Small businesses need sites that load fast on a phone and stay easy to change, not a template that fights them.",
    built: [
      "Noir Cafe: a responsive landing page for the brand, menu and location, built to bring in walk-ins.",
      "Datawise: a data platform with dashboards and structured views for decision-making.",
      "Front ends, back-end APIs and deployment for each client, from the first call to launch.",
    ],
    hood:
      "React and Next.js front ends with REST back ends, chosen per client for performance and long-term maintainability over novelty.",
  },
  {
    slug: "job-queue",
    title: "Job Queue",
    kind: "Task queue and live observability dashboard",
    deck: "Redis workers, priority lanes, dead letters, and a dashboard that watches every job as it happens.",
    role: "Systems design and build",
    stack: ["Python", "FastAPI", "Redis", "PostgreSQL", "WebSockets", "React", "Docker Compose"],
    plates: [],
    facts: [
      { k: "Scheduling", v: "Priority queues with async Python workers" },
      { k: "Failure", v: "Dead-letter queue with retry logic" },
      { k: "Delivery", v: "One command brings up API, workers, Redis and Postgres" },
    ],
    problem:
      "Background jobs fail quietly. A queue is only as good as your ability to see what it is doing right now.",
    built: [
      "A task queue on Redis with async Python workers running jobs concurrently by priority.",
      "Dead-letter handling, so failed jobs are retried and never silently lost.",
      "A React dashboard fed over WebSockets: progress is pushed by the server instead of polled by the browser.",
    ],
    hood:
      "FastAPI fronts the queue, Redis carries the jobs, PostgreSQL keeps their history, and Docker Compose brings the API, workers, Redis and Postgres up together.",
  },
];

export const brief = [
  {
    title: "RAG chatbot for students",
    note: "Retrieval-augmented answers grounded in course documents, not guesses.",
    stack: "Python, retrieval-augmented generation, vector search",
    live: "https://rag-chatbot-five-pi.vercel.app",
    code: "https://github.com/AvraCodes/RAG-Ai-Chatbot",
  },
  {
    title: "Comment classifier",
    note: "Four classes (hate, neutral, supportive, disrespect) at 85%+ accuracy on a Kaggle dataset.",
    stack: "scikit-learn, TF-IDF, stacked LR, SVM, random forest, XGBoost, CatBoost",
  },
  {
    title: "Parakh data pipeline",
    note: "End-to-end processing, cleaning and automated reporting for large datasets.",
    stack: "Python, pandas, NumPy, SQL",
  },
  {
    title: "Retail performance analytics",
    note: "Pricing and cost-structure models that informed inventory and pricing decisions.",
    stack: "Python, pandas, scikit-learn, Matplotlib",
  },
];

export const numbers = [
  { figure: "55,000+", line: "records scraped, cleaned and analysed through pipelines I built end to end." },
  { figure: "~60%", line: "less manual processing time after I automated hiring workflows in Python at ConglomerateIT." },
  { figure: "85%+", line: "accuracy on a four-class comment classifier, chosen by cross-validation across five model families." },
  { figure: "6", line: "user roles in AIRMAN Skynet, each with its own permissions, enforced on the server." },
];

export const experience = [
  {
    org: "ConglomerateIT",
    role: "Data science & AI intern",
    when: "On-site, 3 months",
    note: "Automated hiring workflows in Python, cutting manual processing time by about 60%, and used the data to find bottlenecks in recruitment.",
  },
  {
    org: "CoLab",
    role: "Data science & AI intern",
    when: "Remote, 2 months",
    note: "Owned data collection, cleaning and analysis, and strengthened the company website's back end.",
  },
  {
    org: "BrewWeb",
    role: "Co-founder, full-stack developer",
    when: "Ongoing",
    note: "Builds and ships web apps for cafés and restaurants, from client requirements to deployed product.",
  },
];

export const education = [
  { school: "IIT Madras", degree: "BS in Data Science & Applications", detail: "CGPA 8.43", year: "2027" },
  { school: "University of Kalyani", degree: "B.Tech in Information Technology", detail: "CGPA 8.2", year: "2027" },
];

export const tools = [
  { layer: "Languages", items: "Python, TypeScript, JavaScript and SQL" },
  { layer: "Data and machine learning", items: "pandas, NumPy, scikit-learn, PyTorch, TensorFlow and Plotly" },
  { layer: "AI", items: "the OpenAI API, LangChain and retrieval-augmented generation" },
  { layer: "Back end", items: "FastAPI, Flask, Node.js, PostgreSQL and Redis" },
  { layer: "Front end", items: "React, Next.js, Three.js and Tailwind CSS" },
  { layer: "Shipping", items: "Docker, Git, CI/CD, Vercel and Render" },
];

export const letter = [
  "I came to software through data: the moment a messy spreadsheet becomes a clear answer is still my favourite part of the job. I study data science at IIT Madras alongside a B.Tech in information technology, and I spend the rest of my time shipping.",
  "That means AI agents that do the analysis themselves, pipelines that turn tens of thousands of scraped rows into something you can trust, and the full-stack products that put those answers in front of people. I care about the parts most people skip: the server-side rule, the failed job that gets retried, the page that loads fast on a cheap phone.",
  "I'm looking for internships where I can work on real data problems with engineers who care about the details, and I take on a few freelance builds each year through BrewWeb.",
];
