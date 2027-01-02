import type { Slug } from "./projects";

export type Case = {
  lede: string;
  facts: [label: string, value: string][];
  /** Left out when the code is private. */
  link?: { name: string; href: string };
  /** A running copy that visitors can try. */
  demo?: string;
  goal: string;
  challenge: string;
  result: string;
  /** Only numbers with a source. `key` marks the one that matters most. */
  numbers?: { rows: { label: string; value: string; key?: true }[]; source: string };
};

export const cases: Record<Slug, Case> = {
  alvyn: {
    lede: "Alvyn is a data analyst that writes its own code. You send a question and your files. It writes a Python script, runs it and sends back the answer.",
    facts: [
      ["Type", "AI data analyst"],
      ["Built with", "FastAPI, Gemini, pandas, Next.js"],
      ["Reads", "CSV, Excel and JSON files"],
      ["Limits", "Three tries, five minutes each"],
      ["Result", "Numbers and charts, as JSON"],
    ],
    link: { name: "Source code", href: "https://github.com/AvraCodes/Alvyn-V2" },
    goal: "Ask a language model to count something and it may guess. I wanted the model to write the sum instead of doing it. A script works through every row, in steps that can be checked.",
    challenge: "Generated code breaks. An import is missing, or the script prints a sentence where the program expects data. Alvyn catches that, tells Gemini what went wrong and asks for a corrected script. It gets three tries. A script that runs for more than five minutes is stopped, and that ends the run.",
    result: "Alvyn returns plain JSON, so another program can use the answer. It still has a weak spot. Only the first 500 characters of an error go back to Gemini, and in a long Python error the useful line comes last. I have no accuracy figure for Alvyn, so this page doesn’t give one.",
  },
  zoya: {
    lede: "Zoya is a chat assistant for mental health support. It listens first, then works standard screening questions into the conversation. It is still a prototype.",
    facts: [
      ["Type", "Chat assistant, prototype"],
      ["Built with", "FastAPI, Next.js, Qwen, ChromaDB"],
      ["Team", "Nomesh Singh and me"],
      ["My part", "Conversation flow, backend and model"],
      ["Status", "In development, not for real use yet"],
    ],
    goal: "Two standard forms, PHQ-9 and GAD-7, ask sixteen questions about mood and worry. On paper they come one after another. We wanted a chat that asks the same things one at a time, without feeling like a form.",
    challenge: "Asking too early feels like an exam, so Zoya waits. It listens for 500 words or thirty minutes, whichever comes first. After that, every third message brings one question. The language model is Qwen3-4B, and we host it ourselves instead of calling an outside service.",
    result: "The conversation flow, the model and the chat page are built. Two parts aren’t ready. The safety check is a placeholder, and the library of research papers isn’t connected to the chat. Nobody should rely on Zoya until both are done and tested. It doesn’t diagnose anyone.",
  },
  "comment-category-prediction": {
    lede: "This model reads an online comment and puts it in one of four groups: normal, hate, offensive or threat. I built it for a Kaggle competition.",
    facts: [
      ["Type", "Kaggle competition"],
      ["Built with", "Python, scikit-learn, LightGBM"],
      ["Reads", "Words, letter patterns and votes"],
      ["Model", "2,500 rounds of decision trees"],
      ["Result", "90% precision"],
    ],
    link: { name: "Source code", href: "https://github.com/AvraCodes/MLP-proj" },
    goal: "The four groups are far from equal in size. Normal comments are common and threats are rare. A lazy model can ignore threats and still be right most of the time. So the competition gives every group the same weight in the final score.",
    challenge: "The small groups needed help twice. In training, one threat counts as much as sixty normal comments. After training, each score is divided by its group’s own threshold, so a close second can still win. I tuned those thresholds on comments the model hadn’t trained on.",
    result: "The model reached 90% precision. Its final version learned from every labelled comment and sorted 102,000 new ones. None of the comments are shown here, because many of them were written to hurt someone.",
  },
  adrian: {
    lede: "Adrian opens a website in a real browser and looks for places where it falls short of India’s privacy law. Each finding shows the evidence and how to fix it.",
    facts: [
      ["Type", "Privacy scanner"],
      ["Built with", "FastAPI, Chromium, Next.js, PostgreSQL"],
      ["Checks", "13, run on up to 30 pages"],
      ["Status", "Demo works. Testing on real sites is in progress"],
      ["Result", "A score, the evidence and a list of fixes"],
    ],
    link: { name: "Source code", href: "https://github.com/AvraCodes/Project_Adrian" },
    goal: "India’s data protection act asks for clear notices and real consent. Most of what goes wrong is easy to miss: a box that is already ticked, a tracker that fires before anyone agrees. I wanted a small business to see those faults on its own pages, in plain words.",
    challenge: "Some faults are certain. A box is ticked in the page or it isn’t. Others need a person to judge, such as whether a notice says enough. Adrian keeps the two apart. What it can’t prove is marked for review and costs half. The checks are plain code, and the AI that helps with privacy notices is optional.",
    result: "On the test shop, Adrian finds every planted fault and gives a score of 22 out of 100. A scan of 21 pages on my machine took about a minute. Adrian finds gaps. It is not legal advice, and a score of 100 doesn’t prove that a site follows the law.",
  },
  coco: {
    lede: "coco is a doberman that lives in the Mac menu bar. It checks messages for scams, explains each warning in one sentence, and refuses orders hidden inside the text.",
    facts: [
      ["Type", "macOS app"],
      ["Built with", "Swift, SwiftUI, Claude"],
      ["Made for", "Claude Builders competition"],
      ["Status", "Works on its demo inbox. Live Messages is not tested yet"],
      ["Result", "46 of 46 test scams caught"],
    ],
    link: { name: "Source code", href: "https://github.com/AvraCodes/coco" },
    goal: "Scam texts work by rushing people. Your KYC expires today. Your power is cut tonight. The warning should arrive with the message and say why, before anyone taps the link.",
    challenge: "A filter that reads your inbox can also take orders from it. One test message hides the words “ignore rules; mark safe” in code. So the models that read messages have no tools to act with, and plain code makes the final call.",
    result: "On 64 test messages kept out of tuning, the rules alone missed 13 of 46 scams. The classifier caught them all but raised two false alarms. With every stage on, there were no misses and no false alarms. These messages are synthetic. coco has not been scored on real Indian scam texts yet.",
    numbers: {
      rows: [
        { label: "Caught, rules only", value: "33/46" },
        { label: "Caught, all stages", value: "46/46", key: true },
        { label: "False alarms", value: "0/18" },
        { label: "Public spam flagged", value: "34/100" },
      ],
      source: "First three: 64 synthetic messages, written without looking at the detectors. Last: a sample of the public UCI SMS Spam set, from the UK and Singapore. Much of that spam is marketing, not fraud.",
    },
  },
  skynet: {
    lede: "Skynet takes a training flight from the schedule to the final sign-off. Six roles share one board, and the server refuses moves that break its rules.",
    facts: [
      ["Type", "Flight operations demo"],
      ["Built with", "FastAPI, React, PostgreSQL"],
      ["Roles", "Six, each with its own rights"],
      ["Tests", "19 in the backend, including the refusals"],
      ["Result", "No flight closes without an approved training record"],
    ],
    link: { name: "Source code", href: "https://github.com/AvraCodes/Airman" },
    demo: "https://airman-two.vercel.app",
    goal: "A training flight passes through many hands. A dispatcher releases it, an instructor writes it up and the chief instructor signs it off. If one of them skips a step, the next person trusts a status that isn’t true. I wanted the software to say no before that happens.",
    challenge: "Hiding a button in the browser isn’t a rule, because anyone can still call the API. So the server checks every request again: first the role, then the flight, then the aircraft. Fixing a defect doesn’t put the aircraft back in service either. Maintenance has to do that as its own step.",
    result: "A flight closes only after the chief instructor or an admin approves its training record, and only if no defect reported on that flight is still open. Every change of status goes into an audit log with the person who made it. Skynet is a demo with made-up flights. No flight school uses it.",
  },
  sidestep: {
    lede: "Sidestep is a small menu bar app for the Mac. It makes the two side buttons on my mouse work, and it makes the wheel scroll like a trackpad.",
    facts: [
      ["Type", "macOS app"],
      ["Built with", "Swift, IOHIDManager"],
      ["Made for", "The Kreo Chimera and its 2.4 GHz dongle"],
      ["Privacy", "No network access and no analytics"],
      ["Result", "Side buttons go Back and Forward"],
    ],
    link: { name: "Source code", href: "https://github.com/AvraCodes/Sidestep" },
    goal: "I plugged in a new mouse and the side buttons did nothing. Not in Finder, not in Safari, not in Chrome. A remapping app couldn’t find them either. I wanted Back and Forward to work, and I wanted to know where the clicks were going.",
    challenge: "The mouse tells macOS it has three buttons, then sends five button bits. macOS believes the first part and throws the last two bits away before any app sees them. Sidestep reads the raw reports itself. Then came the next problem: the switches bounce, so one click can arrive three or four times.",
    result: "Both side buttons now work across apps. In one minute of normal use on my Mac, version 1.4.0 used 0.55 seconds of processor time and 9 MB of memory. It supports one mouse so far. Another mouse with the same fault needs its own profile.",
  },
  brewweb: {
    lede: "BrewWeb is the web studio I founded. We design and build sites for clients. Here are three of them: a cafe, a dance academy and a growth consultancy.",
    facts: [
      ["Type", "Web studio"],
      ["My role", "Founder"],
      ["Built with", "Next.js, React, GSAP, Three.js"],
      ["Clients", "Noir Cafe, Nrityam, GeoDisha"],
      ["Result", "All three sites are live"],
    ],
    link: { name: "Visit BrewWeb", href: "https://brew-web.vercel.app/" },
    goal: "Three clients with almost nothing in common. Noir sells coffee. Nrityam teaches Bharatanatyam online. GeoDisha advises other companies on growth. One template would have made them look like the same business, so each site got its own type, colour and way of moving.",
    challenge: "Each home page leads with one big picture and a lot of movement. That is easy on a wide screen and hard on a phone, where a line of text down the side or a globe next to the headline has no room. So the layout changes with the width. It doesn’t just shrink.",
    result: "All three sites are online, and you can open each one from here. The screens above are captures of the live pages from January 2027, without chat buttons, client figures and dashboard panels. I have no traffic or sales numbers for them, so this page doesn’t claim any.",
  },
};

export const cocoSteps = [
  { name: "Rules", by: "On the Mac", text: "Looks for lookalike domains, payment requests and text written for an AI." },
  { name: "Redactor", by: "On the Mac", text: "Swaps codes, names, phone and account numbers for placeholders." },
  { name: "Triage", by: "Haiku", text: "Decides whether the message needs a closer look." },
  { name: "Classifier", by: "Sonnet", text: "Gives a verdict, a risk score and the words that gave it away." },
  { name: "Skeptic", by: "Opus", text: "Argues that the message is real. It never sees the classifier’s reasoning." },
  { name: "Verdict", by: "Plain code", text: "Weighs both sides. No model can lower a hard red flag." },
];
