"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import CpJourney from "./CpJourney";
import { Caveat } from "next/font/google";
import "@hackernoon/pixel-icon-library/fonts/iconfont.css";
import { siCplusplus, siCss, siFigma, siGit, siGithub, siHtml5, siJavascript, siNextdotjs, siReact, siTailwindcss, siTypescript, siPython } from "simple-icons";

const script = Caveat({ subsets: ["latin"] });

// Edit these
const NAME = "dhruba";
const CITY = "lucknow";
const TIME_ZONE = "Asia/Kolkata";
// label, link, pixel icon class, colour shown on hover, handle
const LINKS = [
  ["email", "mailto:buildwithdhruba@gmail.com", "hn-google", "group-hover:text-[#ea4335]", "buildwithdhruba@gmail.com"],
  ["github", "https://github.com/carbonatee", "hn-github", "group-hover:text-(--fg)", "carbonatee"],
  ["x", "https://x.com/buildwithdhruba", "hn-x", "group-hover:text-(--fg)", "@buildwithdhruba"],
  ["linkedin", "https://linkedin.com/in/aryantri14", "hn-linkedin", "group-hover:text-[#3b9be8]", "aryantri14"],
];

// grey until hovered, then full colour with a small lift and tilt to the left
const iconMotion = "transition duration-300 ease-out";

const colors: Record<string, string> = {
  Y: "#f5b82e", O: "#c9822b", K: "#64748b", W: "#ffffff",
  R: "#f03350", B: "#6cc6ff", G: "#9aa3b2",
};

const icons = {
  trophy: [
    "..YYYYYYYY..", "YYYWYYYYOYYY", "Y.YWYYYYOY.Y", "Y.YWYYYYOY.Y",
    "YYYYYYYYOYYY", "...YYYYOO...", ".....YO.....", ".....YO.....",
    "...GGGGGG...", "..KKKKKKKK..", "..KKKKKKKK..", "............",
  ],
  clapper: [
    ".........KK.", "......KKWKK.", "...KKWKKK...", "KKWKKK......",
    "KKKKKKKKKKKK", "KWWKKWWKKWWK", "KKKKKKKKKKKK", "KBBBBBBBBBBK",
    "KBWWWWWWBBBK", "KBBBBBBBBBBK", "KBWWWWBBBBBK", "KKKKKKKKKKKK",
  ],
  rocket: [
    ".....RR.....", "....RRRR....", "....WWWW....", "...GWBBWG...",
    "...GWBBWG...", "...GWWWWG...", "...GWWWWG...", "..RGWWWWGR..",
    ".RRGGGGGGRR.", ".RR.YYYY.RR.", ".....OO.....", "............",
  ],
  blocks: [
    "............", "....Y..Y....", "...YYYYYY...", "...YYYYYY...",
    "...YYYYYY...", ".R..R..B..B.", "RRRRRRBBBBBB", "RRRRRRBBBBBB",
    "RRRRRRBBBBBB", "RRRRRRBBBBBB", "............", "............",
  ],
};

// Figma-style cursors: black shapes with a white outline, drawn as inline SVG
const cursor = (body: string, x: number, y: number, fallback: string) =>
  `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">${body}</svg>`,
  )}") ${x} ${y}, ${fallback}`;

const arrow = cursor(
  `<path d="M4 3l15.500 7.200-6.800 2-2.700 6.800z" fill="#000" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/>`,
  4, 3, "default",
);
const hand = cursor(
  `<path d="M8 12.500V4.500a1.600 1.600 0 013.200 0V10a1.500 1.500 0 013 .2 1.500 1.500 0 013 .4 1.500 1.500 0 012.900.5V15c0 4-2.500 7-6.500 7-3 0-4.500-1.200-6-3.500L4.300 14.200c-1-1.700 1.200-3.200 2.500-1.800z" fill="#fff" stroke="#000" stroke-width="1.3" stroke-linejoin="round"/>`,
  9, 3, "pointer",
);
const ibeam = cursor(
  `<path d="M8 4c2.500 0 4 .8 4 2.500C12 4.800 13.500 4 16 4M12 6.500v11M8 20c2.500 0 4-.8 4-2.500 0 1.700 1.500 2.500 4 2.500M10 12h4" fill="none" stroke="#fff" stroke-width="3.600" stroke-linecap="round"/><path d="M8 4c2.500 0 4 .8 4 2.500C12 4.800 13.500 4 16 4M12 6.500v11M8 20c2.500 0 4-.8 4-2.500 0 1.700 1.500 2.500 4 2.500M10 12h4" fill="none" stroke="#000" stroke-width="1.400" stroke-linecap="round"/>`,
  12, 12, "text",
);

