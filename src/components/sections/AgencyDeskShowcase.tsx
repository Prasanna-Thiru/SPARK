"use client";

import Link from "next/link";
import { useState } from "react";
import { FaArrowRight } from "react-icons/fa";

interface DeskService {
  num: string;
  title: string;
  subtitle: string;
  description: string;
  href: string;
  meta: string;
}

const DESK_SERVICES: DeskService[] = [
  {
    num: "01",
    title: "Events & Production",
    subtitle: "Conferences, launches & stage operations.",
    description:
      "End-to-end show calling, AV staging, vendor orchestration and seamless live execution.",
    href: "/services#event-management",
    meta: "Stage • AV • Show Ops",
  },
  {
    num: "02",
    title: "Brand Activations",
    subtitle: "Malls, campuses & roadshows.",
    description:
      "High-footfall experiential pop-ups, product sampling and interactive audience engagement.",
    href: "/services#brand-activation",
    meta: "Pop-Ups • Roadshows • Live",
  },
  {
    num: "03",
    title: "Digital & Workforce",
    subtitle: "Content, leads & trained crew.",
    description:
      "Briefed promoters, hospitality teams, social reels and measurable lead capture.",
    href: "/services#digital-marketing",
    meta: "Crew • Content • Leads",
  },
];

function ServiceVisualMotif({ index, active }: { index: number; active: boolean }) {
  if (index === 0) {
    return (
      <svg
        viewBox="0 0 88 44"
        fill="none"
        aria-hidden="true"
        className={`h-10 w-20 shrink-0 transition-opacity duration-500 ${
          active ? "opacity-100" : "opacity-0"
        }`}
      >
        <path d="M12 40L34 6H54L76 40" stroke="#F0441E" strokeOpacity="0.45" strokeWidth="1.2" />
        <path d="M24 40L40 6H48L64 40" fill="#F0441E" fillOpacity="0.14" />
        <line x1="8" y1="40" x2="80" y2="40" stroke="#F0441E" strokeWidth="1.5" />
        <circle cx="44" cy="6" r="2.5" fill="#F0441E" />
      </svg>
    );
  }

  if (index === 1) {
    return (
      <svg
        viewBox="0 0 88 44"
        fill="none"
        aria-hidden="true"
        className={`h-10 w-20 shrink-0 transition-opacity duration-500 ${
          active ? "opacity-100" : "opacity-0"
        }`}
      >
        <circle cx="44" cy="22" r="18" stroke="#F0441E" strokeOpacity="0.25" strokeWidth="1" />
        <circle cx="44" cy="22" r="11" stroke="#F0441E" strokeOpacity="0.55" strokeWidth="1.2" />
        <circle cx="44" cy="22" r="3.5" fill="#F0441E" />
        <line x1="14" y1="22" x2="74" y2="22" stroke="#F0441E" strokeOpacity="0.35" strokeWidth="1" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 88 44"
      fill="none"
      aria-hidden="true"
      className={`h-10 w-20 shrink-0 transition-opacity duration-500 ${
        active ? "opacity-100" : "opacity-0"
      }`}
    >
      <rect x="14" y="24" width="8" height="14" fill="#F0441E" fillOpacity="0.35" />
      <rect x="28" y="16" width="8" height="22" fill="#F0441E" fillOpacity="0.55" />
      <rect x="42" y="10" width="8" height="28" fill="#F0441E" fillOpacity="0.8" />
      <rect x="56" y="6" width="8" height="32" fill="#F0441E" />
      <path d="M14 20L32 13L46 9L68 4" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="1.2" />
    </svg>
  );
}

export default function AgencyDeskShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="relative overflow-hidden rounded-lg border border-[#2C221C] bg-[#0F0D0C] text-white shadow-[0_28px_80px_rgba(0,0,0,0.65)]">
      {/* Subtle top warm accent rim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F0441E]/70 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-48 w-48 rounded-full bg-[#F0441E]/[0.08] blur-3xl"
      />

      {/* Editorial Header */}
      <div className="relative flex items-center justify-between border-b border-[#261E19] px-5 py-4 sm:px-6">
        <div>
          <p className="font-stat text-xs font-bold uppercase tracking-[0.22em] text-white">
            SPARK Agency Desk
          </p>
          <p className="mt-0.5 text-[11px] tracking-wide text-[#9A918B]">
            Chennai, Tamil Nadu • Full-Service
          </p>
        </div>
        <div className="text-right">
          <span className="font-stat text-sm font-semibold tracking-wider text-[#F0441E]">
            0{activeIndex + 1}
          </span>
          <span className="font-stat text-xs text-[#6E655F]"> / 03</span>
        </div>
      </div>

      {/* Interactive Expanding Editorial Panels */}
      <div className="divide-y divide-[#261E19]">
        {DESK_SERVICES.map((service, index) => {
          const isActive = activeIndex === index;

          return (
            <div
              key={service.num}
              onMouseEnter={() => setActiveIndex(index)}
              className={`group relative transition-colors duration-300 ${
                isActive
                  ? "bg-[#17120F]"
                  : "bg-[#0F0D0C] opacity-70 hover:opacity-95"
              }`}
            >
              {/* Active left hairline indicator */}
              <span
                aria-hidden="true"
                className={`absolute bottom-0 left-0 top-0 w-[2px] bg-[#F0441E] transition-opacity duration-300 ${
                  isActive ? "opacity-100" : "opacity-0"
                }`}
              />

              <button
                type="button"
                aria-expanded={isActive}
                onClick={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                className="flex w-full items-start gap-4 px-5 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F0441E] sm:gap-5 sm:px-6 sm:py-5"
              >
                <span
                  className={`font-stat text-3xl font-bold leading-none tracking-tight transition-colors duration-300 sm:text-4xl ${
                    isActive ? "text-[#F0441E]" : "text-[#4D433E]"
                  }`}
                >
                  {service.num}
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <h2 className="font-serif text-lg font-semibold tracking-tight text-white sm:text-xl">
                      {service.title}
                    </h2>
                    <span
                      className={`hidden text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors duration-300 sm:inline ${
                        isActive ? "text-[#F0441E]" : "text-[#6E655F]"
                      }`}
                    >
                      {service.meta}
                    </span>
                  </div>

                  <p className="mt-1 text-xs text-[#9E958F] sm:text-[13px]">
                    {service.subtitle}
                  </p>
                </div>
              </button>

              {/* Smooth expandable detail & visual preview */}
              <div
                className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isActive
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="flex items-end justify-between gap-4 px-5 pb-5 pl-[64px] sm:px-6 sm:pb-5 sm:pl-[76px]">
                    <div className="min-w-0 flex-1">
                      <p className="text-xs leading-relaxed text-[#CFC8C2]">
                        {service.description}
                      </p>
                      <Link
                        href={service.href}
                        className="mt-2.5 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F0441E] transition-colors hover:text-white"
                      >
                        Explore Division
                        <FaArrowRight aria-hidden="true" className="text-[9px]" />
                      </Link>
                    </div>
                    <ServiceVisualMotif index={index} active={isActive} />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Integrated Bottom Editorial CTA */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#2A211C] bg-[#14100D] px-5 py-4 sm:px-6">
        <p className="text-xs tracking-wide text-[#B7AEA7]">
          One partner from brief to breakdown
        </p>
        <Link
          href="/contact"
          className="group inline-flex items-center gap-2 border border-[#F0441E]/50 bg-[#F0441E]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-all duration-200 hover:border-[#F0441E] hover:bg-[#F0441E]"
        >
          Get Quote
          <FaArrowRight
            aria-hidden="true"
            className="text-[10px] text-[#F0441E] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-white"
          />
        </Link>
      </div>
    </div>
  );
}
