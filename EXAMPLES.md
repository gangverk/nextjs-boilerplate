# Usage Examples

This document provides practical examples for using the theming system and UI components.

## Table of Contents

- [Theme Provider Setup](#theme-provider-setup)
- [Using the Theme Hook](#using-the-theme-hook)
- [Button Examples](#button-examples)
- [Card Examples](#card-examples)
- [Form Examples](#form-examples)
- [Custom Themed Components](#custom-themed-components)
- [Dynamic Theme Switching](#dynamic-theme-switching)
- [Layout Patterns](#layout-patterns)

## Theme Provider Setup

The ThemeProvider is already configured in the root layout, but here's how it works:

```tsx
// src/app/layout.tsx
import { ThemeProvider } from "@/src/providers/theme-provider";

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider defaultTheme="system">
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
```

## Using the Theme Hook

### Basic Theme Control

```tsx
"use client";

import { useTheme } from "@/src/providers/theme-provider";

export function ThemeControls() {
  const { theme, setTheme, actualTheme } = useTheme();

  return (
    <div>
      <p>Current setting: {theme}</p>
      <p>Actual theme (resolved): {actualTheme}</p>
      
      <div className="flex gap-2">
        <button onClick={() => setTheme("light")}>Light</button>
        <button onClick={() => setTheme("dark")}>Dark</button>
        <button onClick={() => setTheme("system")}>System</button>
      </div>
    </div>
  );
}
```

### Conditional Rendering Based on Theme

```tsx
"use client";

import { useTheme } from "@/src/providers/theme-provider";
import { Sun, Moon } from "lucide-react";

export function ThemeAwareIcon() {
  const { actualTheme } = useTheme();

  return (
    <div>
      {actualTheme === "dark" ? (
        <Moon className="size-6" />
      ) : (
        <Sun className="size-6" />
      )}
    </div>
  );
}
```

## Button Examples

### All Button Variants

```tsx
import { Button } from "@/src/components/ui/Button";

export function ButtonShowcase() {
  return (
    <div className="flex flex-wrap gap-4">
      <Button variant="default">Default</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="link">Link</Button>
    </div>
  );
}
```

### Button Sizes

```tsx
import { Button } from "@/src/components/ui/Button";
import { Download } from "lucide-react";

export function ButtonSizes() {
  return (
    <div className="flex items-center gap-4">
      <Button size="sm">Small</Button>
      <Button size="default">Default</Button>
      <Button size="lg">Large</Button>
      <Button size="icon">
        <Download className="size-4" />
      </Button>
    </div>
  );
}
```

### Icon Buttons

```tsx
import { Button } from "@/src/components/ui/Button";
import { Search, Settings, User, Bell } from "lucide-react";

export function IconButtons() {
  return (
    <div className="flex gap-2">
      <Button size="icon" variant="outline">
        <Search className="size-4" />
      </Button>
      <Button size="icon" variant="ghost">
        <Settings className="size-4" />
      </Button>
      <Button size="icon">
        <Bell className="size-4" />
      </Button>
      <Button size="icon-sm" variant="outline">
        <User className="size-4" />
      </Button>
    </div>
  );
}
```

### Buttons with Icons and Text

```tsx
import { Button } from "@/src/components/ui/Button";
import { Download, Upload, Send, Trash2 } from "lucide-react";

export function IconTextButtons() {
  return (
    <div className="flex flex-wrap gap-4">
      <Button>
        <Download className="size-4" />
        Download
      </Button>
      <Button variant="secondary">
        <Upload className="size-4" />
        Upload
      </Button>
      <Button variant="outline">
        <Send className="size-4" />
        Send
      </Button>
      <Button variant="destructive">
        <Trash2 className="size-4" />
        Delete
      </Button>
    </div>
  );
}
```

## Card Examples

### Basic Card

```tsx
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/src/components/ui/Card";
import { Button } from "@/src/components/ui/Button";

export function BasicCard() {
  return (
    <Card className="w-[350px]">
      <CardHeader>
        <CardTitle>Card Title</CardTitle>
        <CardDescription>Card description goes here</CardDescription>
      </CardHeader>
      <CardContent>
        <p>This is the main content of the card.</p>
      </CardContent>
      <CardFooter>
        <Button className="w-full">Action</Button>
      </CardFooter>
    </Card>
  );
}
```

### Feature Card

```tsx
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/src/components/ui/Card";
import { Zap } from "lucide-react";

export function FeatureCard({ title, description, icon: Icon }) {
  return (
    <Card>
      <CardHeader>
        <div className="size-12 rounded-lg bg-primary/10 flex items-center justify-center mb-2">
          <Icon className="size-6 text-primary" />
        </div>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
    </Card>
  );
}

// Usage
<FeatureCard
  title="Fast Performance"
  description="Built with Next.js for optimal speed"
  icon={Zap}
/>
```

### Pricing Card

```tsx
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/src/components/ui/Card";
import { Button } from "@/src/components/ui/Button";
import { Badge } from "@/src/components/ui/Badge";
import { Check } from "lucide-react";

export function PricingCard() {
  return (
    <Card className="w-[350px]">
      <CardHeader>
        <div className="flex justify-between items-start">
          <CardTitle>Pro Plan</CardTitle>
          <Badge>Popular</Badge>
        </div>
        <CardDescription>For growing teams</CardDescription>
        <div className="mt-4">
          <span className="text-4xl font-bold">$29</span>
          <span className="text-muted-foreground">/month</span>
        </div>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2">
          {["Unlimited projects", "Advanced analytics", "Priority support", "Custom integrations"].map((feature) => (
            <li key={feature} className="flex items-center gap-2">
              <Check className="size-4 text-primary" />
              <span className="text-sm">{feature}</span>
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter>
        <Button className="w-full">Get Started</Button>
      </CardFooter>
    </Card>
  );
}
```

## Form Examples

### Login Form

```tsx
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/src/components/ui/Card";
import { Input } from "@/src/components/ui/Input";
import { Button } from "@/src/components/ui/Button";

export function LoginForm() {
  return (
    <Card className="w-[400px]">
      <CardHeader>
        <CardTitle>Login</CardTitle>
        <CardDescription>Enter your credentials to access your account</CardDescription>
      </CardHeader>
      <CardContent>
        <form className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium">
              Email
            </label>
            <Input
              id="email"
              type="email"
              placeholder="name@example.com"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="password" className="text-sm font-medium">
              Password
            </label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
            />
          </div>
        </form>
      </CardContent>
      <CardFooter className="flex flex-col gap-2">
        <Button className="w-full">Sign In</Button>
        <Button variant="link" className="w-full">
          Forgot password?
        </Button>
      </CardFooter>
    </Card>
  );
}
```

### Newsletter Form

```tsx
import { Input } from "@/src/components/ui/Input";
import { Button } from "@/src/components/ui/Button";
import { Mail } from "lucide-react";

export function NewsletterForm() {
  return (
    <div className="w-full max-w-md space-y-3">
      <div className="space-y-2">
        <h3 className="text-lg font-semibold">Subscribe to our newsletter</h3>
        <p className="text-sm text-muted-foreground">
          Get the latest updates delivered to your inbox
        </p>
      </div>
      <div className="flex gap-2">
        <Input
          type="email"
          placeholder="Enter your email"
          className="flex-1"
        />
        <Button>
          <Mail className="size-4" />
          Subscribe
        </Button>
      </div>
    </div>
  );
}
```

## Custom Themed Components

### Custom Badge Component

```tsx
import { cn } from "@/src/lib/utils";

interface StatusBadgeProps {
  status: "online" | "offline" | "away";
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const statusColors = {
    online: "bg-green-500/10 text-green-700 dark:text-green-400",
    offline: "bg-muted text-muted-foreground",
    away: "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400",
  };

  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium",
        statusColors[status],
        className
      )}
    >
      <span className="size-2 rounded-full bg-current" />
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </div>
  );
}
```

### Custom Container Component

```tsx
import { cn } from "@/src/lib/utils";

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
}

export function Container({ children, className, size = "lg" }: ContainerProps) {
  const sizes = {
    sm: "max-w-3xl",
    md: "max-w-5xl",
    lg: "max-w-7xl",
    xl: "max-w-[1400px]",
  };

  return (
    <div className={cn("mx-auto px-4 sm:px-6 lg:px-8", sizes[size], className)}>
      {children}
    </div>
  );
}
```

## Dynamic Theme Switching

### Theme Selector Dropdown

```tsx
"use client";

import { useState } from "react";
import { useTheme } from "@/src/providers/theme-provider";
import { themes, type ThemeName } from "@/src/config/themes";
import { Button } from "@/src/components/ui/Button";
import { Check, Palette } from "lucide-react";

export function ThemeSelector() {
  const [isOpen, setIsOpen] = useState(false);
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
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <Button
        variant="outline"
        size="icon"
        onClick={() => setIsOpen(!isOpen)}
      >
        <Palette className="size-4" />
      </Button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 rounded-lg border bg-popover p-2 shadow-lg">
          <p className="px-2 py-1.5 text-sm font-semibold">Color Theme</p>
          <div className="space-y-1">
            {Object.keys(themes).map((themeName) => (
              <button
                key={themeName}
                type="button"
                onClick={() => applyTheme(themeName as ThemeName)}
                className={cn(
                  "w-full flex items-center justify-between px-2 py-1.5 text-sm rounded hover:bg-accent",
                  selectedTheme === themeName && "bg-accent"
                )}
              >
                <span className="capitalize">{themeName}</span>
                {selectedTheme === themeName && (
                  <Check className="size-4" />
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
```

## Layout Patterns

### Hero Section

```tsx
import { Button } from "@/src/components/ui/Button";
import { ArrowRight } from "lucide-react";

export function HeroSection() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <h1 className="text-5xl font-bold tracking-tight">
            Build Amazing{" "}
            <span className="text-primary">Web Applications</span>
          </h1>
          <p className="text-xl text-muted-foreground">
            Next.js template with theming, beautiful components,
            and best practices built-in.
          </p>
          <div className="flex gap-4 justify-center">
            <Button size="lg">
              Get Started
              <ArrowRight className="size-4" />
            </Button>
            <Button size="lg" variant="outline">
              Learn More
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
```

### Feature Grid

```tsx
import { Card, CardHeader, CardTitle, CardDescription } from "@/src/components/ui/Card";
import { Zap, Shield, Sparkles } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Fast Performance",
    description: "Optimized for speed with Next.js 15",
  },
  {
    icon: Shield,
    title: "Secure by Default",
    description: "Built with security best practices",
  },
  {
    icon: Sparkles,
    title: "Beautiful UI",
    description: "Components out of the box",
  },
];

export function FeatureGrid() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature) => (
            <Card key={feature.title}>
              <CardHeader>
                <div className="size-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <feature.icon className="size-6 text-primary" />
                </div>
                <CardTitle>{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
```

### Dashboard Layout

```tsx
import { ThemeSwitcher } from "@/src/components/theme-switcher";
import { Button } from "@/src/components/ui/Button";
import { Menu } from "lucide-react";

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="size-4" />
            </Button>
            <h1 className="text-xl font-bold">Dashboard</h1>
          </div>
          <ThemeSwitcher />
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t py-6">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          © 2025 Your Company. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
```

## Tips

1. **Always test in both light and dark modes** - Use the ThemeSwitcher component during development
2. **Use semantic color names** - Prefer `bg-primary` over specific colors like `bg-blue-500`
3. **Leverage the cn() utility** - Combine Tailwind classes safely with conditional logic
4. **Follow the component patterns** - Use the examples above as templates for your own components
5. **Keep accessibility in mind** - Maintain proper contrast ratios and use semantic HTML

For more information, see [THEMING.md](./THEMING.md) and the [README](./README.md).