const globalCss = `
  :root { --bg: #000000; --fg: #ededea; --muted: #a8a49c; --card: #141413; }
  :root[data-theme="light"] { --bg: #f4f4f2; --fg: #171716; --muted: #5c5954; --card: #ffffff; color-scheme: light; }
  /* slim scrollbar that follows the theme */
  :root { color-scheme: dark; }
  :root[data-theme="light"] { color-scheme: light; }
  ::-webkit-scrollbar { width: 10px; height: 10px; }
  ::-webkit-scrollbar-track { background: var(--bg); }
  ::-webkit-scrollbar-thumb {
    background: color-mix(in srgb, var(--fg) 22%, var(--bg));
    border: 3px solid var(--bg); border-radius: 999px;
  }
  ::-webkit-scrollbar-thumb:hover { background: color-mix(in srgb, var(--fg) 45%, var(--bg)); }
  @supports not selector(::-webkit-scrollbar) {
    html { scrollbar-width: thin; scrollbar-color: color-mix(in srgb, var(--fg) 25%, var(--bg)) var(--bg); }
  }
  ::view-transition-old(root), ::view-transition-new(root) { animation: none; mix-blend-mode: normal; }
  html, html * { cursor: ${arrow} !important; }
  html body :is(h1, h2, h3, p), html body :is(h1, h2, h3, p) * { cursor: ${ibeam} !important; }
  html body :is(a, button), html body :is(a, button) * { cursor: ${hand} !important; }
  html body h1 svg, html body h1 svg * { cursor: ${arrow} !important; }

  @keyframes rise {
    from { opacity: 0; filter: blur(14px); transform: translateY(24px); }
  }
  .rise { animation: rise 0.9s cubic-bezier(0.22, 1, 0.36, 1) backwards; }
  @media (prefers-reduced-motion: reduce) {
    .rise { animation: none; }
  }
`;

// delay (in ms) before an element animates in on first load
const delay = (ms: number) => ({ animationDelay: `${ms}ms` });

// keyboard-like pop made with the Web Audio API, so no sound file is needed
let audio: AudioContext | null = null;

function playPop() {
  if (!audio || audio.state !== "running") return;
  const now = audio.currentTime;
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(420 + Math.random() * 60, now);
  osc.frequency.exponentialRampToValueAtTime(90, now + 0.05);
  gain.gain.setValueAtTime(0.18, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
  osc.connect(gain).connect(audio.destination);
  osc.start(now);
  osc.stop(now + 0.07);
}

function Act({ icon, children }: { icon: keyof typeof icons; children: ReactNode }) {
  return (
    <span className="whitespace-nowrap">
      <svg onPointerEnter={playPop} viewBox="0 0 12 12" shapeRendering="crispEdges" aria-hidden="true"
        className={`mr-[0.18em] inline-block size-[0.8em] align-[-0.05em] grayscale hover:-translate-y-1 hover:-rotate-12 hover:grayscale-0 ${iconMotion}`}>
        {icons[icon].flatMap((row, y) =>
          [...row.matchAll(/([^.])\1*/g)].map((m) => (
            <path key={`${y}-${m.index}`} fill={colors[m[1]]}
              d={`M${m.index} ${y}h${m[0].length}v1h-${m[0].length}z`} />
          )),
        )}
      </svg>
      {children}
    </span>
  );
}

function Clock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const tick = () =>
      setTime(new Intl.DateTimeFormat("en-US", {
        hour: "numeric", minute: "2-digit", timeZone: TIME_ZONE,
      }).format(new Date()).toLowerCase().replace(" ", ""));
    tick();
    const id = setInterval(tick, 10_000);
    return () => clearInterval(id);
  }, []);
  return <span>{CITY}{time && `, ${time}`}</span>;
}

