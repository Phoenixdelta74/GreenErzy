"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
  HERO_STORY_VIEWS,
  HERO_STORY_TOTAL_MS,
  LAPTOP_TEARDOWN_PARTS,
} from "@/data/heroStory";

export default function HeroStoryReel() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [progressPct, setProgressPct] = useState(0);
  const [hoveredPartId, setHoveredPartId] = useState<string | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const elapsedRef = useRef(0);
  const lastTsRef = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;

    let rafId = 0;
    const tick = (now: number) => {
      if (lastTsRef.current === null) lastTsRef.current = now;
      const dt = Math.min(100, now - lastTsRef.current);
      lastTsRef.current = now;

      const isPausedOnTeardown = isHovered && activeIdx === 1;
      if (!isPausedOnTeardown) {
        elapsedRef.current = (elapsedRef.current + dt) % HERO_STORY_TOTAL_MS;
      }

      let cursor = 0;
      let nextIdx = 0;
      let pct = 0;
      for (let i = 0; i < HERO_STORY_VIEWS.length; i++) {
        const dur = HERO_STORY_VIEWS[i].durationMs;
        if (elapsedRef.current >= cursor && elapsedRef.current < cursor + dur) {
          nextIdx = i;
          pct = Math.max(0, Math.min(100, ((elapsedRef.current - cursor) / dur) * 100));
          break;
        }
        cursor += dur;
      }

      setActiveIdx((prev) => (prev === nextIdx ? prev : nextIdx));
      setProgressPct(pct);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      lastTsRef.current = null;
    };
  }, [prefersReducedMotion, isHovered, activeIdx]);

  const jumpToView = (targetIdx: number) => {
    let startMs = 0;
    for (let i = 0; i < targetIdx; i++) {
      startMs += HERO_STORY_VIEWS[i].durationMs;
    }
    elapsedRef.current = startMs;
    setActiveIdx(targetIdx);
    setProgressPct(0);
    setHoveredPartId(null);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 2.5, ry: nx * 3.5 });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setHoveredPartId(null);
    setTilt({ rx: 0, ry: 0 });
  };

  const activeView = HERO_STORY_VIEWS[activeIdx];

  return (
    <div className="w-full space-y-3" style={{ perspective: "1200px" }}>
      <style jsx>{`
        .reel-glass-frame {
          background: linear-gradient(
            135deg,
            rgba(255, 255, 255, 0.13) 0%,
            rgba(255, 255, 255, 0.035) 55%,
            rgba(0, 229, 153, 0.06) 100%
          );
          backdrop-filter: blur(22px) saturate(165%);
          -webkit-backdrop-filter: blur(22px) saturate(165%);
          border: 1px solid rgba(255, 255, 255, 0.22);
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.34),
            inset 0 -1px 0 rgba(255, 255, 255, 0.06),
            0 24px 60px rgba(0, 0, 0, 0.55);
        }
        .reel-glass-chip {
          background: rgba(10, 18, 22, 0.46);
          backdrop-filter: blur(14px) saturate(160%);
          -webkit-backdrop-filter: blur(14px) saturate(160%);
          border: 1px solid rgba(255, 255, 255, 0.22);
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.28);
        }
        @keyframes reelScanSweep {
          0% {
            left: 24%;
            opacity: 0;
          }
          15% {
            opacity: 1;
          }
          85% {
            opacity: 1;
          }
          100% {
            left: 90%;
            opacity: 0;
          }
        }
        @keyframes reelDrawLine {
          from {
            stroke-dashoffset: 520;
            opacity: 0.2;
          }
          to {
            stroke-dashoffset: 0;
            opacity: 1;
          }
        }
        @keyframes reelHaloPulse {
          0%,
          100% {
            transform: scale(1);
            opacity: 0.85;
          }
          50% {
            transform: scale(1.7);
            opacity: 0.2;
          }
        }
        .reel-scan-beam {
          animation: reelScanSweep 2.9s cubic-bezier(0.22, 1, 0.36, 1) infinite;
        }
        .reel-leader-line {
          stroke-dasharray: 520;
          stroke-dashoffset: 520;
          animation: reelDrawLine 0.75s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .reel-anchor-halo {
          transform-box: fill-box;
          transform-origin: center;
          animation: reelHaloPulse 2.2s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .reel-scan-beam,
          .reel-leader-line,
          .reel-anchor-halo {
            animation: none;
            stroke-dashoffset: 0;
          }
        }
      `}</style>

      {/* Apple Liquid Glass Bezel — strictly applied to the visual stage only */}
      <div
        className="reel-glass-frame p-2 sm:p-2.5 rounded-3xl transition-transform duration-200 ease-out"
        style={{
          transform: prefersReducedMotion
            ? undefined
            : `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transformStyle: "preserve-3d",
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden border border-white/15 bg-[#050809]/70">
          {/* 5 Crossfading Photorealistic Images */}
          {HERO_STORY_VIEWS.map((view, idx) => {
            const isActive = idx === activeIdx;
            return (
              <div
                key={view.id}
                aria-hidden={!isActive}
                className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                  isActive ? "opacity-100 z-[2]" : "opacity-0 z-[1] pointer-events-none"
                }`}
              >
                <Image
                  src={view.image}
                  alt={view.alt}
                  fill
                  priority={idx === 0}
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 92vw, 1216px"
                  className={`object-cover select-none transition-transform duration-[3400ms] ease-out ${
                    isActive && !prefersReducedMotion && view.id !== 2
                      ? "scale-[1.045]"
                      : "scale-100"
                  }`}
                />

                {/* Transparent Glass Diagonal Sheen */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(125deg, rgba(255,255,255,0.12) 0%, transparent 28%, transparent 72%, rgba(255,255,255,0.06) 100%)",
                  }}
                />

                {/* View 1: Subtle AI Laser Scan Beam */}
                {view.id === 1 && isActive && !prefersReducedMotion && (
                  <div
                    aria-hidden="true"
                    className="reel-scan-beam pointer-events-none absolute top-[12%] bottom-[10%] w-[10%] border-r-2 border-emerald-400 shadow-[0_0_24px_rgba(0,229,153,0.65)]"
                    style={{
                      background:
                        "linear-gradient(90deg, transparent, rgba(0,229,153,0.18), rgba(56,189,248,0.32), transparent)",
                    }}
                  />
                )}

                {/* Per-View Readability Scrim */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      view.id === 2
                        ? "linear-gradient(90deg, rgba(6,9,10,0.08) 0%, rgba(6,9,10,0.05) 50%, rgba(6,9,10,0.82) 66%, rgba(6,9,10,0.95) 100%)"
                        : "linear-gradient(180deg, rgba(5,8,9,0.22) 0%, transparent 40%, rgba(5,8,9,0.88) 100%)",
                  }}
                />

                {/* View 2: Bent SVG Leader Lines & Interactive Callouts (Tablet & Desktop >= 640px) */}
                {view.id === 2 && isActive && (
                  <>
                    <svg
                      viewBox="0 0 1000 562.5"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                      className="hidden sm:block pointer-events-none absolute inset-0 w-full h-full z-10"
                    >
                      {LAPTOP_TEARDOWN_PARTS.map((part, i) => {
                        const isHot = hoveredPartId === part.id;
                        const isDim = hoveredPartId !== null && !isHot;
                        return (
                          <g
                            key={part.id}
                            style={{
                              opacity: isDim ? 0.22 : 1,
                              transition: "opacity 0.2s ease",
                            }}
                          >
                            <circle
                              cx={part.ax}
                              cy={part.ay}
                              r={isHot ? 7 : 5}
                              fill={part.color}
                              fillOpacity={0.28}
                              className="reel-anchor-halo"
                            />
                            <circle
                              cx={part.ax}
                              cy={part.ay}
                              r={isHot ? 4.2 : 3.2}
                              fill={part.color}
                            />
                            <path
                              d={`M ${part.ax},${part.ay} L ${part.ex},${part.ly} L 626,${part.ly}`}
                              fill="none"
                              stroke={isHot ? part.color : "rgba(167,243,208,0.62)"}
                              strokeWidth={isHot ? 2.2 : 1.35}
                              className="reel-leader-line"
                              style={{ animationDelay: `${i * 70}ms` }}
                            />
                            <circle cx={626} cy={part.ly} r={3.2} fill={part.color} />
                          </g>
                        );
                      })}
                    </svg>

                    <div className="hidden sm:flex flex-col justify-between absolute right-2.5 lg:right-3.5 top-[5%] bottom-[13%] w-[36%] z-20">
                      {LAPTOP_TEARDOWN_PARTS.map((part) => {
                        const isHot = hoveredPartId === part.id;
                        const isDim = hoveredPartId !== null && !isHot;
                        return (
                          <button
                            key={part.id}
                            type="button"
                            onMouseEnter={() => setHoveredPartId(part.id)}
                            onMouseLeave={() => setHoveredPartId(null)}
                            onFocus={() => setHoveredPartId(part.id)}
                            onBlur={() => setHoveredPartId(null)}
                            className={`text-left rounded-md px-1.5 py-0.5 border transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                              isHot
                                ? "bg-emerald-500/20 border-emerald-400/50 backdrop-blur-md"
                                : "border-transparent hover:bg-white/5"
                            }`}
                            style={{ opacity: isDim ? 0.35 : 1 }}
                          >
                            <div
                              className="text-[9.5px] lg:text-[10px] font-bold tracking-wide leading-tight truncate"
                              style={{ color: isHot ? part.color : "#f8fafc" }}
                            >
                              {part.title}
                            </div>
                            <div className="text-[8.5px] lg:text-[9px] text-slate-300 leading-tight truncate">
                              Contains:{" "}
                              <span className="text-emerald-300">{part.materials}</span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </>
                )}
              </div>
            );
          })}

          {/* Subtle Flow Context Pill on View 5 only (no numbered slide badges) */}
          {activeView.id === 5 && (
            <div className="absolute top-3 left-3 sm:top-4 sm:left-5 z-20 hidden sm:flex items-center">
              <span className="reel-glass-chip inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono text-emerald-200">
                <span>Collection</span>
                <span className="text-slate-400">&rarr;</span>
                <span>Dismantling</span>
                <span className="text-slate-400">&rarr;</span>
                <span className="text-white font-semibold">Advanced Recycling</span>
              </span>
            </div>
          )}

          {/* Floating Bottom Caption */}
          <div className="absolute left-4 right-4 sm:left-6 sm:right-auto bottom-10 sm:bottom-11 z-20 max-w-xl text-left pointer-events-none space-y-1">
            <h2 className="font-display font-extrabold text-lg sm:text-2xl lg:text-3xl tracking-tight text-white leading-tight drop-shadow">
              {activeView.headline}{" "}
              <span className="text-gradient-emerald">{activeView.highlight}</span>
            </h2>
            {activeView.description && (
              <p className="hidden sm:block text-xs sm:text-sm text-slate-200/95 font-light leading-snug max-w-lg">
                {activeView.description}
              </p>
            )}
          </div>

          {/* Clickable 5-Segment Liquid-Glass Progress Bar (NO Play/Pause Button) */}
          <div
            className="reel-glass-chip absolute inset-x-3 sm:inset-x-5 bottom-3 z-30 px-2 py-1.5 rounded-full flex items-center gap-1.5"
            role="group"
            aria-label="Story view selector"
          >
            {HERO_STORY_VIEWS.map((view, idx) => {
              const isPast = idx < activeIdx;
              const isCurrent = idx === activeIdx;
              const fillWidth = isPast
                ? "100%"
                : isCurrent
                  ? `${prefersReducedMotion ? 100 : progressPct}%`
                  : "0%";
              return (
                <button
                  key={view.id}
                  type="button"
                  onClick={() => jumpToView(idx)}
                  aria-label={`View ${view.code}: ${view.shortLabel}`}
                  aria-pressed={isCurrent}
                  className="flex-1 h-1.5 rounded-full bg-white/20 hover:bg-white/35 overflow-hidden transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                >
                  <span
                    className="block h-full rounded-full"
                    style={{
                      width: fillWidth,
                      background: "linear-gradient(90deg, #00d084, #38bdf8)",
                    }}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile (< 640px) Readable Stacked Material List Fallback for View 2 */}
      {activeView.id === 2 && (
        <div className="sm:hidden rounded-2xl bg-[#090F13] border border-slate-800 p-4 space-y-2.5 text-left">
          <p className="text-xs font-mono uppercase tracking-wider text-emerald-400">
            Inside a Laptop — Recoverable Materials
          </p>
          <div className="grid grid-cols-1 gap-2">
            {LAPTOP_TEARDOWN_PARTS.map((part) => (
              <div
                key={part.id}
                className="flex items-start gap-2.5 rounded-xl bg-slate-950/80 border border-slate-800/80 px-3 py-2"
              >
                <span
                  className="w-2 h-2 rounded-full mt-1.5 shrink-0"
                  style={{ background: part.color }}
                />
                <div className="min-w-0">
                  <p className="text-xs font-bold text-white leading-tight">{part.title}</p>
                  <p className="text-xs text-slate-300 leading-snug mt-0.5">
                    Contains: <span className="text-emerald-300">{part.materials}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
