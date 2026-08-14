"use client";

import { useRef } from "react";

type Vec3 = [number, number, number];

const BOOKS: {
  top: number;
  left: number;
  rotate: number;
  size: Vec3;
  color: string;
  title: string;
  floatDelay: string;
  floatDur: string;
  depth: number;
  z: number;
}[] = [
  {
    top: 30,
    left: 4,
    rotate: -14,
    size: [44, 66, 14],
    color: "#8b5cf6",
    title: "AURA",
    floatDelay: "0s",
    floatDur: "6.5s",
    depth: 40,
    z: 20,
  },
  {
    top: 52,
    left: 34,
    rotate: 9,
    size: [36, 56, 12],
    color: "#38bdf8",
    title: "SHELF",
    floatDelay: "0.8s",
    floatDur: "8s",
    depth: 90,
    z: 10,
  },
  {
    top: 10,
    left: 70,
    rotate: 12,
    size: [40, 60, 12],
    color: "#fb7185",
    title: "MOOD",
    floatDelay: "1.4s",
    floatDur: "7s",
    depth: 15,
    z: 5,
  },
];

const MOOD_CARDS = [
  { emoji: "\u{1F33F}", label: "Calm", top: 4, left: 46, depth: 70, delay: "0.3s", dur: "7s" },
  { emoji: "\u{26A1}", label: "Exciting", top: 54, left: 16, depth: 55, delay: "1s", dur: "8.5s" },
  { emoji: "\u{1F52E}", label: "Mysterious", top: 66, left: 62, depth: 85, delay: "1.7s", dur: "6s" },
];

const STARS = [
  { top: "6%", left: "26%", size: 3, delay: "0s" },
  { top: "20%", left: "88%", size: 4, delay: "0.6s" },
  { top: "48%", left: "92%", size: 3, delay: "1.1s" },
  { top: "78%", left: "24%", size: 4, delay: "0.3s" },
  { top: "62%", left: "78%", size: 3, delay: "0.9s" },
  { top: "12%", left: "56%", size: 2, delay: "1.4s" },
  { top: "88%", left: "56%", size: 2, delay: "0.2s" },
  { top: "40%", left: "6%", size: 3, delay: "1.8s" },
];

