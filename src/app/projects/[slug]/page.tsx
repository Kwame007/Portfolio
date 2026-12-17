import { DATA } from "@/data/resume";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

type Params = { params: { slug: string } };

const getProject = (slug: string) => DATA.projects.find((p) => p.slug === slug);

export function generateStaticParams() {
  return DATA.projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const project = getProject(params.slug);
  return project ? { title: project.title, description: project.tagline } : {};
}

export default function ProjectPage({ params }: Params) {
  const project = getProject(params.slug);
  if (!project) notFound();

  return (
    <article>
      <Link href="/projects" className="text-sm text-muted-foreground hover:text-foreground">
        ← all projects
      </Link>

      <h1 className="mt-6 text-2xl font-medium tracking-tight">{project.title}</h1>
      <p className="mt-1 text-lg text-muted-foreground">
        {project.role} · {project.period}
      </p>

      <div className="mt-6 space-y-4 leading-relaxed">
        {project.summary.map((para) => (
          <p key={para}>{para}</p>
        ))}
      </div>

      <h2 className="mb-3 mt-12 text-sm text-muted-foreground">What I did</h2>
      <ul className="list-disc space-y-2 pl-5 leading-relaxed marker:text-muted-foreground">
        {project.highlights.map((h) => (
          <li key={h}>{h}</li>
        ))}
      </ul>

      {"images" in project && project.images && (
        <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {project.images.map((src, i) => (
            <div key={src} className="relative aspect-[16/10] overflow-hidden rounded-md border">
              <Image
                src={src}
                alt={`${project.title} screenshot ${i + 1}`}
                fill
                sizes="(min-width: 640px) 340px, 100vw"
                className="object-cover object-top"
              />
            </div>
          ))}
        </div>
      )}

      <h2 className="mb-3 mt-12 text-sm text-muted-foreground">Stack</h2>
      <p className="text-sm">{project.stack.join(" · ")}</p>

      {"href" in project && project.href && (
        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground"
        >
          <span aria-hidden>↗</span> visit the site
        </a>
      )}
    </article>
  );
}
