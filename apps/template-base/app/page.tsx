export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center gap-6 px-6 py-24 text-center">
      <span className="rounded-full border border-border px-3 py-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">
        WebCraft Boilerplate v0.0.0
      </span>
      <h1 className="text-5xl font-bold leading-tight tracking-tight md:text-6xl">
        Premium website boilerplate untuk UMKM Indonesia
      </h1>
      <p className="text-lg text-muted-foreground">
        Tailwind v4 + design tokens aktif. Block-based composable architecture
        akan dibangun di branch berikutnya.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <a
          href="https://nextjs.org/docs"
          className="rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
        >
          Next.js Docs
        </a>
        <a
          href="https://tailwindcss.com/docs"
          className="rounded-md border border-border bg-background px-5 py-2.5 text-sm font-medium hover:bg-secondary"
        >
          Tailwind v4 Docs
        </a>
      </div>
    </main>
  );
}
