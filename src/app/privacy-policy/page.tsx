import React from "react";
import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ContactModal } from "../contact-modal";
import { Shield } from "lucide-react";
import { AnalyticsPreferences } from "@/components/analytics/AnalyticsPreferences";

export const metadata: Metadata = {
  title: "Privacy Policy — KF Software",
  description: "How KF Software handles personal data on its website and in its applications.",
  alternates: {
    canonical: "https://kf-software.com/privacy-policy/",
  },
  openGraph: {
    title: "Privacy Policy — KF Software",
    description: "How KF Software handles personal data on its website and in its applications.",
    url: "https://kf-software.com/privacy-policy/",
    type: "website",
  },
};

export default function PrivacyPolicy() {
  const sections = [
    {
      number: 1,
      title: "Data Controller",
      content:
        "The data controller is KYRYL FROSYNIAK SOLUTIONS, VAT ID: 8992892536, Address: Wrocław, Świeradowska 51/57, Email: contact@kf-software.com.",
    },
    {
      number: 2,
      title: "Purposes and Legal Basis",
      content:
        "We process data to provide mobile services (Art. 6(1)(b) GDPR), including user account management, data synchronization, and features available in a specific application. We may also process data to improve the quality of our services (Art. 6(1)(f) GDPR).",
    },
    {
      number: 3,
      title: "Collected Data and Features",
      content:
        "Depending on the specific application and only with the user's explicit permission, our applications may access the device's camera, microphone, or authentication/login data. The camera may be used for AR features, environment scanning, or visual content creation. The microphone may be used for audio analysis or recording audio materials at the user's request. Login data, such as email address and name, may be obtained from Google/Apple providers for authentication. We do not access these features unless explicitly requested by the user and necessary for the app's functionality.",
    },
    {
      number: 4,
      title: "Security and Storage",
      content:
        "Data is stored in Google Firebase. We use Firebase Security Rules to restrict access to data according to the user's account and the functionality of the app. Data is encrypted in transit and at rest.",
    },
    {
      number: 5,
      title: "User Rights",
      content:
        "You have the right to access, delete ('right to be forgotten'), and object to data processing. Contact: contact@kf-software.com.",
    },
    {
      number: 6,
      title: "Data Deletion",
      content:
        "Users can delete their account and all associated data at any time directly within the app or by sending an email request to contact@kf-software.com. For email requests, data will be permanently deleted within 7 business days. This process includes the removal of the user profile and associated records from the Firebase database.",
    },
    {
      number: 7,
      title: "Website Analytics and Session Recording",
      content: (
        <>
          <p>
            We use Microsoft Clarity on some pages to understand how visitors use the site. We load
            it only after you allow analytics. Microsoft may use analytics cookies and collect
            information about clicks, scrolling, page visits, your browser and device to provide
            session recordings and usage reports. We keep Clarity off this policy page, our
            portfolio demos and our financial calculator pages.
          </p>
          <p>
            Use Analytics settings in the footer to change your choice for this browser. Turning
            Clarity off stops future collection from this site and clears the Clarity cookies set by
            this site.
          </p>
          <AnalyticsPreferences />
          <p>
            All financial figures in the Payday Balance Calculator stay on your device. If you turn
            on usage measurement in the calculator, we send a random browser UUID, event timestamp
            and broad traffic source to PostHog Cloud EU. We discard client IP addresses in PostHog
            and keep GeoIP and person profiles disabled. Direct HTTPS requests still expose
            connection metadata such as IP addresses in transit.
          </p>
          <p>
            We keep usage events in PostHog EU for three months. We remove older events during
            monthly cleanup, so some may remain for about one additional month. The optional
            browser identifier expires after 90 days. To stop sending new events and remove your
            local identifier, turn off usage measurement in the calculator or clear browser
            storage. To request deletion of events already received, copy your usage reference
            (browser UUID) before turning off measurement and send it to{" "}
            <a className="text-link" href="mailto:contact@kf-software.com">contact@kf-software.com</a>.
          </p>
        </>
      ),
    },
    {
      number: 8,
      title: "Google AdSense and Advertising Choices",
      content: (
        <>
          <p>
            If we enable Google AdSense, Google and other companies that help serve ads may
            receive the address of the page you visit, your IP address and browser or device
            identifiers. They may also place or read cookies or use web beacons on pages that show
            ads. They use this information to show and measure ads, identify invalid traffic and,
            when your choices allow it, personalize ads.
          </p>
          <p>
            Where consent is required, we will ask for your choice before using cookies or other
            storage that requires consent or processing personal data for personalized ads. You
            can refuse and later change or withdraw advertising consent through the advertising
            privacy settings when ads are enabled. These choices are separate from Microsoft
            Clarity and usage measurement in the calculator.
          </p>
          <p>
            <a
              className="text-link"
              href="https://policies.google.com/technologies/partner-sites?hl=en"
            >
              How Google uses data from sites and apps that use its services
            </a>
          </p>
        </>
      ),
    },
  ];

  return (
    <>
      <Header />
      <main className="bg-canvas min-h-screen py-12 px-4 sm:py-20 sm:px-6 text-ink">
        <article className="mx-auto max-w-[900px] bg-surface rounded-2xl border border-border p-6 sm:p-10 shadow-xs">
          <div className="flex items-center gap-3 mb-6 text-brand">
            <Shield className="h-6 w-6" />
            <span className="font-mono text-xs font-bold uppercase tracking-wider">LEGAL AGREEMENT</span>
          </div>

          <h1 className="text-4xl font-extrabold text-ink leading-tight mb-3 sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="text-sm text-ink-muted mb-8 font-medium">
            Last updated <time dateTime="2026-12-24">24 December 2026</time>
          </p>

          <p className="text-[17px] leading-relaxed text-ink mb-10 pb-6 border-b border-border">
            This policy explains how KYRYL FROSYNIAK Solutions processes personal data on this
            website and in its applications and services.
          </p>

          <div className="space-y-10">
            {sections.map((section) => (
              <section key={section.number} className="scroll-mt-24">
                <h2 className="text-xl font-bold text-ink mb-4 sm:text-2xl flex gap-3">
                  <span className="text-brand">{section.number}.</span>
                  {section.title}
                </h2>
                <div className="space-y-4 text-base leading-[1.8] text-ink-muted">
                  {typeof section.content === "string" ? <p>{section.content}</p> : section.content}
                </div>
              </section>
            ))}
          </div>
        </article>
      </main>
      <Footer />
      <ContactModal />
    </>
  );
}
