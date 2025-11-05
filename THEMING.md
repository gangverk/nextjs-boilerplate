# Theming Guide

This Next.js template includes a theming system that supports light/dark modes and multiple color schemes.

## Features

- 🎨 **Multiple Color Themes**: Choose from Neutral, Blue, Green, Purple, and Orange themes
- 🌓 **Light/Dark Mode**: Automatic system detection with manual override
- 🎯 **Type-Safe**: Full TypeScript support for themes
- 🎭 **CSS Variables**: Modern OKLCH color space for better perceptual uniformity
- ♿ **Accessible**: Built with Radix UI primitives
- 🔄 **Runtime Switching**: Change themes without page reload

## Quick Start

### Using the Theme Provider

The `ThemeProvider` is already set up in `src/app/layout.tsx`:

```typescript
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

### Using the useTheme Hook

Access and control the theme from any client component:

```typescript
"use client";

import { useTheme } from "@/src/providers/theme-provider";

export function MyComponent() {
  const { theme, setTheme, actualTheme } = useTheme();

  return (
    <div>
      <p>Current theme: {theme}</p>
      <p>Actual theme (resolved): {actualTheme}</p>
      <button onClick={() => setTheme("dark")}>Dark Mode</button>
      <button onClick={() => setTheme("light")}>Light Mode</button>
      <button onClick={() => setTheme("system")}>System</button>
    </div>
  );
}
```

### Theme Switcher Component

Use the pre-built `ThemeSwitcher` component:

```typescript
import { ThemeSwitcher } from "@/src/components/theme-switcher";

export function Header() {
  return (
    <header>
      <h1>My App</h1>
      <ThemeSwitcher />
    </header>
  );
}
```

## Color Themes

### Available Themes

The template includes 5 color themes:

1. **Neutral** - Classic grayscale theme (default)
2. **Blue** - Blue tones
3. **Green** - Fresh green palette
4. **Purple** - Creative purple shades
5. **Orange** - Warm orange accents

### Applying Color Themes

Color themes can be applied dynamically:

```typescript
import { themes, type ThemeName } from "@/src/config/themes";
import { useTheme } from "@/src/providers/theme-provider";

function ThemeSelector() {
  const { actualTheme } = useTheme();

  const applyTheme = (themeName: ThemeName) => {
    const theme = themes[themeName];
    const colorScheme = actualTheme === "dark" ? theme.dark : theme.light;
    
    const root = document.documentElement;
    Object.entries(colorScheme).forEach(([key, value]) => {
      const cssVar = `--${key.replace(/([A-Z])/g, "-$1").toLowerCase()}`;
      root.style.setProperty(cssVar, value);
    });
  };

  return (
    <select onChange={(e) => applyTheme(e.target.value as ThemeName)}>
      {Object.keys(themes).map((name) => (
        <option key={name} value={name}>{name}</option>
      ))}
    </select>
  );
}
```

### Creating Custom Themes

Add your own theme in `src/config/themes.ts`:

```typescript
export const themes = {
  // ... existing themes
  custom: {
    light: {
      background: "oklch(1 0 0)",
      foreground: "oklch(0.15 0 0)",
      primary: "oklch(0.50 0.20 200)", // Your custom color
      // ... other colors
    },
    dark: {
      background: "oklch(0.15 0 0)",
      foreground: "oklch(0.95 0 0)",
      primary: "oklch(0.60 0.20 200)", // Your custom color
      // ... other colors
    },
  },
} as const;
```

## CSS Variables

### Available Variables

All theme colors are available as CSS variables:

- `--background` / `--foreground`
- `--card` / `--card-foreground`
- `--popover` / `--popover-foreground`
- `--primary` / `--primary-foreground`
- `--secondary` / `--secondary-foreground`
- `--muted` / `--muted-foreground`
- `--accent` / `--accent-foreground`
- `--destructive`
- `--border`
- `--input`
- `--ring`

### Using Variables in Tailwind

Tailwind is configured to use these variables:

```tsx
<div className="bg-primary text-primary-foreground">
  Primary colored box
</div>

<div className="border-border bg-card">
  Card with theme colors
</div>
```

### Using Variables in Custom CSS

```css
.my-custom-element {
  background-color: var(--primary);
  color: var(--primary-foreground);
  border: 1px solid var(--border);
}
```

## Component Theming

### Button Variants

The Button component includes multiple variants that respect the theme:

```tsx
import { Button } from "@/src/components/ui/Button";

<Button variant="default">Default</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="destructive">Destructive</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="link">Link</Button>
```

### Button Sizes

```tsx
<Button size="sm">Small</Button>
<Button size="default">Default</Button>
<Button size="lg">Large</Button>
<Button size="icon"><Icon /></Button>
```

### Creating Themed Components

Use the `cn()` utility and theme variables:

```tsx
import { cn } from "@/src/lib/utils";

export function ThemedCard({ className, ...props }) {
  return (
    <div
      className={cn(
        "rounded-lg border bg-card text-card-foreground p-6",
        className
      )}
      {...props}
    />
  );
}
```

## OKLCH Color Space

This template uses OKLCH (Oklab LCH) colors for better perceptual uniformity:

- **L** (Lightness): 0 to 1
- **C** (Chroma): 0 to 0.4
- **H** (Hue): 0 to 360 degrees

### Benefits

- More perceptually uniform than RGB/HSL
- Better interpolation between colors
- Wider color gamut support
- Future-proof for HDR displays

### OKLCH Syntax

```css
oklch(L C H)
oklch(L C H / alpha)

/* Examples */
oklch(0.55 0.22 250)           /* Blue */
oklch(0.70 0.15 140)           /* Green */
oklch(1 0 0 / 50%)             /* White with 50% opacity */
```

## Best Practices

### 1. Always Use Theme Variables

❌ Don't use hardcoded colors:
```tsx
<div className="bg-blue-500 text-white">...</div>
```

✅ Use theme variables:
```tsx
<div className="bg-primary text-primary-foreground">...</div>
```

### 2. Test Both Light and Dark Modes

Always test your components in both light and dark modes to ensure good contrast and readability.

### 3. Use Semantic Color Names

Use semantic names (primary, secondary, etc.) rather than color names (blue, red) for better theme flexibility.

### 4. Maintain Sufficient Contrast

Ensure text has sufficient contrast with backgrounds for accessibility (WCAG AA: 4.5:1 for normal text).

### 5. Avoid Theme Flash

Use `suppressHydrationWarning` on the `<html>` tag to prevent theme flash on page load:

```tsx
<html lang="en" suppressHydrationWarning>
```

## Examples

Check out the demo page at `/demo` to see all themes and components in action.

## Resources

- [OKLCH Color Space](https://oklch.com/)
- [Radix UI](https://www.radix-ui.com/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/)

