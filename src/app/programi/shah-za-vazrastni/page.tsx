import type { Metadata } from "next";
import { PROGRAMS } from "@/lib/site-data";
import { ProgramDetailView } from "@/components/ProgramDetailView";

const program = PROGRAMS[3];

export const metadata: Metadata = {
  title: program.title,
  description: program.heroDescription,
};

export default function ShahZaVazrastniPage() {
  return <ProgramDetailView program={program} />;
}
