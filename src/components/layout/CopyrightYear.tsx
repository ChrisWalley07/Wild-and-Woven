"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const getYear = () => new Date().getFullYear();
const getServerYear = () => null;

/** Client year — avoids Cache Components prerender Date() errors. */
export function CopyrightYear() {
  const year = useSyncExternalStore(subscribe, getYear, getServerYear);

  if (year == null) {
    return <span aria-hidden="true">&nbsp;&nbsp;&nbsp;&nbsp;</span>;
  }

  return <span>{year}</span>;
}