const MENU = [
  ["home", "#home"],
  ["work", "#work"],
  ["skills", "#stack"],
  ["cp", "#cp"],
];
const RADIUS = 96; // distance from the ball to each menu item
const EDGE_X = 150; // keeps the open menu inside the screen
const EDGE_Y = 125;
const SPEED = 45; // floating speed, pixels per second

// the D drifts around the screen; hover, tap or focus it to open the menu
function FloatingMenu() {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLElement>(null);
  const paused = useRef(false);

  useEffect(() => {
    paused.current = open;
  }, [open]);

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const clamp = (v: number, edge: number, size: number) =>
      Math.min(Math.max(v, edge), Math.max(edge, size - edge));
    const randomPoint = () => ({
      x: EDGE_X + Math.random() * Math.max(0, window.innerWidth - 2 * EDGE_X),
      y: EDGE_Y + Math.random() * Math.max(0, window.innerHeight - 2 * EDGE_Y),
    });

    const pos = { x: window.innerWidth / 2, y: EDGE_Y };
    const vel = { x: 0, y: 0 };
    let target = randomPoint();
    let last = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (paused.current || still) {
        vel.x = vel.y = 0; // start again gently after the menu closes
      } else {
        const dx = target.x - pos.x;
        const dy = target.y - pos.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 60) target = randomPoint();
        // turn slowly towards the target, which gives curved paths
        const turn = Math.min(1, dt * 0.8);
        vel.x += ((dx / (dist || 1)) * SPEED - vel.x) * turn;
        vel.y += ((dy / (dist || 1)) * SPEED - vel.y) * turn;
        pos.x += vel.x * dt;
        pos.y += vel.y * dt;
      }
      if (!paused.current) {
        pos.x = clamp(pos.x, EDGE_X, window.innerWidth);
        pos.y = clamp(pos.y, EDGE_Y, window.innerHeight);
      }
      if (root.current) root.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    const closeOnOutsideTap = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("pointerdown", closeOnOutsideTap);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointerdown", closeOnOutsideTap);
    };
  }, []);

  return (
    <nav ref={root} className="fixed left-0 top-0 z-50 size-0"
      style={{ transform: `translate3d(50vw, ${EDGE_Y}px, 0)` }}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      {/* blurred disc: keeps the links readable over text, and keeps the menu open on the way to a link */}
      <div aria-hidden="true"
        className={`absolute -left-35 -top-35 size-70 rounded-full bg-(--card)/85 backdrop-blur-md transition duration-300 ${
          open ? "opacity-100" : "pointer-events-none invisible opacity-0"
        }`} />
      {/* faint ring */}
      <div aria-hidden="true" style={{ width: RADIUS * 2, height: RADIUS * 2, left: -RADIUS, top: -RADIUS }}
        className={`pointer-events-none absolute rounded-full border border-dashed border-(--fg)/15 transition duration-500 ${
          open ? "scale-100 opacity-100" : "scale-50 opacity-0"
        }`} />

      <button type="button" aria-label="show menu" aria-expanded={open} style={delay(900)}
        onPointerEnter={(e) => {
          if (e.pointerType !== "mouse") return;
          setOpen(true);
          playPop();
        }}
        onFocus={(e) => e.target.matches(":focus-visible") && setOpen(true)}
        onClick={(e) => {
          const touch = (e.nativeEvent as PointerEvent).pointerType === "touch";
          setOpen((was) => (touch ? !was : true));
        }}
        className="rise absolute -left-6 -top-6 size-12 overflow-hidden rounded-full">
        <Image src="/d.png" alt="" width={48} height={48} className="size-full object-cover" />
      </button>

      {MENU.map(([label, href], i) => {
        const angle = ((-90 + (360 / MENU.length) * i) * Math.PI) / 180;
        const x = open ? Math.cos(angle) * RADIUS : 0;
        const y = open ? Math.sin(angle) * RADIUS : 0;
        return (
          <span key={href}
            className={`absolute left-0 top-0 transition-all duration-500 ease-[cubic-bezier(0.34,1.4,0.64,1)] ${
              open ? "visible opacity-100 blur-none" : "invisible opacity-0 blur-md"
            }`}
            style={{
              transform: `translate(-50%, -50%) translate(${x}px, ${y}px) scale(${open ? 1 : 0.4})`,
              transitionDelay: open ? `${i * 45}ms` : "0ms",
            }}>
            <a href={href}
              onClick={(e) => {
                e.preventDefault();
                setOpen(false);
                const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
                if (href === "#home") window.scrollTo({ top: 0, behavior });
                else document.querySelector(href)?.scrollIntoView({ behavior });
              }}
              className="block whitespace-nowrap rounded-full! border border-(--fg)/10 bg-(--card) px-3 py-1 text-sm text-(--muted) hover:border-(--fg)/30 hover:text-(--fg) md:text-base">
              {label}
            </a>
          </span>
        );
      })}
    </nav>
  );
}

