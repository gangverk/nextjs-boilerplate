"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/src/components/ui/Button";
import { ThemeSwitcher } from "@/src/components/theme-switcher";
import { themes, type ThemeName } from "@/src/config/themes";
import { ArrowLeft, Check } from "lucide-react";
import { useTheme } from "@/src/providers/theme-provider";

export default function DemoPage() {
  const [selectedTheme, setSelectedTheme] = useState<ThemeName>("neutral");
  const { actualTheme } = useTheme();

  const applyTheme = (themeName: ThemeName) => {
    setSelectedTheme(themeName);
    const theme = themes[themeName];
    const colorScheme = actualTheme === "dark" ? theme.dark : theme.light;
    
    const root = document.documentElement;
    
    Object.entries(colorScheme).forEach(([key, value]) => {
      const cssVar = `--${key.replace(/([A-Z])/g, "-$1").toLowerCase()}`;
      root.style.setProperty(cssVar, value);
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="size-4" />
              </Button>
            </Link>
            <h1 className="text-xl font-bold">Theme Demo</h1>
          </div>
          <ThemeSwitcher />
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Theme Selector */}
          <div className="space-y-4">
            <div>
              <h2 className="text-2xl font-bold mb-2">Choose a Color Theme</h2>
              <p className="text-muted-foreground">
                Select a theme to see how it affects the components below
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {Object.keys(themes).map((themeName) => (
                <button
                  type="button"
                  key={themeName}
                  onClick={() => applyTheme(themeName as ThemeName)}
                  className={`relative p-4 rounded-lg border-2 transition-all hover:scale-105 ${
                    selectedTheme === themeName
                      ? "border-primary shadow-lg"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  <div className="space-y-2">
                    <div className="h-8 rounded bg-gradient-to-r from-primary to-primary/50" />
                    <p className="text-sm font-medium capitalize">{themeName}</p>
                  </div>
                  {selectedTheme === themeName && (
                    <div className="absolute top-2 right-2 size-5 rounded-full bg-primary flex items-center justify-center">
                      <Check className="size-3 text-primary-foreground" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Button Variants */}
          <div className="p-6 rounded-lg border bg-card space-y-6">
            <h3 className="text-xl font-semibold">Button Variants</h3>
            
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-medium text-muted-foreground mb-3">
                  Primary Variants
                </h4>
                <div className="flex flex-wrap gap-3">
                  <Button>Default</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="destructive">Destructive</Button>
                  <Button variant="outline">Outline</Button>
                  <Button variant="ghost">Ghost</Button>
                  <Button variant="link">Link</Button>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium text-muted-foreground mb-3">
                  Sizes
                </h4>
                <div className="flex flex-wrap items-center gap-3">
                  <Button size="sm">Small</Button>
                  <Button size="default">Default</Button>
                  <Button size="lg">Large</Button>
                  <Button size="icon">
                    <Check className="size-4" />
                  </Button>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium text-muted-foreground mb-3">
                  States
                </h4>
                <div className="flex flex-wrap gap-3">
                  <Button>Normal</Button>
                  <Button disabled>Disabled</Button>
                  <Button variant="outline" disabled>
                    Disabled Outline
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Color Palette */}
          <div className="p-6 rounded-lg border bg-card space-y-4">
            <h3 className="text-xl font-semibold">Color Palette</h3>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="space-y-2">
                <div className="h-20 rounded-lg bg-background border" />
                <p className="text-sm font-medium">Background</p>
              </div>
              <div className="space-y-2">
                <div className="h-20 rounded-lg bg-foreground" />
                <p className="text-sm font-medium">Foreground</p>
              </div>
              <div className="space-y-2">
                <div className="h-20 rounded-lg bg-primary" />
                <p className="text-sm font-medium">Primary</p>
              </div>
              <div className="space-y-2">
                <div className="h-20 rounded-lg bg-secondary" />
                <p className="text-sm font-medium">Secondary</p>
              </div>
              <div className="space-y-2">
                <div className="h-20 rounded-lg bg-accent" />
                <p className="text-sm font-medium">Accent</p>
              </div>
              <div className="space-y-2">
                <div className="h-20 rounded-lg bg-muted" />
                <p className="text-sm font-medium">Muted</p>
              </div>
              <div className="space-y-2">
                <div className="h-20 rounded-lg bg-destructive" />
                <p className="text-sm font-medium">Destructive</p>
              </div>
              <div className="space-y-2">
                <div className="h-20 rounded-lg bg-card border" />
                <p className="text-sm font-medium">Card</p>
              </div>
              <div className="space-y-2">
                <div className="h-20 rounded-lg border bg-popover" />
                <p className="text-sm font-medium">Popover</p>
              </div>
            </div>
          </div>

          {/* Cards Example */}
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 rounded-lg border bg-card space-y-3">
              <h4 className="text-lg font-semibold">Card Title</h4>
              <p className="text-sm text-muted-foreground">
                This is an example card component with themed colors.
              </p>
              <Button className="w-full">Action</Button>
            </div>
            <div className="p-6 rounded-lg border bg-card space-y-3">
              <h4 className="text-lg font-semibold">Another Card</h4>
              <p className="text-sm text-muted-foreground">
                Cards automatically adapt to the selected theme.
              </p>
              <Button variant="outline" className="w-full">
                Action
              </Button>
            </div>
            <div className="p-6 rounded-lg border bg-card space-y-3">
              <h4 className="text-lg font-semibold">Third Card</h4>
              <p className="text-sm text-muted-foreground">
                All components respect the theme variables.
              </p>
              <Button variant="secondary" className="w-full">
                Action
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

