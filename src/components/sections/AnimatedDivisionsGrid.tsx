"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  FaArrowRight,
  FaBullhorn,
  FaCalendarAlt,
  FaCamera,
  FaCheck,
  FaCompass,
  FaMobileAlt,
  FaUsers,
} from "react-icons/fa";

const GRID_DIVISIONS = [
  {
    num: "01",
    tag: "Live Production",
    name: "Spark Events",
    desc: "Corporate summits, product launches, college festivals & seamless stage show-calling.",
    metrics: "Conferences • Launches • Expos",
    href: "/services#event-management",
    icon: FaCalendarAlt,
    span: "md:col-span-6 lg:col-span-7",
    motif: "beams",
  },
  {
    num: "02",
    tag: "Growth & Reach",
    name: "Spark Digital",
    desc: "Social storytelling, performance creatives, reels & targeted digital campaigns.",
    metrics: "Social • Reels • Paid Reach",
    href: "/services#digital-marketing",
    icon: FaMobileAlt,
    span: "md:col-span-6 lg:col-span-5",
    motif: "wave",
  },
  {
    num: "03",
    tag: "On-Ground",
    name: "Spark Promotions",
    desc: "Interactive mall pop-ups, product sampling & high-energy roadshows.",
    metrics: "Malls • Campuses • Roadshows",
    href: "/services#brand-activation",
    icon: FaBullhorn,
    span: "md:col-span-2 lg:col-span-4",
    motif: "ripple",
  },
  {
    num: "04",
    tag: "Field Ops",
    name: "Spark Workforce",
    desc: "Trained coordinators, emcees, brand promoters & hospitality teams.",
    metrics: "Crew • Check-In • Hospitality",
    href: "/services#manpower-solutions",
    icon: FaUsers,
    span: "md:col-span-2 lg:col-span-4",
    motif: "nodes",
  },
  {
    num: "05",
    tag: "Visual Craft",
    name: "Spark Media",
    desc: "Event photography, highlight aftermovies, stage visuals & collateral.",
    metrics: "Stills • Aftermovies • Design",
    href: "/services#creative-media",
    icon: FaCamera,
    span: "md:col-span-2 lg:col-span-4",
    motif: "frame",
  },
] as const;

const MIX_OPTIONS = [
  { label: "Event Management", short: "Events" },
  { label: "Brand Activation & Promotions", short: "Activations" },
  { label: "Digital Marketing", short: "Digital" },
  { label: "Manpower & Staffing", short: "Workforce" },
  { label: "Creative & Media Production", short: "Media" },
];