const DUST = [
  { top: "30%", left: "72%", size: 2, delay: "0.4s", dur: "7s", z: 60 },
  { top: "72%", left: "42%", size: 3, delay: "1.6s", dur: "9s", z: 30 },
  { top: "46%", left: "88%", size: 2, delay: "2.2s", dur: "8s", z: 50 },
  { top: "58%", left: "10%", size: 2, delay: "0.9s", dur: "6.5s", z: 80 },
];

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function HeroScene() {
  const layerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef(0);
  const targetRef = useRef({ rx: 0, ry: 0, tx: 0, ty: 0 });
  const currentRef = useRef({ rx: 0, ry: 0, tx: 0, ty: 0 });

  function tick() {
    const el = layerRef.current;
    if (!el) return;
    const t = targetRef.current;
    const c = currentRef.current;
    const k = 0.075;
    c.rx += (t.rx - c.rx) * k;
    c.ry += (t.ry - c.ry) * k;
    c.tx += (t.tx - c.tx) * k;
    c.ty += (t.ty - c.ty) * k;
    el.style.transform = `translate3d(${c.tx.toFixed(2)}px, ${c.ty.toFixed(2)}px, 0) rotateX(${c.rx.toFixed(2)}deg) rotateY(${c.ry.toFixed(2)}deg)`;
    const settled =
      Math.abs(t.rx - c.rx) < 0.005 &&
      Math.abs(t.ry - c.ry) < 0.005 &&
      Math.abs(t.tx - c.tx) < 0.01 &&
      Math.abs(t.ty - c.ty) < 0.01;
    rafRef.current = settled ? 0 : requestAnimationFrame(tick);
  }

  function setTarget(rx: number, ry: number, tx: number, ty: number) {
    const t = targetRef.current;
    t.rx = rx;
    t.ry = ry;
    t.tx = tx;
    t.ty = ty;
    if (!rafRef.current) rafRef.current = requestAnimationFrame(tick);
  }

  function onMove(e: React.MouseEvent) {
    const el = layerRef.current;
    if (!el) return;
    if (prefersReducedMotion()) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setTarget(y * -10, x * 13, x * 16, y * 12);
  }

  function onLeave() {
    const el = layerRef.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
      currentRef.current = { rx: 0, ry: 0, tx: 0, ty: 0 };
      targetRef.current = { rx: 0, ry: 0, tx: 0, ty: 0 };
      el.style.transform = "translate3d(0, 0, 0) rotateX(0deg) rotateY(0deg)";
      return;
    }
    setTarget(0, 0, 0, 0);
  }

  return (
    <div
      className="relative aspect-square h-64 w-64 sm:h-80 sm:w-80 lg:h-[26rem] lg:w-[26rem]"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      aria-hidden="true"
    >
      <div className="perspective-1100 absolute inset-0" style={{ perspectiveOrigin: "50% 42%" }}>
        <div
          ref={layerRef}
          className="preserve-3d absolute inset-0 will-change-transform"
          style={{ transform: "translate3d(0, 0, 0) rotateX(0deg) rotateY(0deg)" }}
        >
          {/* Emblem + halo + pulsing glow */}
          <div
            className="absolute left-1/2 top-1/2"
            style={{ transform: "translate(-50%, -50%) translateZ(-120px)" }}
          >
            <div className="animate-float">
              <div className="relative flex items-center justify-center">
                <div className="absolute h-44 w-44 rounded-full bg-accent/25 blur-2xl animate-glow sm:h-56 sm:w-56" />
                <div className="absolute h-36 w-36 rounded-full border border-accent/20 sm:h-48 sm:w-48 animate-spin-slow" />
                <div className="absolute h-28 w-28 rounded-full border border-dashed border-accent/30 sm:h-36 sm:w-36 animate-spin-slow-rev" />
                <div className="absolute h-14 w-14 rounded-full border border-accent/25 sm:h-20 sm:w-20 animate-spin-slow" style={{ animationDirection: "reverse" }} />
                <svg
                  className="h-24 w-24 text-accent/30 sm:h-28 sm:w-28 animate-glow"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3.6 9 12 5l8.4 4L12 13 3.6 9Z" />
                  <path d="M3.6 9v6L12 19l8.4-4V9" />
                  <path d="M12 5v14" opacity="0.5" />
                </svg>
              </div>
            </div>
          </div>

          {/* Floating books */}
          {BOOKS.map((b) => (
            <div
              key={b.title}
              className="absolute"
              style={{
                left: `${b.left}%`,
                top: `${b.top}%`,
                transform: `translateZ(${b.depth}px)`,
                zIndex: b.z,
              }}
            >
              <div
                className="animate-float"
                style={{ animationDelay: b.floatDelay, animationDuration: b.floatDur }}
              >
                <div style={{ transform: `rotate(${b.rotate}deg)` }}>
                  <div
                    className="book"
                    style={
                      {
                        "--book-w": `${b.size[0]}px`,
                        "--book-h": `${b.size[1]}px`,
                        "--book-t": `${b.size[2]}px`,
                        "--book-c": b.color,
                      } as React.CSSProperties
                    }
                  >
                    <div className="book-cover">
                      <span className="book-title">{b.title}</span>
                    </div>
                    <div className="book-back" />
                    <div className="book-spine" />
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Film reel */}
          <div
            className="absolute right-2 top-[48%]"
            style={{ transform: "translateZ(60px)" }}
          >
            <div className="animate-float-slow">
              <div className="reel animate-reel">
                <div className="reel-ring" />
                <div className="reel-sprockets" />
                <div className="reel-hub" />
              </div>
            </div>
          </div>

          {/* Mood cards */}
          {MOOD_CARDS.map((c) => (
            <div
              key={c.label}
              className="absolute"
              style={{
                left: `${c.left}%`,
                top: `${c.top}%`,
                transform: `translateZ(${c.depth}px)`,
              }}
            >
              <div
                className="animate-float-big"
                style={{ animationDelay: c.delay, animationDuration: c.dur }}
              >
                <div className="flex items-center gap-2 rounded-2xl border border-black/5 bg-white/70 px-3.5 py-2 shadow-lg shadow-accent/10 ring-1 ring-black/5 backdrop-blur-md transition-transform duration-300 hover:-translate-y-1 dark:border-white/10 dark:bg-white/[0.06]">
                  <span className="text-xl" aria-hidden="true">
                    {c.emoji}
                  </span>
                  <span className="text-sm font-semibold">{c.label}</span>
                </div>
              </div>
            </div>
          ))}

          {/* Twinkling stars */}
          {STARS.map((s, i) => (
            <span
              key={i}
              className="absolute rounded-full bg-accent/70 animate-twinkle"
              style={{
                top: s.top,
                left: s.left,
                width: s.size,
                height: s.size,
                animationDelay: s.delay,
                transform: `translateZ(${i % 2 === 0 ? 24 : 70}px)`,
              }}
            />
          ))}

          {/* Drifting dust */}
          {DUST.map((d, i) => (
            <div
              key={`dust-${i}`}
              className="absolute animate-drift"
              style={{
                top: d.top,
                left: d.left,
                width: d.size,
                height: d.size,
                animationDelay: d.delay,
                animationDuration: d.dur,
                transform: `translateZ(${d.z}px)`,
              }}
            >
              <span
                className="block h-full w-full rounded-full bg-accent/50 animate-twinkle"
                style={{ animationDelay: d.delay }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
