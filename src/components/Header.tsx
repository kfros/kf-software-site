"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { KfLogoMark } from "./KfLogoMark";
import { primaryNavigation, type NavItem } from "@/config/site-navigation";
import { ThemeToggle } from "./ThemeToggle";
import { AnalyticsConsentBanner } from "./analytics/AnalyticsConsentBanner";

export type { NavItem };

interface HeaderProps {
  activeItem?: string;
  navItems?: NavItem[];
  ctaLabel?: string;
  ctaHref?: string;
}

export function Header({
  activeItem,
  navItems = primaryNavigation,
  ctaLabel = "Contact",
  ctaHref = "/support/#contact",
}: HeaderProps) {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    }
    const desktop = window.matchMedia("(min-width: 64rem)");
    function closeOnDesktop() {
      if (desktop.matches) setOpen(false);
    }
    window.addEventListener("keydown", closeOnEscape);
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [open]);

  function links() {
    return navItems.map(({ label, href }) => (
      <a
        key={href}
        href={href}
        aria-current={label === activeItem ? "page" : undefined}
        onClick={() => setOpen(false)}
      >
        {label}
      </a>
    ));
  }

  return (
    <>
      <header className="masthead">
        <div className="frame masthead-inner">
          <a href="/" className="wordmark" aria-label="KF Software home">
            <KfLogoMark className="brand-mark" />
            <span>KF Software</span>
          </a>
          <nav className="masthead-nav" aria-label="Primary navigation">
            {links()}
          </nav>
          <div className="masthead-tools">
            <ThemeToggle />
            <a className="masthead-contact" href={ctaHref}>
              {ctaLabel}
            </a>
            <button
              ref={menuButton}
              className="menu-toggle"
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setOpen(!open)}
            >
              {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>
        <nav id="mobile-menu" className="masthead-mobile" aria-label="Mobile navigation" hidden={!open}>
          {links()}
          <a href={ctaHref} onClick={() => setOpen(false)}>
            {ctaLabel}
          </a>
        </nav>
      </header>
      <AnalyticsConsentBanner />
    </>
  );
}
