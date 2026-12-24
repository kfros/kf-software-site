"use client";

import { useState, useSyncExternalStore } from "react";
import {
  type ConsentDecision,
  getConsentDecision,
  saveConsentDecision,
  subscribeToConsentChanges,
} from "./analyticsConsent";

export function AnalyticsPreferences() {
  const decision = useSyncExternalStore<ConsentDecision | undefined | null>(
    subscribeToConsentChanges,
    getConsentDecision,
    () => null,
  );
  const [saveError, setSaveError] = useState(false);

  function choose(choice: ConsentDecision) {
    setSaveError(!saveConsentDecision(choice));
  }

  return (
    <section
      id="analytics-settings"
      aria-labelledby="analytics-settings-title"
      className="scroll-mt-24 space-y-3 rounded-xl border border-border bg-canvas p-4 sm:p-5"
    >
      <h3 id="analytics-settings-title" className="font-semibold text-ink">
        Analytics settings
      </h3>
      <p role="status">
        {saveError
          ? "Your browser couldn't save your choice."
          : decision === "accepted"
            ? "Microsoft Clarity is allowed in this browser."
            : "Microsoft Clarity is off in this browser."}
      </p>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          className="min-h-11 rounded-md border border-border bg-surface px-3 text-sm font-semibold text-ink hover:border-brand disabled:opacity-50"
          disabled={decision === null || decision === "accepted"}
          onClick={() => choose("accepted")}
        >
          Allow Clarity
        </button>
        <button
          type="button"
          className="min-h-11 rounded-md border border-border bg-surface px-3 text-sm font-semibold text-ink hover:border-brand disabled:opacity-50"
          disabled={decision === null || decision === "rejected"}
          onClick={() => choose("rejected")}
        >
          Turn off Clarity
        </button>
      </div>
    </section>
  );
}
