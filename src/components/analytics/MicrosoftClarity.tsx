"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { getConsentDecision, subscribeToConsentChanges } from "./analyticsConsent";
import { isClarityExcludedRoute } from "./routeGate";
import { trackClarityEvent } from "@/lib/clarity";

export function MicrosoftClarity() {
  const projectId = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID;
  const pathname = usePathname();
  const [loadScript, setLoadScript] = useState(false);
  const started = useRef(false);

  useEffect(() => {
    if (!projectId) return;

    function syncClarity() {
      const decision = getConsentDecision();
      if (decision !== "accepted" || isClarityExcludedRoute(pathname)) {
        if (started.current) {
          setLoadScript(false);
          try {
            if (decision !== "accepted") {
              window.clarity?.("consentv2", {
                ad_Storage: "denied",
                analytics_Storage: "denied",
              });
            }
          } finally {
            // Unloading the document stops the running tag, including its cookieless mode.
            window.location.reload();
          }
        }
        return;
      }

      if (started.current) return;
      started.current = true;
      window.clarity ??= function (...args) {
        (window.clarity!.q ??= []).push(args);
      };
      window.clarity("consentv2", {
        ad_Storage: "denied",
        analytics_Storage: "granted",
      });
      setLoadScript(true);
    }

    syncClarity();
    return subscribeToConsentChanges(syncClarity);
  }, [projectId, pathname]);

  useEffect(() => {
    if (!loadScript) return;

    const handleDocumentClick = (event: MouseEvent) => {
      const path = window.location.pathname;
      if (isClarityExcludedRoute(path, path)) return;
      const anchor = event.target instanceof Element ? event.target.closest("a") : null;
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href) return;

      // 1. Support email clicks
      if (href.startsWith("mailto:support@kf-software.com")) {
        trackClarityEvent("support_email_click");
      }
      // 2. Contact email clicks
      else if (href.startsWith("mailto:contact@kf-software.com")) {
        trackClarityEvent("contact_email_click");
      }
      // 3. App Store link clicks
      else if (href.includes("apps.apple.com/app/id6762043750")) {
        trackClarityEvent("app_store_click");
      }
      // 4. Internal blog-to-chillpup transitions
      else if (
        typeof window !== "undefined" &&
        window.location.pathname.startsWith("/blog") &&
        (href === "/chillpup/" || href === "/chillpup")
      ) {
        trackClarityEvent("blog_to_chillpup_click");
      }
      // 5. ChillPup CTA button click (homepage Hero Explore button targets #chillpup)
      else if (href === "#chillpup") {
        trackClarityEvent("chillpup_cta_click");
      }
      // 6. Generic external link clicks (non-App-Store, non-mailto)
      else if (href.startsWith("http") && !href.includes("kf-software.com")) {
        trackClarityEvent("external_link_click");
      }
    };

    document.addEventListener("click", handleDocumentClick);
    return () => {
      document.removeEventListener("click", handleDocumentClick);
    };
  }, [loadScript]);

  if (!projectId || !loadScript || isClarityExcludedRoute(pathname)) return null;

  return (
    <Script
      id="microsoft-clarity"
      src={`https://www.clarity.ms/tag/${encodeURIComponent(projectId)}`}
      strategy="afterInteractive"
    />
  );
}
