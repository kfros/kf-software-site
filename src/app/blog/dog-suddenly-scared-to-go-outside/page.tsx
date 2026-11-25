import type { Metadata } from "next";
import type { ReactNode } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Compass,
  ExternalLink,
  Footprints,
  ShieldAlert,
} from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AppStoreBadge } from "@/components/AppStoreBadge";
import { GooglePlayBadge } from "@/components/GooglePlayBadge";
import { PageClarityTags } from "@/components/analytics/PageClarityTags";
import { ContactModal } from "../../contact-modal";
import { APP_STORE_URL, GOOGLE_PLAY_URL } from "../../store-links";
import { ArticleJsonLd } from "@/components/seo/ArticleJsonLd";
import { ArticlePhoto } from "@/components/chillpup/ArticlePhoto";

const ARTICLE_TITLE = "Why Is My Dog Suddenly Scared to Go Outside?";
const ARTICLE_DESCRIPTION =
  "Dog suddenly scared to go outside? Learn what changes to check, when to contact your vet, and how to approach the next walk without forcing your dog.";
const ARTICLE_URL =
  "https://kf-software.com/blog/dog-suddenly-scared-to-go-outside/";
const DATE_PUBLISHED = "2026-07-06";
const DATE_MODIFIED = "2026-11-24";

export const metadata: Metadata = {
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  alternates: {
    canonical: ARTICLE_URL,
  },
  openGraph: {
    title: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    type: "article",
  },
  twitter: {
    card: "summary",
    title: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
  },
};

const SOURCES = {
  merckDiag: {
    id: "source-merck-diag",
    title: "Diagnosing Behavior Problems in Dogs",
    org: "Merck Veterinary Manual",
    url: "https://www.merckvetmanual.com/dog-owners/behavior-of-dogs/diagnosing-behavior-problems-in-dogs",
    note: "Ruling out medical causes, recording behavioral history and video, avoiding triggers early, and finding qualified behavior help.",
  },
  merckMod: {
    id: "source-merck-mod",
    title: "Behavior Modification in Dogs",
    org: "Merck Veterinary Manual",
    url: "https://www.merckvetmanual.com/dog-owners/behavior-of-dogs/behavior-modification-in-dogs",
    note: "Gradual desensitization and counterconditioning, risks of flooding and punishment, and criteria for choosing a humane trainer.",
  },
  avsab: {
    id: "source-avsab",
    title: "Position Statement on Humane Dog Training (2021)",
    org: "American Veterinary Society of Animal Behavior (AVSAB)",
    url: "https://avsab.org/wp-content/uploads/2021/08/AVSAB-Humane-Dog-Training-Position-Statement-2021.pdf",
    note: "Evidence against force, leash corrections, punishment, and flooding; letting the dog opt out; veterinary evaluation for fear and anxiety.",
  },
  mills2020: {
    id: "source-mills-2020",
    title: "Pain and Problem Behavior in Cats and Dogs (Mills et al., 2020)",
    org: "Animals (via PubMed Central)",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7071134/",
    note: "Clinical review showing underlying musculoskeletal, gastrointestinal, or skin pain frequently contributes to behavioral problems.",
  },
  fagundes2018: {
    id: "source-fagundes-2018",
    title:
      "Noise Sensitivities in Dogs: An Exploration of Signs in Dogs with and without Musculoskeletal Pain (Lopes Fagundes et al., 2018)",
    org: "Frontiers in Veterinary Science (via PubMed Central)",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5816950/",
    note: "Case analysis linking musculoskeletal pain with later-onset noise sensitivity and broader avoidance of associated environments.",
  },
  cornellPain: {
    id: "source-cornell-pain",
    title: "Recognizing Pain in Dogs",
    org: "Cornell University College of Veterinary Medicine, Riney Canine Health Center",
    url: "https://www.vet.cornell.edu/departments-centers-and-institutes/riney-canine-health-center/canine-health-topics/recognizing-pain-dogs",
    note: "Physical and behavioral signs of acute or chronic pain and the value of home notes or videos for veterinary exams.",
  },
  cornellCds: {
    id: "source-cornell-cds",
    title: "Cognitive Dysfunction Syndrome",
    org: "Cornell University College of Veterinary Medicine, Riney Canine Health Center",
    url: "https://www.vet.cornell.edu/departments-centers-and-institutes/riney-canine-health-center/canine-health-topics/cognitive-dysfunction-syndrome",
    note: "Age-related disorientation, new anxieties, house-soiling, and checking for overlapping pain or vision and hearing loss in senior dogs.",
  },
  cornellAnxiety: {
    id: "source-cornell-anxiety",
    title: "Anxious Behavior: How to Help Your Dog Cope With Unsettling Situations",
    org: "Cornell University College of Veterinary Medicine, Riney Canine Health Center",
    url: "https://www.vet.cornell.edu/departments-centers-and-institutes/riney-canine-health-center/canine-health-topics/anxious-behavior-how-help-your-dog-cope-unsettling-situations",
    note: "Visible signs of canine anxiety, sound sensitivity triggers, predictable routines, and planning calm exit strategies on walks.",
  },
} as const;

