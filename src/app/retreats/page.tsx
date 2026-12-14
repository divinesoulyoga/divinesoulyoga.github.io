import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { KitScripts } from "@/components/kit/KitScripts";
import { ScrollMotion } from "@/components/motion/ScrollMotion";
import { Closing } from "@/components/sections/Closing";
import { Header } from "@/components/sections/Header";
import { retreatService, type UpcomingRetreat } from "@/services/retreat.service";
import { siteService } from "@/services/site.service";

export const metadata: Metadata = {
  title: "All retreat dates: YogVipassana and 3 Days of Bliss | Divine Soul Yoga",
  description:
    "Every upcoming retreat at the farmhouse in Hollandsche Rading: YogVipassana (4 days, from €299) and 3 Days of Bliss (3 days, from €249), with nights and daily practice included.",
};

type Group = { slug: string; first: UpcomingRetreat; dates: UpcomingRetreat[] };

/** The dates grouped under their programme, in the order the programmes first come up. */
function byProgramme(upcoming: UpcomingRetreat[]): Group[] {
  const map = new Map<string, Group>();
  for (const r of upcoming) {
    const g = map.get(r.programmeSlug);
    if (g) g.dates.push(r);
    else map.set(r.programmeSlug, { slug: r.programmeSlug, first: r, dates: [r] });
  }
  return [...map.values()];
}

const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <path d="M2 8h11M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Every upcoming retreat date, one block per programme: what it is, then each date with its own booking link. */
export default async function RetreatsPage() {
  const [site, navCards, upcoming, fromPrice, visit] = await Promise.all([
    siteService.getSiteInfo(),
    siteService.getNavCards(),
    retreatService.getUpcoming(60),
    retreatService.getLowestPrice(),
    siteService.getVisit(),
  ]);
  const groups = byProgramme(upcoming);

  return (
    <>
      <Header site={site} cards={navCards} />
      <main id="top" className="ra">
        <section className="sm ra-head" aria-labelledby="ra-h">
          <div className="wrap">
            <Link className="ra-back" href="/#retreats">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" style={{ transform: "scaleX(-1)" }}>
                <path d="M2 8h11M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Back to the home page
            </Link>
            <h1 id="ra-h" className="ra-title" data-reveal="">
              All retreat <em>dates</em>
            </h1>
            <p className="ra-lead" data-reveal="">
              {upcoming.length} upcoming retreats at the farmhouse in Hollandsche Rading. Every one includes the nights
              and daily practice. Breakfast is included in 3 Days of Bliss; lunch and dinner are not.
            </p>
            <nav className="ra-jump" aria-label="Programmes">
              {groups.map((g) => (
                <a key={g.slug} href={`#${g.slug}`}>
                  {g.first.programme}
                  <span>{g.dates.length} dates</span>
                </a>
              ))}
            </nav>
          </div>
        </section>

        {groups.map((g, gi) => {
          const p = g.first;
          return (
            <section key={g.slug} className={`sm ra-prog ra-prog--${gi % 2}`} id={g.slug} aria-labelledby={`ra-${g.slug}`}>
              <div className="wrap ra-prog__grid">
                <div className="ra-prog__about" data-reveal="">
                  <figure className="ra-prog__photo">
                    <Image src={p.photo.src} alt={p.photo.alt} fill sizes="(min-width: 900px) 40vw, 100vw" />
                    <span className="ra-prog__len">
                      {p.days} days, {p.nights} nights
                    </span>
                  </figure>
                  <p className="ra-prog__word" lang="pi">
                    {p.word}
                  </p>
                  <h2 id={`ra-${g.slug}`} className="ra-prog__name">
                    {p.programme}
                  </h2>
                  <p className="ra-prog__meaning">{p.meaning}</p>
                  <ul className="ra-prog__pillars" aria-label="What it rests on">
                    {p.pillars.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                  <p className="ra-prog__note">{p.note}</p>
                </div>

                <div className="ra-prog__dates">
                  <p className="ra-prog__label">
                    {g.dates.length} dates · {p.priceLabel}
                  </p>
                  <ol className="ra-list">
                    {g.dates.map((d) => (
                      <li key={d.key} data-reveal="">
                        <span className="ra-list__date">{d.dateLabel}</span>
                        <span className="ra-list__meta">
                          {d.days} days, {d.nights} nights · {d.priceLabel}
                        </span>
                        <a className="ra-list__book" href={d.bookingUrl} aria-label={`Book ${d.programme}, ${d.dateLabel}`}>
                          Book <Arrow />
                        </a>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </section>
          );
        })}
      </main>
      <Closing site={site} location={visit.location} hours={visit.hours} fromPrice={fromPrice} />
      <KitScripts />
      <ScrollMotion />
    </>
  );
}
