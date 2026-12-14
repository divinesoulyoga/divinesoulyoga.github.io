"use client";

import { useEffect, useRef } from "react";

const FILM_SECONDS = 45;

/** Lines over the film, timed in seconds of the hero tour (Buddha, Earth, Himalayas, forest, farmhouse, hall). */
const BEATS: { from: number; to: number; lines: string[]; place: "left" | "right" | "centre" }[] = [
  { from: 5.8, to: 8.8, lines: ["Leave the noise", "above the clouds."], place: "centre" },
  { from: 9.0, to: 13.4, lines: ["From the Himalayas", "to a Dutch forest."], place: "left" },
  { from: 13.8, to: 18.4, lines: ["A thatched farmhouse", "in Hollandsche Rading."], place: "right" },
  { from: 18.8, to: 21.8, lines: ["Phones stay", "in the basket."], place: "left" },
  { from: 22.2, to: 27.0, lines: ["Yoga and pranayama,", "every day."], place: "right" },
  { from: 27.2, to: 30.4, lines: ["Vipassana:", "sitting in silence."], place: "left" },
  { from: 30.8, to: 34.2, lines: ["Good company", "around one table."], place: "right" },
  { from: 34.6, to: 39.4, lines: ["Quiet walks", "under the pines."], place: "left" },
  // the last line never leaves: it holds whole at the end of the film and scrolls away with it
  { from: 40.4, to: FILM_SECONDS + 10, lines: ["Come home", "to divine peace."], place: "centre" },
];
const TITLE_OUT = { from: 3, to: 5.6 }; // seconds of film over which the opening title leaves
const FADE = 1.1; // seconds of film for a line to rise in or out
const STAGGER = 0.35; // the second line follows the first by this share of FADE

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t: number) => 1 - Math.pow(1 - t, 3);

type Props = {
  greeting: string;
  title: string;
  primaryHref: string;
  primaryLabel: string;
  secondaryHref: string;
  secondaryLabel: string;
};

/**
 * The client's scroll film: scrolling down plays the film forward, scrolling up plays it back.
 * Native scroll only (a passive read, written once a frame); the stage sticks inside its own section.
 * The opening: the Buddha in space, with the greeting, the h1 and the actions at the foot; they lift away as the
 * camera leaves space.
 */
