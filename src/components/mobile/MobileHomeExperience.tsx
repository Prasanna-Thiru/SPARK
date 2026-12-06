"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  FaArrowRight,
  FaBullhorn,
  FaCalendarAlt,
  FaCamera,
  FaChartLine,
  FaCheck,
  FaCompass,
  FaCogs,
  FaHandshake,
  FaLightbulb,
  FaMobileAlt,
  FaShieldAlt,
  FaUsers,
} from "react-icons/fa";
import SparkContactForm from "@/components/forms/SparkContactForm";

const ease = [0.22, 1, 0.36, 1] as const;

const MOBILE_MARQUEE = [
  "Corporate Conferences",
  "Product Launches",
  "Brand Activations",
  "Mall & Retail Promotions",
  "Social Media & Reels",
  "Trained Event Staffing",
  "Event Production",
  "Lead Generation Drives",
];

const HERO_STATS = [
  { value: "500+", label: "Events" },
  { value: "200+", label: "Campaigns" },
  { value: "50+", label: "Partners" },
  { value: "10+", label: "Years" },
];

const SERVICE_FILTERS = [
  { id: "all", label: "All Services" },
  { id: "events", label: "Events" },
  { id: "activations", label: "Promotions" },
  { id: "digital", label: "Digital" },
  { id: "manpower", label: "Manpower" },
  { id: "media", label: "Production" },
  { id: "leads", label: "Leads" },
];

const MOBILE_SERVICES = [
  {
    id: "events",
    num: "01",
    title: "Event Management",
    subtitle: "Corporate Events • Production & Execution",
    desc: "End-to-end event planning, stage & AV production, vendor coordination, and seamless on-ground show-calling.",
    tags: ["Corporate Events", "Product Launches", "Event Production & Execution"],
    image: "/images/services/event-management.jpg",
    alt: "Corporate conference stage with dramatic vermilion lighting and audience",
    href: "/services#event-management",
    icon: FaCalendarAlt,
  },
  {
    id: "activations",
    num: "02",
    title: "Brand Promotions & Activations",
    subtitle: "Malls • Roadshows • Sampling",
    desc: "High-energy experiential pop-ups, product demos, and interactive campaigns that turn footfall into loyal engagement.",
    tags: ["Brand Promotions", "Mall Activations", "Sampling Drives"],
    image: "/images/services/brand-activation.jpg",
    alt: "Modern mall experiential brand activation pop-up kiosk",
    href: "/services#brand-activation",
    icon: FaBullhorn,
  },
  {
    id: "manpower",
    num: "03",
    title: "Manpower & Staffing",
    subtitle: "Coordinators • Promoters • Hospitality",
    desc: "Briefed, dependable event crew for guest registration, crowd flow, brand promotion, and VIP hospitality.",
    tags: ["Event Crew", "Brand Promoters", "Guest Hospitality"],
    image: "/images/services/manpower-staffing.jpg",
    alt: "Professional event hospitality staff welcoming guests at registration lounge",
    href: "/services#manpower-solutions",
    icon: FaUsers,
  },
  {
    id: "digital",
    num: "04",
    title: "Digital & Social Media",
    subtitle: "Social Media Management • Paid Reach",
    desc: "Consistent social media management, performance creatives, short-form reels, and digital brand growth campaigns.",
    tags: ["Social Media Management", "Digital Marketing", "Reels & Ads"],
    image: "/images/services/digital-marketing.jpg",
    alt: "Creative digital marketing desk with analytics and mobile gimbal setup",
    href: "/services#digital-marketing",
    icon: FaMobileAlt,
  },
  {
    id: "media",
    num: "05",
    title: "Creative & Media Production",
    subtitle: "Photography • Aftermovies • Stage Visuals",
    desc: "Crisp event photography, highlight aftermovies, promotional reels, and visual collateral built to extend reach.",
    tags: ["Event Photography", "Aftermovies", "Campaign Design"],
    image: "/images/services/creative-media.jpg",
    alt: "Camera operator filming a live event on a stabilizer rig",
    href: "/services#creative-media",
    icon: FaCamera,
  },
  {
    id: "leads",
    num: "06",
    title: "Lead Generation",
    subtitle: "Field Outreach • Registrations • ROI",
    desc: "Structured on-ground and digital outreach designed to capture qualified prospects and deliver measurable reporting.",
    tags: ["Lead Generation", "Customer Acquisition", "Live Reporting"],
    image: "/images/services/lead-generation.jpg",
    alt: "Brand representative capturing leads with tablet at exhibition lounge",
    href: "/services#lead-generation",
    icon: FaChartLine,
  },
];

