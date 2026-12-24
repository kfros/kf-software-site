"use client";

import { useEffect } from "react";
import {
  setClarityTag,
  CLARITY_TAGS,
} from "@/lib/clarity";
import { getConsentDecision, subscribeToConsentChanges } from "./analyticsConsent";

interface PageClarityTagsProps {
  siteSection: string;
  product: string;
  pageType: string;
  experiment?: string;
  experimentSurface?: string;
}

export function PageClarityTags({
  siteSection,
  product,
  pageType,
  experiment,
  experimentSurface,
}: PageClarityTagsProps) {
  useEffect(() => {
    function applyTags() {
      if (getConsentDecision() !== "accepted") {
        return;
      }

      setClarityTag(CLARITY_TAGS.SITE_SECTION, siteSection);
      setClarityTag(CLARITY_TAGS.PRODUCT, product);
      setClarityTag(CLARITY_TAGS.PAGE_TYPE, pageType);

      if (experiment) {
        setClarityTag(CLARITY_TAGS.EXPERIMENT, experiment);
      }
      if (experimentSurface) {
        setClarityTag(CLARITY_TAGS.EXPERIMENT_SURFACE, experimentSurface);
      }
    }

    applyTags();
    return subscribeToConsentChanges(applyTags);
  }, [
    siteSection,
    product,
    pageType,
    experiment,
    experimentSurface,
  ]);

  return null;
}
