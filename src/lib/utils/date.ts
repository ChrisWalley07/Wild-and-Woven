/** Extract a display year from an ISO date or year string. */
export function yearFromDate(value: string | null | undefined): string | null {
  if (!value) return null;
  const match = value.match(/^(\d{4})/);
  return match?.[1] ?? null;
}
