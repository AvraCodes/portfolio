import type { Metadata, ResolvingMetadata } from "next";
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

export async function generateMetadata(props: Props, parent: ResolvingMetadata): Promise<Metadata> {
  const { slug, name, type, blurb } = await find(props);
  const title = `${name}, ${type} by ${site.name}`, url = `/work/${slug}`;
  const { images } = (await parent).openGraph ?? {}; // the home page's picture, until a case has its own
  return { title, description: blurb, alternates: { canonical: url }, openGraph: { title, description: blurb, url, images, siteName: site.name, type: "website" } };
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
