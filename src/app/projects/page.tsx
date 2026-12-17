import { ListRow } from "@/components/list-row";
import { DATA } from "@/data/resume";

export const metadata = {
  title: "Projects",
  description: "Selected work by Clement Adjei.",
};

export default function ProjectsPage() {
  return (
    <section>
      <h1 className="text-2xl font-medium tracking-tight">Projects</h1>
      <p className="mt-1 text-lg text-muted-foreground">Selected work, with the story behind each.</p>
      <ul className="mt-8 space-y-2.5">
        {DATA.projects.map((p) => (
          <ListRow
            key={p.slug}
            name={p.title}
            href={`/projects/${p.slug}`}
            description={p.tagline}
            meta={p.period}
          />
        ))}
      </ul>
    </section>
  );
}