const sectionNavItems = [
  { href: "#health-safety", label: "Health and safety checks" },
  { href: "#why-outside", label: "Possible reasons" },
  { href: "#what-not-to-do", label: "What not to do" },
  { href: "#start-smaller", label: "How to approach the next outing" },
  { href: "#professional-help", label: "When to get professional help" },
];

const urgentSigns = [
  "Your dog cannot urinate or strains without passing anything.",
  "They show sudden weakness, lethargy, collapse, or breathing trouble.",
  "They are vomiting, have severe diarrhea, or show signs of acute illness.",
  "They are in obvious severe distress, shaking uncontrollably, or panting heavily without physical exertion.",
];

const vetDiscussionSigns = [
  "The refusal started abruptly without an obvious external trigger.",
  "Your dog limps, stiffens, yelps, hesitates on stairs, or resists moving their limbs.",
  "An older dog seems confused, disoriented, or unsure of where they are in familiar environments.",
  "Your dog has started having repeated potty accidents indoors for no clear reason.",
];

interface AvoidanceReason {
  title: string;
  text: string;
  href?: string;
  linkLabel?: string;
  citation?: {
    label: string;
    url: string;
  };
}

const avoidanceReasons: AvoidanceReason[] = [
  {
    title: "A recent frightening event or noise",
    text: "A sudden car backfire, fireworks, a loose dog charging a fence, or construction noise can make a dog associate that specific street or exit with distress. Because later-onset noise sensitivity and place avoidance can also overlap with musculoskeletal pain, a vet check is still worthwhile if the reaction seems unusually intense or sudden.",
    citation: {
      label: "Lopes Fagundes et al., 2018",
      url: SOURCES.fagundes2018.url,
    },
  },
  {
    title: "Night-time and lighting changes",
    text: "Headlights, shifting shadows from streetlamps, or reduced visibility can make a familiar route feel harder to read—especially if a dog’s vision is also changing.",
    href: "/blog/dog-suddenly-scared-of-night-walks/",
    linkLabel: "Dog Scared of Night Walks? Gentle Ways to Make Evening Walks Easier",
  },
  {
    title: "Weather and surface conditions",
    text: "Gusty wind, heavy rain, thunder, cold pavement, or wet grass can make some dogs avoid their usual outdoor potty spots.",
    href: "/blog/dog-refuses-to-pee-outside-after-thunder-or-rain/",
    linkLabel: "Dog Refuses to Pee Outside After Thunder or Rain",
  },
  {
    title: "Sensory or cognitive shifts in older dogs",
    text: "Age-related vision or hearing loss and canine cognitive dysfunction can leave senior dogs disoriented, more easily startled by everyday traffic or shadows, or newly anxious in familiar places.",
    citation: {
      label: "Cornell Riney Canine Health Center",
      url: SOURCES.cornellCds.url,
    },
  },
  {
    title: "Repeated conflict at the door",
    text: "If a dog hesitates and is repeatedly pulled, scolded, or forced past what they can handle, going out the door can become associated with discomfort and stress rather than safety.",
    citation: {
      label: "AVSAB Humane Dog Training",
      url: SOURCES.avsab.url,
    },
  },
];

interface AvoidItem {
  title: string;
  text: string;
  citation?: {
    label: string;
    url: string;
  };
}

const avoidItems: AvoidItem[] = [
  {
    title: "Do not drag, pull, or force them through fear",
    text: "Using physical force or forced exposure (flooding) can heighten fear, stress, and avoidance rather than building confidence. Veterinary behavior guidelines advise against flooding and physical force because fearful dogs need to feel safe and able to opt out.",
    citation: {
      label: "AVSAB Position Statement",
      url: SOURCES.avsab.url,
    },
  },
  {
    title: "Do not punish or scold",
    text: "Yelling, reprimanding, or using harsh leash corrections when a dog freezes does not make the outdoors feel safer and is linked with higher stress, avoidance, and defensive aggression.",
    citation: {
      label: "Merck Veterinary Manual",
      url: SOURCES.merckMod.url,
    },
  },
  {
    title: "Do not insist on the full usual walk",
    text: "Pushing to finish a normal loop when your dog plants their feet at the driveway keeps them above their comfort level and adds unnecessary pressure.",
  },
  {
    title: "Do not keep repeating the exact same overwhelming route",
    text: "Temporarily avoiding the corner, street, or trigger that consistently provokes panic is a recommended early management step while you reassess or seek help.",
    citation: {
      label: "Merck Veterinary Manual",
      url: SOURCES.merckDiag.url,
    },
  },
  {
    title: "Do not dismiss physical red flags as stubbornness",
    text: "Pain and illness frequently show up first as behavioral avoidance or reluctance to move, so check for physical discomfort instead of assuming defiance.",
    citation: {
      label: "Mills et al., 2020",
      url: SOURCES.mills2020.url,
    },
  },
];

