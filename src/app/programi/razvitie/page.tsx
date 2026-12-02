import type { Metadata } from "next";
import { PROGRAMS } from "@/lib/site-data";
import { ProgramDetailView } from "@/components/ProgramDetailView";

const program = PROGRAMS[1];

export const metadata: Metadata = {
  title: `${program.title} — средно ниво`,
  description: program.heroDescription,
};

export default function RazvitiePage() {
  return <ProgramDetailView program={program} />;
}