const MIX_OPTIONS = [
  { label: "Event Management", short: "Events" },
  { label: "Brand Activation & Promotions", short: "Promotions" },
  { label: "Digital Marketing", short: "Digital" },
  { label: "Manpower & Staffing", short: "Manpower" },
  { label: "Creative & Media Production", short: "Production" },
];

const ABOUT_PILLARS = [
  {
    icon: FaLightbulb,
    title: "Creativity",
    desc: "Tailored experiential concepts designed for real audience impact.",
  },
  {
    icon: FaCogs,
    title: "Coordination",
    desc: "Structured timelines, vendor sync, and single-window control.",
  },
  {
    icon: FaUsers,
    title: "Professionalism",
    desc: "Briefed ground teams representing your brand with discipline.",
  },
  {
    icon: FaShieldAlt,
    title: "Execution",
    desc: "On-schedule show calling from load-in through final breakdown.",
  },
];

const WHY_ITEMS = [
  {
    icon: FaCogs,
    title: "Reliable Execution",
    desc: "Venue realities, permits, and show-times managed with zero-gap discipline.",
  },
  {
    icon: FaUsers,
    title: "Professional Manpower",
    desc: "Trained coordinators, promoters, and hospitality staff briefed for your brand.",
  },
  {
    icon: FaLightbulb,
    title: "Creative Event Experiences",
    desc: "Interactive stage and ground concepts that turn attendees into advocates.",
  },
  {
    icon: FaHandshake,
    title: "End-to-End Event Solutions",
    desc: "Strategy, production, staffing, and media aligned under one accountable team.",
  },
  {
    icon: FaBullhorn,
    title: "Strategic Brand Promotions",
    desc: "Targeted mall, campus, and digital campaigns engineered for recall and leads.",
  },
  {
    icon: FaChartLine,
    title: "Seamless Coordination",
    desc: "Clear pre-event checklists, live floor updates, and transparent reporting.",
  },
];

const PROCESS_STEPS = [
  { step: "01", title: "Discover", desc: "Align on goals, audience, venue and budget." },
  { step: "02", title: "Strategise", desc: "Build the roadmap, production plan and timelines." },
  { step: "03", title: "Create", desc: "Design visuals, stage flow and campaign assets." },
  { step: "04", title: "Execute", desc: "Deploy teams, vendors and live show management." },
  { step: "05", title: "Measure", desc: "Review reach, leads and operational learnings." },
];

const PORTFOLIO_PILLARS = [
  {
    id: "events",
    category: "Event Management",
    title: "Corporate Summits, Launches & Cultural Fests",
    deliverables: ["Stage & AV Production", "Show Calling", "Vendor Coordination"],
    image: "/images/services/event-management.jpg",
    alt: "Corporate summit stage and live audience lighting",
  },
  {
    id: "promotions",
    category: "Brand Promotions",
    title: "In-Mall Pop-Ups, Roadshows & Sampling Zones",
    deliverables: ["Kiosk Setup", "Live Engagement", "Sampling Ops"],
    image: "/images/services/brand-activation.jpg",
    alt: "Brand activation pop-up kiosk inside shopping mall",
  },
  {
    id: "manpower",
    category: "Manpower Deployment",
    title: "Briefed Event Crew, Check-In & VIP Hospitality",
    deliverables: ["Briefed Promoters", "Guest Check-In", "Floor Supervisors"],
    image: "/images/services/manpower-staffing.jpg",
    alt: "Trained event hospitality staff and registration desk",
  },
  {
    id: "creative",
    category: "Digital & Creative",
    title: "Aftermovies, Reels Production & Campaign Assets",
    deliverables: ["Aftermovies", "Reels & Stills", "Campaign Collateral"],
    image: "/images/services/creative-media.jpg",
    alt: "Live event cinema camera operator filming stage performance",
  },
];

