/**
 * ThemeToggle
 *
 * The portal's light/dark switch. next-themes owns the `dark` class on
 * <html> and its persistence (storageKey "theme"). `resolvedTheme` is
 * undefined on the first render, before next-themes reads storage; that
 * counts as `fallbackTheme` (dark, the portal default) so the icon never
 * flashes the wrong state. Pair it with the pre-paint script in
 * starter-kit/index.html. An app whose provider defaults to light passes
 * `fallbackTheme="light"`.
 *
 * Built on the shared Button (AGENTS.md bans hand-styled buttons and
 * `title` tooltips); the look is the portal's: 32px, bordered, muted icon.
 *
 * Source: tlb-financial-tools `apps/web/src/shared/components/AppShell.tsx`
 * (ThemeToggle).
 */
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface ThemeToggleProps {
  /** Theme assumed before next-themes resolves. Match the provider's `defaultTheme`. */
  fallbackTheme?: "light" | "dark";
  className?: string;
}

function ThemeToggle({ fallbackTheme = "dark", className }: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = (resolvedTheme ?? fallbackTheme) !== "light";
  const label = isDark ? "Switch to light theme" : "Switch to dark theme";

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon-sm"
      data-slot="theme-toggle"
      aria-label={label}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={cn(
        "border border-border text-muted-foreground hover:bg-bg-raised hover:text-foreground",
        className,
      )}
    >
      {isDark ? <Sun className="size-4" aria-hidden="true" /> : <Moon className="size-4" aria-hidden="true" />}
    </Button>
  );
}

export { ThemeToggle };
export type { ThemeToggleProps };
