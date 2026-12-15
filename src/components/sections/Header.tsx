import Link from "next/link";
import type { NavCard, SiteInfo } from "@/types/domain";
import { pageService } from "@/services/page.service";
import { NavState } from "./NavState";

const Chev = () => (
  <svg className="chev" viewBox="0 0 12 12" aria-hidden="true">
    <path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/**
 * The bar: the circular mark in a fine gold ring with the name beside it, the links spaced out with a gold line
 * under the section in view, and the one booking button in rose and plum. The first word opens a panel of
 * photograph cards. Fixed at the top; once the page moves its ground turns softly translucent.
 */
export async function Header({ site, cards }: { site: SiteInfo; cards: NavCard[] }) {
  const [first, ...rest] = site.nav;
  const pages = (await pageService.getLinks()).filter((p) => p.href !== "/privacy" && p.href !== "/getting-here"); // Getting here is in the main links
  return (
    <header className="nav">
      <span className="nav__progress" aria-hidden="true" />
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">
          Skip to content
        </a>
        <Link className="nav__logo" href="/">
          <span className="nav__mark">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/brand-mark.webp" alt="" width={40} height={40} />
          </span>
          <span className="nav__name">{site.name}</span>
        </Link>
        <nav className="nav__links" aria-label="Main">
          <div className="nav__item">
            <a className="nav__link" href={first.href}>
              {first.label} <Chev />
            </a>
            <div className="nav__menu">
              <div className="wrap grid">
                {cards.map((c) => (
                  <a key={c.title} className="menu-card span-4" href={c.href}>
                    <div className="panel">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img className="frame__img" src={c.image.src} alt={c.image.alt} loading="lazy" />
                    </div>
                    <span className="t-card">{c.title}</span>
                    <span className="t-small muted">{c.line}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
          {rest.map((n) => (
            <div key={n.href} className="nav__item">
              <a className="nav__link" href={n.href}>
                {n.label}
              </a>
            </div>
          ))}
          <div className="nav__item">
            <Link className="nav__link" href="/about">
              About <Chev />
            </Link>
            <div className="nav__menu">
              <ul className="wrap nav__pages">
                {pages.map((p) => (
                  <li key={p.href}>
                    <a href={p.href}>{p.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </nav>
        <div className="nav__actions">
          <a className="btn btn--primary" href={site.mainAction.href}>
            {site.mainAction.label}
          </a>
        </div>
        <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
          <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
            <path d="M3 6h14M3 10h14M7 14h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
        <NavState />
      </div>
    </header>
  );
}
