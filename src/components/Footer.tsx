import { KfLogoMark } from "./KfLogoMark";
import { brandIdentity } from "@/app/content";

const groups = [
  {
    title: "Work",
    links: [
      ["Portfolio", "/#portfolio"],
      ["Engineering", "/engineering/"],
      ["ChillPup", "/chillpup/"],
      ["Payday calculator", "/tools/payday-balance/"],
    ],
  },
  {
    title: "Studio",
    links: [
      ["About", "/about/"],
      ["Blog", "/blog/"],
      ["ChillPup guides", "/chillpup/guides/"],
      ["Support", "/support/"],
    ],
  },
  {
    title: "Business",
    links: [
      ["Business details", "/business-details/"],
      ["Privacy policy", "/privacy-policy/"],
      ["Analytics settings", "/privacy-policy/#analytics-settings"],
      ["Terms of use", "/terms-of-use/"],
    ],
  },
];

export function Footer() {
  return (
    <footer className="studio-footer">
      <div className="frame footer-inner">
        <div className="footer-identity">
          <a className="wordmark" href="/" aria-label="KF Software home">
            <KfLogoMark className="brand-mark" />
            KF Software
          </a>
          <p>
            {brandIdentity.legalName}
            <br />
            {brandIdentity.location}
          </p>
          <a className="text-link" href={"mailto:" + brandIdentity.email}>
            {brandIdentity.email}
          </a>
        </div>
        <nav className="footer-nav" aria-label="Footer navigation">
          {groups.map(({ title, links }) => (
            <div key={title}>
              <h2>{title}</h2>
              <ul>
                {links.map(([label, href]) => (
                  <li key={href}>
                    <a href={href}>{label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="frame footer-legal">
        <span>
          © {new Date().getFullYear()} {brandIdentity.legalName}
        </span>
        <span>{brandIdentity.taxIdentifiers}</span>
      </div>
    </footer>
  );
}
