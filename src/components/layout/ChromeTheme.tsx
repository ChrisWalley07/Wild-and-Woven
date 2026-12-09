"use client";

import {
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useMemo,
  useState,
} from "react";
import { usePathname } from "next/navigation";

export type ChromeTone = "ivory" | "charcoal";
export type ChromeContrast = "on-light" | "on-dark";

export type ChromeThemeConfig = {
  /** Transparent header until scroll (typical homepage hero). */
  overlay: boolean;
  /** Solid header surface after scroll / when not overlaying. */
  tone: ChromeTone;
  /** Text/icon colour while transparent over a hero. */
  contrast: ChromeContrast;
};

type ChromeThemeContextValue = {
  theme: ChromeThemeConfig;
  setTheme: (next: Partial<ChromeThemeConfig> | null) => void;
  pathname: string;
};

const DEFAULT_THEME: ChromeThemeConfig = {
  overlay: false,
  tone: "ivory",
  contrast: "on-light",
};

const ChromeThemeContext = createContext<ChromeThemeContextValue | null>(null);

function themeForPath(pathname: string): ChromeThemeConfig {
  if (pathname === "/") {
    // Cinematic hero — light type over media until scroll settles to ivory.
    return { overlay: true, tone: "ivory", contrast: "on-dark" };
  }
  return { ...DEFAULT_THEME };
}

export function ChromeThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname() || "/";
  const [override, setOverride] = useState<{
    path: string;
    config: Partial<ChromeThemeConfig> | null;
  }>({ path: pathname, config: null });

  const setTheme = useCallback(
    (next: Partial<ChromeThemeConfig> | null) => {
      setOverride({ path: pathname, config: next });
    },
    [pathname],
  );

  const theme = useMemo(() => {
    const base = themeForPath(pathname);
    const active = override.path === pathname ? (override.config ?? {}) : {};
    return { ...base, ...active };
  }, [pathname, override]);

  const value = useMemo(
    () => ({ theme, setTheme, pathname }),
    [theme, setTheme, pathname],
  );

  return (
    <ChromeThemeContext.Provider value={value}>
      {children}
    </ChromeThemeContext.Provider>
  );
}

export function useChromeTheme() {
  const ctx = useContext(ChromeThemeContext);
  if (!ctx) {
    throw new Error("useChromeTheme must be used within ChromeThemeProvider");
  }
  return ctx;
}

/**
 * Optional page-level override. Mount in a page/layout to control
 * header overlay/tone (e.g. charcoal cinematic pages).
 */
export function ChromeTheme({
  overlay,
  tone,
  contrast,
}: Partial<ChromeThemeConfig>) {
  const { setTheme } = useChromeTheme();

  useLayoutEffect(() => {
    /* Page chrome registration: sync header theme with the active route. */
    setTheme({
      ...(overlay !== undefined ? { overlay } : {}),
      ...(tone !== undefined ? { tone } : {}),
      ...(contrast !== undefined ? { contrast } : {}),
    });
    return () => setTheme(null);
  }, [overlay, tone, contrast, setTheme]);

  return null;
}