export function HeroFilm({ greeting, title, primaryHref, primaryLabel, secondaryHref, secondaryLabel }: Props) {
  const section = useRef<HTMLElement>(null);
  const sky = useRef<HTMLCanvasElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  // the opening only: where the cursor moves through the dark around the Buddha, small stars and a faint nebula
  // glow are left behind and drift away. Never on the Buddha himself (his pixels in the first frame are skipped),
  // gone as soon as the page scrolls, and off on touch screens and under reduced motion.
  useEffect(() => {
    const root = section.current;
    const c = sky.current;
    if (!root || !c) return;
    if (!window.matchMedia("(pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;

    // a small map of where the Buddha is, from the first frame, laid out the way the film is cropped (cover)
    const MW = 160;
    const MH = 90;
    let mask: Uint8Array | null = null;
    const still = new Image();
    still.src = "/images/hero-poster.jpg";
    const buildMask = () => {
      if (!still.naturalWidth) return;
      const w = c.clientWidth;
      const h = c.clientHeight;
      const m = document.createElement("canvas");
      m.width = MW;
      m.height = MH;
      const mc = m.getContext("2d", { willReadFrequently: true });
      if (!mc || !w || !h) return;
      const scale = Math.max(w / still.naturalWidth, h / still.naturalHeight);
      const sw = w / scale;
      const sh = h / scale;
      mc.drawImage(still, (still.naturalWidth - sw) / 2, (still.naturalHeight - sh) / 2, sw, sh, 0, 0, MW, MH);
      const d = mc.getImageData(0, 0, MW, MH).data;
      const out = new Uint8Array(MW * MH);
      for (let i = 0; i < out.length; i++) {
        const r = d[i * 4];
        const b = d[i * 4 + 2];
        out[i] = r > 26 && r - b > 6 ? 1 : 0; // warm and lit: the statue
      }
      // grow the shape a little, so no star lands on his edge
      const grown = new Uint8Array(out);
      for (let y = 0; y < MH; y++)
        for (let x = 0; x < MW; x++)
          if (out[y * MW + x])
            for (let dy = -3; dy <= 3; dy++)
              for (let dx = -3; dx <= 3; dx++) {
                const xx = x + dx;
                const yy = y + dy;
                if (xx >= 0 && yy >= 0 && xx < MW && yy < MH) grown[yy * MW + xx] = 1;
              }
      mask = grown;
    };
    const onBuddha = (x: number, y: number) => {
      if (!mask) return true;
      const mx = Math.floor((x / c.clientWidth) * MW);
      const my = Math.floor((y / c.clientHeight) * MH);
      return mask[Math.min(MH - 1, Math.max(0, my)) * MW + Math.min(MW - 1, Math.max(0, mx))] === 1;
    };

    type Star = { x: number; y: number; vx: number; vy: number; r: number; life: number; max: number; hue: string };
    const stars: Star[] = [];
    const HUES = ["255 248 236", "255 226 170", "246 206 190", "233 201 138"];
    let raf = 0;
    let last = { x: -1, y: -1 };

    const size = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      c.width = c.clientWidth * dpr;
      c.height = c.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildMask();
    };
    const opening = () => root.getBoundingClientRect().top > -40;

    const tick = () => {
      raf = 0;
      ctx.clearRect(0, 0, c.clientWidth, c.clientHeight);
      ctx.globalCompositeOperation = "lighter";
      for (let i = stars.length - 1; i >= 0; i--) {
        const s = stars[i];
        s.life += 1;
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.985;
        s.vy *= 0.985;
        const t = s.life / s.max;
        if (t >= 1 || onBuddha(s.x, s.y)) {
          stars.splice(i, 1);
          continue;
        }
        const a = Math.sin(Math.PI * t);
        const glow = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 6);
        glow.addColorStop(0, `rgb(${s.hue} / ${0.22 * a})`);
        glow.addColorStop(1, `rgb(${s.hue} / 0)`);
        ctx.fillStyle = glow;
        ctx.fillRect(s.x - s.r * 6, s.y - s.r * 6, s.r * 12, s.r * 12);
        ctx.fillStyle = `rgb(255 250 240 / ${0.95 * a})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";
      if (stars.length) raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (!opening()) return;
      const rect = c.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const dist = last.x < 0 ? 0 : Math.hypot(x - last.x, y - last.y);
      last = { x, y };
      const n = Math.min(6, 1 + Math.floor(dist / 14));
      for (let k = 0; k < n; k++) {
        const px = x + (Math.random() - 0.5) * 26;
        const py = y + (Math.random() - 0.5) * 26;
        if (onBuddha(px, py) || stars.length > 260) continue;
        const ang = Math.random() * Math.PI * 2;
        const sp = 0.15 + Math.random() * 0.6;
        stars.push({
          x: px,
          y: py,
          vx: Math.cos(ang) * sp,
          vy: Math.sin(ang) * sp - 0.12,
          r: 0.6 + Math.random() * 1.6,
          life: 0,
          max: 70 + Math.random() * 90,
          hue: HUES[Math.floor(Math.random() * HUES.length)],
        });
      }
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onScroll = () => {
      c.style.opacity = opening() ? "1" : "0";
    };

    still.addEventListener("load", size);
    size();
    root.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", size);
    return () => {
      cancelAnimationFrame(raf);
      still.removeEventListener("load", size);
      root.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", size);
    };
  }, []);

  useEffect(() => {
    const root = section.current;
    const v = video.current;
    if (!root || !v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const beats = [...root.querySelectorAll<HTMLElement>("[data-beat]")].map((el) => ({
      el,
      lines: [...el.querySelectorAll<HTMLElement>(".film__line > span")],
    }));
    const opening = root.querySelector<HTMLElement>(".film__opening");
    const hint = root.querySelector<HTMLElement>(".film__hint");
    let target = 0;
    let shown = 0;
    let raf = 0;
    // the moment of the film actually on screen: the words follow this, not the scroll, so a line never lands over
    // a scene the film has not reached yet (a seek can lag behind a fast scroll)
    let onScreen = 0;
    let frameHandle = 0;
    const rvfc = typeof v.requestVideoFrameCallback === "function";
    const onPresented = (_: number, meta: VideoFrameCallbackMetadata) => {
      onScreen = meta.mediaTime;
      if (!raf) raf = requestAnimationFrame(frame);
      frameHandle = v.requestVideoFrameCallback(onPresented);
    };
    const onSeeked = () => {
      onScreen = v.currentTime;
      if (!raf) raf = requestAnimationFrame(frame);
    };

    const read = () => {
      const r = root.getBoundingClientRect();
      const run = root.offsetHeight - window.innerHeight;
      target = clamp(-r.top / run) * FILM_SECONDS;
      if (!raf) raf = requestAnimationFrame(frame);
    };

    const frame = () => {
      raf = 0;
      shown += (target - shown) * 0.1; // a soft follow: the film glides after the scroll
      if (Math.abs(target - shown) < 0.005) shown = target;
      // one seek at a time: a new one waits until the last frame has landed, so the film never stutters
      const want = Math.min(shown, FILM_SECONDS - 0.05);
      const behind = Math.abs(v.currentTime - want) > 0.02;
      if (v.readyState >= 1 && behind && !v.seeking) v.currentTime = want;
      // before the film can show frames, the words follow the scroll
      const now = v.readyState >= 2 ? onScreen : shown;

      // the opening title lifts away as the camera leaves space
      const out = ease(clamp((now - TITLE_OUT.from) / (TITLE_OUT.to - TITLE_OUT.from)));
      if (opening) {
        opening.style.opacity = String(1 - out);
        opening.style.transform = `translateY(${-60 * out}px)`;
        opening.style.visibility = out >= 1 ? "hidden" : "visible";
      }
      if (hint) hint.style.opacity = String(1 - clamp(now / 1.5));
      // the last seconds of the film dissolve into the parchment of the strip below
      root.style.setProperty("--end", clamp((shown - (FILM_SECONDS - 3)) / 3).toFixed(3));

      // each line rises out of its mask on the way in and leaves upward on the way out
      beats.forEach(({ el, lines }, i) => {
        const b = BEATS[i];
        let any = false;
        lines.forEach((line, k) => {
          const lag = k * STAGGER * FADE;
          const inT = ease(clamp((now - b.from - lag) / FADE));
          const outT = ease(clamp((now - (b.to - FADE) + lag) / FADE));
          const y = outT > 0 ? -105 * outT : 105 * (1 - inT);
          line.style.transform = `translateY(${y}%)`;
          if (inT > 0 && outT < 1) any = true;
        });
        el.style.visibility = any ? "visible" : "hidden";
      });
      if (shown !== target || behind) raf = requestAnimationFrame(frame);
    };

    // iOS paints a scrubbed video only after it has played once.
    const unlock = () => v.play().then(() => v.pause()).catch(() => {});
    window.addEventListener("touchstart", unlock, { once: true, passive: true });
    window.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read);
    v.addEventListener("seeked", onSeeked);
    if (rvfc) frameHandle = v.requestVideoFrameCallback(onPresented);
    read();

    return () => {
      cancelAnimationFrame(raf);
      if (rvfc) v.cancelVideoFrameCallback(frameHandle);
      v.removeEventListener("seeked", onSeeked);
      window.removeEventListener("scroll", read);
      window.removeEventListener("resize", read);
      window.removeEventListener("touchstart", unlock);
    };
  }, []);

  return (
    <section ref={section} className="hero film" data-enter aria-labelledby="hero-h">
      <div className="film__stage">
        <video
          ref={video}
          className="film__video"
          src="/video/hero.mp4"
          poster="/images/hero-poster.jpg"
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
        />
        <div className="film__shade" />
        <canvas ref={sky} className="film__sky" aria-hidden="true" />

        <div className="wrap film__opening">
          <p className="film__greeting">{greeting}</p>
          <h1 id="hero-h">{title}</h1>
          <div className="film__actions">
            <a className="btn btn--primary" href={primaryHref}>
              {primaryLabel}
            </a>
            <a className="film__secondary" href={secondaryHref}>
              {secondaryLabel}
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        {BEATS.map((b) => (
          <p
            key={b.from}
            data-beat=""
            aria-hidden="true"
            className={`film__beat film__beat--${b.place}`}
          >
            {b.lines.map((l) => (
              <span key={l} className="film__line">
                <span>{l}</span>
              </span>
            ))}
          </p>
        ))}

        <p className="film__hint" aria-hidden="true">
          <span className="film__hint-line" />
          Scroll
        </p>
      </div>
    </section>
  );
}
