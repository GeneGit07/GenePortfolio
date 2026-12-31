import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { socialProjects, getSocialBySlug } from "@/data/social";
import SocialCasePage from "@/components/social/SocialCasePage";

export function generateStaticParams() {
  return socialProjects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getSocialBySlug(slug);
  if (!project) return {};

  const url = `/projects/${project.slug}`;
  const title = `${project.title} case study`;
  const image = project.thumbnailVideo?.poster ?? project.thumbnail;

  return {
    title,
    description: project.summary,
    alternates: { canonical: url },
    openGraph: { type: "article", url, title, description: project.summary, images: [image] },
    twitter: { card: "summary_large_image", title, description: project.summary, images: [image] },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const social = getSocialBySlug(slug);
  if (social) {
    return <SocialCasePage project={social} />;
  }

  notFound();
}
