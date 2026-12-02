import type { Metadata } from "next";
import { ONLINE_PROGRAM } from "@/lib/site-data";
import { ProgramDetailView } from "@/components/ProgramDetailView";

export const metadata: Metadata = {
  title: ONLINE_PROGRAM.title,
  description: ONLINE_PROGRAM.heroDescription,
};

export default function OnlinePage() {
  return <ProgramDetailView program={ONLINE_PROGRAM} />;
}