// the official logo shapes from simple-icons, redrawn on a small grid so they look pixelated
const GRID = 20;

function PixelLogo({ logo }: { logo: { title: string; path: string; hex: string } }) {
  const [pixels, setPixels] = useState("");
  useEffect(() => {
    const ctx = document.createElement("canvas").getContext("2d");
    if (!ctx) return;
    const shape = new Path2D(logo.path);
    const cell = 24 / GRID;
    let d = "";
    for (let y = 0; y < GRID; y++) {
      for (let x = 0; x < GRID; x++) {
        // fill a pixel when at least half of 9 sample points are inside the logo
        let hits = 0;
        for (let i = 0; i < 9; i++) {
          if (ctx.isPointInPath(shape, (x + ((i % 3) + 0.5) / 3) * cell, (y + (Math.floor(i / 3) + 0.5) / 3) * cell)) hits++;
        }
        if (hits >= 4) d += `M${x} ${y}h1v1h-1z`;
      }
    }
    setPixels(d);
  }, [logo]);

  return (
    <svg viewBox={`0 0 ${GRID} ${GRID}`} shapeRendering="crispEdges" role="img" aria-label={logo.title}
      onPointerEnter={playPop}
      className={`size-8 hover:-translate-y-1 hover:-rotate-12 ${iconMotion}`}>
      <title>{logo.title}</title>
      {/* black and near-black logos would disappear on the dark background */}
      <path d={pixels} style={{ fill: ["000000", "181717"].includes(logo.hex) ? "var(--fg)" : `#${logo.hex}` }} />
    </svg>
  );
}

// Work experience, newest first. Replace the placeholders with your details.
const JOBS = [
  {
    dates: "sep'21 - jan'22",
    role: "frontend dev",
    company: "crediometer",
    summary: "worked with the team members to build modern and sleek designs for the startup.",
    skills: ["ui/ux", "web dev", "communication"],
    stack: [siReact, siJavascript, siHtml5, siCss, siFigma],
  },
  {
    dates: "jun'24 - apr'25",
    role: "web dev",
    company: "oreon project",
    summary: "worked in developing websites as a part of the web development team in the startup.",
    skills: ["skill", "skill", "skill"],
    stack: [siNextdotjs, siFigma],
  },
];

// same blur-and-rise as the first load, played when scrolled into view
function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setShown(true);
        observer.disconnect();
      }
    }, { threshold: 0.2 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref}
      className={`transition-all duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:blur-none ${
        shown ? "translate-y-0 opacity-100 blur-none" : "translate-y-6 opacity-0 blur-md"
      } ${className}`}>
      {children}
    </div>
  );
}

