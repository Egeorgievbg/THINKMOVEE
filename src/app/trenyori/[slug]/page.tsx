import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TRAINERS } from "@/lib/site-data";
import { TrainerProfileView } from "@/components/TrainerProfileView";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return TRAINERS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const trainer = TRAINERS.find((t) => t.slug === slug);
  if (!trainer) return {};
  return {
    title: `${trainer.name} — ${trainer.title}`,
    description: trainer.heroBio,
  };
}

export default async function TrainerPage({ params }: PageProps) {
  const { slug } = await params;
  const trainer = TRAINERS.find((t) => t.slug === slug);
  if (!trainer) notFound();
  return <TrainerProfileView trainer={trainer} />;
}
