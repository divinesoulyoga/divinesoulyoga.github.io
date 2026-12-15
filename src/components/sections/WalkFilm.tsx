"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

const FPS = 24;
const FRAMES = 480;
const WALK = 0.86; // share of the runway the walk takes; the rest holds at the door while the arrival settles in

/** Place names along the walk, in frames of the film (the same stops the Blender walk was built around). */
const STOPS: { from: number; to: number; name: string; note: string }[] = [
  { from: 30, to: 117, name: "Hollandsche Rading station", note: "Leave the platform towards the motorway" },
  { from: 122, to: 163, name: "A27 motorway", note: "Walk under the two bridges" },
  { from: 166, to: 197, name: "Vuursche Dreef", note: "Passing Spoorlaan" },
  { from: 198, to: 216, name: "Vuursche Dreef", note: "Passing Oosterspoorlaan" },
  { from: 220, to: 280, name: "Vuursche Dreef", note: "Passing Dennenlaan, into the forest" },
  { from: 289, to: 342, name: "The driveway", note: "Through the trees" },
  { from: 377, to: 446, name: "Divine Soul Yoga", note: "Vuursche Dreef 48" },
];
/** The story lines between the place names: big, quiet, one at a time, each word rising in after the last. */
const LINES: { from: number; to: number; text: string }[] = [
  { from: 48, to: 106, text: "Leave the rush on the platform." },
  { from: 126, to: 164, text: "Under the bridges, the noise falls away." },
  { from: 172, to: 216, text: "Then the trees take over." },
  { from: 242, to: 288, text: "Slow your steps. Breathe." },
  { from: 298, to: 340, text: "Seven minutes, and a world away." },
  { from: 346, to: 378, text: "A thatched farmhouse, waiting." },
  { from: 448, to: 479, text: "The door is open." },
];
const RAIL = ["Station", "Under the A27", "Vuursche Dreef", "The driveway", "The door"];
const RAIL_AT = [0, 122, 166, 289, 377];

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

type Props = {
  label: string;
  distance: string;
  minutes: number;
  address: string;
  mapsUrl: string;
};

/**
 * WalkFilm: the walk from Hollandsche Rading station to the front door, rendered in Blender, full screen and
 * scrubbed by the scroll. The place names rise in and out as the camera passes them; a rail shows how far along the
 * walk is. Phones in portrait get a portrait cut of the film. Under reduced motion (or without the script) nothing
 * scrubs: the door frame with the arrival words already in place.
 */
export function WalkFilm({ label, distance, minutes, address, mapsUrl }: Props) {
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string | null>(null);

  useEffect(() => {
    const el = root.current;
    const v = video.current;
    if (!el || !v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setSrc(window.matchMedia("(max-aspect-ratio: 4/5)").matches ? "/video/walk-portrait.mp4" : "/video/walk.mp4");
    el.classList.add("walk--live");

    const caps = Array.from(el.querySelectorAll<HTMLElement>(".walk__cap"));
    const lines = Array.from(el.querySelectorAll<HTMLElement>(".walk__line"));
    const dots = Array.from(el.querySelectorAll<HTMLElement>(".walk__rail li"));
    let target = 0;
    let shown = 0;
    let raf = 0;

    const read = () => {
      const run = Math.max(1, el.offsetHeight - window.innerHeight);
      target = clamp(-el.getBoundingClientRect().top / run);
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const frame = () => {
      raf = 0;
      shown += (target - shown) * 0.12;
      if (Math.abs(target - shown) < 0.0005) shown = target;
      const walk = clamp(shown / WALK);
      const f = walk * (FRAMES - 1);
      // one seek at a time: a new one waits until the last frame has landed, so the film never stutters
      const want = Math.min(f / FPS, FRAMES / FPS - 0.05);
      const behind = Math.abs(v.currentTime - want) > 0.02;
      if (v.readyState >= 1 && behind && !v.seeking) v.currentTime = want;

      el.style.setProperty("--w", walk.toFixed(4));
      const end = clamp(((shown - WALK) / (1 - WALK)) * 1.6);
      el.style.setProperty("--end", end.toFixed(4));
      el.toggleAttribute("data-arrived", end > 0.02); // the buttons can only be reached once they show
      caps.forEach((c, i) => {
        const s = STOPS[i];
        const k = clamp(Math.min((f - s.from) / 12, (s.to - f) / 12));
        c.style.setProperty("--k", k.toFixed(3));
      });
      lines.forEach((l, i) => {
        const s = LINES[i];
        // the last line holds to the end of the walk instead of leaving
        const out = i === LINES.length - 1 ? 1 : (s.to - f) / 14;
        l.style.setProperty("--k", clamp(Math.min((f - s.from) / 14, out)).toFixed(3));
      });
      let at = 0;
      RAIL_AT.forEach((a, i) => (f >= a ? (at = i) : null));
      dots.forEach((d, i) => d.toggleAttribute("data-on", i <= at));
      if (shown !== target || behind) raf = requestAnimationFrame(frame);
    };

    // iOS paints a scrubbed video only after it has played once
    const unlock = () => v.play().then(() => v.pause()).catch(() => {});
    window.addEventListener("touchstart", unlock, { once: true, passive: true });
    window.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read);
    v.addEventListener("loadedmetadata", read);
    read();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", read);
      window.removeEventListener("resize", read);
      window.removeEventListener("touchstart", unlock);
      v.removeEventListener("loadedmetadata", read);
    };
  }, []);

  return (
    <section ref={root} className="walk" aria-labelledby="walk-h">
      <div className="walk__stage">
        <video
          ref={video}
          className="walk__video"
          src={src ?? undefined}
          poster="/images/walk-start.jpg"
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="walk__still" src="/images/walk-door.jpg" alt="The open front door of number 48, Vuursche Dreef" />
        <div className="walk__shade" aria-hidden="true" />

        <div className="walk__open">
          <h1 id="walk-h" className="walk__title">
            The walk from the station
          </h1>
          <p className="walk__lead">
            {distance}, about {minutes} minutes on foot. Scroll to walk it.
          </p>
        </div>

        <ol className="walk__caps" aria-label={label}>
          {STOPS.map((s, i) => (
            <li key={i} className="walk__cap" style={{ "--k": 0 } as CSSProperties}>
              <span className="walk__cap-name">{s.name}</span>
              <span className="walk__cap-note">{s.note}</span>
            </li>
          ))}
        </ol>

        <div className="walk__lines" aria-hidden="true">
          {LINES.map((l) => (
            <p key={l.text} className="walk__line" style={{ "--k": 0 } as CSSProperties}>
              {l.text.split(" ").map((w, i) => (
                <span key={i} style={{ "--i": i } as CSSProperties}>
                  {w}{" "}
                </span>
              ))}
            </p>
          ))}
        </div>

        <ol className="walk__rail" aria-hidden="true">
          {RAIL.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ol>
        <div className="walk__bar" aria-hidden="true" />

        <div className="walk__end">
          <p className="walk__end-title">You have arrived</p>
          <p className="walk__end-addr">{address}</p>
          <div className="walk__actions">
            <a className="walk__btn" href="/retreats">
              See retreat dates
            </a>
            <a className="walk__link" href={mapsUrl}>
              Open the map
            </a>
          </div>
          <p className="walk__credit">
            Film made in Blender from open map data: © OpenStreetMap contributors, 3DBAG (TU Delft), AHN, © Beeldmateriaal
            Nederland.
          </p>
        </div>
      </div>
    </section>
  );
}
