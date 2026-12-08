"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils/cn";
import { Container } from "@/components/layout/Container";
import { TextLink } from "@/components/ui/TextLink";
import type { NavItem } from "@/lib/design/navigation";

type Props = {
  brandName: string;
  items: NavItem[];
};

export function SiteHeader({ brandName, items }: Props) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();
  const menuId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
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
    const focusable = panel?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );
    focusable?.[0]?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }

      if (event.key !== "Tab" || !focusable?.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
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

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 h-[var(--header-height)] transition-[background,box-shadow,color] duration-300",
        scrolled || open
          ? "bg-ivory/95 backdrop-blur-md shadow-[0_1px_0_rgba(36,35,32,0.08)]"
          : "bg-transparent",
      )}
    >
      <Container className="flex h-full items-center justify-between gap-4">
        <Link
          href="/"
          className="type-brand text-lg sm:text-xl lg:text-2xl whitespace-nowrap focus-visible:outline-none"
          onClick={() => setOpen(false)}
        >
          {brandName}
        </Link>

        <nav
          className="hidden lg:flex items-center gap-7 xl:gap-8"
          aria-label="Primary"
        >
          {items.map((item) => (
            <TextLink key={item.href} href={item.href} variant="nav">
              {item.label}
            </TextLink>
          ))}
        </nav>

        <button
          ref={toggleRef}
          type="button"
          className="lg:hidden inline-flex h-11 w-11 shrink-0 items-center justify-center border border-charcoal/20 transition-colors hover:border-charcoal/45"
          aria-expanded={open}
          aria-controls={menuId}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={18} aria-hidden /> : <Menu size={18} aria-hidden />}
        </button>
      </Container>

      <AnimatePresence>
        {open ? (
          <motion.div
            ref={panelRef}
            id={menuId}
            key="mobile-nav"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="lg:hidden absolute inset-x-0 top-[var(--header-height)] border-b border-charcoal/10 bg-ivory"
            initial={reduce ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav
              className="flex flex-col px-[var(--spacing-gutter)] py-2"
              aria-label="Mobile"
            >
              {items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="type-nav py-4 border-b border-charcoal/10 text-charcoal last:border-b-0"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