interface SmallerStep {
  title: string;
  text: string;
  citation?: {
    label: string;
    url: string;
  };
}

const smallerSteps: SmallerStep[] = [
  {
    title: "Start at the doorway or driveway",
    text: "If your dog stops at the threshold, pause briefly where they still look comfortable instead of pulling them farther. Let them observe outside at their own pace, then return indoors calmly before distress builds.",
  },
  {
    title: "Use the easiest familiar exit",
    text: "If the front door opens onto a busy street where a startling event happened, try a quieter side door, yard, or back exit for brief potty trips.",
  },
  {
    title: "Choose a calmer time of day",
    text: "When possible, schedule short outings during quieter hours with less traffic, delivery noise, or neighborhood activity.",
  },
  {
    title: "Keep the leash loose",
    text: "Avoid steady pulling or holding your dog on a tight line. Leash tension adds physical pressure and restricts movement, which can make an already uneasy dog feel trapped or less able to move away from something unsettling.",
  },
  {
    title: "Let them look and sniff without rushing",
    text: "If your dog wants to pause, watch the street from a safe spot, or sniff a familiar patch of grass, give them unhurried time rather than urging them onward.",
  },
  {
    title: "Turn back before distress escalates",
    text: "Watch for early stress cues such as flattened ears, lip licking, trembling, panting, or a tucked posture, and let your dog head back inside willingly before panic takes over.",
    citation: {
      label: "Cornell Riney Canine Health Center",
      url: SOURCES.cornellAnxiety.url,
    },
  },
  {
    title: "Note what changed",
    text: "Jot down where your dog hesitates, the time of day, weather, nearby noises, and any stiffness—or record a short phone video—so you can spot patterns and share clear observations with your veterinarian.",
    citation: {
      label: "Merck Veterinary Manual",
      url: SOURCES.merckDiag.url,
    },
  },
];

const routineRows = [
  {
    situation: "Dog suddenly refuses outdoor walks in general",
    routine: "Outdoor Confidence Reset",
    href: null,
  },
  {
    situation: "Dog walks fine by day but freezes at night",
    routine: "Night Walk Confidence",
    href: "/blog/dog-suddenly-scared-of-night-walks/",
    linkLabel: "Dog Scared of Night Walks? Gentle Ways to Make Evening Walks Easier",
  },
  {
    situation: "Dog avoids potty in rain or wet weather",
    routine: "Rain / Weather Potty Confidence",
    href: "/blog/dog-refuses-to-pee-outside-after-thunder-or-rain/",
    linkLabel: "Dog Refuses to Pee Outside After Thunder or Rain",
  },
  {
    situation: "Dog is afraid to go outside after fireworks",
    routine: "Post-Fireworks Walk Rebuild",
    href: "/blog/dog-freezes-on-walks-after-fireworks/",
    linkLabel: "Dog Freezes on Walks After Fireworks",
  },
  {
    situation: "Loud noise is happening right now",
    routine: "Thunder & Fireworks Safe Space",
    href: null,
  },
  {
    situation: "Loud event ended; dog remains unsettled indoors",
    routine: "Post-Fireworks Recovery at Home",
    href: null,
  },
];

