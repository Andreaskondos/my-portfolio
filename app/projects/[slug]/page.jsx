import { notFound } from "next/navigation";
// import { allProjects } from "contentlayer/generated";
import { allProjects } from "@/app/projects/page.jsx";
// import { Mdx } from "@/app/components/mdx";
import { Header } from "./header";
import { ProjectFrame } from "./frame";
import "@/app/projects/[slug]/mdx.css";
// import { ReportView } from "./view";

export const revalidate = 60;

export async function generateMetadata({ params }) {
  const slug = params?.slug;
  const project = allProjects.find((project) => project.slug === slug);

  if (!project) {
    notFound();
  }

  return {
    title: project.title,
  };
}

export default async function PostPage({ params }) {
  const slug = params?.slug;
  const project = allProjects.find((project) => project.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="min-h-screen">
      <Header project={project} />
      {/* <ReportView slug={project.slug} /> */}

      <main className="px-4 py-12 mx-auto sm:px-6 lg:px-8 max-w-7xl">
        <ProjectFrame url={project.url} title={project.title} />
        {/* <Mdx code={project?.body?.code} /> */}
      </main>
    </div>
  );
}
