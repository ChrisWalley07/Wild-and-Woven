"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils/cn";
import { useChromeTheme } from "@/components/layout/ChromeTheme";
import { isNavItemActive, type NavItem } from "@/lib/design/navigation";

type Props = {
  brandName: string;
  items: NavItem[];
};

const subscribe = () => () => {};
const clientTrue = () => true;
const serverFalse = () => false;

/**
 * Reference chrome: hamburger left · centred wordmark · ghost Enquire right.
 * Absolute (not sticky) so it scrolls away with the page. Full-screen overlay menu.
 */
export function SiteHeader({ brandName, items }: Props) {
  const { theme, pathname } = useChromeTheme();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const reduce = useReducedMotion();
  const mounted = useSyncExternalStore(subscribe, clientTrue, serverFalse);
  const menuId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const open = openPath === pathname;

  const setOpen = (next: boolean) => {
    setOpenPath(next ? pathname : null);
  };

  const onDark = theme.contrast === "on-dark" || theme.tone === "charcoal";
  const enquire =
    items.find((item) => item.emphasize || item.href === "/enquire") ??
    items[items.length - 1];
  const menuItems = items.filter((item) => item.href !== enquire?.href);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const panel = panelRef.current;
    const focusable = () =>
      panel?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ) ?? [];

    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenPath(null);
        toggleRef.current?.focus();
        return;
      }

      if (event.key !== "Tab") return;
      const nodes = focusable();
      if (!nodes.length) return;

      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const iconTone = onDark
    ? "text-gold hover:text-sand"
    : "text-ink hover:text-ink/70";
  const brandTone = onDark ? "text-gold" : "text-mauve";
  const ghostBtn = onDark
    ? "text-gold border-gold hover:bg-gold/10"
    : "text-ink border-ink/50 hover:border-ink hover:bg-ink/5";

  const overlayMenu = (
    <AnimatePresence>
      {open ? (
        <motion.div
          ref={panelRef}
          id={menuId}
          key="site-nav"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-0 z-[80] flex h-dvh min-h-full w-full flex-col bg-plum text-sand"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduce ? undefined : { opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="relative flex h-[var(--header-height)] shrink-0 items-center justify-center px-[var(--spacing-gutter)]">
            <Link
              href="/"
              className="type-brand text-lg md:text-xl text-mauve tracking-[0.02em]"
              onClick={() => setOpenPath(null)}
            >
              {brandName}
            </Link>
            <button
              ref={closeRef}
              type="button"
              className="absolute right-[var(--spacing-gutter)] inline-flex h-11 w-11 items-center justify-center text-sand/80 hover:text-sand"
              aria-label="Close menu"
              onClick={() => {
                setOpenPath(null);
                toggleRef.current?.focus();
              }}
            >
              <span className="text-2xl leading-none" aria-hidden>
                ×
              </span>
            </button>
          </div>

          <nav
            className="flex flex-1 flex-col items-center justify-center overflow-y-auto px-[var(--spacing-gutter)] py-10"
            aria-label="Primary"
          >
            <ul className="flex flex-col items-center gap-2 md:gap-3">
              {[{ href: "/", label: "Home" }, ...menuItems, enquire]
                .filter(Boolean)
                .map((item, index) => {
                  if (!item) return null;
                  const active = isNavItemActive(pathname, item.href);
                  return (
                    <motion.li
                      key={item.href}
                      initial={reduce ? false : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.4,
                        delay: reduce ? 0 : 0.04 + index * 0.05,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "block py-2 font-serif text-[clamp(2.25rem,6vw,3.5rem)] uppercase tracking-[-0.03em] transition-opacity",
                          active ? "text-sand" : "text-mauve hover:text-sand",
                        )}
                        onClick={() => setOpenPath(null)}
                      >
                        {item.label}
                      </Link>
                    </motion.li>
                  );
                })}
            </ul>
          </nav>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );

  return (
    <>
      <header
        data-chrome-tone={theme.tone}
        className="absolute inset-x-0 top-0 z-50 h-[var(--header-height)]"
      >
        <div className="relative mx-auto flex h-full w-full max-w-[var(--max-width-wide)] items-center px-[var(--spacing-gutter)]">
          <button
            ref={toggleRef}
            type="button"
            className={cn(
              "absolute left-[var(--spacing-gutter)] inline-flex h-11 w-11 items-center justify-center transition-colors duration-500",
              iconTone,
            )}
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            <span className="flex w-5 flex-col gap-[5px]" aria-hidden>
              <span className="block h-px w-full bg-current" />
              <span className="block h-px w-full bg-current" />
              <span className="block h-px w-full bg-current" />
            </span>
          </button>

          <Link
            href="/"
            className={cn(
              "mx-auto type-brand text-[clamp(0.95rem,0.7rem+1vw,1.35rem)] transition-colors duration-500",
              brandTone,
            )}
            onClick={() => setOpenPath(null)}
          >
            {brandName}
          </Link>

          {enquire ? (
            <Link
              href={enquire.href}
              className={cn(
                "absolute right-[var(--spacing-gutter)] hidden sm:inline-flex type-nav px-3 py-2 border transition-colors duration-500",
                ghostBtn,
              )}
            >
              {enquire.label}
            </Link>
          ) : null}
        </div>
      </header>

      {mounted ? createPortal(overlayMenu, document.body) : null}
    </>
  );
}
