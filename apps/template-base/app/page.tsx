import { Button } from '@webcraft/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@webcraft/ui/card';

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-4xl flex-col items-center justify-center gap-10 px-6 py-24">
      <div className="flex flex-col items-center gap-6 text-center">
        <span className="rounded-full border border-border px-3 py-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">
          WebCraft Boilerplate v0.0.0
        </span>
        <h1 className="text-5xl font-bold leading-tight tracking-tight md:text-6xl">
          Premium website boilerplate untuk UMKM Indonesia
        </h1>
        <p className="max-w-2xl text-lg text-muted-foreground">
          Tailwind v4 + design tokens + shadcn-style primitives aktif.
          Block-based composable architecture sedang dibangun.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button asChild size="lg">
            <a href="https://nextjs.org/docs">Next.js Docs</a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href="https://tailwindcss.com/docs">Tailwind v4 Docs</a>
          </Button>
        </div>
      </div>

      <div className="grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Design Tokens</CardTitle>
            <CardDescription>5-7 CSS vars per brand override.</CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Color, font, radius, spacing—semua via{' '}
            <code className="font-mono text-xs">@theme</code>.
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Composable Blocks</CardTitle>
            <CardDescription>Hero, CTA, Catalog, FAQ—mix-match.</CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Setiap block punya 2-4 variant siap pakai per industri.
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Free Integrations</CardTitle>
            <CardDescription>WhatsApp + Email gratis bawaan.</CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            wa.me, Fonnte free tier, Nodemailer + Gmail SMTP.
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
