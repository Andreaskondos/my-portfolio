"use client";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import { TechChips, parseDescription } from "../project-meta";

type Props = {
  project: {
    url?: string;
    title: string;
    description: string;
    repository?: string;
  };
};

export const Header: React.FC<Props> = ({ project }) => {
  const ref = useRef<HTMLElement>(null);
  const [isIntersecting, setIntersecting] = useState(true);
  const { paragraphs, tech } = parseDescription(project.description);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(([entry]) =>
      setIntersecting(entry.isIntersecting),
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const iconLink = `p-1 duration-200 rounded-md ${
    isIntersecting
      ? "text-zinc-400 hover:text-zinc-100"
      : "text-zinc-300 hover:text-white"
  }`;

  return (
    <header
      ref={ref}
      className="relative overflow-hidden isolate bg-gradient-to-tl from-black via-purple-950/80 to-black"
    >
      <div
        className={`fixed inset-x-0 top-0 z-50 backdrop-blur duration-200 border-b ${
          isIntersecting
            ? "bg-zinc-900/0 border-transparent"
            : "bg-zinc-900/70 border-zinc-800"
        }`}
      >
        <nav
          aria-label="Project"
          className="container flex items-center justify-between p-6 mx-auto"
        >
          <Link
            href="/projects"
            className={`flex items-center gap-2 ${iconLink}`}
            aria-label="Back to all projects"
          >
            <ArrowLeft className="w-6 h-6" />
            <span className="hidden text-sm sm:inline">Projects</span>
          </Link>

          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://github.com/andreaskondos"
            className={iconLink}
            aria-label="GitHub profile (opens in a new tab)"
          >
            <Github className="w-6 h-6" />
          </a>
        </nav>
      </div>

      <div className="container relative py-24 mx-auto overflow-hidden isolate sm:py-32">
        <div className="flex flex-col items-center px-6 mx-auto text-center max-w-7xl lg:px-8">
          <div className="max-w-2xl mx-auto">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl font-display">
              {project.title}
            </h1>
            <div className="mt-6 space-y-3 text-lg leading-8 text-zinc-300">
              {paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <TechChips tech={tech} className="justify-center mt-6" />
          </div>

          {project.url && (
            <div className="mt-10">
              <a
                target="_blank"
                rel="noopener noreferrer"
                href={project.url}
                className="inline-flex items-center gap-2 px-6 py-3 text-base font-semibold duration-200 rounded-lg text-zinc-950 bg-zinc-100 hover:bg-white hover:-translate-y-0.5 motion-reduce:hover:translate-y-0"
              >
                Visit live site
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
