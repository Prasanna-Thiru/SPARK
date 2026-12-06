"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  FaArrowRight,
  FaBullhorn,
  FaCalendarAlt,
  FaCamera,
  FaFolderOpen,
  FaUsers,
} from "react-icons/fa";

const CATEGORIES = [
  {
    id: "events",
    title: "Event Management",
    desc: "Corporate summits, conferences, college cultural fests, product launches and award nights.",
    deliverables: ["Stage & AV Production", "Show Calling", "Vendor Coordination"],
    icon: FaCalendarAlt,
    image: "/images/services/event-management.jpg",
  },
  {
    id: "promotions",
    title: "Brand Promotions",
    desc: "Product activations, in-mall pop-ups, sampling drives and high-footfall engagement zones.",
    deliverables: ["Kiosk Setup", "Live Engagement", "Sampling Ops"],
    icon: FaBullhorn,
    image: "/images/services/brand-activation.jpg",
  },
  {
    id: "manpower",
    title: "Manpower Deployment",
    desc: "Trained event crew, registration desks, brand promoters, hosts and hospitality teams.",
    deliverables: ["Briefed Promoters", "Guest Check-In", "Floor Supervisors"],
    icon: FaUsers,
    image: "/images/services/manpower-staffing.jpg",
  },
  {
    id: "creative",
    title: "Digital & Creative",
    desc: "Social media campaign creatives, event photography, highlight reels and launch visuals.",
    deliverables: ["Aftermovies", "Reels & Stills", "Campaign Collateral"],
    icon: FaCamera,
    image: "/images/services/creative-media.jpg",
  },
];

const FILTERS = ["All", "Event Management", "Brand Promotions", "Manpower Deployment", "Digital & Creative"];

export default function PortfolioShowcase() {
  const [activeFilter, setActiveFilter] = useState("All");

  const visibleCategories =
    activeFilter === "All"
      ? CATEGORIES
      : CATEGORIES.filter((c) => c.title === activeFilter);

  return (
    <>
      {/* Categories */}
      <section className="section-pad bg-white transition-colors duration-300 dark:bg-[#0B0B0B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12">
            <div>
              <p className="section-subtitle">What We&apos;ve Done</p>
              <h2 className="section-title">
                Portfolio <span className="text-brand-primary">Capabilities</span>
              </h2>
            </div>

            <div className="no-scrollbar -mx-4 flex items-center gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:flex-wrap md:overflow-visible md:px-0" role="tablist" aria-label="Filter portfolio categories">
              {FILTERS.map((filter) => {
                const active = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveFilter(filter)}
                    className={`min-h-[40px] shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                      active
                        ? "bg-brand-primary text-white shadow-sm"
                        : "border border-gray-200 bg-white text-gray-600 hover:border-brand-primary hover:text-brand-primary dark:border-white/10 dark:bg-[#161616] dark:text-gray-300"
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {visibleCategories.map((c) => (
              <div
                key={c.id}
                className="card flex flex-col justify-between overflow-hidden p-5 sm:p-7 hover:-translate-y-1"
              >
                <div>
                  <div className="relative -mx-5 -mt-5 mb-5 aspect-[16/10] overflow-hidden bg-[#121212] sm:-mx-7 sm:-mt-7 lg:hidden">
                    <Image
                      src={c.image}
                      alt={c.title}
                      fill
                      sizes="(max-width: 639px) 100vw, 50vw"
                      className="object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-brand-primary/10 flex items-center justify-center mb-5">
                    <c.icon className="text-brand-primary text-lg" />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-brand-dark dark:text-white mb-2">
                    {c.title}
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-5">
                    {c.desc}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-gray-100 dark:border-white/10">
                  {c.deliverables.map((d) => (
                    <span
                      key={d}
                      className="rounded-full bg-gray-100 px-2.5 py-1 text-[11px] font-medium text-gray-600 dark:bg-white/[0.06] dark:text-gray-300"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Showcase Deck Notice */}
      <section className="section-pad bg-brand-light transition-colors duration-300 dark:bg-[#111111]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-gray-200/80 bg-white p-8 sm:p-12 text-center shadow-sm dark:border-white/10 dark:bg-[#161616]">
            <div className="w-16 h-16 rounded-2xl bg-brand-primary/10 flex items-center justify-center mx-auto mb-6">
              <FaFolderOpen className="text-2xl text-brand-primary" />
            </div>
            <p className="section-subtitle">Case Studies</p>
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-brand-dark dark:text-white mb-4">
              Curated Showcase Publishing Soon
            </h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
              We publish only verified, client-approved event photography, campaign breakdowns and highlight reels. Our full digital case study archive is currently being curated.
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-8">
              Need references for an upcoming RFP or brand campaign? Request our private credentials deck directly.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link href="/contact?service=Event+Management" className="btn-primary">
                Request Credentials Deck <FaArrowRight className="text-xs" />
              </Link>
              <Link href="/services" className="btn-outline">
                Explore Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
