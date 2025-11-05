import Link from "next/link";
import { Button } from "@/src/components/ui/Button";
import { ThemeSwitcher } from "@/src/components/theme-switcher";
import { ArrowRight, Sparkles, Palette, Zap } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">Next.js Template</h1>
          <ThemeSwitcher />
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
              <Sparkles className="size-4" />
              Next.js Template
            </div>

            <h2 className="text-5xl font-bold tracking-tight">
              Build Beautiful Apps with{" "}
              <span className="text-primary">Themeable Components</span>
            </h2>

            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A production-ready Next.js boilerplate with a powerful theming
              system, beautiful UI components, and best practices built-in.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/demo">
              <Button size="lg" className="gap-2">
                View Demo
                <ArrowRight className="size-4" />
              </Button>
            </Link>
            <Link href="https://github.com" target="_blank">
              <Button variant="outline" size="lg">
                View on GitHub
              </Button>
            </Link>
          </div>

          {/* Feature Cards */}
          <div className="grid md:grid-cols-3 gap-6 mt-16">
            <div className="p-6 rounded-lg border bg-card text-card-foreground space-y-3">
              <div className="size-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Palette className="size-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold">Advanced Theming</h3>
              <p className="text-sm text-muted-foreground">
                Multiple color themes with light/dark mode support using modern
                OKLCH color space
              </p>
            </div>

            <div className="p-6 rounded-lg border bg-card text-card-foreground space-y-3">
              <div className="size-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Zap className="size-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold">Production Ready</h3>
              <p className="text-sm text-muted-foreground">
                Built with Next.js 15, TypeScript, Tailwind CSS v4, and best
                practices
              </p>
            </div>

            <div className="p-6 rounded-lg border bg-card text-card-foreground space-y-3">
              <div className="size-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Sparkles className="size-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold">Beautiful Components</h3>
              <p className="text-sm text-muted-foreground">
                Radix UI primitives styled with Tailwind for accessibility and
                customization
              </p>
            </div>
          </div>

          {/* Button Showcase */}
          <div className="mt-16 p-8 rounded-lg border bg-card">
            <h3 className="text-2xl font-bold mb-6">Button Variants</h3>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button>Default</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="destructive">Destructive</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="link">Link</Button>
            </div>

            <div className="mt-6 flex flex-wrap gap-4 justify-center">
              <Button size="sm">Small</Button>
              <Button size="default">Default</Button>
              <Button size="lg">Large</Button>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          Built with Next.js, Tailwind CSS, and Radix UI
        </div>
      </footer>
    </div>
  );
}