const INDUSTRIES = [
  "Corporate Organisations",
  "Educational Institutions",
  "Retail & Shopping Malls",
  "Consumer Brands & FMCG",
  "Startups & Businesses",
  "Entertainment & Lifestyle",
  "Exhibitions & Trade Shows",
  "Sports & Community",
];

export function MobileHeroContent() {
  const prefersReducedMotion = useReducedMotion();
  const reduceMotion = prefersReducedMotion === true;

  return (
    <div className="relative z-10 mx-auto flex w-full max-w-2xl flex-col px-4 pb-8 pt-[80px] min-[390px]:px-5 min-[390px]:pb-10 min-[390px]:pt-[88px] sm:px-8 sm:pb-12 sm:pt-[96px] lg:hidden">
      {/* Top Location & Brand Tag */}
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease }}
        className="mb-4"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.08] px-3 py-1.5 backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-[#F04419]" />
          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/90 min-[390px]:text-[11px]">
            SPARK • Chennai &amp; Pan-India
          </span>
        </div>
      </motion.div>

      {/* Hero Headline & CTAs */}
      <div>
        <motion.h1
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.06, ease }}
          className="font-serif text-[30px] font-bold leading-[1.06] tracking-tight text-white min-[360px]:text-[34px] min-[390px]:text-[38px] min-[425px]:text-[41px] sm:text-5xl"
        >
          <span className="block">We Don&apos;t Just</span>
          <span className="block">Organize Events.</span>
          <span className="mt-1 block text-[#F04419]">We Create Experiences.</span>
        </motion.h1>

        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.14, ease }}
          className="mt-3.5 max-w-md text-[14px] leading-relaxed text-white/80 min-[390px]:text-[15px] sm:text-base"
        >
          From powerful brand activations to seamless event execution, we bring ideas to life.
        </motion.p>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.22, ease }}
          className="mt-6 flex flex-col gap-3 sm:flex-row"
        >
          <Link
            href="/contact"
            className="inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-2xl bg-[#F04419] px-5 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-white shadow-[0_12px_30px_rgba(240,68,25,0.35)] transition-all duration-200 hover:bg-[#D93A14] active:scale-[0.98] sm:w-auto sm:px-6"
          >
            Let&apos;s Plan Your Event
            <FaArrowRight aria-hidden="true" className="text-[11px]" />
          </Link>
          <a
            href="#mobile-services"
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl border border-white/25 bg-white/[0.07] px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white backdrop-blur-md transition-all duration-200 hover:border-white/45 hover:bg-white/[0.14] active:scale-[0.98] sm:w-auto sm:px-6"
          >
            Explore Our Services
          </a>
        </motion.div>
      </div>

      {/* Bottom First-Screen Metric Strip */}
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.28, ease }}
        className="mt-7 grid grid-cols-4 divide-x divide-white/15 rounded-2xl border border-white/12 bg-black/45 px-2 py-3 backdrop-blur-md"
      >
        {HERO_STATS.map((stat) => (
          <div key={stat.label} className="px-1 text-center">
            <p className="font-stat text-lg font-bold leading-none text-white min-[390px]:text-xl">
              {stat.value}
            </p>
            <p className="mt-1 text-[10px] font-medium uppercase tracking-wider text-white/65">
              {stat.label}
            </p>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export function MobileHomeSections() {
  const prefersReducedMotion = useReducedMotion();
  const reduceMotion = prefersReducedMotion === true;

  const [serviceFilter, setServiceFilter] = useState("all");
  const [selectedMix, setSelectedMix] = useState<string[]>(["Event Management"]);
  const [portfolioFilter, setPortfolioFilter] = useState("all");
  const [briefTrigger, setBriefTrigger] = useState<{ services: string[]; nonce: number }>();

  const visibleServices =
    serviceFilter === "all"
      ? MOBILE_SERVICES
      : MOBILE_SERVICES.filter((s) => s.id === serviceFilter);

  const visiblePortfolio =
    portfolioFilter === "all"
      ? PORTFOLIO_PILLARS
      : PORTFOLIO_PILLARS.filter((p) => p.id === portfolioFilter);

  const toggleMix = (label: string) => {
    setSelectedMix((prev) =>
      prev.includes(label)
        ? prev.length > 1
          ? prev.filter((item) => item !== label)
          : prev
        : [...prev, label]
    );
  };

  const handleLaunchBrief = () => {
    setBriefTrigger({ services: [...selectedMix], nonce: Date.now() });
    const enquirySection = document.getElementById("mobile-enquiry");
    if (enquirySection) {
      enquirySection.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  return (
    <div className="lg:hidden">
      {/* ── MARQUEE ── */}
      <div className="overflow-hidden border-y border-white/10 bg-[#141414] py-3">
        <div className="marquee-track flex w-max items-center gap-6 whitespace-nowrap">
          {[...MOBILE_MARQUEE, ...MOBILE_MARQUEE].map((item, i) => (
            <div key={`${item}-${i}`} className="flex items-center gap-6">
              <span className="font-stat text-[11px] font-semibold uppercase tracking-[0.2em] text-white/75">
                {item}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#F04419]" aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>

      {/* ── SERVICES SECTION — VISUAL CARD EXPERIENCE ── */}
      <section
        id="mobile-services"
        className="scroll-mt-14 bg-brand-light py-12 dark:bg-[#101010] sm:py-16"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease }}
            className="mb-6"
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#F04419]">
              What We Do
            </p>
            <h2 className="mt-1.5 font-serif text-[26px] font-bold leading-tight text-brand-dark dark:text-white min-[390px]:text-3xl">
              Services Built for <span className="text-[#F04419]">Impact</span>
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
              Integrated event production, brand activations, digital reach, and briefed manpower under one roof.
            </p>
          </motion.div>

          {/* Touch-Friendly Filter Strip */}
          <div
            className="no-scrollbar -mx-4 mb-6 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
            role="tablist"
            aria-label="Filter services"
          >
            {SERVICE_FILTERS.map((f) => {
              const active = serviceFilter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setServiceFilter(f.id)}
                  className={`min-h-[40px] shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 active:scale-95 ${
                    active
                      ? "bg-[#F04419] text-white shadow-sm shadow-[#F04419]/30"
                      : "border border-gray-200 bg-white text-gray-700 dark:border-white/10 dark:bg-[#171717] dark:text-gray-300"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          {/* Single-column mobile / 2-col tablet visual cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {visibleServices.map((s, idx) => (
              <motion.article
                key={s.id}
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.4, delay: reduceMotion ? 0 : Math.min(idx * 0.05, 0.2), ease }}
                className="group overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-sm transition-shadow duration-300 hover:shadow-lg dark:border-white/10 dark:bg-[#161616]"
              >
                <Link href={s.href} className="flex h-full flex-col">
                  {/* Visual Image Header */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#121212]">
                    <Image
                      src={s.image}
                      alt={s.alt}
                      fill
                      sizes="(max-width: 639px) 100vw, 50vw"
                      className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/85 via-[#0B0B0B]/20 to-transparent" />
                    <div className="absolute left-3.5 right-3.5 top-3.5 flex items-center justify-between">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-black/50 text-[#F04419] backdrop-blur-md">
                        <s.icon className="text-sm" />
                      </span>
                      <span className="rounded-full border border-white/15 bg-black/50 px-2.5 py-0.5 font-stat text-xs font-bold tracking-wider text-white/90 backdrop-blur-md">
                        {s.num}
                      </span>
                    </div>
                    <p className="absolute bottom-3 left-3.5 right-3.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white/85">
                      {s.subtitle}
                    </p>
                  </div>

                  {/* Body */}
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h3 className="font-serif text-xl font-bold text-brand-dark dark:text-white">
                        {s.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                        {s.desc}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {s.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-gray-100 px-2.5 py-1 text-[11px] font-medium text-gray-700 dark:bg-white/[0.07] dark:text-gray-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-3.5 text-xs font-bold uppercase tracking-[0.12em] text-[#F04419] dark:border-white/10">
                      <span>Explore Service</span>
                      <FaArrowRight className="text-[11px] transition-transform duration-200 group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>

          {/* Compact Custom Service Mix Builder */}
          <div className="mt-6 rounded-2xl border border-[#F04419]/25 bg-white p-5 shadow-sm dark:border-[#F04419]/30 dark:bg-[#151211]">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F04419] text-white">
                <FaCompass className="text-base" />
              </span>
              <div>
                <p className="font-serif text-lg font-bold text-brand-dark dark:text-white">
                  Build Your Custom Mix
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Combine divisions for a tailored proposal.
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {MIX_OPTIONS.map((opt) => {
                const selected = selectedMix.includes(opt.label);
                return (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => toggleMix(opt.label)}
                    className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all active:scale-95 ${
                      selected
                        ? "border-[#F04419] bg-[#F04419] text-white"
                        : "border-gray-200 bg-gray-50 text-gray-700 dark:border-white/15 dark:bg-white/[0.05] dark:text-gray-300"
                    }`}
                  >
                    {selected && <FaCheck className="text-[9px]" />}
                    {opt.short}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleLaunchBrief}
              className="mt-4 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-brand-dark px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#F04419] active:scale-[0.98] dark:bg-white dark:text-brand-dark"
            >
              Launch Brief ({selectedMix.length})
              <FaArrowRight className="text-[10px]" />
            </button>
          </div>
        </div>
      </section>

      {/* ── ABOUT SPARK — BRAND STORYTELLING ── */}
      <section id="mobile-about" className="bg-white py-12 dark:bg-[#0B0B0B] sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease }}
            className="overflow-hidden rounded-3xl border border-gray-200/80 bg-[#111111] p-6 text-white shadow-xl dark:border-white/10 sm:p-8"
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#F04419]">
              About SPARK
            </p>
            <h2 className="mt-2 font-serif text-[25px] font-bold leading-tight min-[390px]:text-3xl">
              Creativity, Coordination &amp;{" "}
              <span className="text-[#F04419]">Execution Together.</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/75">
              Headquartered in Chennai with pan-India delivery, SPARK brings event planning, brand promotions, digital media, and trained manpower together through one accountable team.
            </p>

            {/* 3 Key Facts */}
            <div className="mt-5 grid grid-cols-3 gap-2 rounded-2xl border border-white/10 bg-white/[0.04] p-3 text-center">
              <div>
                <p className="font-stat text-base font-bold text-white">Single-Window</p>
                <p className="text-[10px] uppercase tracking-wider text-white/55">Execution</p>
              </div>
              <div className="border-x border-white/10 px-1">
                <p className="font-stat text-base font-bold text-[#F04419]">5 Divisions</p>
                <p className="text-[10px] uppercase tracking-wider text-white/55">Specialised</p>
              </div>
              <div>
                <p className="font-stat text-base font-bold text-white">Pan-India</p>
                <p className="text-[10px] uppercase tracking-wider text-white/55">Footprint</p>
              </div>
            </div>

            {/* 4 Pillars */}
            <div className="mt-5 grid grid-cols-1 gap-3 min-[380px]:grid-cols-2">
              {ABOUT_PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F04419]/15 text-[#F04419]">
                      <pillar.icon className="text-xs" />
                    </span>
                    <h3 className="font-serif text-base font-semibold text-white">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-white/65">{pillar.desc}</p>
                </div>
              ))}
            </div>

            <Link
              href="/about"
              className="mt-5 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-[#F04419]/40 bg-[#F04419]/10 px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#FF7A59] transition-colors hover:bg-[#F04419] hover:text-white"
            >
              Read Our Story
              <FaArrowRight className="text-[10px]" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section className="relative overflow-hidden bg-brand-dark py-12 text-white sm:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(232,57,14,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(232,57,14,0.04)_1px,transparent_1px)] bg-[size:40px_40px]"
        />
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6">
          <div className="mb-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#F04419]">
              Why Choose Us
            </p>
            <h2 className="mt-1.5 font-serif text-[26px] font-bold leading-tight min-[390px]:text-3xl">
              One Partner. <span className="text-[#F04419]">Multiple Solutions.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {WHY_ITEMS.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.35, delay: reduceMotion ? 0 : idx * 0.04, ease }}
                className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/[0.04] p-4"
              >
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F04419]/15 text-[#F04419]">
                  <item.icon className="text-sm" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white">{item.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-gray-400">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESS TIMELINE ── */}
      <section className="bg-white py-12 dark:bg-[#0B0B0B] sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="mb-7">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#F04419]">
              Our Approach
            </p>
            <h2 className="mt-1.5 font-serif text-[26px] font-bold leading-tight text-brand-dark dark:text-white min-[390px]:text-3xl">
              From Idea to <span className="text-[#F04419]">Impact</span>
            </h2>
          </div>

          <div className="relative space-y-3 pl-5 before:absolute before:bottom-4 before:left-[19px] before:top-4 before:w-px before:bg-gradient-to-b before:from-[#F04419] before:via-[#F04419]/40 before:to-transparent">
            {PROCESS_STEPS.map((p) => (
              <div
                key={p.step}
                className="relative flex items-start gap-3.5 rounded-2xl border border-gray-200/80 bg-brand-light/70 p-4 dark:border-white/10 dark:bg-[#141414]"
              >
                <span className="-ml-9 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F04419] font-stat text-sm font-bold text-white shadow-sm">
                  {p.step}
                </span>
                <div>
                  <h3 className="text-sm font-bold text-brand-dark dark:text-white">
                    {p.title}
                  </h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-gray-600 dark:text-gray-400">
                    {p.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PORTFOLIO / OUR WORK SHOWCASE ── */}
      <section
        id="mobile-portfolio"
        className="bg-brand-light py-12 dark:bg-[#111111] sm:py-16"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#F04419]">
                Our Work
              </p>
              <h2 className="mt-1.5 font-serif text-[26px] font-bold leading-tight text-brand-dark dark:text-white min-[390px]:text-3xl">
                Portfolio <span className="text-[#F04419]">Capabilities</span>
              </h2>
            </div>
            <Link
              href="/portfolio"
              className="shrink-0 text-xs font-bold uppercase tracking-wider text-[#F04419]"
            >
              View All
            </Link>
          </div>

          <div
            className="no-scrollbar -mx-4 mb-5 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0"
            role="tablist"
            aria-label="Filter portfolio capabilities"
          >
            {[
              { id: "all", label: "All" },
              { id: "events", label: "Events" },
              { id: "promotions", label: "Promotions" },
              { id: "manpower", label: "Manpower" },
              { id: "creative", label: "Creative" },
            ].map((tab) => {
              const active = portfolioFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setPortfolioFilter(tab.id)}
                  className={`min-h-[38px] shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                    active
                      ? "bg-brand-dark text-white dark:bg-white dark:text-brand-dark"
                      : "border border-gray-200 bg-white text-gray-700 dark:border-white/10 dark:bg-[#181818] dark:text-gray-300"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Horizontal swipe snap gallery on mobile, 2-col on tablet */}
          <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0">
            {visiblePortfolio.map((item) => (
              <div
                key={item.id}
                className="w-[82vw] max-w-[340px] shrink-0 snap-start overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-sm dark:border-white/10 dark:bg-[#161616] sm:w-auto sm:max-w-none"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#121212]">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 639px) 82vw, 50vw"
                    className="object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                  <span className="absolute left-3.5 top-3.5 rounded-full bg-[#F04419] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                    {item.category}
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="font-serif text-lg font-bold leading-snug text-brand-dark dark:text-white">
                    {item.title}
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {item.deliverables.map((d) => (
                      <span
                        key={d}
                        className="rounded-full bg-gray-100 px-2.5 py-1 text-[11px] font-medium text-gray-600 dark:bg-white/[0.06] dark:text-gray-300"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 rounded-2xl border border-gray-200/80 bg-white p-4 text-center dark:border-white/10 dark:bg-[#161616]">
            <p className="text-xs leading-relaxed text-gray-600 dark:text-gray-400">
              We share verified, client-approved case studies privately on request.
            </p>
            <Link
              href="/contact?service=Event+Management"
              className="mt-3 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#F04419] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-white"
            >
              Request Credentials Deck
              <FaArrowRight className="text-[10px]" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── INDUSTRIES COMPACT GRID ── */}
      <section className="bg-brand-cream py-12 dark:bg-[#141211] sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#F04419]">
                Industries
              </p>
              <h2 className="mt-1.5 font-serif text-[24px] font-bold leading-tight text-brand-dark dark:text-white min-[390px]:text-3xl">
                Across <span className="text-[#F04419]">Every Sector</span>
              </h2>
            </div>
            <Link
              href="/industries"
              className="shrink-0 text-xs font-bold uppercase tracking-wider text-[#F04419]"
            >
              Explore
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {INDUSTRIES.map((ind) => (
              <Link
                key={ind}
                href="/industries"
                className="flex min-h-[48px] items-center justify-between gap-2 rounded-xl border border-brand-primary/15 bg-white px-3 py-2.5 text-xs font-semibold text-gray-800 shadow-sm transition-colors hover:border-[#F04419] hover:text-[#F04419] dark:border-white/10 dark:bg-[#1B1918] dark:text-gray-200"
              >
                <span className="leading-snug">{ind}</span>
                <FaArrowRight className="shrink-0 text-[9px] text-[#F04419]" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── MOBILE CONTACT & LEAD GENERATION ── */}
      <section
        id="mobile-enquiry"
        className="scroll-mt-14 bg-[#0D0D0D] py-12 text-white sm:py-16"
      >
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          <div className="mb-6 text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#F04419]">
              Let&apos;s Plan Your Event
            </p>
            <h2 className="mt-1.5 font-serif text-[28px] font-bold leading-tight text-white min-[390px]:text-3xl">
              Start Your <span className="text-[#F04419]">Project</span>
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-white/70">
              Share your event date, location, and goals — our Chennai team responds within 24 hours.
            </p>
          </div>

          <div className="rounded-3xl border border-gray-200/80 bg-white p-5 text-brand-dark shadow-2xl dark:border-white/10 dark:bg-[#141414] dark:text-white sm:p-8">
            <Suspense
              fallback={
                <div className="py-10 text-center text-sm text-gray-400">
                  Loading enquiry form...
                </div>
              }
            >
              <SparkContactForm briefSelection={briefTrigger} />
            </Suspense>
          </div>
        </div>
      </section>
    </div>
  );
}
