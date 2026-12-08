"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { Container } from "@/components/layout/Container";

const NAV = [
  { href: "/work", label: "The Work" },
  { href: "/our-story", label: "Our Story" },
  { href: "/experience", label: "Experience" },
  { href: "/journal", label: "Journal" },
  { href: "/enquire", label: "Enquire" },
] as const;

export function SiteHeader({ brandName }: { brandName: string }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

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
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 h-[var(--header-height)] transition-[background,box-shadow] duration-300",
        scrolled || open
          ? "bg-ivory/95 backdrop-blur-md shadow-[0_1px_0_rgba(36,35,32,0.08)]"
          : "bg-transparent",
      )}
    >
      <Container className="flex h-full items-center justify-between gap-4">
        <Link
          href="/"
          className="font-serif text-xl md:text-2xl tracking-[0.08em] uppercase"
          onClick={() => setOpen(false)}
        >
          {brandName}
        </Link>

        <nav className="hidden md:flex items-center gap-8" aria-label="Primary">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="nav-label text-charcoal/80 hover:text-charcoal transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="md:hidden inline-flex h-11 w-11 items-center justify-center border border-charcoal/20"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={18} aria-hidden /> : <Menu size={18} aria-hidden />}
        </button>
      </Container>

      <div
        id="mobile-nav"
        className={cn(
          "md:hidden absolute inset-x-0 top-[var(--header-height)] border-b border-charcoal/10 bg-ivory",
          open ? "block" : "hidden",
        )}
      >
        <nav className="flex flex-col px-[var(--spacing-gutter)] py-4" aria-label="Mobile">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="nav-label py-4 border-b border-charcoal/10 text-charcoal"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
