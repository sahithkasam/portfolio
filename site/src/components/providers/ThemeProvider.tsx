"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

type Theme = "dark" | "light" | "system";

type ThemeContextValue = {
  theme: Theme;
  resolvedTheme: Exclude<Theme, "system">;
  setTheme: (t: Theme) => void;
  toggle: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

const STORAGE_KEY = "portfolio-theme";

function getSystemTheme(): Exclude<Theme, "system"> {
  if (typeof window === "undefined") return "dark";
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === "undefined") return "system";
    return (window.localStorage.getItem(STORAGE_KEY) as Theme | null) || "system";
  });
  const [resolvedTheme, setResolvedTheme] = useState<
    Exclude<Theme, "system">
  >("dark");

  // Resolve and apply to <html>
  useEffect(() => {
    const apply = () => {
      const r = theme === "system" ? getSystemTheme() : theme;
      setResolvedTheme(r);
      const root = document.documentElement;
      root.classList.toggle("dark", r === "dark");
    };

    apply();

    if (theme !== "system") return;

    const m = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => apply();
    m.addEventListener?.("change", onChange);
    return () => m.removeEventListener?.("change", onChange);
  }, [theme]);

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      resolvedTheme,
      setTheme: (t) => {
        setTheme(t);
        window.localStorage.setItem(STORAGE_KEY, t);
      },
      toggle: () => {
        const next: Theme = resolvedTheme === "dark" ? "light" : "dark";
        setTheme(next);
        window.localStorage.setItem(STORAGE_KEY, next);
      },
    }),
    [theme, resolvedTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
