"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils/cn";
import { Container } from "@/components/layout/Container";
import { useChromeTheme } from "@/components/layout/ChromeTheme";
import { isNavItemActive, type NavItem } from "@/lib/design/navigation";

type Props = {
  brandName: string;
  items: NavItem[];
};

const subscribe = () => () => {};
const clientTrue = () => true;
const serverFalse = () => false;

export function SiteHeader({ brandName, items }: Props) {
  const { theme, pathname } = useChromeTheme();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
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

  const solid = !theme.overlay || scrolled || open;
  const darkSurface = solid && theme.tone === "charcoal";
  const onDark =
    darkSurface || (!solid && theme.contrast === "on-dark");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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

  const linkTone = onDark
    ? "text-ivory/80 hover:text-ivory"
    : "text-charcoal/75 hover:text-charcoal";
  const activeTone = onDark ? "text-ivory" : "text-charcoal";
  const brandTone = onDark ? "text-ivory" : "text-charcoal";
  const enquireIdle = onDark
    ? "text-ivory border-ivory/55 hover:border-ivory"
    : "text-charcoal border-charcoal/40 hover:border-charcoal";

  const mobileMenu = (
    <AnimatePresence>
      {open ? (
        <motion.div
          ref={panelRef}
          id={menuId}
          key="mobile-nav"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="lg:hidden fixed inset-0 z-[80] flex h-dvh min-h-full w-full flex-col bg-ivory text-charcoal"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduce ? undefined : { opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex h-[var(--header-height)] shrink-0 items-center justify-between px-[var(--spacing-gutter)] border-b border-charcoal/10">
            <Link
              href="/"
              className="type-brand text-lg"
              onClick={() => setOpenPath(null)}
            >
              {brandName}
            </Link>
            <button
              ref={closeRef}
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center border border-charcoal/20"
              aria-label="Close menu"
              onClick={() => {
                setOpenPath(null);
                toggleRef.current?.focus();
              }}
            >
              <X size={18} aria-hidden />
            </button>
          </div>

          <nav
            className="flex flex-1 flex-col justify-center overflow-y-auto px-[var(--spacing-gutter)] py-10"
            aria-label="Mobile"
          >
            <ul className="flex flex-col gap-1">
              {items.map((item, index) => {
                const active = isNavItemActive(pathname, item.href);
                const emphasize = item.emphasize ?? item.href === "/enquire";

                return (
                  <motion.li
                    key={item.href}
                    initial={reduce ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: reduce ? 0 : 0.05 + index * 0.04,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "block py-3 font-serif text-[clamp(2rem,8vw,3rem)] tracking-[0.02em] transition-opacity",
                        emphasize &&
                          "mt-4 border-b border-charcoal/30 w-fit pb-2",
                        active ? "text-charcoal" : "text-charcoal/70",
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
        data-chrome-tone={solid ? theme.tone : "transparent"}
        className={cn(
          "fixed inset-x-0 top-0 z-50 h-[var(--header-height)] transition-[background-color,color,box-shadow,backdrop-filter] duration-500 ease-[var(--ease-out)]",
          !solid && "bg-transparent",
          solid &&
            theme.tone === "ivory" &&
            "bg-ivory/95 backdrop-blur-md shadow-[0_1px_0_rgba(36,35,32,0.08)]",
          solid &&
            theme.tone === "charcoal" &&
            "bg-charcoal/95 backdrop-blur-md shadow-[0_1px_0_rgba(245,241,233,0.08)]",
        )}
      >
        <Container className="flex h-full items-center justify-between gap-4">
          <Link
            href="/"
            className={cn(
              "type-brand text-lg sm:text-xl lg:text-2xl whitespace-nowrap transition-colors duration-500",
              brandTone,
            )}
            onClick={() => setOpenPath(null)}
          >
            {brandName}
          </Link>

          <nav
            className="hidden lg:flex items-center gap-7 xl:gap-8"
            aria-label="Primary"
          >
            {items.map((item) => {
              const active = isNavItemActive(pathname, item.href);
              const emphasize = item.emphasize ?? item.href === "/enquire";

              if (emphasize) {
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "type-nav px-1 pb-1 border-b transition-colors duration-300",
                      enquireIdle,
                      active && (onDark ? "border-ivory" : "border-charcoal"),
                    )}
                  >
                    {item.label}
                  </Link>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "type-nav transition-colors duration-300",
                    linkTone,
                    active && activeTone,
                    active &&
                      "underline underline-offset-[6px] decoration-current/40",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <button
            ref={toggleRef}
            type="button"
            className={cn(
              "lg:hidden inline-flex h-11 w-11 shrink-0 items-center justify-center border transition-colors duration-300",
              onDark
                ? "border-ivory/35 text-ivory hover:border-ivory"
                : "border-charcoal/20 text-charcoal hover:border-charcoal/45",
            )}
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={18} aria-hidden /> : <Menu size={18} aria-hidden />}
          </button>
        </Container>
      </header>

      {mounted ? createPortal(mobileMenu, document.body) : null}
    </>
  );
}
