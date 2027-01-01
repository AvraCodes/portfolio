import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

type Props = { params: Promise<{ slug: string }> };
const find = async ({ params }: Props) => {
  const { slug } = await params;
  return projects.find((project) => project.slug === slug) ?? notFound();
};

export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { slug, name, type, blurb } = await find(props);
  return { title: `${name}, ${type} by ${site.name}`, description: blurb, alternates: { canonical: `/work/${slug}` } };
}

export default async function CasePage(props: Props) {
  const { slug, name, type, blurb } = await find(props);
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