const faqs = [
  {
    question: "Why did my dog suddenly become scared to go outside?",
    answer:
      "Several factors can contribute to a sudden refusal to go outside, including underlying pain or illness, sensory or cognitive changes in older dogs, a recent startling event such as loud noise or an encounter with another dog, or uncomfortable weather and lighting conditions. Because medical issues and fear can look similar, a veterinary check is a sensible first step when the change is abrupt or unexplained.",
  },
  {
    question: "Should I force my dog to walk if they refuse?",
    answer:
      "No. Veterinary behavior guidelines advise against dragging, scolding, or forcing a fearful dog past what they can handle (flooding), as force and punishment can increase fear, stress, and avoidance. Starting with brief, low-pressure outings and letting your dog retreat before distress escalates is safer.",
  },
  {
    question: "Could sudden outdoor fear be medical?",
    answer:
      "Yes. Veterinary literature notes that physical pain, illness, vision or hearing changes, and age-related cognitive changes can contribute to sudden fear, hesitation, or avoidance. A veterinarian can examine your dog to rule out underlying medical causes before you treat the issue as purely behavioral.",
  },
  {
    question: "What if my dog only refuses at night?",
    answer:
      "Some dogs hesitate only after dark when visibility drops, shadows shift, or unfamiliar sounds and headlights feel harder to read—and changes in eyesight can also make low light more difficult. Keeping evening potty trips brief on familiar, well-lit ground and having your veterinarian check vision if the change is new can help.",
  },
  {
    question: "What if this started after fireworks?",
    answer:
      "Sudden, loud sounds like fireworks can trigger lasting sound sensitivity or cause dogs to avoid places they associate with the noise. Focus on a quiet, secure indoor space first, keep early outdoor trips limited to brief potty breaks close to home, and consult your veterinarian if distress is severe or persistent. If your dog is otherwise well, ChillPup’s Post-Fireworks Walk Rebuild routine offers an optional step-by-step structure for gradual outdoor trips.",
  },
  {
    question: "Which ChillPup routine should I use?",
    answer:
      "ChillPup is an optional owner-guided tool, not a veterinary or diagnostic service. Once health and safety concerns have been ruled out, Outdoor Confidence Reset is designed for general daytime outdoor hesitation, while the table above maps situations involving darkness, wet weather, or recent fireworks to their corresponding routines.",
  },
];

function InlineSourceLink({ label, url }: { label: string; url: string }) {
  return (
    <>
      {" "}
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-0.5 text-xs font-medium text-brand hover:underline"
      >
        <span>({label})</span>
      </a>
    </>
  );
}

