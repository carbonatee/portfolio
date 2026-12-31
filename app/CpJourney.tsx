"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Geist_Mono } from "next/font/google";

const mono = Geist_Mono({ subsets: ["latin"] });

// Fill in your dates, handles, ratings and profile links
const STARTED = "sep'20";
const JOURNEY = [
  { platform: "codeforces", date: "jan'27", handle: "carbonate", rating: 453, href: "", colour: "#808080" },
  { platform: "codechef", date: "jan'27", handle: "carbonate", rating: 1299, href: "", colour: "#808080" },
  { platform: "atcoder", date: "jan'27", handle: "carbonate", rating: 437, href: "", colour: "#804000" },
];
const LEG = 520; // vertical distance between two points, in pixels
const clamp = (v: number) => Math.min(Math.max(v, 0), 1);

export default function CpJourney({ title }: { title: ReactNode }) {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const world = useRef<HTMLDivElement>(null);
  const tip = useRef<SVGGElement>(null);
  const legs = useRef<(SVGPathElement | null)[]>([]);
  const [width, setWidth] = useState(0);
  const [reached, setReached] = useState(0);

  const narrow = width < 900;
  const points = [null, ...JOURNEY].map((_, i) => ({
    x: narrow ? (i % 2 ? 72 : 36) : width * (i === 0 ? 0.5 : i % 2 ? 0.34 : 0.66),
    y: i * LEG,
  }));
  const curves = points.slice(1).map((p, i) => {
    const from = points[i];
    return `M${from.x} ${from.y} C${from.x} ${from.y + LEG / 2} ${p.x} ${p.y - LEG / 2} ${p.x} ${p.y}`;
  });

  // only does work while you scroll, so it stays light
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const root = section.current;
      const view = stage.current;
      if (!root || !view) return;
      const rect = root.getBoundingClientRect();
      const screen = window.innerHeight;
      const full = document.documentElement.clientWidth;

      // widen from the framed column to the full screen
      const open = clamp(Math.min(1 - rect.top / screen, rect.bottom / screen));
      view.style.width = `${full}px`;
      view.style.marginLeft = `${-rect.left}px`;
      view.style.clipPath = `inset(0 ${(1 - open) * Math.max(0, rect.left)}px)`;
      setWidth(full);

      // each stretch of scrolling draws one curve, then pauses at the point
      const progress = clamp(-rect.top / (rect.height - screen)) * JOURNEY.length;
      let point = { x: 0, y: 0 };
      legs.current.forEach((path, i) => {
        if (!path) return;
        const t = clamp((progress - i) / 0.75);
        path.style.strokeDashoffset = `${1 - t}`;
        path.style.opacity = t ? "1" : "0";
        if (i === 0 || t > 0) point = path.getPointAtLength(t * path.getTotalLength());
      });
      tip.current?.setAttribute("transform", `translate(${point.x} ${point.y})`);
      if (world.current) world.current.style.transform = `translate3d(0, ${250 + (screen * 0.55 - 250) * clamp(progress * 1.5) + (screen * 0.45 - 210) * clamp(progress - JOURNEY.length + 1) - point.y}px, 0)`;
      setReached(Math.floor(progress + 0.3));
    };
    const request = () => {
      frame ||= requestAnimationFrame(update);
    };
    request();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, [width]);

  // where each card sits, next to its point
  const place = (i: number) => {
    const { x, y } = points[i];
    if (narrow) return { left: 108, top: y, width: width - 128 };
    return { left: i === 0 || i % 2 === 0 ? x + 48 : x - 328, top: y, width: 280 };
  };
  const card = (show: boolean) =>
    `absolute -translate-y-1/2 transition duration-500 ${show ? "opacity-100" : "pointer-events-none opacity-0"}`;

  return (
    <section id="cp" ref={section} aria-labelledby="cp-title" style={{ height: `${(JOURNEY.length + 1) * 100}vh` }}>
      <div ref={stage} className="sticky top-0 h-screen overflow-hidden">
        <div className="absolute inset-x-0 top-0 z-10 bg-linear-to-b from-(--bg) from-70% to-transparent pb-16 pt-20">
          <div className="mx-auto max-w-5xl px-6">
            <h2 id="cp-title" className="text-2xl font-medium tracking-[-0.04em] md:text-4xl">{title}</h2>
            <p className="mt-3 text-base text-(--muted) md:text-lg">
              the overall journey that i have been through yet. keep scrolling so that you could explore.
            </p>
          </div>
        </div>

        {width > 0 && (
          <div ref={world} className="absolute inset-x-0 top-0">
            <svg aria-hidden="true" width={width} height={1} fill="none" className="absolute left-0 top-0 overflow-visible">
              {curves.map((d, i) => (
                <g key={i}>
                  <path d={d} style={{ stroke: "var(--fg)" }} strokeOpacity="0.2" strokeWidth="2" strokeDasharray="3 9" />
                  <path ref={(el) => { legs.current[i] = el; }} d={d} pathLength={1} strokeDasharray="1"
                    stroke="#f5b82e" strokeWidth="3" strokeLinecap="round" />
                </g>
              ))}
              {points.map((p, i) => (
                <circle key={i} cx={p.x} cy={p.y} r="9" style={{ fill: "var(--bg)" }} strokeWidth="3"
                  stroke={reached >= i ? "#f5b82e" : "#55524c"} />
              ))}
              <g ref={tip}>
                <circle r="16" fill="#f5b82e" opacity="0.2" />
                <circle r="6" fill="#f5b82e" />
              </g>
            </svg>

            <div className={card(true)} style={place(0)}>
              <p className="text-sm text-(--muted)">{STARTED}</p>
              <p className="mt-1 text-2xl font-medium">where it started.</p>
              <p className={`${mono.className} mt-1 text-(--muted)`}>rating 0</p>
            </div>

            <ol>
              {JOURNEY.map((stop, i) => (
                <li key={stop.platform} className={card(reached > i)} style={place(i + 1)}>
                  <a href={stop.href || undefined} target="_blank" rel="noreferrer"
                    className="block rounded-2xl border border-(--fg)/10 bg-(--card) p-5">
                    <p className="text-sm text-(--muted)">{stop.date}</p>
                    <h3 className="mt-1 text-2xl font-medium">{stop.platform}</h3>
                    <p className="mt-1 text-5xl font-medium tabular-nums" style={{ color: stop.colour, fontFamily: mono.style.fontFamily }}>
                      {stop.rating}
                    </p>
                    <p className="mt-2 text-sm text-(--muted)">{stop.handle}{stop.href && " ↗"}</p>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </section>
  );
}