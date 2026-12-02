import type { Metadata } from "next";
import { PROGRAMS } from "@/lib/site-data";
import { ProgramDetailView } from "@/components/ProgramDetailView";

const program = PROGRAMS[0];

export const metadata: Metadata = {
  title: program.title,
  description: program.heroDescription,
};

export default function ShahZaDecaNachinaeshtiPage() {
  return <ProgramDetailView program={program} />;
}
