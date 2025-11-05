"use client";

import { Moon, Sun, Monitor } from "lucide-react";
import { useTheme } from "@/src/providers/theme-provider";
import { Button } from "@/src/components/ui/Button";

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="flex gap-2 items-center">
      <Button
        variant={theme === "light" ? "default" : "outline"}
        size="icon"
        onClick={() => setTheme("light")}
        title="Light theme"
      >
        <Sun className="size-4" />
      </Button>
      <Button
        variant={theme === "system" ? "default" : "outline"}
        size="icon"
        onClick={() => setTheme("system")}
        title="System theme"
      >
        <Monitor className="size-4" />
      </Button>
      <Button
        variant={theme === "dark" ? "default" : "outline"}
        size="icon"
        onClick={() => setTheme("dark")}
        title="Dark theme"
      >
        <Moon className="size-4" />
      </Button>
    </div>
  );
}

