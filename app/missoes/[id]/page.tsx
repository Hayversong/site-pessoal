import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { MissionContent } from '@/components/mission/mission-content';
import { getCaseStudy } from '@/data/case-studies';
import { projects } from '@/data/projects';
import { english, portuguese } from '@/lib/language';
type MissionPageProps = {
  params: Promise<{ id: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ id: project.id }));
}

export async function generateMetadata({
  params,
}: MissionPageProps): Promise<Metadata> {
  const { id } = await params;
  const project = projects.find((item) => item.id === id);
  if (!project) return {};

  const title = `${project.title} | Project notes | Hayverson Monteiro`;
  return {
    title,
    description: project.description,
    alternates: { canonical: `/missoes/${project.id}` },
    openGraph: {
      title,
      description: project.description,
      url: `/missoes/${project.id}`,
      images: [{ url: '/og.png', width: 1200, height: 630 }],
      locale: 'en_US',
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: project.description,
      images: ['/og.png'],
    },
  };
}

export default async function MissionPage({ params }: MissionPageProps) {
  const { id } = await params;
  const en = getCaseStudy(id, english);
  if (!projects.some((item) => item.id === id) || !en) notFound();
  return <MissionContent id={id} en={en} pt={getCaseStudy(id, portuguese)} />;
}
