import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PageClarityTags } from "@/components/analytics/PageClarityTags";
import { ArticleJsonLd } from "@/components/seo/ArticleJsonLd";
import { ContactModal } from "../../contact-modal";
import { australianSchoolLunchArticle as article } from "../blog-posts";
import styles from "./lunch-costs.module.css";

const articleUrl = new URL(article.href, "https://kf-software.com").href;
const pricesChecked = "2026-12-24";

export const metadata: Metadata = {
  title: article.title,
  description: article.description,
  alternates: { canonical: articleUrl },
  openGraph: {
    title: article.title,
    description: article.description,
    url: articleUrl,
    type: "article",
    locale: "en_AU",
  },
};

interface Pack {
  name: string;
  weight: string;
  grams: number;
  priceCents: number;
  href: string;
}

const sandwichAndFruit = [
  {
    name: "Bakers Life white sandwich bread",
    weight: "650 g",
    grams: 650,
    priceCents: 239,
    gramsPerLunch: 65,
    href: "https://www.aldi.com.au/product/bakers-life-white-sandwich-sliced-bread-650g-000000000000398871",
  },
  {
    name: "Westacre tasty cheese slices",
    weight: "250 g",
    grams: 250,
    priceCents: 499,
    gramsPerLunch: 25,
    href: "https://www.aldi.com.au/product/westacre-tasty-cheese-slices-250g-000000000000403494",
  },
  {
    name: "Pink Lady apples",
    weight: "1 kg",
    grams: 1000,
    priceCents: 599,
    gramsPerLunch: 120,
    href: "https://www.aldi.com.au/product/no-brand-pink-lady-apples-1kg-000000000000380273",
  },
] as const;

const smallYoghurt: Pack = {
  name: "Lyttos thick and creamy natural Greek-style yoghurt",
  weight: "500 g",
  grams: 500,
  priceCents: 329,
  href: "https://www.aldi.com.au/product/lyttos-greek-style-thick-creamy-natural-yogurt-500g-000000000000399194",
};

const largeYoghurt: Pack = {
  name: smallYoghurt.name,
  weight: "1 kg",
  grams: 1000,
  priceCents: 389,
  href: "https://www.aldi.com.au/product/lyttos-greek-style-thick-creamy-natural-yogurt-1kg-000000000000405487",
};

const yoghurtPerLunch = 100;
const shoppingPacks = [...sandwichAndFruit, smallYoghurt, largeYoghurt];

function dollars(cents: number) {
  return "A$" + (Math.round(cents) / 100).toFixed(2);
}

function basketFor(children: number, days: number) {
  const count = children * days;
  const yoghurt = count * yoghurtPerLunch <= smallYoghurt.grams ? smallYoghurt : largeYoghurt;
  const packs = [...sandwichAndFruit, { ...yoghurt, gramsPerLunch: yoghurtPerLunch }];
  const checkout = packs.reduce((sum, pack) => sum + pack.priceCents, 0);
  const used = packs.reduce(
    (sum, pack) => sum + (pack.priceCents * pack.gramsPerLunch * count) / pack.grams,
    0,
  );
  const left = packs.map((pack) => pack.grams - pack.gramsPerLunch * count);

  return { children, days, count, checkout, used, left };
}

const oneChildTwoDays = basketFor(1, 2);
const twoChildrenThreeDays = basketFor(2, 3);
const baskets = [oneChildTwoDays, basketFor(1, 3), basketFor(2, 2), twoChildrenThreeDays];

const schoolStarts = [
  {
    label: "Victoria",
    day: "Thu 28 Jan",
    daysLeft: 2,
    href: "https://www.vic.gov.au/school-term-dates-and-holidays-victoria",
  },
  {
    label: "Queensland",
    day: "Wed 27 Jan",
    daysLeft: 3,
    href: "https://education.qld.gov.au/about-us/calendar/term-dates",
  },
  {
    label: "NSW eastern division",
    day: "Wed 3 Feb",
    daysLeft: 3,
    href: "https://education.nsw.gov.au/schooling/calendars/2027.html",
  },
];