function Experience() {
  return (
    <section id="work" aria-labelledby="work-title" className="scroll-mt-12 mx-auto max-w-5xl px-6 py-16">
      <Reveal>
        <h2 id="work-title" className="text-3xl font-medium tracking-[-0.04em] md:text-5xl">
          where i&apos;ve worked.
        </h2>
      </Reveal>
      <ol className="mt-12 md:mt-16">
        {JOBS.map((job) => (
          <li key={job.company}>
            <Reveal className="group grid gap-3 border-t border-(--fg)/10 py-10 md:grid-cols-[1fr_1.8fr] md:gap-0">
              {/* dates on top, logos pushed down to line up with the skill tags */}
              <div className="flex flex-col gap-4">
                <p className="text-base text-(--muted)">{job.dates}</p>
                <ul className="mt-auto flex h-8 items-center gap-3">
                  {job.stack.map((logo) => (
                    <li key={logo.title} className="flex grayscale hover:grayscale-0"><PixelLogo logo={logo} /></li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-medium md:text-2xl">
                  {job.role}{" "}
                  <span className="text-(--muted) transition duration-300 group-hover:text-[#f5b82e]">
                    @ {job.company}
                  </span>
                </h3>
                <p className="mt-3 text-base leading-relaxed text-(--muted) md:text-xl">{job.summary}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {job.skills.map((skill, i) => (
                    <li key={i} className="rounded-full border border-(--fg)/10 bg-(--card) px-3 py-1 text-sm text-(--muted)">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}

// Skills shown in the "what i build with" section. Edit to match what you use.
const SKILLS = [siHtml5, siCss, siJavascript, siTypescript, siReact, siNextdotjs,
  siTailwindcss, siCplusplus, siGit, siGithub, siFigma, siPython];

function Skills() {
  return (
    <section id="stack" aria-labelledby="stack-title" className="mx-auto max-w-5xl px-6 py-16">
      <Reveal className="grid gap-10 border-t border-(--fg)/10 pt-12 md:grid-cols-[1fr_1.8fr] md:gap-0">
        <h2 id="stack-title" className="text-2xl font-medium tracking-[-0.03em] md:text-3xl">
          <Act icon="blocks">what i build with</Act>
        </h2>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
          {SKILLS.map((logo) => (
            <li key={logo.title} className="group flex items-center gap-3">
              <span className="flex grayscale transition duration-300 group-hover:grayscale-0">
                <PixelLogo logo={logo} />
              </span>
              <span className="text-(--muted) group-hover:text-(--fg)">{logo.title.toLowerCase()}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

// soft blur at the top and bottom edges of the screen, stronger towards the edge
function EdgeBlur() {
  return (
    <>
      {(["top", "bottom"] as const).map((edge) => {
        const towards = edge === "top" ? "to bottom" : "to top";
        return (
          <div key={edge} aria-hidden="true"
            className={`pointer-events-none fixed inset-x-0 z-40 h-20 md:h-28 ${edge === "top" ? "top-0" : "bottom-0"}`}>
            {[[2, 100], [5, 70], [10, 45]].map(([blur, reach]) => {
              const mask = `linear-gradient(${towards}, black, transparent ${reach}%)`;
              return (
                <div key={blur} className="absolute inset-0"
                  style={{
                    backdropFilter: `blur(${blur}px)`, WebkitBackdropFilter: `blur(${blur}px)`,
                    maskImage: mask, WebkitMaskImage: mask,
                  }} />
              );
            })}
            <div className="absolute inset-0"
              style={{ background: `linear-gradient(${towards}, color-mix(in srgb, var(--bg) 75%, transparent), transparent)` }} />
          </div>
        );
      })}
    </>
  );
}

// pixel tiles in shades of red for the footer
const SHADES = ["#c81e36", "#d3243d", "#bd1b32", "#da2b43"];
const TILES = Array.from({ length: 48 }, (_, n) => ({
  x: (n % 8) * 32, y: Math.floor(n / 8) * 32, fill: SHADES[(n * 7 + Math.floor(n / 3)) % 4],
}));

// stepped, pixel-style curve along the top edge
const STEPS = 24;
const HILL = `polygon(${Array.from({ length: STEPS }, (_, i) => {
  const y = Math.round((1 - Math.sin((Math.PI * (i + 0.5)) / STEPS)) * 10) * 8;
  return `${(i / STEPS) * 100}% ${y}px, ${((i + 1) / STEPS) * 100}% ${y}px`;
}).join(", ")}, 100% 100%, 0 100%)`;

// grey until hovered, like the rest of the page
function Footer() {
  return (
    <footer className="relative z-45 -mt-20 overflow-hidden pb-16 pt-44 text-[#fff4e6] grayscale transition duration-700 hover:grayscale-0"
      style={{ clipPath: HILL }}>
      <svg aria-hidden="true" shapeRendering="crispEdges" className="absolute inset-0 -z-10 size-full">
        <pattern id="tiles" width="256" height="192" patternUnits="userSpaceOnUse">
          <rect width="256" height="192" fill="#8c1426" />
          {TILES.map((t) => (
            <rect key={`${t.x}-${t.y}`} x={t.x + 2} y={t.y + 2} width="28" height="28" fill={t.fill} />
          ))}
        </pattern>
        <rect width="100%" height="100%" fill="url(#tiles)" />
      </svg>

      <div className="mx-auto grid max-w-5xl items-end gap-12 px-6 md:grid-cols-[1.6fr_1fr]">
        <h2 className="text-4xl font-medium leading-[1.05] tracking-[-0.04em] md:text-6xl">
          open to internships,<br />frontend<br />or swe.
        </h2>
        <div>
          <p className={`${script.className} text-5xl`}>{NAME}</p>
          <a href={LINKS[0][1]} className="mt-6 inline-block break-all underline underline-offset-4">{LINKS[0][4]}</a>
          <ul className="mt-5 flex gap-5">
            {LINKS.map(([label, href, icon, , name]) => (
              <li key={label}>
                <a href={href} aria-label={`${label}: ${name}`} onPointerEnter={playPop}
                  className={`inline-block hover:-translate-y-1 hover:-rotate-12 ${iconMotion}`}>
                  <i aria-hidden="true" className={`hn ${icon} text-2xl`} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <button type="button" aria-label="back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}
        className="absolute bottom-5 right-5 grid size-11 place-items-center rounded-full bg-[#fff4e6] text-xl text-[#8c1426]">
        ↑
      </button>
    </footer>
  );
}

// the new theme spreads out in a circle from the button
function ThemeToggle() {
  const [light, setLight] = useState(false);
  const apply = (next: boolean) => {
    document.documentElement.dataset.theme = next ? "light" : "dark";
    setLight(next);
    try { localStorage.setItem("theme", next ? "light" : "dark"); } catch {}
  };

  // remember the last choice
  useEffect(() => {
    try { if (localStorage.getItem("theme") === "light") apply(true); } catch {}
  }, []);

  const toggle = (button: HTMLButtonElement) => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || still) return apply(!light);
    const box = button.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    void document.startViewTransition(() => apply(!light)).ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 1400, easing: "ease-in-out", pseudoElement: "::view-transition-new(root)" },
      );
    });
  };

  return (
    <button type="button" aria-label={`switch to ${light ? "dark" : "light"} mode`}
      onClick={(e) => { playPop(); toggle(e.currentTarget); }}
      className="fixed right-5 top-5 z-50 grid size-11 place-items-center rounded-full! border border-(--fg)/15 bg-(--card) text-xl">
      {light ? "☾" : "☀"}
    </button>
  );
}

export default function HomeHero() {
  const [handle, setHandle] = useState("");
  const [showHandle, setShowHandle] = useState(false);
  const reveal = (text: string) => {
    setHandle(text);
    setShowHandle(true);
  };

  // browsers only allow sound after the first click or key press
  useEffect(() => {
    const unlock = () => {
      audio ??= new AudioContext();
      void audio.resume();
    };
    window.addEventListener("pointerdown", unlock);
    window.addEventListener("keydown", unlock);
    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };
  }, []);

  return (
    <div className="min-h-screen bg-(--bg) text-(--fg) selection:bg-[#3f3d39] selection:text-[#ededea] [&_:is(a,button)]:outline-2 [&_:is(a,button)]:outline-offset-4 [&_:is(a,button)]:outline-transparent [&_:is(a,button)]:transition [&_a]:rounded-sm [&_a:focus-visible]:outline-[#6b6862] [&_button:focus-visible]:outline-[#6b6862]">
      <style dangerouslySetInnerHTML={{ __html: globalCss }} />
      <FloatingMenu />
      <ThemeToggle />
      <EdgeBlur />

      <div className="mx-auto max-w-6xl border-x border-(--fg)/15 md:w-[calc(100%-3rem)]">
      <section className="mx-auto max-w-5xl px-6 pt-52 md:pt-60">
        <h1 className="text-4xl font-medium leading-[1.1] tracking-[-0.04em] md:text-7xl lg:text-6xl">
          {["i", "build", "websites,", "since", "2018."].map((word, i) => (
            <span key={word}>
              <span className="rise inline-block" style={delay(i * 90)}>{word}</span>{" "}
            </span>
          ))}
          <br className="max-md:hidden" />
          <span className="rise inline-block" style={delay(500)}>i</span> <span className="rise inline-block" style={delay(560)}><Act icon="trophy">solve problems,</Act></span>{" "}
          <span className="rise inline-block" style={delay(650)}><Act icon="clapper">edit</Act></span>{" "}
          <span className="rise inline-block" style={delay(720)}>videos</span>{" "}<br/> <span className="rise inline-block" style={delay(800)}>and</span> <span className="rise inline-block" style={delay(860)}><Act icon="rocket">ship things.</Act></span>
        </h1>

        <div className="mt-20 grid gap-10 md:grid-cols-[1fr_1.8fr]">
          <div className="rise flex items-center gap-5 self-start" style={delay(1000)}>
            <Image src="/avatar.jpg" alt={NAME} width={54} height={54}
              className="size-13.5 rounded-2xl object-cover grayscale transition duration-300 ease-in-out hover:grayscale-0" />
            <div>
              <p className="text-xl font-medium">{NAME}</p>
              <p className="text-(--muted)"><Clock /></p>
            </div>
          </div>

          <div>
            <p style={delay(1150)} className="rise text-base leading-relaxed text-(--muted) md:text-xl">
              16, high schooler, web developer who also does competitive programming and video editing.
              currently i have{" "}
              <Link href="" className="text-(--fg) underline decoration-[#55524c] underline-offset-4">
                no real projects
              </Link>{" "}
              to showcase. but will soon build stuff in the upcoming year.
            </p>
            <ul style={delay(1300)} className="rise -ml-2.5 mt-8 flex flex-wrap items-center gap-3">
              {LINKS.map(([label, href, icon, colour, name]) => (
                <li key={label}>
                  <a href={href} aria-label={`${label}: ${name}`}
                    onPointerEnter={() => { reveal(name); playPop(); }}
                    onPointerLeave={() => setShowHandle(false)}
                    onFocus={() => reveal(name)}
                    onBlur={() => setShowHandle(false)}
                    className="group grid size-11 place-items-center">
                    <i aria-hidden="true"
                      className={`hn ${icon} ${colour} text-2xl text-(--muted) group-hover:-translate-y-1 group-hover:-rotate-12 ${iconMotion} inline-block`} />
                  </a>
                </li>
              ))}
              <li aria-hidden="true"
                className={`pointer-events-none text-base text-(--muted) transition duration-300 ease-out ${
                  showHandle ? "translate-x-0 opacity-100 blur-none" : "-translate-x-3 opacity-0 blur-sm"
                }`}>
                {handle}
              </li>
            </ul>
          </div>
        </div>

        <a href="#work"
          onClick={(e) => {
            e.preventDefault();
            const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            document.getElementById("work")?.scrollIntoView({ behavior: still ? "auto" : "smooth" });
          }}
          style={delay(1500)} className={`${script.className} rise mx-auto mt-16 block w-fit -rotate-3 pb-10 text-3xl text-(--fg)`}>
          start here ↴
        </a>
      </section>

      <Experience />
      <Skills />
      <CpJourney title={<><Act icon="trophy">the</Act> competitive programming journey.</>} />
      </div>
      <Footer />
    </div>
  );
}