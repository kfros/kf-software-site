"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { getConsentDecision, saveConsentDecision, ConsentDecision } from "./analyticsConsent";
import { isIsolatedFinancialRoute } from "./routeGate";

export function AnalyticsConsentBanner() {
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isIsolatedFinancialRoute(pathname)) {
      setIsVisible(false);
      return;
    }
    // Check consent state on mount to avoid hydration mismatch
    const decision = getConsentDecision();
    if (decision === undefined) {
      setIsVisible(true);
    }
  }, [pathname]);

  const handleDecision = (decision: ConsentDecision) => {
    saveConsentDecision(decision);
    setIsVisible(false);
  };

  if (!isVisible || isIsolatedFinancialRoute(pathname)) {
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
