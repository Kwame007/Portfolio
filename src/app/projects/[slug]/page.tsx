import { DATA, type Decision } from "@/data/resume";
import type { Metadata } from "next";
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
  const decisions: Decision[] = "decisions" in project ? (project.decisions as Decision[]) : [];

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

      {decisions.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-6 text-sm text-muted-foreground">Key decisions</h2>
          <div className="space-y-12">
            {decisions.map((d, i) => (
              <section key={d.title} aria-labelledby={`decision-${i}`}>
                <h3 id={`decision-${i}`} className="text-lg font-medium tracking-tight">
                  {d.title}
                </h3>
                <dl className="mt-3 space-y-4 leading-relaxed">
                  <div>
                    <dt className="text-sm text-muted-foreground">Problem</dt>
                    <dd className="mt-1">{d.problem}</dd>
                  </div>
                  {d.options && d.options.length > 0 && (
                    <div>
                      <dt className="text-sm text-muted-foreground">Options considered</dt>
                      <dd className="mt-1">
                        <ul className="list-disc space-y-1 pl-5 marker:text-muted-foreground">
                          {d.options.map((o) => (
                            <li key={o}>{o}</li>
                          ))}
                        </ul>
                      </dd>
                    </div>
                  )}
                  <div>
                    <dt className="text-sm text-muted-foreground">Decision</dt>
                    <dd className="mt-1">{d.decision}</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-muted-foreground">Result</dt>
                    <dd className="mt-1">{d.result}</dd>
                  </div>
                  {d.limits && (
                    <div>
                      <dt className="text-sm text-muted-foreground">What this doesn&apos;t prove</dt>
                      <dd className="mt-1 text-muted-foreground">{d.limits}</dd>
                    </div>
                  )}
                </dl>
              </section>
            ))}
          </div>
        </section>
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
          <span aria-hidden>↗</span> {"hrefLabel" in project && project.hrefLabel ? project.hrefLabel : "visit the site"}
        </a>
      )}

      {"note" in project && project.note && (
        <p className="mt-8 text-sm text-muted-foreground">{project.note}</p>
      )}
    </article>
  );
}