function TileAnimation({ motif }: { motif: (typeof GRID_DIVISIONS)[number]["motif"] }) {
  if (motif === "beams") {
    return (
      <svg
        viewBox="0 0 220 120"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-32 w-56 opacity-40 transition-opacity duration-500 group-hover:opacity-90"
      >
        <path
          d="M30 120L100 10H130L200 120"
          stroke="#F04419"
          strokeOpacity="0.35"
          strokeWidth="1.2"
        />
        <path
          d="M65 120L110 10H120L165 120"
          fill="#F04419"
          fillOpacity="0.08"
        />
        <line x1="15" y1="108" x2="210" y2="108" stroke="#F04419" strokeOpacity="0.3" strokeWidth="1" />
        <circle cx="115" cy="10" r="3" fill="#F04419" className="animate-pulse" />
      </svg>
    );
  }

  if (motif === "wave") {
    return (
      <svg
        viewBox="0 0 180 90"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2 right-2 h-24 w-44 opacity-40 transition-opacity duration-500 group-hover:opacity-90"
      >
        <path
          d="M10 65 Q 45 20, 85 50 T 170 25"
          stroke="#F04419"
          strokeWidth="1.6"
          strokeOpacity="0.55"
        />
        <path
          d="M10 78 Q 55 40, 95 62 T 170 42"
          stroke="#F04419"
          strokeWidth="1"
          strokeOpacity="0.3"
        />
        <circle cx="85" cy="50" r="3" fill="#F04419" />
        <circle cx="170" cy="25" r="3.5" fill="#F04419" className="animate-pulse" />
      </svg>
    );
  }

  if (motif === "ripple") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-8 -right-8 flex h-32 w-32 items-center justify-center opacity-35 transition-opacity duration-500 group-hover:opacity-80"
      >
        <span className="absolute h-28 w-28 rounded-full border border-[#F04419]/30 transition-transform duration-700 group-hover:scale-110" />
        <span className="absolute h-20 w-20 rounded-full border border-[#F04419]/50 transition-transform duration-500 group-hover:scale-110" />
        <span className="h-3 w-3 rounded-full bg-[#F04419]" />
      </div>
    );
  }

  if (motif === "nodes") {
    return (
      <svg
        viewBox="0 0 140 90"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1 right-1 h-20 w-32 opacity-35 transition-opacity duration-500 group-hover:opacity-85"
      >
        <line x1="25" y1="65" x2="68" y2="32" stroke="#F04419" strokeOpacity="0.45" />
        <line x1="68" y1="32" x2="112" y2="54" stroke="#F04419" strokeOpacity="0.45" />
        <line x1="68" y1="32" x2="90" y2="16" stroke="#F04419" strokeOpacity="0.45" />
        <circle cx="25" cy="65" r="3.5" fill="#F04419" fillOpacity="0.7" />
        <circle cx="68" cy="32" r="4.5" fill="#F04419" />
        <circle cx="112" cy="54" r="3.5" fill="#F04419" fillOpacity="0.7" />
        <circle cx="90" cy="16" r="3" fill="#F04419" fillOpacity="0.6" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 130 84"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute bottom-2 right-2 h-20 w-32 opacity-35 transition-opacity duration-500 group-hover:opacity-85"
    >
      <path d="M22 22V12H36" stroke="#F04419" strokeWidth="1.5" />
      <path d="M108 22V12H94" stroke="#F04419" strokeWidth="1.5" />
      <path d="M22 62V72H36" stroke="#F04419" strokeWidth="1.5" />
      <path d="M108 62V72H94" stroke="#F04419" strokeWidth="1.5" />
      <circle cx="65" cy="42" r="12" stroke="#F04419" strokeOpacity="0.5" strokeWidth="1.2" />
      <circle cx="65" cy="42" r="3" fill="#F04419" />
    </svg>
  );
}

