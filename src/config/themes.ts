/**
 * Theme Configuration
 * 
 * This file contains all available theme presets.
 * Each theme defines colors for both light and dark modes.
 * Colors use the OKLCH color space for better perceptual uniformity.
 */

export type ThemeColors = {
  light: {
    background: string;
    foreground: string;
    card: string;
    cardForeground: string;
    popover: string;
    popoverForeground: string;
    primary: string;
    primaryForeground: string;
    secondary: string;
    secondaryForeground: string;
    muted: string;
    mutedForeground: string;
    accent: string;
    accentForeground: string;
    destructive: string;
    border: string;
    input: string;
    ring: string;
  };
  dark: {
    background: string;
    foreground: string;
    card: string;
    cardForeground: string;
    popover: string;
    popoverForeground: string;
    primary: string;
    primaryForeground: string;
    secondary: string;
    secondaryForeground: string;
    muted: string;
    mutedForeground: string;
    accent: string;
    accentForeground: string;
    destructive: string;
    border: string;
    input: string;
    ring: string;
  };
};

export const themes = {
  neutral: {
    light: {
      background: "oklch(1 0 0)",
      foreground: "oklch(0.145 0 0)",
      card: "oklch(1 0 0)",
      cardForeground: "oklch(0.145 0 0)",
      popover: "oklch(1 0 0)",
      popoverForeground: "oklch(0.145 0 0)",
      primary: "oklch(0.205 0 0)",
      primaryForeground: "oklch(0.985 0 0)",
      secondary: "oklch(0.97 0 0)",
      secondaryForeground: "oklch(0.205 0 0)",
      muted: "oklch(0.97 0 0)",
      mutedForeground: "oklch(0.556 0 0)",
      accent: "oklch(0.97 0 0)",
      accentForeground: "oklch(0.205 0 0)",
      destructive: "oklch(0.577 0.245 27.325)",
      border: "oklch(0.922 0 0)",
      input: "oklch(0.922 0 0)",
      ring: "oklch(0.708 0 0)",
    },
    dark: {
      background: "oklch(0.145 0 0)",
      foreground: "oklch(0.985 0 0)",
      card: "oklch(0.205 0 0)",
      cardForeground: "oklch(0.985 0 0)",
      popover: "oklch(0.205 0 0)",
      popoverForeground: "oklch(0.985 0 0)",
      primary: "oklch(0.922 0 0)",
      primaryForeground: "oklch(0.205 0 0)",
      secondary: "oklch(0.269 0 0)",
      secondaryForeground: "oklch(0.985 0 0)",
      muted: "oklch(0.269 0 0)",
      mutedForeground: "oklch(0.708 0 0)",
      accent: "oklch(0.269 0 0)",
      accentForeground: "oklch(0.985 0 0)",
      destructive: "oklch(0.704 0.191 22.216)",
      border: "oklch(1 0 0 / 10%)",
      input: "oklch(1 0 0 / 15%)",
      ring: "oklch(0.556 0 0)",
    },
  },
  blue: {
    light: {
      background: "oklch(0.99 0.005 240)",
      foreground: "oklch(0.15 0.02 240)",
      card: "oklch(1 0 0)",
      cardForeground: "oklch(0.15 0.02 240)",
      popover: "oklch(1 0 0)",
      popoverForeground: "oklch(0.15 0.02 240)",
      primary: "oklch(0.55 0.22 250)",
      primaryForeground: "oklch(0.99 0.005 240)",
      secondary: "oklch(0.95 0.01 240)",
      secondaryForeground: "oklch(0.15 0.02 240)",
      muted: "oklch(0.95 0.01 240)",
      mutedForeground: "oklch(0.5 0.02 240)",
      accent: "oklch(0.93 0.02 240)",
      accentForeground: "oklch(0.15 0.02 240)",
      destructive: "oklch(0.577 0.245 27.325)",
      border: "oklch(0.88 0.015 240)",
      input: "oklch(0.88 0.015 240)",
      ring: "oklch(0.55 0.22 250)",
    },
    dark: {
      background: "oklch(0.12 0.02 240)",
      foreground: "oklch(0.95 0.01 240)",
      card: "oklch(0.18 0.02 240)",
      cardForeground: "oklch(0.95 0.01 240)",
      popover: "oklch(0.18 0.02 240)",
      popoverForeground: "oklch(0.95 0.01 240)",
      primary: "oklch(0.65 0.22 250)",
      primaryForeground: "oklch(0.12 0.02 240)",
      secondary: "oklch(0.25 0.02 240)",
      secondaryForeground: "oklch(0.95 0.01 240)",
      muted: "oklch(0.25 0.02 240)",
      mutedForeground: "oklch(0.65 0.01 240)",
      accent: "oklch(0.3 0.03 240)",
      accentForeground: "oklch(0.95 0.01 240)",
      destructive: "oklch(0.704 0.191 22.216)",
      border: "oklch(0.3 0.02 240)",
      input: "oklch(0.35 0.02 240)",
      ring: "oklch(0.65 0.22 250)",
    },
  },
  green: {
    light: {
      background: "oklch(0.99 0.005 150)",
      foreground: "oklch(0.15 0.02 150)",
      card: "oklch(1 0 0)",
      cardForeground: "oklch(0.15 0.02 150)",
      popover: "oklch(1 0 0)",
      popoverForeground: "oklch(0.15 0.02 150)",
      primary: "oklch(0.55 0.18 155)",
      primaryForeground: "oklch(0.99 0.005 150)",
      secondary: "oklch(0.95 0.01 150)",
      secondaryForeground: "oklch(0.15 0.02 150)",
      muted: "oklch(0.95 0.01 150)",
      mutedForeground: "oklch(0.5 0.02 150)",
      accent: "oklch(0.93 0.02 150)",
      accentForeground: "oklch(0.15 0.02 150)",
      destructive: "oklch(0.577 0.245 27.325)",
      border: "oklch(0.88 0.015 150)",
      input: "oklch(0.88 0.015 150)",
      ring: "oklch(0.55 0.18 155)",
    },
    dark: {
      background: "oklch(0.12 0.02 150)",
      foreground: "oklch(0.95 0.01 150)",
      card: "oklch(0.18 0.02 150)",
      cardForeground: "oklch(0.95 0.01 150)",
      popover: "oklch(0.18 0.02 150)",
      popoverForeground: "oklch(0.95 0.01 150)",
      primary: "oklch(0.65 0.18 155)",
      primaryForeground: "oklch(0.12 0.02 150)",
      secondary: "oklch(0.25 0.02 150)",
      secondaryForeground: "oklch(0.95 0.01 150)",
      muted: "oklch(0.25 0.02 150)",
      mutedForeground: "oklch(0.65 0.01 150)",
      accent: "oklch(0.3 0.03 150)",
      accentForeground: "oklch(0.95 0.01 150)",
      destructive: "oklch(0.704 0.191 22.216)",
      border: "oklch(0.3 0.02 150)",
      input: "oklch(0.35 0.02 150)",
      ring: "oklch(0.65 0.18 155)",
    },
  },
  purple: {
    light: {
      background: "oklch(0.99 0.005 300)",
      foreground: "oklch(0.15 0.02 300)",
      card: "oklch(1 0 0)",
      cardForeground: "oklch(0.15 0.02 300)",
      popover: "oklch(1 0 0)",
      popoverForeground: "oklch(0.15 0.02 300)",
      primary: "oklch(0.55 0.22 285)",
      primaryForeground: "oklch(0.99 0.005 300)",
      secondary: "oklch(0.95 0.01 300)",
      secondaryForeground: "oklch(0.15 0.02 300)",
      muted: "oklch(0.95 0.01 300)",
      mutedForeground: "oklch(0.5 0.02 300)",
      accent: "oklch(0.93 0.02 300)",
      accentForeground: "oklch(0.15 0.02 300)",
      destructive: "oklch(0.577 0.245 27.325)",
      border: "oklch(0.88 0.015 300)",
      input: "oklch(0.88 0.015 300)",
      ring: "oklch(0.55 0.22 285)",
    },
    dark: {
      background: "oklch(0.12 0.02 300)",
      foreground: "oklch(0.95 0.01 300)",
      card: "oklch(0.18 0.02 300)",
      cardForeground: "oklch(0.95 0.01 300)",
      popover: "oklch(0.18 0.02 300)",
      popoverForeground: "oklch(0.95 0.01 300)",
      primary: "oklch(0.65 0.22 285)",
      primaryForeground: "oklch(0.12 0.02 300)",
      secondary: "oklch(0.25 0.02 300)",
      secondaryForeground: "oklch(0.95 0.01 300)",
      muted: "oklch(0.25 0.02 300)",
      mutedForeground: "oklch(0.65 0.01 300)",
      accent: "oklch(0.3 0.03 300)",
      accentForeground: "oklch(0.95 0.01 300)",
      destructive: "oklch(0.704 0.191 22.216)",
      border: "oklch(0.3 0.02 300)",
      input: "oklch(0.35 0.02 300)",
      ring: "oklch(0.65 0.22 285)",
    },
  },
  orange: {
    light: {
      background: "oklch(0.99 0.005 50)",
      foreground: "oklch(0.15 0.02 50)",
      card: "oklch(1 0 0)",
      cardForeground: "oklch(0.15 0.02 50)",
      popover: "oklch(1 0 0)",
      popoverForeground: "oklch(0.15 0.02 50)",
      primary: "oklch(0.60 0.20 45)",
      primaryForeground: "oklch(0.99 0.005 50)",
      secondary: "oklch(0.95 0.01 50)",
      secondaryForeground: "oklch(0.15 0.02 50)",
      muted: "oklch(0.95 0.01 50)",
      mutedForeground: "oklch(0.5 0.02 50)",
      accent: "oklch(0.93 0.02 50)",
      accentForeground: "oklch(0.15 0.02 50)",
      destructive: "oklch(0.577 0.245 27.325)",
      border: "oklch(0.88 0.015 50)",
      input: "oklch(0.88 0.015 50)",
      ring: "oklch(0.60 0.20 45)",
    },
    dark: {
      background: "oklch(0.12 0.02 50)",
      foreground: "oklch(0.95 0.01 50)",
      card: "oklch(0.18 0.02 50)",
      cardForeground: "oklch(0.95 0.01 50)",
      popover: "oklch(0.18 0.02 50)",
      popoverForeground: "oklch(0.95 0.01 50)",
      primary: "oklch(0.70 0.20 45)",
      primaryForeground: "oklch(0.12 0.02 50)",
      secondary: "oklch(0.25 0.02 50)",
      secondaryForeground: "oklch(0.95 0.01 50)",
      muted: "oklch(0.25 0.02 50)",
      mutedForeground: "oklch(0.65 0.01 50)",
      accent: "oklch(0.3 0.03 50)",
      accentForeground: "oklch(0.95 0.01 50)",
      destructive: "oklch(0.704 0.191 22.216)",
      border: "oklch(0.3 0.02 50)",
      input: "oklch(0.35 0.02 50)",
      ring: "oklch(0.70 0.20 45)",
    },
  },
} as const;

export type ThemeName = keyof typeof themes;

