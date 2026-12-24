"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  type ConsentDecision,
  getConsentDecision,
  saveConsentDecision,
  subscribeToConsentChanges,
} from "./analyticsConsent";
import { isClarityExcludedRoute } from "./routeGate";

export function AnalyticsConsentBanner() {
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(false);
  const [saveError, setSaveError] = useState(false);

  useEffect(() => {
    function syncBanner() {
      setIsVisible(!isClarityExcludedRoute(pathname) && getConsentDecision() === undefined);
    }

    syncBanner();
    return subscribeToConsentChanges(syncBanner);
  }, [pathname]);

  const handleDecision = (decision: ConsentDecision) => {
    setSaveError(!saveConsentDecision(decision));
  };

  if (!isVisible || isClarityExcludedRoute(pathname)) {
    return null;
  }

  const pl = /\/portfolio\/[^/]+\/pl\/?$/.test(pathname ?? "");
  return (
    <aside
      className="analytics-choice"
      lang={pl ? "pl" : "en"}
      aria-label={pl ? "Ustawienia analityki" : "Analytics preferences"}
    >
      <p>
        {pl
          ? "Czy możemy używać Microsoft Clarity, aby sprawdzać, jak odwiedzający korzystają z witryny?"
          : "May we use Microsoft Clarity to see how visitors use this site?"}{" "}
        <a href="/privacy-policy/" hrefLang="en">
          {pl ? "Polityka prywatności (EN)" : "Privacy policy"}
        </a>
      </p>
      {saveError && (
        <p role="status">
          {pl ? "Nie udało się zapisać ustawienia." : "Your browser couldn't save your choice."}
        </p>
      )}
      <div>
        <button type="button" onClick={() => handleDecision("rejected")}>
          {pl ? "Odrzuć" : "Reject analytics"}
        </button>
        <button type="button" onClick={() => handleDecision("accepted")}>
          {pl ? "Zaakceptuj" : "Accept analytics"}
        </button>
      </div>
    </aside>
  );
}