export default function AnimatedDivisionsGrid() {
  const prefersReducedMotion = useReducedMotion();
  const reduceMotion = prefersReducedMotion === true;
  const [selectedMix, setSelectedMix] = useState<string[]>(["Event Management"]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  const toggleMix = (label: string) => {
    setSelectedMix((prev) =>
      prev.includes(label)
        ? prev.length > 1
          ? prev.filter((item) => item !== label)
          : prev
        : [...prev, label]
    );
  };

  const primaryService = selectedMix[0] || "Event Management";

  return (
    <section className="relative overflow-hidden bg-white py-16 dark:bg-[#0B0B0B] md:py-24">
      {/* Subtle Architectural Matrix Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(16,16,16,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(16,16,16,0.035)_1px,transparent_1px)] bg-[size:44px_44px] dark:bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white to-transparent dark:from-[#0B0B0B]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white to-transparent dark:from-[#0B0B0B]"
      />

      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10 flex flex-col justify-between gap-6 lg:mb-12 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.28em] text-[#F04419]">
              Interactive Capability Matrix
            </p>
            <h2 className="font-serif text-3xl font-bold leading-[1.08] text-brand-dark dark:text-white sm:text-4xl lg:text-[46px]">
              Five Specialised Teams.{" "}
              <span className="text-[#F04419]">One Unified Spark.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-gray-500 dark:text-gray-400">
            Hover any studio division to inspect its operational pulse, or combine teams below to launch a tailored project brief.
          </p>
        </div>

        {/* 12-Column Asymmetrical Spotlight Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-6 lg:grid-cols-12">
          {GRID_DIVISIONS.map((div, index) => (
            <motion.div
              key={div.num}
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, delay: reduceMotion ? 0 : index * 0.06 }}
              className={div.span}
            >
              <Link
                href={div.href}
                onPointerMove={handlePointerMove}
                style={
                  {
                    "--mx": "50%",
                    "--my": "50%",
                  } as React.CSSProperties
                }
                className="group relative flex h-full min-h-[225px] flex-col justify-between overflow-hidden rounded-2xl border border-gray-200/90 bg-[#FAFAFA] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#F04419]/50 hover:shadow-[0_18px_50px_rgba(240,68,25,0.12)] dark:border-white/10 dark:bg-[#131110] dark:hover:border-[#F04419]/60"
              >
                {/* Cursor-following Spotlight Glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(380px circle at var(--mx) var(--my), rgba(240, 68, 25, 0.14), transparent 65%)",
                  }}
                />

                {/* Corner Crosshair Reticles */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 top-3 h-2.5 w-2.5 border-r border-t border-gray-300 transition-colors duration-300 group-hover:border-[#F04419] dark:border-white/15"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3 left-3 h-2.5 w-2.5 border-b border-l border-gray-300 transition-colors duration-300 group-hover:border-[#F04419] dark:border-white/15"
                />

                {/* Animated Motif */}
                <TileAnimation motif={div.motif} />

                {/* Top Meta Row */}
                <div className="relative z-10 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 bg-white text-[#F04419] shadow-sm transition-colors duration-300 group-hover:border-[#F04419] group-hover:bg-[#F04419] group-hover:text-white dark:border-white/10 dark:bg-white/[0.06]">
                      <div.icon className="text-sm" />
                    </span>
                    <span className="rounded-full border border-gray-200 bg-white px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-gray-500 dark:border-white/10 dark:bg-white/[0.04] dark:text-gray-400">
                      {div.tag}
                    </span>
                  </div>
                  <span className="font-stat text-2xl font-bold tracking-tight text-gray-300 transition-colors duration-300 group-hover:text-[#F04419] dark:text-white/15">
                    {div.num}
                  </span>
                </div>

                {/* Content */}
                <div className="relative z-10 mt-8 max-w-md">
                  <h3 className="mb-1.5 flex items-center gap-2 font-serif text-xl font-bold text-brand-dark dark:text-white sm:text-2xl">
                    {div.name}
                    <FaArrowRight className="text-xs text-[#F04419] opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100" />
                  </h3>
                  <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                    {div.desc}
                  </p>
                  <p className="mt-3 font-stat text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F04419]">
                    {div.metrics}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}

          {/* Bottom Interactive Multi-Division Mix Builder Bar */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: reduceMotion ? 0 : 0.2 }}
            className="md:col-span-6 lg:col-span-12"
          >
            <div className="flex flex-col justify-between gap-5 rounded-2xl border border-[#F04419]/25 bg-gradient-to-r from-[#FFF7F4] via-white to-[#FFF7F4] p-5 dark:border-[#F04419]/30 dark:from-[#1A110E] dark:via-[#12100F] dark:to-[#1A110E] sm:p-6 lg:flex-row lg:items-center">
              <div className="flex items-start gap-3.5">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F04419] text-white shadow-md shadow-[#F04419]/25">
                  <FaCompass className="text-base" />
                </span>
                <div>
                  <p className="font-serif text-lg font-bold text-brand-dark dark:text-white">
                    Build Your Custom Mix
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Select the teams you need and jump straight to a tailored quote.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {MIX_OPTIONS.map((opt) => {
                  const selected = selectedMix.includes(opt.label);
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => toggleMix(opt.label)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 ${
                        selected
                          ? "border-[#F04419] bg-[#F04419] text-white shadow-sm"
                          : "border-gray-200 bg-white text-gray-600 hover:border-[#F04419]/50 hover:text-[#F04419] dark:border-white/15 dark:bg-white/[0.05] dark:text-gray-300"
                      }`}
                    >
                      {selected && <FaCheck className="text-[9px]" />}
                      {opt.short}
                    </button>
                  );
                })}
              </div>

              <Link
                href={`/contact?service=${encodeURIComponent(primaryService)}&services=${encodeURIComponent(selectedMix.join("|"))}#enquiry-form`}
                className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-brand-dark px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-all duration-200 hover:bg-[#F04419] dark:bg-white dark:text-brand-dark dark:hover:bg-[#F04419] dark:hover:text-white"
              >
                Launch Brief ({selectedMix.length})
                <FaArrowRight className="text-[10px] transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
