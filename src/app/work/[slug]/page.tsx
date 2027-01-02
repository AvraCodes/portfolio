import type { ReactNode } from "react";
import type { Metadata, ResolvingMetadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Case, Figure } from "@/components/case/Case";
import { Trail } from "@/components/case/adrian/Trail";
import { Steps } from "@/components/case/coco/Steps";
import { Sorted } from "@/components/case/kaggle/Sorted";
import { Rights } from "@/components/case/skynet/Rights";
import { Board, Bounce, Decide, Inbox, Mouse, Pace, Resize, Shop, Split } from "@/components/case/toys";
import { Flow } from "@/components/case/zoya/Flow";
import { cases } from "@/content/cases";
import { number, projects, type Slug } from "@/content/projects";
import { site } from "@/content/site";

const fig = (slug: Slug, n: number) => `${number(projects.findIndex((project) => project.slug === slug) + 1)}.${n}`;

// What sits between the three texts of each case.
const figures: Partial<Record<Slug, [ReactNode, ReactNode]>> = {
  zoya: [
    <Figure key="1" id={fig("zoya", 1)} title="Listen first, ask later" note="Change how much you write"><Pace /></Figure>,
    <Figure key="2" id={fig("zoya", 2)} title="Behind one reply" note="What is built and what isn’t"><Flow /></Figure>,
  ],
  "comment-category-prediction": [
    <Figure key="1" id={fig("comment-category-prediction", 1)} title="Four scores, one answer" note="Real thresholds, invented scores"><Decide /></Figure>,
    <Figure key="2" id={fig("comment-category-prediction", 2)} title="102,000 comments, sorted" note="Counted from the submission file"><Sorted /></Figure>,
  ],
  adrian: [
    <Figure key="1" id={fig("adrian", 1)} title="Fix the bad shop" note="A test shop with planted faults"><Shop /></Figure>,
    <Figure key="2" id={fig("adrian", 2)} title="From a ticked box to a finding" note="Check C04 on the sign-up page"><Trail /></Figure>,
  ],
  coco: [
    <Figure key="1" id={fig("coco", 1)} title="Inbox stress test" note="Each setting is its own recorded run"><Inbox /></Figure>,
    <Figure key="2" id={fig("coco", 2)} title="One message, six steps" note="Only steps 03 to 05 use a model"><Steps /></Figure>,
  ],
  skynet: [
    <Figure key="1" id={fig("skynet", 1)} title="Try to fly it" note="The rules are real, the flight is not"><Board /></Figure>,
    <Figure key="2" id={fig("skynet", 2)} title="Who may do what" note="The server checks this on every request"><Rights /></Figure>,
  ],
  sidestep: [
    <Figure key="1" id={fig("sidestep", 1)} title="The two missing bits" note="Press a mouse button"><Mouse /></Figure>,
    <Figure key="2" id={fig("sidestep", 2)} title="One click, one Back" note="A made-up trace of a worn switch"><Bounce /></Figure>,
  ],
  brewweb: [
    <Figure key="1" id={fig("brewweb", 1)} title="Two clients, one frame" note="Drag the divider"><Split /></Figure>,
    <Figure key="2" id={fig("brewweb", 2)} title="One site, three widths" note="Pull the edge of the window"><Resize /></Figure>,
  ],
};

type Props = { params: Promise<{ slug: string }> };
const find = async ({ params }: Props) => {
  const { slug } = await params;
  return projects.find((project) => project.slug === slug) ?? notFound();
};

export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata(props: Props, parent: ResolvingMetadata): Promise<Metadata> {
  const { slug, name, type, blurb } = await find(props);
  const title = `${name}, ${type} by ${site.name}`, url = `/work/${slug}`;
  const { images } = (await parent).openGraph ?? {}; // the home page's picture, until a case has its own
  return { title, description: blurb, alternates: { canonical: url }, openGraph: { title, description: blurb, url, images, siteName: site.name, type: "website" } };
}

export default async function CasePage(props: Props) {
  const project = await find(props), { slug, name, type, blurb } = project;
  const study = cases[slug], [first, second] = figures[slug] ?? [];
  if (study) return <Case project={project} study={study} first={first} second={second} />;
  return (
    <>
      <div className="stage" aria-hidden="true" />
      <main id="main" className="work-case">
        <p className="label">{type}</p>
        <h1>{name}</h1>
        <p>{blurb}</p>
        <Link className="button ghost" href={`/#work-${slug}`}>← Back to work</Link>
      </main>
    </>
  );
}
