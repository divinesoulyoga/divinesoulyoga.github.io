import Link from "next/link";
import Image from "next/image";
import type { CSSProperties } from "react";
import { Ornament } from "@/components/motion/Ornament";
import type { UpcomingRetreat } from "@/services/retreat.service";

/** How many dates the reel shows; the rest are one link away. */
const SHOWN = 6;
/** Where each card flies in from as the section arrives (offset, turn), before it joins the ring. */
const FLIGHT = [
  { x: "-46vw", y: "30vh", r: "-24deg" },
  { x: "-10vw", y: "70vh", r: "18deg" },
  { x: "44vw", y: "52vh", r: "-20deg" },
  { x: "52vw", y: "-34vh", r: "26deg" },
  { x: "6vw", y: "-62vh", r: "-16deg" },
  { x: "-50vw", y: "-28vh", r: "22deg" },
];

const Arrow = ({ back = false }: { back?: boolean }) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" style={back ? { transform: "scaleX(-1)" } : undefined}>
    <path d="M2 8h11M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Calendar = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
    <path d="M3.5 10h17M8 3v4M16 3v4M8 13.5h.01M12 13.5h.01M16 13.5h.01M8 17h.01M12 17h.01" strokeLinecap="round" />
  </svg>
);

/** The bindu: a point of focus inside a circle, the mark of a sitting practice. */
const Bindu = () => (
  <svg className="rt-bindu" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="2.6" fill="currentColor" stroke="none" />
  </svg>
);

/**
 * Retreats: "days of deep stillness". As the section comes up the screen the date cards fly in from all sides and
 * gather in a small turning ring round a soft light (--e, the arrival); the section then holds while the ring
 * opens and the cards glide out into their row (--q, the lead-in, data-preroll), and only then does the scroll
 * move the row sideways (--p). The row can also be dragged or stepped with the arrows; the card in the middle
 * turns plum. Phones get a swipeable rail.
 */
export function Retreats({ upcoming }: { upcoming: UpcomingRetreat[] }) {
  const shown = upcoming.slice(0, SHOWN);
  return (
    <section className="sm sm-rt" id="retreats" aria-labelledby="retreats-h" data-scroll="h" data-preroll="120">
      <div className="sm-ret__stage">
        <span className="rt-glow" aria-hidden="true" />
        <Ornament kind="chakra" className="rt-orn" />

        <div className="wrap rt-head">
          <h2 id="retreats-h" className="rt-title" data-reveal="">
            Days of Deep <em>Stillness</em>
          </h2>
          <span className="rt-head__rule" aria-hidden="true" />
          <p className="rt-head__lead" data-reveal="">
            Every retreat includes the nights and daily practice. Breakfast is included in 3 Days of Bliss; lunch and dinner are not.
          </p>
        </div>

        <div className="sm-ret__viewport rt-viewport" data-drag="">
          <ol className="sm-ret__track rt-track" data-track="">
            {shown.map((r, i) => (
              <li
                key={r.key}
                className="rt-card"
                style={{ "--k": i, "--fx": FLIGHT[i % 6].x, "--fy": FLIGHT[i % 6].y, "--fr": FLIGHT[i % 6].r } as CSSProperties}
              >
                <a className="rt-card__link" href={r.bookingUrl} draggable={false} aria-label={`Book ${r.programme}, ${r.dateLabel}, ${r.priceLabel}`}>
                  <span className="rt-card__media">
                    <Image src={r.photo.src} alt={r.photo.alt} fill draggable={false} sizes="(min-width: 900px) 260px, 80vw" />
                  </span>
                  <span className="rt-card__info">
                    <span className="rt-card__len">
                      <Calendar />
                      {r.days} days, {r.nights} nights
                    </span>
                    <span className="rt-card__date">{r.dateLabel}</span>
                    <span className="rt-card__rule" aria-hidden="true" />
                    <span className="rt-card__meaning">
                      <Bindu />
                      {r.meaning}
                    </span>
                  </span>
                  <span className="rt-card__price">{r.priceLabel}</span>
                  <span className="rt-card__book">
                    Book now <Arrow />
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </div>

        <div className="wrap rt-controls">
          <button type="button" className="rt-arrow" data-reel="prev" aria-label="Earlier dates">
            <Arrow back />
          </button>
          <span className="rt-progress" aria-hidden="true">
            <span className="rt-progress__thumb" />
          </span>
          <button type="button" className="rt-arrow" data-reel="next" aria-label="Later dates">
            <Arrow />
          </button>
          <span className="rt-controls__rule" aria-hidden="true" />
          <p className="rt-count">
            <strong>{String(shown.length).padStart(2, "0")}</strong> of {upcoming.length} dates
          </p>
        </div>

        <div className="wrap rt-more">
          <Link className="rt-all" href="/retreats">
            See all retreat dates <Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}
