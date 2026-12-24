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
              Buying the full packs for this lunch costs <strong>{dollars(oneChildTwoDays.checkout)}</strong> for
              one child over two or three days, or two children over two days. For two children
              over three days, the larger yoghurt tub brings the checkout total to{" "}
              <strong>{dollars(twoChildrenThreeDays.checkout)}</strong>.
            </p>
            <p>
              Each lunch has a cheese sandwich, apple and plain yoghurt. For one child over two
              days, about <strong>{dollars(oneChildTwoDays.used)}</strong> of the shop goes into the
              lunch boxes. The rest is available for other meals.
            </p>
            <nav className={styles.jumps} aria-label="In this article">
              <a href="#shopping-list">Shopping list</a>
              <a href="#school-dates">School start dates</a>
            </nav>
          </header>

          <section aria-labelledby="short-week-costs">
            <h2 id="short-week-costs">What you pay and what you pack</h2>
            <table className={styles.table}>
              <caption>Cost in Australian dollars when you buy all four items</caption>
              <thead>
                <tr>
                  <th scope="col">Who and how long</th>
                  <th scope="col">Lunches</th>
                  <th scope="col">At checkout</th>
                  <th scope="col">Food used</th>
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
              The checkout total covers full packs of bread, cheese, apples and yoghurt. For the
              food-used column, I divided each price by its pack weight, multiplied by the amount
              packed and rounded the total to the nearest cent. Add any spreads, lunch boxes or
              delivery costs when you plan your own shop.
            </p>
          </section>

          <section id="shopping-list" aria-labelledby="shopping-list-heading">
            <h2 id="shopping-list-heading">The shopping list</h2>
            <p>
              These were the prices on ALDI’s online product pages with Glenmore Park, NSW 2745,
              selected on 24 December 2026. Check your store’s prices before the January or
              February shop. Buy one pack of each of the first three items and pick one yoghurt
              size.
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
              For each lunch, set aside about two slices of bread (65 g), 25 g of cheese, a
              120 g apple portion weighed before trimming and 100 g of yoghurt. The NSW Food
              Authority recommends packing an ice brick or frozen drink bottle next to perishable
              items such as cheese and yoghurt. <a href="https://www.foodauthority.nsw.gov.au/consumer/food-risk-you/kids-lunch-boxes">NSW lunch box guidance</a>
            </p>
            <p>
              The 500 g tub covers five 100 g servings. For six lunches, the 1 kg tub costs{" "}
              {dollars(largeYoghurt.priceCents)}. Two 500 g tubs cost{" "}
              {dollars(2 * smallYoghurt.priceCents)} at the prices above.
            </p>
          </section>

          <section aria-labelledby="food-left">
            <h2 id="food-left">What you have left after Friday</h2>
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
              Check your fridge and freezer before shopping. If you already have enough bread for
              this week, take {dollars(sandwichAndFruit[0].priceCents)} off the checkout total.
              If the groceries need to fit your spending before payday, use that revised checkout
              total in the <a href="/tools/payday-balance/">Payday Balance Calculator</a>.
            </p>
          </section>

          <section id="school-dates" aria-labelledby="school-dates-heading">
            <h2 id="school-dates-heading">First week back in 2027</h2>
            <p>
              These government school calendars show why some families are packing just two or
              three lunches. Check your own school’s first day before deciding how many lunches to pack.
            </p>
            <table className={styles.table}>
              <caption>School days up to and including the first Friday</caption>
              <thead>
                <tr>
                  <th scope="col">Government schools</th>
                  <th scope="col">Student start</th>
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
