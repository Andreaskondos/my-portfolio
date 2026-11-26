import Link from "next/link";
import { TechChips, parseDescription } from "./project-meta";

export function Article({ project }) {
  const { paragraphs, tech } = parseDescription(project.description);

  return (
    <Link href={`/projects/${project.slug}`} className="block h-full rounded-xl">
      <article className="flex flex-col h-full p-4 md:p-8">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs duration-300 text-zinc-300 group-hover:text-white">
            {project.date ? (
              <time dateTime={new Date(project.date).toISOString()}>
                {Intl.DateTimeFormat(undefined, { dateStyle: "medium" }).format(
                  new Date(project.date)
                )}
              </time>
            ) : (
              <span>SOON</span>
            )}
          </span>
        </div>
        <h3 className="z-20 mt-2 text-xl font-medium duration-300 lg:text-3xl text-zinc-200 group-hover:text-white font-display">
          {project.title}
        </h3>
        <div className="z-20 mt-4 space-y-2 text-sm duration-300 text-zinc-400 group-hover:text-zinc-200">
          {paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <TechChips tech={tech} limit={4} className="mt-4" />
        <p className="pt-5 mt-auto text-xs font-medium duration-300 text-zinc-500 group-hover:text-zinc-200">
          View project{" "}
          <span
            aria-hidden="true"
            className="inline-block duration-300 group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0"
          >
            &rarr;
          </span>
        </p>
      </article>
    </Link>
  );
}