export default function SchoolLunchBoxCostPage() {
  return (
    <div className={styles.page}>
      <PageClarityTags siteSection="blog" product="kf_software" pageType="article" />
      <ArticleJsonLd
        title={article.title}
        description={article.description}
        url={articleUrl}
        authorName={article.authorName}
        datePublished={null}
        dateModified={article.dateModified}
      />
      <Header activeItem="Blog" />
      <main className={"frame guide-reader " + styles.article} lang="en-AU">
        <article>
          <header className={styles.opening}>
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <span aria-hidden="true">/</span>
              <a href="/blog/">Blog</a>
            </nav>
            <h1>{article.title}</h1>
            <p className="guide-meta">
              By <a href="/about/">{article.authorName}</a>
              <span aria-hidden="true">·</span>
              Prices checked <time dateTime={pricesChecked}>24 December 2026</time>
            </p>
            <p className={styles.deck}>
              At the ALDI prices below, <strong>{dollars(oneChildTwoDays.checkout)}</strong> buys
              enough for one child for two or three days, or two children for two days. For two
              children over three days, the larger tub of yoghurt brings the total to{" "}
              <strong>{dollars(twoChildrenThreeDays.checkout)}</strong>.
            </p>
            <p>
              Pack a cheese sandwich, an apple and plain yoghurt for each lunch. Two lunches use
              about <strong>{dollars(oneChildTwoDays.used)}</strong> worth of food, with some of each
              item left for other meals.
            </p>
            <nav className={styles.jumps} aria-label="In this article">
              <a href="#shopping-list">Shopping list</a>
              <a href="#school-dates">School start dates</a>
            </nav>
          </header>

          <section aria-labelledby="short-week-costs">
            <h2 id="short-week-costs">Checkout total and cost of portions</h2>
            <table className={styles.table}>
              <caption>Cost in Australian dollars when you buy all four items</caption>
              <thead>
                <tr>
                  <th scope="col">Children and days</th>
                  <th scope="col">Lunches</th>
                  <th scope="col">At checkout</th>
                  <th scope="col">Cost of portions</th>
                </tr>
              </thead>
              <tbody>
                {baskets.map(({ children, days, count, checkout, used }) => (
                  <tr key={count}>
                    <th scope="row">{children === 1 ? "1 child" : "2 children"}, {days} days</th>
                    <td>{count}</td>
                    <td className={styles.amount}>{dollars(checkout)}</td>
                    <td className={styles.amount}>{dollars(used)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p>
              The checkout total includes full packs of bread, cheese, apples and yoghurt. To
              work out the cost of the portions, I divided each pack price by its weight and
              multiplied by how many grams went into the lunches. Then I added up the costs and
              rounded the total to the nearest cent. Allow extra for spreads, containers or delivery
              if you need them.
            </p>
          </section>

          <section id="shopping-list" aria-labelledby="shopping-list-heading">
            <h2 id="shopping-list-heading">The shopping list</h2>
            <p>
              I checked these prices on ALDI’s website on 24 December 2026 with Glenmore Park,
              NSW 2745, selected as the store. Check your local prices before you shop in January
              or February. Buy one pack each of bread, cheese and apples, then choose a tub of
              yoghurt.
            </p>
            <table className={styles.table}>
              <caption>ALDI pack sizes and prices, in Australian dollars</caption>
              <thead>
                <tr>
                  <th scope="col">Item</th>
                  <th scope="col">Pack</th>
                  <th scope="col">Price</th>
                </tr>
              </thead>
              <tbody>
                {shoppingPacks.map((pack) => (
                  <tr key={pack.href}>
                    <th scope="row"><a href={pack.href}>{pack.name}</a></th>
                    <td>{pack.weight}</td>
                    <td className={styles.amount}>{dollars(pack.priceCents)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p>
              For each lunch, use about two slices of bread (65 g) and 25 g of cheese for the
              sandwich. Add 120 g of apple (weighed before trimming) and 100 g of yoghurt. The NSW
              Food Authority recommends packing an ice brick or frozen drink bottle next to
              perishable items such as cheese and yoghurt. <a href="https://www.foodauthority.nsw.gov.au/consumer/food-risk-you/kids-lunch-boxes">NSW lunch box guidance</a>
            </p>
            <p>
              The 500 g tub gives you five 100 g servings. For six lunches, a 1 kg tub costs{" "}
              {dollars(largeYoghurt.priceCents)} at these prices. Two 500 g tubs come to{" "}
              {dollars(2 * smallYoghurt.priceCents)}.
            </p>
          </section>

          <section aria-labelledby="food-left">
            <h2 id="food-left">What’s left after Friday</h2>
            <table className={styles.table}>
              <caption>Food left from the packs above, in grams</caption>
              <thead>
                <tr>
                  <th scope="col">Lunches</th>
                  <th scope="col">Bread</th>
                  <th scope="col">Cheese</th>
                  <th scope="col">Apples</th>
                  <th scope="col">Yoghurt</th>
                </tr>
              </thead>
              <tbody>
                {baskets.map(({ count, left }) => (
                  <tr key={count}>
                    <th scope="row">{count}</th>
                    {left.map((grams, index) => <td key={index}>{grams}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
            <p>
              Check the fridge and freezer before you shop. If you already have enough bread for
              the week, take {dollars(sandwichAndFruit[0].priceCents)} off the bill. If you’re
              working out what you can spend before payday, use the new total in the{" "}
              <a href="/tools/payday-balance/">Payday Balance Calculator</a>.
            </p>
          </section>

          <section id="school-dates" aria-labelledby="school-dates-heading">
            <h2 id="school-dates-heading">When school starts in 2027</h2>
            <p>
              A Wednesday or Thursday start leaves two or three school days that week. Check
              your school’s first day for students before you decide how many lunches to pack.
            </p>
            <table className={styles.table}>
              <caption>School days up to and including the first Friday</caption>
              <thead>
                <tr>
                  <th scope="col">Government schools</th>
                  <th scope="col">First day for students</th>
                  <th scope="col">Days</th>
                </tr>
              </thead>
              <tbody>
                {schoolStarts.map(({ label, day, daysLeft, href }) => (
                  <tr key={label}>
                    <th scope="row"><a href={href}>{label}</a></th>
                    <td>{day}</td>
                    <td>{daysLeft}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </article>
      </main>
      <Footer />
      <ContactModal />
    </div>
  );
}
