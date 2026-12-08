export type NavItem = {
  href: string;
  label: string;
};

/** Structural site navigation — passed into header/footer via props. */
export const PRIMARY_NAV: NavItem[] = [
  { href: "/work", label: "The Work" },
  { href: "/our-story", label: "Our Story" },
  { href: "/experience", label: "Experience" },
  { href: "/journal", label: "Journal" },
  { href: "/enquire", label: "Enquire" },
];
