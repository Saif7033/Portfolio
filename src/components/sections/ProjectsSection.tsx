import { getProjects, type Project } from "@/lib/db";
import { ProjectsGrid } from "./ProjectsGrid";

export async function ProjectsDataFetcher() {
  const projects: Project[] = await getProjects();
  return <ProjectsGrid projects={projects} />;
}
