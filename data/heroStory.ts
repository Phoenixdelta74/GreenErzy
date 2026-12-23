import type { StaticImageData } from "next/image";
import view1HeroLaptop from "@/public/images/hero-story/view-1-hero-laptop.jpg";
import view2ExplodedLaptop from "@/public/images/hero-story/view-2-exploded-laptop.jpg";
import view3DigitizationTablet from "@/public/images/hero-story/view-3-digitization-tablet.jpg";
import view4IntelligenceLab from "@/public/images/hero-story/view-4-intelligence-lab.jpg";
import view5RecyclingFacility from "@/public/images/hero-story/view-5-recycling-facility.jpg";

export interface HeroStoryView {
  id: 1 | 2 | 3 | 4 | 5;
  code: string;
  badge: string;
  shortLabel: string;
  headline: string;
  highlight: string;
  description?: string;
  durationMs: number;
  image: StaticImageData;
  alt: string;
}

export interface LaptopTeardownPart {
  id: string;
  title: string;
  materials: string;
  ax: number;
  ay: number;
  ex: number;
  ly: number;
  color: string;
}

export const HERO_STORY_TOTAL_MS = 16000;

export const HERO_STORY_VIEWS: HeroStoryView[] = [
  {
    id: 1,
    code: "01",
    badge: "01 / Hero Product",
    shortLabel: "Hero Product",
    headline: "Every Product",
    highlight: "Has Value.",
    description: "Every device holds recoverable electronics, alloys, and embedded manufacturing energy.",
    durationMs: 3000,
    image: view1HeroLaptop,
    alt: "Brushed silver laptop resting on a dark matte surface with emerald and cyan studio rim lighting",
  },
  {
    id: 2,
    code: "02",
    badge: "02 / 7-Layer Teardown",
    shortLabel: "Material Teardown",
    headline: "Resource",
    highlight: "Matters.",
    durationMs: 4000,
    image: view2ExplodedLaptop,
    alt: "Exploded-view six-layer laptop hardware teardown showing lid, display, logic board, copper heat pipes, battery, and aluminum chassis",
  },
  {
    id: 3,
    code: "03",
    badge: "03 / Product Digitization",
    shortLabel: "Product Digitization",
    headline: "From Product to",
    highlight: "Digitization.",
    description: "Simple AI-guided visual identification gives every electronic and electrical product a verified digital identity.",
    durationMs: 3000,
    image: view3DigitizationTablet,
    alt: "Technician holding a tablet whose live camera automatically frames a laptop and smartphone for digital onboarding",
  },
  {
    id: 4,
    code: "04",
    badge: "04 / Intelligence Engine",
    shortLabel: "Intelligence Engine",
    headline: "Creating Value for Resources Through the",
    highlight: "Intelligence Engine.",
    description: "Diagnostics, component grading, and smart lifecycle analytics unlock maximum value from every asset.",
    durationMs: 3000,
    image: view4IntelligenceLab,
    alt: "Modern electronics diagnostics workbench with open laptop exposing copper heat pipes and logic board next to an analytics monitor",
  },
  {
    id: 5,
    code: "05",
    badge: "05 / Smarter Circular Economy Ecosystem",
    shortLabel: "Collection to Recycling",
    headline: "From Collection to",
    highlight: "Advanced Recycling Facilities.",
    description: "Sorted hardware flows through traceable collection, safe dismantling, and responsible material recovery.",
    durationMs: 3000,
    image: view5RecyclingFacility,
    alt: "Clean modern electronics recycling facility with sorted laptop crates, belt conveyor, and technicians sorting circuit boards and housings",
  },
];

export const LAPTOP_TEARDOWN_PARTS: LaptopTeardownPart[] = [
  {
    id: "lid",
    title: "ALUMINUM DISPLAY LID",
    materials: "Recycled Aluminum (Al 6061), Mg",
    ax: 550,
    ay: 62,
    ex: 604,
    ly: 52,
    color: "#e2e8f0",
  },
  {
    id: "display",
    title: "DISPLAY & WEBCAM",
    materials: "Indium Tin Oxide (ITO), Ag",
    ax: 538,
    ay: 175,
    ex: 598,
    ly: 122,
    color: "#67e8f9",
  },
  {
    id: "memory",
    title: "MEMORY & SILICON CHIPS",
    materials: "Gold, Palladium, Silver, Si",
    ax: 486,
    ay: 222,
    ex: 594,
    ly: 192,
    color: "#fbbf24",
  },
  {
    id: "pcb",
    title: "LOGIC BOARD (PCB)",
    materials: "Gold, Copper, Tin, Palladium",
    ax: 492,
    ay: 268,
    ex: 594,
    ly: 262,
    color: "#00e599",
  },
  {
    id: "copper",
    title: "COPPER HEAT PIPES",
    materials: "High-Purity Copper, Al Fins",
    ax: 486,
    ay: 325,
    ex: 594,
    ly: 332,
    color: "#fb923c",
  },
  {
    id: "battery",
    title: "MULTI-CELL BATTERY",
    materials: "Lithium, Cobalt, Nickel",
    ax: 530,
    ay: 376,
    ex: 598,
    ly: 402,
    color: "#38bdf8",
  },
  {
    id: "chassis",
    title: "CNC CHASSIS & SPEAKERS",
    materials: "Aluminum, Neodymium, Dysprosium",
    ax: 556,
    ay: 424,
    ex: 604,
    ly: 472,
    color: "#a7f3d0",
  },
];
