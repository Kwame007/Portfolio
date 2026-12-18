import type { Row } from "@/data/resume";
import Link from "next/link";

function Arrow() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 12 12"
      className="size-2.5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-px group-hover:translate-x-px"
    >
      <path d="M3.5 8.5l5-5M4.5 3.5h4v4" fill="none" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export function ListRow({ name, href, description, meta }: Row) {
  const external = href?.startsWith("http");
  const label = (
    <span className="inline-flex items-center gap-1 font-medium text-foreground">
      {name}
      {href && <Arrow />}
    </span>
  );

  return (
    <li className="flex flex-col gap-x-3 sm:flex-row sm:items-baseline">
      {href ? (
        external ? (
          <a href={href} target="_blank" rel="noopener noreferrer" className="group shrink-0">
            {label}
          </a>
        ) : (
          <Link href={href} className="group shrink-0">
            {label}
          </Link>
        )
      ) : (
        <span className="shrink-0">{label}</span>
      )}
      <span className="text-sm text-muted-foreground">{description}</span>
      {meta && (
        <span className="text-sm text-muted-foreground/70 sm:ml-auto sm:shrink-0 sm:pl-3">
          {meta}
        </span>
      )}
    </li>
  );
}

export function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-12">
      <h2 className="mb-3 text-sm text-muted-foreground">{title}</h2>
      <ul className="space-y-2.5">{children}</ul>
    </section>
  );
}

export function Squiggle() {
  return (
    <svg aria-hidden viewBox="0 0 60 8" className="mt-12 h-2 w-[60px] text-muted-foreground">
      <path
        d="M0 4 Q 3.75 0 7.5 4 T 15 4 T 22.5 4 T 30 4 T 37.5 4 T 45 4 T 52.5 4 T 60 4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      />
    </svg>
  );
}
