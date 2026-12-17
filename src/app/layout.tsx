import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import "./studio.css";
import "./editorial.css";
import "./cases.css";
import { brandIdentity, heroContent } from "./content";
import { ScrollToTopButton } from "@/components/ScrollToTopButton";
import { MicrosoftClarity } from "@/components/analytics/MicrosoftClarity";
import { AnalyticsConsentBanner } from "@/components/analytics/AnalyticsConsentBanner";
import { OrganizationJsonLd } from "@/components/seo/OrganizationJsonLd";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

const themeBootstrapScript = `(function() {
  try {
    var stored = localStorage.getItem('kf-theme');
    var isDark = false;
    if (stored === 'dark') {
      isDark = true;
    } else if (stored === 'light') {
      isDark = false;
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      isDark = true;
    }
    if (isDark) {
      document.documentElement.classList.add('dark');
      document.documentElement.style.colorScheme = 'dark';
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.style.colorScheme = 'light';
    }
  } catch (e) {}
})();`;

export const metadata: Metadata = {
  metadataBase: new URL("https://kf-software.com"),
  title: {
    default: "KF Software — Data tools, .NET development and apps",
    template: "%s | KF Software",
  },
  description: heroContent.subheading,
  applicationName: brandIdentity.logoText,
  authors: [{ name: brandIdentity.legalName }],
  creator: brandIdentity.legalName,
  publisher: brandIdentity.legalName,
  keywords: [
    "KF Software",
    "ChillPup",
    "workflow tools",
    "privacy-conscious apps",
    "Wrocław software",
  ],
  alternates: {
    canonical: "https://kf-software.com/",
  },
  openGraph: {
    title: "KF Software — Data tools, .NET development and apps",
    description: heroContent.subheading,
    url: "https://kf-software.com/",
    siteName: brandIdentity.logoText,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "KF Software — Data tools, .NET development and apps",
    description: heroContent.subheading,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
        <head>
          <script dangerouslySetInnerHTML={{ __html: themeBootstrapScript }} />
        </head>
        <body className={`${inter.className} bg-canvas text-ink antialiased`} suppressHydrationWarning>
          <OrganizationJsonLd />
          {children}
          <ScrollToTopButton />
          <MicrosoftClarity />
          <AnalyticsConsentBanner />
        </body>
    </html>
  );
}
