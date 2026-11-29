"use client";

import React, { useState, useEffect, useRef } from "react";
import { ArrowUpRight, Network, Sparkles, CheckCircle2, Play, Pause } from "lucide-react";

interface SubFeature {
  title: string;
  detail: string;
  metric: string;
}

interface EcosystemTab {
  id: string;
  num: string;
  tabLabel: string;
  eyebrow: string;
  title: string;
  description: string;
  features: SubFeature[];
}

const ECOSYSTEM_TABS: EcosystemTab[] = [
  {
    id: "connect",
    num: "01",
    tabLabel: "Connected products",
    eyebrow: "01 / CONNECT",
    title: "Connected products",
    description:
      "Every product has a story. Connecting electronics and electrical products brings their identity, materials, and lifecycle into view.",
    features: [
      {
        title: "Product identity",
        detail: "Cryptographic Digital Product Passports (DPPs) assigned at manufacture—recording model, serial hash, and safety specs.",
        metric: "EU ESPR & India EPR Ready",
      },
      {
        title: "Lifecycle visibility",
        detail: "Continuous tracking across distribution, active ownership, authorized repairs, and secondary handoffs.",
        metric: "Unbroken Custody Ledger",
      },
      {
        title: "Connected stakeholders",
        detail: "OEMs, retailers, technicians, refurbishers, and recyclers collaborate on a single trusted digital layer.",
        metric: "13 Stakeholder Roles",
      },
    ],
  },
  {
    id: "understand",
    num: "02",
    tabLabel: "Intelligent decisions",
    eyebrow: "02 / UNDERSTAND",
    title: "Intelligent decisions",
    description:
      "Turn fragmented information into a clearer picture. AI-powered digital intelligence helps uncover resource potential and identify the next best step.",
    features: [
      {
        title: "Resource intelligence",
        detail: "Pinpoints exact grams of Gold, Copper, Lithium, and Rare Earths locked inside retired hardware batches.",
        metric: "Elemental Assay Forecasting",
      },
      {
        title: "Actionable insights",
        detail: "Computer-vision diagnostics grade returned hardware in seconds—separating reusable modules from end-of-life scrap.",
        metric: "Sub-2s Visual Triage",
      },
      {
        title: "Smarter decisions",
        detail: "Determines whether a device should be repaired, refurbished for second life, or routed to clean hydrometallurgy.",
        metric: "Maximized Residual Value",
      },
    ],
  },
  {
    id: "recirculate",
    num: "03",
    tabLabel: "Value, recirculated",
    eyebrow: "03 / RECIRCULATE",
    title: "Value, recirculated",
    description:
      "Connect intelligence with advanced physical infrastructure. Enable products and materials to find their next purpose, keeping value in circulation.",
    features: [
      {
        title: "Recovery networks",
        detail: "Regional hub-and-spoke collection centers safely ingest devices with NIST 800-88 certified data wiping.",
        metric: "Zero-Landfill Routing",
      },
      {
        title: "Resource optimization",
        detail: "Precision dismantling and clean extraction recover >95% purity strategic metals without hazardous open burning.",
        metric: ">95% Metal Purity",
      },
      {
        title: "Circular opportunities",
        detail: "Recovered feedstock returns directly to manufacturing supply chains—powering local jobs and Scope 3 carbon reductions.",
        metric: "Closed-Loop Feedstock",
      },
    ],
  },
];

interface RingStage {
  num: number;
  short: string;
  title: string;
  desc: string;
  angle: number;
  anchor: "middle" | "start" | "end";
  dx: number;
  dy: number;
}

