import Link from "next/link";

export default function NotFound() {
  return (
    <section>
      <h1 className="text-2xl font-medium tracking-tight">Not found</h1>
      <p className="mt-1 text-lg text-muted-foreground">That page doesn&apos;t exist.</p>
      <Link href="/" className="mt-6 inline-block text-muted-foreground hover:text-foreground">
        ← back home
      </Link>
    </section>
  );
}