export default function OutdoorConfidenceResetArticle() {
  return (
    <>
      <PageClarityTags siteSection="blog" product="chillpup" pageType="article" />
      <ArticleJsonLd
        title={ARTICLE_TITLE}
        description={ARTICLE_DESCRIPTION}
        url={ARTICLE_URL}
        datePublished={DATE_PUBLISHED}
        dateModified={DATE_MODIFIED}
        authorType="Organization"
        authorName="KF Software"
        authorUrl="https://kf-software.com/"
        breadcrumbs={[
          { name: "Home", item: "https://kf-software.com/" },
          { name: "ChillPup", item: "https://kf-software.com/chillpup/" },
          { name: "Guides", item: "https://kf-software.com/chillpup/guides/" },
          { name: ARTICLE_TITLE, item: ARTICLE_URL },
        ]}
        faqs={faqs}
      />
      <Header activeItem="Blog" />

      <main className="theme-chillpup min-h-screen bg-canvas text-ink">
        <article>
          <section className="border-b border-border py-10 sm:py-14">
            <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-left">
              <nav
                aria-label="Breadcrumb"
                className="mb-5 flex flex-wrap items-center gap-2 text-xs font-medium text-ink-muted"
              >
                <a href="/" className="hover:text-ink transition">
                  Home
                </a>
                <span aria-hidden="true">/</span>
                <a href="/chillpup/" className="hover:text-ink transition">
                  ChillPup
                </a>
                <span aria-hidden="true">/</span>
                <a
                  href="/chillpup/guides/"
                  className="hover:text-brand font-semibold transition"
                >
                  Guides
                </a>
              </nav>

              <div className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-surface/80 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-brand shadow-sm">
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                Dog Walking &amp; Outdoor Fear
              </div>

              <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-5xl">
                {ARTICLE_TITLE}
              </h1>

              <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-muted">
                <span>
                  By{" "}
                  <a
                    href="/about/"
                    className="font-semibold text-ink hover:text-brand hover:underline"
                  >
                    KF Software
                  </a>{" "}
                  (ChillPup editorial guide)
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  Published <time dateTime={DATE_PUBLISHED}>July 6, 2026</time>
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  Updated <time dateTime={DATE_MODIFIED}>November 24, 2026</time>
                </span>
              </div>

              <div className="mt-6 rounded-2xl border border-brand/25 bg-brand-soft/45 p-5 text-sm leading-6 text-ink sm:text-[15px] sm:leading-7">
                <strong className="font-bold text-ink">Quick answer:</strong> A
                sudden refusal to go outside can stem from pain, illness, sensory
                changes, or a stressful outdoor event, so rule out health and
                route hazards before assuming it is a training issue. Avoid
                dragging, scolding, or forcing your dog through their usual walk,
                as force and flooding can heighten fear and avoidance. If your
                dog seems otherwise well, keep the next outing brief,
                low-pressure, and at their pace, and end the attempt before signs
                of distress build.
              </div>

              <div
                role="note"
                aria-label="Veterinary safety notice"
                className="mt-4 flex items-start gap-3 rounded-2xl border border-amber-500/35 bg-surface-raised p-4 text-sm leading-6 text-ink-muted"
              >
                <ShieldAlert
                  className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400"
                  aria-hidden="true"
                />
                <p>
                  <strong className="font-semibold text-ink">
                    Check for urgent health signs first:
                  </strong>{" "}
                  If your dog cannot urinate, seems weak or in pain, acts
                  disoriented, or shows severe distress, contact your
                  veterinarian before working on outdoor routines.{" "}
                  <a
                    href="#health-safety"
                    className="font-semibold text-brand hover:underline"
                  >
                    See full health and safety checks
                  </a>
                  .
                </p>
              </div>

              <nav
                aria-label="On this page"
                className="mt-5 rounded-2xl border border-border bg-surface p-4"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                  In this guide
                </p>
                <ul className="mt-2.5 flex flex-wrap gap-x-4 gap-y-2 text-sm">
                  {sectionNavItems.map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        className="font-medium text-brand hover:underline"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <ArticlePhoto
                src="/assets/door/chillpup-door-sitting.jpg"
                alt="A small dog sitting near the door on a leash before going outside"
                priority={true}
                variant="heroCompactPortrait"
                frameClassName="dark:border-border dark:bg-surface"
                className="mt-6"
              />
            </div>
          </section>

          <div className="mx-auto grid max-w-5xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,720px)_320px] lg:justify-center lg:gap-12 lg:px-8 lg:py-16">
            <div className="min-w-0 space-y-14 lg:space-y-16">
              <section aria-labelledby="health-safety">
                <div className="rounded-[28px] border border-amber-500/30 bg-surface-raised p-6 sm:p-8">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                      <ShieldAlert className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <div>
                      <h2
                        id="health-safety"
                        className="scroll-mt-24 text-2xl font-extrabold text-ink"
                      >
                        First, Check for Health or Safety Changes
                      </h2>
                      <p className="mt-3 leading-7 text-ink-muted">
                        Do not treat sudden refusal as an obedience problem if
                        your dog seems painful, weak, sick, confused, or unable
                        to pee or poop normally. Veterinary reviews show that
                        underlying pain and medical conditions frequently
                        contribute to behavioral changes and avoidance
                        <InlineSourceLink
                          label="Mills et al., 2020"
                          url={SOURCES.mills2020.url}
                        />
                        <InlineSourceLink
                          label="Merck Veterinary Manual"
                          url={SOURCES.merckDiag.url}
                        />
                        .
                      </p>
                    </div>
                  </div>

                  <div className="mt-7 space-y-7">
                    <section>
                      <h3 className="text-lg font-extrabold text-ink">
                        Urgent Signs to Address Immediately
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-ink-muted">
                        Contact your veterinarian promptly if you notice any of
                        these signs:
                      </p>
                      <ul className="mt-3 space-y-2">
                        {urgentSigns.map((sign) => (
                          <li
                            key={sign}
                            className="flex gap-3 text-sm leading-6 text-ink-muted"
                          >
                            <AlertTriangle
                              className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"
                              aria-hidden="true"
                            />
                            <span>{sign}</span>
                          </li>
                        ))}
                      </ul>
                    </section>

                    <section>
                      <h3 className="text-lg font-extrabold text-ink">
                        Signs to Discuss with Your Vet Before Using a Routine
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-ink-muted">
                        Schedule a veterinary visit to check for discomfort,
                        sensory loss, or cognitive changes if
                        <InlineSourceLink
                          label="Cornell Pain Guide"
                          url={SOURCES.cornellPain.url}
                        />
                        :
                      </p>
                      <ul className="mt-3 space-y-2">
                        {vetDiscussionSigns.map((sign) => (
                          <li
                            key={sign}
                            className="flex gap-3 text-sm leading-6 text-ink-muted"
                          >
                            <AlertTriangle
                              className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"
                              aria-hidden="true"
                            />
                            <span>{sign}</span>
                          </li>
                        ))}
                      </ul>
                    </section>

                    <section>
                      <h3 className="text-lg font-extrabold text-ink">
                        Environmental Hazards
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-ink-muted">
                        Sometimes the issue isn&apos;t medical, but the route
                        itself is genuinely unsafe or overwhelming. Check for
                        immediate hazards like heavy construction noise, active
                        thunderstorms, fireworks, loose neighborhood dogs, heavy
                        traffic, or unsafe footing like ice or broken glass.
                      </p>
                    </section>
                  </div>
                </div>
              </section>

              <section aria-labelledby="why-outside">
                <h2
                  id="why-outside"
                  className="scroll-mt-24 text-3xl font-extrabold text-ink"
                >
                  Why Dogs Suddenly Avoid Going Outside
                </h2>
                <p className="mt-4 text-base leading-7 text-ink-muted lg:text-[17px] lg:leading-8">
                  When a dog suddenly pauses at the doorway or pulls back when
                  the leash appears, the underlying reason is not always obvious
                  at first. Possible contributors range from physical discomfort
                  or sensory changes to a recent startling event, weather shifts,
                  or unfamiliar sights and sounds—and more than one factor can
                  overlap.
                </p>

                <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:hidden">
                  {avoidanceReasons.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-border/70 bg-surface p-5 shadow-sm"
                    >
                      <h3 className="text-base font-extrabold text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-ink-muted">
                        {item.text}
                        {item.citation ? (
                          <InlineSourceLink
                            label={item.citation.label}
                            url={item.citation.url}
                          />
                        ) : null}
                        {item.href && item.linkLabel ? (
                          <>
                            {" "}
                            If this sounds like your dog, read our guide on{" "}
                            <a
                              href={item.href}
                              className="font-semibold text-brand hover:underline"
                            >
                              {item.linkLabel}
                            </a>
                            .
                          </>
                        ) : null}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-7 hidden space-y-5 lg:block">
                  {avoidanceReasons.map((item) => (
                    <div
                      key={item.title}
                      className="border-l border-border pl-5"
                    >
                      <h3 className="text-lg font-extrabold text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-[17px] leading-8 text-ink-muted">
                        {item.text}
                        {item.citation ? (
                          <InlineSourceLink
                            label={item.citation.label}
                            url={item.citation.url}
                          />
                        ) : null}
                        {item.href && item.linkLabel ? (
                          <>
                            {" "}
                            If this sounds like your dog, read our guide on{" "}
                            <a
                              href={item.href}
                              className="font-semibold text-brand hover:underline"
                            >
                              {item.linkLabel}
                            </a>
                            .
                          </>
                        ) : null}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              <ArticlePhoto
                src="/assets/walk-day/chillpup-walk-day-sniffing.jpg"
                alt="A dog calmly sniffing grass during a short outdoor walk"
                caption="Short, familiar outdoor moments can be enough at first."
                aspect="wide"
                frameClassName="dark:border-border dark:bg-surface"
                className="my-8"
              />

              <section aria-labelledby="what-not-to-do">
                <h2
                  id="what-not-to-do"
                  className="scroll-mt-24 text-3xl font-extrabold text-ink"
                >
                  What Not to Do
                </h2>

                <div className="mt-6 space-y-4 lg:hidden">
                  {avoidItems.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-border/70 bg-surface p-5 shadow-sm"
                    >
                      <h3 className="text-base font-extrabold text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-ink-muted">
                        {item.text}
                        {item.citation ? (
                          <InlineSourceLink
                            label={item.citation.label}
                            url={item.citation.url}
                          />
                        ) : null}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 hidden space-y-6 lg:block">
                  {avoidItems.map((item) => (
                    <section
                      key={item.title}
                      className="border-l border-border pl-5"
                    >
                      <h3 className="text-lg font-extrabold text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-[17px] leading-8 text-ink-muted">
                        {item.text}
                        {item.citation ? (
                          <InlineSourceLink
                            label={item.citation.label}
                            url={item.citation.url}
                          />
                        ) : null}
                      </p>
                    </section>
                  ))}
                </div>
              </section>

              <section aria-labelledby="start-smaller">
                <h2
                  id="start-smaller"
                  className="scroll-mt-24 text-3xl font-extrabold text-ink"
                >
                  Start Smaller Than the Usual Walk
                </h2>
                <p className="mt-4 text-base leading-7 text-ink-muted lg:text-[17px] lg:leading-8">
                  If your dog seems otherwise well and medical or immediate
                  route concerns have been addressed, lower the demand of the
                  next outing. Gradual, sub-threshold exposure—where your dog
                  stays calm and can opt out—is the foundation of veterinary
                  desensitization guidance
                  <InlineSourceLink
                    label="Merck Veterinary Manual"
                    url={SOURCES.merckMod.url}
                  />
                  <InlineSourceLink
                    label="AVSAB"
                    url={SOURCES.avsab.url}
                  />
                  .
                </p>
                <blockquote className="mt-6 rounded-[24px] border border-brand/30 bg-brand-soft/60 p-6 text-base leading-7 text-ink">
                  The first goal is not a full walk. It is a calm, manageable
                  attempt that keeps your dog feeling safe and avoids adding new
                  stress.
                </blockquote>

                <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:hidden">
                  {smallerSteps.map((step) => (
                    <div
                      key={step.title}
                      className="rounded-2xl border border-border/70 bg-surface p-5 shadow-sm"
                    >
                      <h3 className="text-base font-extrabold text-ink">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-ink-muted">
                        {step.text}
                        {step.citation ? (
                          <InlineSourceLink
                            label={step.citation.label}
                            url={step.citation.url}
                          />
                        ) : null}
                      </p>
                    </div>
                  ))}
                </div>

                <ul className="mt-6 hidden space-y-4 lg:block">
                  {smallerSteps.map((step) => (
                    <li
                      key={step.title}
                      className="flex gap-3 text-[17px] leading-8 text-ink-muted"
                    >
                      <CheckCircle2
                        className="mt-1.5 h-5 w-5 shrink-0 text-brand"
                        aria-hidden="true"
                      />
                      <span>
                        <strong className="text-ink">{step.title}:</strong>{" "}
                        {step.text}
                        {step.citation ? (
                          <InlineSourceLink
                            label={step.citation.label}
                            url={step.citation.url}
                          />
                        ) : null}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 rounded-[24px] border border-brand/30 bg-surface p-5 shadow-sm sm:p-6">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
                        <Footprints className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div className="text-left">
                        <p className="text-xs font-bold uppercase tracking-wider text-brand">
                          Optional Owner Tool · ChillPup Routine
                        </p>
                        <h3 className="mt-0.5 text-lg font-extrabold text-ink">
                          Outdoor Confidence Reset
                        </h3>
                        <p className="mt-1.5 text-sm leading-6 text-ink-muted">
                          If your dog seems otherwise well and you want a
                          structured way to plan shorter threshold steps and log
                          what you observe, ChillPup&apos;s{" "}
                          <strong className="text-ink">
                            Outdoor Confidence Reset
                          </strong>{" "}
                          routine is an optional companion tool. It does not
                          diagnose or treat behavioral or medical conditions.
                        </p>
                      </div>
                    </div>
                    <a
                      href="#chillpup-routine"
                      className="inline-flex h-10 shrink-0 items-center justify-center rounded-lg bg-brand px-4 text-xs font-semibold text-on-brand shadow-sm transition hover:bg-brand-hover"
                    >
                      View Routine
                    </a>
                  </div>
                </div>
              </section>

              <ArticlePhoto
                src="/assets/walk-day/chillpup-walk-day-watching-up.jpg"
                alt="A dog looking up toward its owner during a walk"
                caption="A check-in moment can be more useful than pushing forward."
                aspect="portrait"
                frameClassName="dark:border-border dark:bg-surface"
                className="my-8"
              />

              <section
                id="chillpup-routine"
                aria-labelledby="routine-fit"
                className="scroll-mt-24"
              >
                <h2 id="routine-fit" className="text-3xl font-extrabold text-ink">
                  Which ChillPup Routine Fits Your Situation?
                </h2>
                <p className="mt-4 text-base leading-7 text-ink-muted lg:text-[17px] lg:leading-8">
                  If your dog seems otherwise well and medical red flags have
                  been ruled out, you can use the table below to match the
                  context to an optional ChillPup routine or related guide.
                </p>

                <div className="mt-6 overflow-x-auto rounded-[24px] border border-border bg-surface shadow-sm">
                  <table className="w-full border-collapse text-left text-sm">
                    <thead className="bg-surface-muted text-ink">
                      <tr>
                        <th className="px-4 py-3 font-extrabold sm:px-6">
                          Situation
                        </th>
                        <th className="px-4 py-3 font-extrabold sm:px-6">
                          Start with this ChillPup routine
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {routineRows.map((row) => (
                        <tr key={row.situation}>
                          <td className="px-4 py-4 align-top text-ink-muted sm:px-6">
                            {row.situation}
                          </td>
                          <td className="px-4 py-4 align-top font-semibold text-ink sm:px-6">
                            {row.href && row.linkLabel ? (
                              <>
                                <a
                                  href={row.href}
                                  className="text-brand hover:underline"
                                >
                                  {row.linkLabel}
                                </a>{" "}
                                → {row.routine}
                              </>
                            ) : (
                              row.routine
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              <section aria-labelledby="professional-help">
                <h2
                  id="professional-help"
                  className="scroll-mt-24 text-3xl font-extrabold text-ink"
                >
                  When to Get Professional Help
                </h2>
                <p className="mt-4 text-base leading-7 text-ink-muted lg:text-[17px] lg:leading-8">
                  Contact your veterinarian first if you suspect pain, illness,
                  vision or hearing changes, cognitive shifts, or another
                  physical reason for sudden outdoor refusal. If fear is intense,
                  worsening, hard to manage safely, or not easing with
                  low-pressure management, ask your veterinarian about working
                  with a board-certified veterinary behaviorist (DACVB) or a
                  qualified, reward-based behavior consultant—and be cautious of
                  anyone who relies on punitive methods or promises guaranteed
                  quick fixes
                  <InlineSourceLink
                    label="Merck Veterinary Manual"
                    url={SOURCES.merckDiag.url}
                  />
                  <InlineSourceLink
                    label="AVSAB"
                    url={SOURCES.avsab.url}
                  />
                  .
                </p>
              </section>

              <section aria-labelledby="faq">
                <h2
                  id="faq"
                  className="scroll-mt-24 text-3xl font-extrabold text-ink"
                >
                  Frequently Asked Questions
                </h2>
                <div className="mt-6 divide-y divide-border rounded-[24px] border border-border bg-surface shadow-sm">
                  {faqs.map((faq) => (
                    <FaqItem key={faq.question} title={faq.question}>
                      <p>{faq.answer}</p>
                    </FaqItem>
                  ))}
                </div>
              </section>

              <section aria-labelledby="sources">
                <h2
                  id="sources"
                  className="scroll-mt-24 text-2xl font-extrabold text-ink"
                >
                  Sources and Further Reading
                </h2>
                <p className="mt-2 text-sm leading-6 text-ink-muted">
                  Recommendations in this guide were checked against the
                  following veterinary and peer-reviewed resources:
                </p>
                <ul className="mt-4 space-y-3 rounded-[24px] border border-border bg-surface p-5 text-sm shadow-sm sm:p-6">
                  {Object.values(SOURCES).map((source) => (
                    <li key={source.id} className="leading-6 text-ink-muted">
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-baseline gap-1 font-semibold text-brand hover:underline"
                      >
                        <span>{source.title}</span>
                        <ExternalLink
                          className="h-3 w-3 shrink-0 translate-y-[1px]"
                          aria-hidden="true"
                        />
                      </a>{" "}
                      — <span className="font-medium text-ink">{source.org}</span>.{" "}
                      {source.note}
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <aside className="lg:sticky lg:top-24 lg:self-start">
              <div className="rounded-[28px] border border-brand/30 bg-surface p-6 shadow-sm">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">
                  Optional companion app
                </p>
                <h2 className="mt-3 text-2xl font-extrabold text-ink">
                  Outdoor Confidence Reset
                </h2>
                <p className="mt-3 text-sm leading-6 text-ink-muted">
                  An optional, owner-guided ChillPup routine for organizing
                  short, low-pressure outdoor steps and recording stress signs
                  for dogs who seem otherwise well.
                </p>
                <div className="mt-6 flex flex-col gap-3">
                  <a
                    href={APP_STORE_URL}
                    aria-label="Download ChillPup on the App Store"
                    className="inline-flex justify-center transition hover:opacity-85"
                  >
                    <AppStoreBadge className="h-[42px] w-auto" />
                  </a>
                  <a
                    href={GOOGLE_PLAY_URL}
                    aria-label="Get ChillPup on Google Play"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex justify-center transition hover:opacity-85"
                  >
                    <GooglePlayBadge className="h-[42px] w-auto" />
                  </a>
                </div>
                <p className="mt-5 border-t border-border pt-5 text-xs leading-5 text-ink-muted">
                  ChillPup is not a veterinary or diagnostic app. If your dog
                  shows sudden severe symptoms, pain, collapse, seizures,
                  appetite changes, or unexplained panting or shaking, contact a
                  veterinarian.
                </p>
              </div>
            </aside>
          </div>
          <div className="mx-auto max-w-5xl px-4 pb-12 sm:px-6 lg:px-8 border-t border-border pt-8 mt-12">
            <a
              href="/chillpup/guides/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-hover focus:outline-none focus:underline"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to ChillPup Guides</span>
            </a>
          </div>
        </article>
      </main>

      <Footer />
      <ContactModal />
    </>
  );
}

function FaqItem({
  title,
  children,
}: Readonly<{
  title: string;
  children: ReactNode;
}>) {
  return (
    <section className="p-5 sm:p-6">
      <h3 className="text-lg font-extrabold text-ink">{title}</h3>
      <div className="mt-2 space-y-3 text-sm leading-6 text-ink-muted">
        {children}
      </div>
    </section>
  );
}
