import { ListRow, Section, Squiggle } from "@/components/list-row";
import { ThemeSwitch } from "@/components/theme-switch";
import { DATA } from "@/data/resume";

function Em({ children }: { children: React.ReactNode }) {
  return <em className="serif">{children}</em>;
}

function Contact({ href, children }: { href: string; children: React.ReactNode }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      className="group inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground">
      <span aria-hidden className="transition-transform group-hover:-translate-y-px group-hover:translate-x-px">
        ↗
      </span>
      {children}
    </a>
  );
}

export default function Page() {
  return (
    <>
      <header className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-medium tracking-tight">{DATA.name}</h1>
          <p className="mt-1 text-lg text-muted-foreground">{DATA.role}</p>
        </div>
        <ThemeSwitch />
      </header>

      <div className="mt-6 space-y-4 leading-relaxed">
        <p>
          I&apos;m a software engineer who builds AI-powered products and the fast, reliable
          interfaces around them. Most recently I owned the AI mock interviewer on{" "}
          <a
            href="https://amalitech.com"
            target="_blank"
            rel="noopener noreferrer"
            className="serif link-underline"
          >
            AmaliTech
          </a>
          &apos;s internal AI platform, used by 400+ employees, and I led the frontend
          rebuild of{" "}
          <a
            href="https://meqasa.com"
            target="_blank"
            rel="noopener noreferrer"
            className="serif link-underline"
          >
            meqasa.com
          </a>
          , Ghana&apos;s property listings site.
        </p>
        <p>
          I work mostly in <Em>TypeScript</Em>, <Em>Angular</Em>, <Em>React</Em> and{" "}
          <Em>Next.js</Em>, and I care about the unglamorous parts too: performance, security
          and reliability. Outside shipping, I&apos;ve coordinated interns and mentored a junior
          developer, including teaching beginner JavaScript.
        </p>
        <p>
          Lately I&apos;m exploring <Em>Python</Em> and data engineering, so I understand the
          pipelines and data behind the AI products I build, not just the interface on top.
        </p>
      </div>

      <Section title="Work">
        {DATA.work.map((row) => (
          <ListRow key={row.name} {...row} />
        ))}
      </Section>

      <Section title="Projects">
        {DATA.projects.map((p) => (
          <ListRow key={p.slug} name={p.title} href={`/projects/${p.slug}`} description={p.tagline} />
        ))}
      </Section>

      <Section title="Beyond code">
        {DATA.community.map((row) => (
          <ListRow key={row.name} {...row} />
        ))}
      </Section>

      <Squiggle />

      <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
        <Contact href={DATA.booking || `mailto:${DATA.email}`}>love to talk?</Contact>
        {DATA.booking && <Contact href={`mailto:${DATA.email}`}>email me</Contact>}
        <Contact href={DATA.social.github}>code on github</Contact>
        <Contact href={DATA.social.linkedin}>connect on linkedin</Contact>
      </div>
    </>
  );
}
