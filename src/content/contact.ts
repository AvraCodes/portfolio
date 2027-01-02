import { about } from "./about";
import { site } from "./site";

export const contact = {
  marquee: ["Agents", "Pipelines", "Models", "Apps"],
  ribbon: ["Open to work", "Let’s build it", "Then break it"],
  title: ["Bring the", "hard part"],
  note: "A model, an agent or a pipeline that has to hold up in production. Tell me what you’re building, and I’ll tell you how I’d prove it works. I’m open to internships, and to freelance work through BrewWeb.",
  available: about.disciplines,
  links: [
    { code: "GH", name: "AvraCodes", label: "GitHub: AvraCodes", href: site.github },
    { code: "IN", name: site.name, label: `LinkedIn: ${site.name}`, href: site.linkedin },
    { code: "CV", name: "Résumé, PDF", label: "Résumé, PDF", href: site.resume },
    { code: "@", name: "Write an email", label: "Write an email", href: `mailto:${site.email}` },
  ],
};
