/**
 * Keep Clarity and its consent prompt off standalone demos, financial pages and the privacy policy.
 */

const CLARITY_EXCLUDED_PREFIXES = [
  "/tools/payday-balance",
  "/research/cash-timing",
  "/portfolio",
  "/privacy-policy",
] as const;

export function normalizeRoutePath(rawPath: string | null | undefined): string | null {
  if (!rawPath || typeof rawPath !== "string") {
    return null;
  }
  const withoutQueryOrHash = rawPath.split(/[?#]/)[0] || "";
  const trimmed = withoutQueryOrHash
    .trim()
    .toLowerCase()
    .replace(/\/index\.html$/, "")
    .replace(/\/+$/, "");
  return trimmed || "/";
}

/**
 * Returns true if the path is unknown/unset (fail-closed) or matches an isolated route.
 */
export function isClarityExcludedRoute(
  nextPathname: string | null | undefined,
  windowPathname?: string | null | undefined
): boolean {
  const normNext = normalizeRoutePath(nextPathname);
  const normWin =
    windowPathname !== undefined
      ? normalizeRoutePath(windowPathname)
      : typeof window !== "undefined" && window.location
      ? normalizeRoutePath(window.location.pathname)
      : null;

  // Fail-closed until both router pathname and window location are available
  if (!normNext || !normWin) {
    return true;
  }

  for (const prefix of CLARITY_EXCLUDED_PREFIXES) {
    if (
      normNext === prefix ||
      normNext.startsWith(prefix + "/") ||
      normWin === prefix ||
      normWin.startsWith(prefix + "/")
    ) {
      return true;
    }
  }

  return false;
}
