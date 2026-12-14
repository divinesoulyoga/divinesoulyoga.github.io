import Link from "next/link";
import { Fragment, type CSSProperties } from "react";
import { VisitFilm } from "@/components/sections/VisitFilm";
import type { Hours, Location } from "@/types/domain";

const Icon = {
  pin: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
    </svg>
  ),
  calendar: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
      <path d="M3.5 10h17M8 3v4M16 3v4M8 13.5h.01M12 13.5h.01M16 13.5h.01M8 17h.01M12 17h.01" strokeLinecap="round" />
    </svg>
  ),
  car: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M5 16V11l2-5h10l2 5v5M3.5 16h17v3h-3v-1.5h-11V19h-3v-3Z" strokeLinejoin="round" />
      <path d="M7.5 13h.01M16.5 13h.01" strokeLinecap="round" strokeWidth="2.6" />
    </svg>
  ),
  meal: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M4 13h16a8 8 0 0 1-16 0ZM9 9c0-1.5 1-1.5 1-3M13 9c0-1.5 1-1.5 1-3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  lotus: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M12 5c2 2.3 2 6.5 0 9-2-2.5-2-6.7 0-9ZM12 14c-2.5 1.5-6 1.5-8.5-.5 1.5-3 4.5-4 7-3M12 14c2.5 1.5 6 1.5 8.5-.5-1.5-3-4.5-4-7-3M5 18h14" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  ),
  arrow: (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M2 8h11M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  nav: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M21 3 3 10.5l7.5 3 3 7.5L21 3Z" strokeLinejoin="round" />
    </svg>
  ),
  out: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

/**
 * Visit: a full-screen scroll film. The camera walks through the pines to the farmhouse as the page scrolls, and
 * the words (the address, the hours, what the house offers, the way there) rise in over the house.
 */
export function Visit({ location, hours, studio }: { location: Location; hours: Hours[]; studio: Location }) {
  return (
    <VisitFilm>
      <div className="wrap vfs__content">
        <div className="vf-text">
          <h2 id="visit-h" className="vf-title" style={{ "--k": 0 } as CSSProperties}>
            <span className="vf-title__l1">Visit the</span>
            <span className="vf-title__l2">
              <em>Divine Peace</em>
            </span>
          </h2>

          <p className="vf-lead" style={{ "--k": 1 } as CSSProperties}>
            A thatched farmhouse in the forest of Hollandsche Rading, where every retreat is held.
          </p>

          <div className="vf-info" style={{ "--k": 2 } as CSSProperties}>
            <div className="vf-addr">
              <span className="vf-ico vf-ico--pin">{Icon.pin}</span>
              <address>
                <a href={location.mapsUrl}>
                  {location.street}
                  <br />
                  {location.postcode} {location.town}
                </a>
              </address>
            </div>
            <div className="vf-hours">
              <p className="vf-hours__head">
                <span className="vf-hours__ico">{Icon.calendar}</span>
                Open for retreats
              </p>
              <dl className="hours" data-tz="Europe/Amsterdam">
                {hours.map((h) => (
                  <Fragment key={h.days}>
                    <dt data-days={h.dataDays}>{h.days}</dt>
                    <dd>{h.time}</dd>
                  </Fragment>
                ))}
              </dl>
            </div>
          </div>

          <ul className="vf-feats" style={{ "--k": 3 } as CSSProperties}>
            <li>
              <span className="vf-ico">{Icon.car}</span>
              <span>
                <strong>Parking</strong> included for guests
              </span>
            </li>
            <li>
              <span className="vf-ico">{Icon.meal}</span>
              <span>
                <strong>Breakfast</strong> included in 3 Days of Bliss
              </span>
            </li>
            <li>
              <span className="vf-ico">{Icon.lotus}</span>
              <span>
                <strong>Practice hall</strong> with a fireplace
              </span>
            </li>
          </ul>

          <div className="vf-actions" style={{ "--k": 4 } as CSSProperties}>
            <Link className="vf-btn" href="/getting-here">
              Get directions
              <span className="vf-btn__arrow">{Icon.arrow}</span>
            </Link>
            <a className="vf-studio" href={studio.mapsUrl} aria-label={`Classes at ${studio.street}, ${studio.town}, on the map`}>
              <span className="vf-studio__nav">{Icon.nav}</span>
              <span className="vf-studio__text">
                {studio.street}, {studio.town}
              </span>
              <span className="vf-studio__out">{Icon.out}</span>
            </a>
          </div>
        </div>

      </div>
    </VisitFilm>
  );
}
