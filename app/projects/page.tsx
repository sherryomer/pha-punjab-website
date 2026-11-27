import type { Metadata } from "next";
import { ProjectsExplorer } from "@/components/ProjectsExplorer";
import { PageHero, Section } from "@/components/ui";

export const metadata: Metadata = { title: "Projects" };

export default function Page() {
  return (
    <>
      <PageHero image="/photos/petunia-bed.jpg" title="Projects" lead="What PHA has finished, what is being built now, and what is planned for 2027." />
      <Section><ProjectsExplorer /></Section>
    </>
  );
}
