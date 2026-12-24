"use client";

export type ConsentDecision = "accepted" | "rejected";

const CONSENT_KEY = "kf_analytics_consent";
const CONSENT_EVENT = "kf_consent_change";

export function getConsentDecision(): ConsentDecision | undefined {
  if (typeof window === "undefined") return undefined;

  try {
    const saved = window.localStorage.getItem(CONSENT_KEY);
    if (saved === "accepted" || saved === "rejected") return saved;
  } catch {
    // When storage is unavailable, Clarity has no saved permission to load.
  }

  return undefined;
}

export function saveConsentDecision(decision: ConsentDecision): boolean {
  try {
    window.localStorage.setItem(CONSENT_KEY, decision);
  } catch {
    return false;
  }

  if (decision === "rejected") {
    // Clear first-party Clarity cookies even on pages that don't load its API.
    for (const name of ["_clck", "_clsk"]) {
      const expired = `${name}=; Path=/; Max-Age=0`;
      document.cookie = expired;
      document.cookie = `${expired}; Domain=${window.location.hostname}`;
    }
  }

  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: decision }));
  return true;
}

export function subscribeToConsentChanges(onChange: () => void): () => void {
  function handleStorage(event: StorageEvent) {
    if (event.key === CONSENT_KEY || event.key === null) onChange();
  }

  window.addEventListener(CONSENT_EVENT, onChange);
  window.addEventListener("storage", handleStorage);
  window.addEventListener("pageshow", onChange);
  return () => {
    window.removeEventListener(CONSENT_EVENT, onChange);
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener("pageshow", onChange);
  };
}
