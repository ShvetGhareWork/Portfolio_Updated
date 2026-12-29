import { notFound } from "next/navigation";
import ProjectCaseStudyView from "@/components/sections/ProjectCaseStudyView";
import {
  getNextProject,
  getProjectBySlug,
  getProjectDisplayTitle,
  getProjectSlug,
  projects,
} from "@/lib/data";

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: getProjectSlug(project),
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project not found" };
  return {
    title: `${getProjectDisplayTitle(project)} — Shvet Ghare`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const nextProject = getNextProject(slug);

  return <ProjectCaseStudyView project={project} nextProject={nextProject} />;
}
