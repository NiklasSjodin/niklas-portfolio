import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { NotFoundContent } from "@/components/NotFoundContent";

export const metadata: Metadata = {
  title: "Project not found",
};

export default function ProjectNotFound() {
  return (
    <NotFoundContent
      headingId="project-not-found-heading"
      title={<>That project isn&rsquo;t listed.</>}
      description="It may have been renamed, removed or never added. Browse the projects that are here, or pick one below."
      actions={<Button href="/projects">Browse all projects</Button>}
    />
  );
}