const LIFECYCLE_RING_STAGES: RingStage[] = [
  {
    num: 1,
    short: "Creation",
    title: "Creation",
    desc: "Design, ethical sourcing, manufacturing, and distribution with circularity built in.",
    angle: -90,
    anchor: "middle",
    dx: 0,
    dy: -32,
  },
  {
    num: 2,
    short: "Intelligence",
    title: "Intelligence",
    desc: "Digital identity, material composition, and lifecycle visibility embedded from day one.",
    angle: -30,
    anchor: "start",
    dx: 28,
    dy: 4,
  },
  {
    num: 3,
    short: "Utilisation",
    title: "Utilisation",
    desc: "Active ownership, predictive health alerts, preventive maintenance, and servicing.",
    angle: 30,
    anchor: "start",
    dx: 28,
    dy: 4,
  },
  {
    num: 4,
    short: "Value",
    title: "Value extension",
    desc: "Authorized repair, component upgrade, reuse, refurbishment, and remanufacturing.",
    angle: 90,
    anchor: "middle",
    dx: 0,
    dy: 36,
  },
  {
    num: 5,
    short: "Resource",
    title: "Resource recovery",
    desc: "Smart collection, AI assessment, safe dismantling, and clean mineral extraction.",
    angle: 150,
    anchor: "end",
    dx: -28,
    dy: 4,
  },
  {
    num: 6,
    short: "Reintegration",
    title: "Reintegration",
    desc: "Returning recovered gold, copper, lithium, and polymers back into supply chains.",
    angle: 210,
    anchor: "end",
    dx: -28,
    dy: 4,
  },
];

