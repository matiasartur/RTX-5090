const NARROW_QUERY = "(max-width: 860px)";

export function isNarrowScreen() {
  if (typeof window === "undefined") return false;
  return window.matchMedia(NARROW_QUERY).matches;
}