const RING_CX = 240;
const RING_CY = 190;
const RING_R = 120;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_R;

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export default function ConnectedEcosystemSection() {
  const [activeTabId, setActiveTabId] = useState("connect");
  const [activeFeatureIdx, setActiveFeatureIdx] = useState(0);

  // Orbital Ring Animation State
  const [activeRingStep, setActiveRingStep] = useState(1);
  const [visualAngle, setVisualAngle] = useState(-90);
  const [isInView, setIsInView] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [loopPulse, setLoopPulse] = useState(false);

  const lifecycleRef = useRef<HTMLDivElement | null>(null);
  const visualAngleRef = useRef(-90);
  const prevStepRef = useRef(1);
  const animFrameRef = useRef<number | null>(null);

  const activeTab = ECOSYSTEM_TABS.find((t) => t.id === activeTabId) || ECOSYSTEM_TABS[0];
  const activeFeature = activeTab.features[activeFeatureIdx] || activeTab.features[0];
  const activeStageObj = LIFECYCLE_RING_STAGES.find((s) => s.num === activeRingStep) || LIFECYCLE_RING_STAGES[0];

  const handleTabSelect = (id: string) => {
    setActiveTabId(id);
    setActiveFeatureIdx(0);
  };

  // Detect reduced motion preference
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);
    const listener = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener("change", listener);
    return () => mediaQuery.removeEventListener("change", listener);
  }, []);

  // Viewport IntersectionObserver to start animation when scrolled into view
  useEffect(() => {
    const el = lifecycleRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsInView(entry.isIntersecting);
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Auto-advance clockwise every 2.8s when visible and not paused
  const isPlaying = isInView && !isHovered && !userPaused && !prefersReducedMotion;

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setActiveRingStep((prev) => (prev >= 6 ? 1 : prev + 1));
    }, 2800);
    return () => clearInterval(interval);
  }, [isPlaying]);

  // Smooth requestAnimationFrame interpolation whenever activeRingStep changes
  useEffect(() => {
    const prevStep = prevStepRef.current;
    prevStepRef.current = activeRingStep;

    const baseTarget = -90 + (activeRingStep - 1) * 60;
    const isWrappingForward = prevStep === 6 && activeRingStep === 1;
    const startAngle = visualAngleRef.current;
    const endAngle = isWrappingForward ? 270 : baseTarget;

    if (prefersReducedMotion) {
      visualAngleRef.current = baseTarget;
      setVisualAngle(baseTarget);
      return;
    }

    if (animFrameRef.current) {
      cancelAnimationFrame(animFrameRef.current);
    }

    const duration = 700;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      const eased = easeInOutCubic(t);
      const current = startAngle + (endAngle - startAngle) * eased;

      visualAngleRef.current = current;
      setVisualAngle(current);

      if (t < 1) {
        animFrameRef.current = requestAnimationFrame(step);
      } else {
        if (isWrappingForward) {
          // Pulse core on full loop completion, then normalize angle seamlessly
          setLoopPulse(true);
          setTimeout(() => setLoopPulse(false), 650);
          visualAngleRef.current = -90;
          setVisualAngle(-90);
        }
      }
    };

    animFrameRef.current = requestAnimationFrame(step);

    return () => {
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, [activeRingStep, prefersReducedMotion]);

  const handleManualStageClick = (stageNum: number) => {
    setUserPaused(true);
    setActiveRingStep(stageNum);
  };

  // Compute traveling bead coordinates & arc sweep fraction (0 to 1)
  const beadRad = (visualAngle * Math.PI) / 180;
  const beadX = RING_CX + RING_R * Math.cos(beadRad);
  const beadY = RING_CY + RING_R * Math.sin(beadRad);
  const sweepFraction = Math.max(0, Math.min(1, (visualAngle + 90) / 360));
  const dashOffset = RING_CIRCUMFERENCE * (1 - sweepFraction);

  return (
    <section id="ecosystem-network" className="py-24 bg-[#080D10] border-b border-slate-800/80 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-24">
        {/* Part A: ONE CONNECTED ECOSYSTEM */}
        <div className="space-y-10">
          <div className="max-w-3xl space-y-4 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono uppercase tracking-wider">
              <Network className="w-3.5 h-3.5" />
              <span>One Connected Ecosystem</span>
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight leading-tight">
              Intelligence that brings <br className="hidden sm:block" />
              <span className="text-gradient-emerald">everything full circle.</span>
            </h2>
            <p className="text-base text-slate-300 font-light">
              Digital intelligence meets physical infrastructure. A connected approach to lasting value.
            </p>
          </div>

          {/* 3-Tab Switcher Container */}
          <div className="rounded-3xl bg-[#090F13] border border-emerald-500/25 overflow-hidden shadow-2xl">
            {/* Top Tabs Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 border-b border-slate-800 bg-[#06090A]">
              {ECOSYSTEM_TABS.map((tab) => {
                const isSelected = tab.id === activeTabId;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleTabSelect(tab.id)}
                    className={`px-6 py-4 text-left transition-all border-b-2 flex items-center gap-3 ${
                      isSelected
                        ? "border-emerald-400 bg-emerald-500/10 text-white"
                        : "border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/40"
                    }`}
                  >
                    <span className={`font-mono text-xs ${isSelected ? "text-emerald-400 font-bold" : "text-slate-500"}`}>
                      {tab.num}
                    </span>
                    <span className="font-display font-semibold text-sm sm:text-base">
                      {tab.tabLabel}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Tab Body */}
            <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Narrative */}
              <div className="lg:col-span-5 space-y-4 text-left">
                <span className="text-[11px] font-mono uppercase tracking-widest text-emerald-400">
                  {activeTab.eyebrow}
                </span>
                <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                  {activeTab.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed font-light">
                  {activeTab.description}
                </p>

                {/* Concrete Highlight Box */}
                <div className="mt-4 p-4 rounded-xl bg-slate-950/90 border border-emerald-500/25 space-y-1.5">
                  <div className="flex items-center justify-between text-[10px] font-mono">
                    <span className="text-emerald-400 uppercase tracking-wider flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      {activeFeature.title}
                    </span>
                    <span className="text-cyan-400">{activeFeature.metric}</span>
                  </div>
                  <p className="text-xs text-slate-300 font-light leading-relaxed">
                    {activeFeature.detail}
                  </p>
                </div>
              </div>

              {/* Right Interactive Rows */}
              <div className="lg:col-span-7 divide-y divide-slate-800/80 border-t lg:border-t-0 border-slate-800">
                {activeTab.features.map((feat, idx) => {
                  const isRowActive = activeFeatureIdx === idx;
                  return (
                    <button
                      key={feat.title}
                      type="button"
                      onClick={() => setActiveFeatureIdx(idx)}
                      className={`w-full py-5 px-4 flex items-center justify-between text-left transition-all rounded-xl ${
                        isRowActive
                          ? "bg-emerald-500/10 text-emerald-300"
                          : "text-slate-300 hover:bg-slate-900/50 hover:text-white"
                      }`}
                    >
                      <div>
                        <p className="font-display font-semibold text-base sm:text-lg">
                          {feat.title}
                        </p>
                        <p className="text-xs text-slate-400 font-mono mt-0.5">{feat.metric}</p>
                      </div>
                      <ArrowUpRight
                        className={`w-5 h-5 transition-transform ${
                          isRowActive ? "text-emerald-400 translate-x-0.5 -translate-y-0.5" : "text-slate-500"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Part B: THE PRODUCT LIFECYCLE — Animated 6-Stage Orbital Ring + Section 6 Priority */}
        <div
          ref={lifecycleRef}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-6 border-t border-slate-800/80"
        >
          {/* Left: 6 Stages Interactive List */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <div className="space-y-3">
              <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">
                The Product Lifecycle
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight leading-tight">
                Value begins with creation. <br />
                It doesn’t end with consumption.
              </h2>
              <p className="text-sm text-slate-300 font-light leading-relaxed">
                Our priority is to preserve product value for as long as possible, extend useful lifecycles, and recover material value responsibly when products reach their end of life.
              </p>
            </div>

            <div className="divide-y divide-slate-800/80">
              {LIFECYCLE_RING_STAGES.map((stage) => {
                const isSelected = activeRingStep === stage.num;
                return (
                  <button
                    key={stage.num}
                    type="button"
                    onClick={() => handleManualStageClick(stage.num)}
                    className={`relative w-full py-3.5 pl-4 pr-3 flex items-start gap-4 text-left rounded-xl transition-all duration-500 ${
                      isSelected ? "bg-emerald-500/10" : "hover:bg-slate-900/50"
                    }`}
                  >
                    {/* Smooth Left Accent Bar */}
                    <span
                      className={`absolute left-0 top-2.5 bottom-2.5 w-1 rounded-full transition-all duration-500 ${
                        isSelected ? "bg-emerald-400 opacity-100" : "bg-transparent opacity-0"
                      }`}
                    />
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-mono font-bold flex-shrink-0 mt-0.5 transition-all duration-500 ${
                        isSelected
                          ? "bg-emerald-400 text-slate-950 scale-110 shadow-md shadow-emerald-500/35"
                          : "bg-emerald-950/80 text-emerald-400 border border-emerald-500/30"
                      }`}
                    >
                      {stage.num}
                    </span>
                    <div>
                      <p
                        className={`font-display font-bold text-sm sm:text-base transition-colors duration-300 ${
                          isSelected ? "text-emerald-300" : "text-white"
                        }`}
                      >
                        {stage.title}
                      </p>
                      <p className="text-xs text-slate-400 font-light mt-0.5 leading-relaxed">
                        {stage.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Animated 6-Stage Orbital Ring SVG */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center">
            <div className="relative w-full max-w-[460px] flex items-center justify-center">
              {/* Ambient Glow */}
              <div
                className={`absolute inset-12 rounded-full blur-3xl pointer-events-none transition-all duration-700 ${
                  loopPulse ? "bg-emerald-400/20 scale-105" : "bg-emerald-500/10"
                }`}
              />

              <svg viewBox="0 0 480 380" className="w-full h-auto overflow-visible select-none">
                <defs>
                  <filter id="emeraldGlow" x="-40%" y="-40%" width="180%" height="180%">
                    <feGaussianBlur stdDeviation="3.5" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <linearGradient id="arcGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#10B981" />
                    <stop offset="100%" stopColor="#34D399" />
                  </linearGradient>
                </defs>

                {/* Base Orbital Track */}
                <circle
                  cx={RING_CX}
                  cy={RING_CY}
                  r={RING_R}
                  fill="none"
                  stroke="#1E293B"
                  strokeWidth="2.5"
                />

                {/* Smooth Sweeping Emerald Progress Arc */}
                <circle
                  cx={RING_CX}
                  cy={RING_CY}
                  r={RING_R}
                  fill="none"
                  stroke="url(#arcGradient)"
                  strokeWidth="3.5"
                  strokeDasharray={RING_CIRCUMFERENCE}
                  strokeDashoffset={dashOffset}
                  strokeLinecap="round"
                  transform={`rotate(-90 ${RING_CX} ${RING_CY})`}
                  filter="url(#emeraldGlow)"
                />

                {/* Traveling Energy Bead */}
                <circle
                  cx={beadX}
                  cy={beadY}
                  r="6"
                  fill="#A7F3D0"
                  filter="url(#emeraldGlow)"
                  className="pointer-events-none"
                />

                {/* Reactive Central Core Circle */}
                <circle
                  cx={RING_CX}
                  cy={RING_CY}
                  r={loopPulse ? 68 : 64}
                  fill="#091310"
                  stroke={loopPulse ? "#00D084" : "rgba(0, 208, 132, 0.38)"}
                  strokeWidth={loopPulse ? 2.5 : 1.5}
                  className="transition-all duration-500"
                />
                <text
                  x={RING_CX}
                  y={RING_CY - 12}
                  textAnchor="middle"
                  className="fill-white font-display font-bold text-[15px]"
                >
                  Value at
                </text>
                <text
                  x={RING_CX}
                  y={RING_CY + 7}
                  textAnchor="middle"
                  className="fill-emerald-400 font-display font-bold text-[15px]"
                >
                  every stage
                </text>
                <text
                  x={RING_CX}
                  y={RING_CY + 28}
                  textAnchor="middle"
                  className="fill-slate-400 font-mono text-[10px] tracking-wider uppercase"
                >
                  {`0${activeStageObj.num} / ${activeStageObj.short}`}
                </text>

                {/* 6 Interactive Nodes & Zero-Overlap Outer Labels */}
                {LIFECYCLE_RING_STAGES.map((stage) => {
                  const rad = (stage.angle * Math.PI) / 180;
                  const cx = RING_CX + RING_R * Math.cos(rad);
                  const cy = RING_CY + RING_R * Math.sin(rad);
                  const labelX = cx + stage.dx;
                  const labelY = cy + stage.dy;
                  const isActive = activeRingStep === stage.num;

                  return (
                    <g
                      key={stage.num}
                      onClick={() => handleManualStageClick(stage.num)}
                      className="cursor-pointer"
                    >
                      {/* Active Node Expanding Halo */}
                      {isActive && (
                        <circle
                          cx={cx}
                          cy={cy}
                          r={24}
                          fill="none"
                          stroke="rgba(0, 208, 132, 0.35)"
                          strokeWidth="1.5"
                          className="animate-pulse"
                        />
                      )}

                      <circle
                        cx={cx}
                        cy={cy}
                        r={isActive ? 19 : 15}
                        fill={isActive ? "#00D084" : "#0B1418"}
                        stroke={isActive ? "#A7F3D0" : "#10B981"}
                        strokeWidth={isActive ? 2.5 : 1.5}
                        className="transition-all duration-300"
                      />
                      <text
                        x={cx}
                        y={cy + 4}
                        textAnchor="middle"
                        className={`font-mono text-[12px] font-bold ${
                          isActive ? "fill-slate-950" : "fill-emerald-300"
                        }`}
                      >
                        {stage.num}
                      </text>
                      <text
                        x={labelX}
                        y={labelY}
                        textAnchor={stage.anchor}
                        className={`font-mono text-[12px] transition-colors duration-300 ${
                          isActive ? "fill-emerald-400 font-bold" : "fill-slate-400 hover:fill-slate-200"
                        }`}
                      >
                        {stage.short}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Active Stage Caption Pill + Play/Pause Control */}
            <div className="mt-2 px-4 py-2 rounded-full bg-[#06090A] border border-emerald-500/25 text-xs font-mono text-slate-300 flex items-center gap-3 shadow-lg">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>
                  <strong className="text-white">Stage 0{activeStageObj.num}:</strong> {activeStageObj.title}
                </span>
              </div>
              <span className="text-slate-700">|</span>
              <button
                type="button"
                onClick={() => setUserPaused((prev) => !prev)}
                className="inline-flex items-center gap-1.5 text-[11px] text-emerald-400 hover:text-emerald-300 transition-colors focus:outline-none focus:ring-1 focus:ring-emerald-400 rounded px-1"
                aria-label={userPaused ? "Resume lifecycle cycle" : "Pause lifecycle cycle"}
              >
                {userPaused ? (
                  <>
                    <Play className="w-3 h-3 fill-emerald-400" />
                    <span>Play</span>
                  </>
                ) : (
                  <>
                    <Pause className="w-3 h-3" />
                    <span>{isHovered ? "Hover" : "Auto"}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
