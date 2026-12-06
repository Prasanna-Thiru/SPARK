"use client";

import Link from "next/link";
import Image from "next/image";
import { type Variants, motion, useReducedMotion } from "framer-motion";
import {
  FaArrowRight,
  FaBullhorn,
  FaCalendarAlt,
  FaCamera,
  FaChartLine,
  FaCheckCircle,
  FaMobileAlt,
  FaUsers,
} from "react-icons/fa";
import AgencyDeskShowcase from "@/components/sections/AgencyDeskShowcase";
import AnimatedDivisionsGrid from "@/components/sections/AnimatedDivisionsGrid";
import {
  MobileHeroContent,
  MobileHomeSections,
} from "@/components/mobile/MobileHomeExperience";

// ── Animation helpers ─────────────────────────────────────────────────────────
const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
};

const cardAnim: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease } },
};

const stagger = (d = 0.06): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: d } },
});

function Reveal({
  children,
  variants = fadeUp,
  className = "",
  reduceMotion = false,
}: {
  children: React.ReactNode;
  variants?: Variants;
  className?: string;
  reduceMotion?: boolean;
}) {
  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.12 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ── Data ──────────────────────────────────────────────────────────────────────
const MARQUEE_ITEMS = [
  "Corporate Conferences",
  "Product Launches",
  "Brand Activations",
  "Campus Festivals",
  "Mall & Retail Promotions",
  "Exhibitions & Trade Shows",
  "Digital & Reels Campaigns",
  "Trained Event Staffing",
  "Roadshows & Sampling",
  "Lead Generation Drives",
];

const SERVICES = [
  {
    num: "01",
    icon: FaCalendarAlt,
    title: "Event Management",
    desc: "End-to-end event planning, stage production, vendor coordination and flawless on-ground execution.",
    tags: ["Corporate Events", "Product Launches", "Exhibitions"],
    href: "/services#event-management",
    accent: "from-brand-primary/15 via-brand-primary/5 to-transparent",
  },
  {
    num: "02",
    icon: FaMobileAlt,
    title: "Digital Marketing",
    desc: "Social media management, paid campaign support, reels production and online brand growth.",
    tags: ["Social Media", "Reels & Content", "Paid Ads"],
    href: "/services#digital-marketing",
    accent: "from-orange-500/15 via-orange-500/5 to-transparent",
  },
  {
    num: "03",
    icon: FaBullhorn,
    title: "Brand Activation",
    desc: "High-energy promotional experiences, demos and sampling that connect brands directly with audiences.",
    tags: ["Mall Activations", "Roadshows", "Sampling"],
    href: "/services#brand-activation",
    accent: "from-red-500/15 via-red-500/5 to-transparent",
  },
  {
    num: "04",
    icon: FaUsers,
    title: "Manpower & Staffing",
    desc: "Briefed, dependable teams for registrations, crowd management, hospitality and field campaigns.",
    tags: ["Promoters", "Coordinators", "Hospitality"],
    href: "/services#manpower-solutions",
    accent: "from-amber-500/15 via-amber-500/5 to-transparent",
  },
  {
    num: "05",
    icon: FaCamera,
    title: "Creative & Media",
    desc: "Photography, videography, event aftermovies, posters and visual assets built to capture attention.",
    tags: ["Photography", "Aftermovies", "Brand Design"],
    href: "/services#creative-media",
    accent: "from-rose-500/15 via-rose-500/5 to-transparent",
  },
  {
    num: "06",
    icon: FaChartLine,
    title: "Lead Generation",
    desc: "Structured on-ground and digital outreach designed to capture qualified prospects and drive ROI.",
    tags: ["Field Outreach", "Registrations", "Reporting"],
    href: "/services#lead-generation",
    accent: "from-emerald-500/15 via-emerald-500/5 to-transparent",
  },
];

const WHY_SPARK = [
  {
    title: "Single-Window Execution",
    desc: "Plan events, creatives, staffing and digital promotions through one accountable team.",
  },
  {
    title: "Ideas Backed by Ops",
    desc: "Concepts designed for real-world timelines, venues, permits and budgets.",
  },
  {
    title: "Disciplined Ground Teams",
    desc: "Briefed coordinators, promoters and crew who represent your brand professionally.",
  },
  {
    title: "Tailored Scale",
    desc: "Flexible setups for boutique launches, multi-city activations or large campus fests.",
  },
  {
    title: "Audience-First Design",
    desc: "Interactive touchpoints that turn passive attendees into engaged brand advocates.",
  },
  {
    title: "Transparent Reporting",
    desc: "Clear pre-event checklists, live updates and post-campaign outcome summaries.",
  },
];

const PROCESS = [
  { step: "01", title: "Discover", desc: "Align on goals, audience, venue and budget." },
  { step: "02", title: "Strategise", desc: "Build the roadmap, production plan and timelines." },
  { step: "03", title: "Create", desc: "Design visuals, stage flow and campaign assets." },
  { step: "04", title: "Execute", desc: "Deploy teams, vendors and live show management." },
  { step: "05", title: "Measure", desc: "Review reach, leads and operational learnings." },
];

const STATS = [
  { value: "500+", label: "Events Executed", sub: "Corporate, campus & public" },
  { value: "200+", label: "Brand Campaigns", sub: "Activations & digital" },
  { value: "50+", label: "Client Partners", sub: "Across Tamil Nadu & India" },
  { value: "10+", label: "Years Experience", sub: "On-ground & creative ops" },
];

const INDUSTRIES = [
  "Corporate Organisations",
  "Educational Institutions",
  "Retail & Shopping Malls",
  "Consumer Brands & FMCG",
  "Startups & Growing Businesses",
  "Entertainment & Lifestyle",
  "Exhibitions & Trade Shows",
  "Sports & Community Events",
  "Hospitality & Tourism",
];

const EVENT_HERO_IMAGE =
  "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3";

// ── Page ──────────────────────────────────────────────────────────────────────
export default function HomePage() {
  const prefersReducedMotion = useReducedMotion();
  const reduceMotion = prefersReducedMotion === true;

  return (
    <>
      {/* ── HERO ── */}
      <section className="relative isolate overflow-hidden bg-[#0B0B0B] text-white">
        {/* Background Media (static composite layers to prevent GPU/backdrop flicker) */}
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <Image
            src={`${EVENT_HERO_IMAGE}?auto=format&fit=crop&w=1600&q=85`}
            alt=""
            aria-hidden="true"
            fill
            priority
            sizes="100vw"
            className="mobile-hero-zoom lg:animate-none scale-[1.03] object-cover object-center saturate-[0.95]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0B]/95 via-[#0B0B0B]/80 to-[#0B0B0B]/55" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-transparent to-[#0B0B0B]/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/45 to-[#0B0B0B]/60 lg:hidden" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_35%,rgba(240,68,25,0.22),transparent_48%)]" />
        </div>

        {/* Mobile Hero Foreground (< 1024px) */}
        <MobileHeroContent />

        {/* Desktop Hero Foreground (>= 1024px) */}
        <div className="relative z-10 mx-auto hidden w-full max-w-[1320px] flex-col justify-center px-5 pb-14 pt-28 sm:px-7 lg:flex lg:min-h-[90vh] lg:px-8 lg:py-28">
          <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.08] px-3.5 py-1.5">
                <span className="h-2 w-2 rounded-full bg-[#F04419]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/90">
                  Chennai &amp; Pan-India Execution
                </span>
              </div>

              <h1 className="mb-5 font-serif text-[38px] font-bold leading-[1.03] tracking-tight text-white min-[390px]:text-[44px] sm:text-5xl lg:text-6xl xl:text-[66px]">
                <span className="block">We Create Experiences</span>
                <span className="block text-[#F04419]">That Bring Brands to Life.</span>
              </h1>

              <p className="mb-8 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
                From corporate summits and product launches to brand activations, digital marketing and trained on-ground manpower —{" "}
                <span className="font-medium text-white">SPARK</span> turns ambitious ideas into memorable, measurable outcomes.
              </p>

              <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <Link
                  href="/contact"
                  className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl bg-[#F04419] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(240,68,25,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#D93A14] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F04419] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0B0B]"
                >
                  Start Your Project
                  <FaArrowRight aria-hidden="true" className="text-xs" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/[0.06] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:border-white/45 hover:bg-white/[0.12] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                >
                  Explore Services
                </Link>
                <Link
                  href="/portfolio"
                  className="inline-flex min-h-12 items-center justify-center gap-1.5 px-3 py-2 text-sm font-medium text-white/75 transition-colors hover:text-white"
                >
                  View Portfolio <FaArrowRight aria-hidden="true" className="text-[11px]" />
                </Link>
              </div>
            </div>

            {/* Right Spotlight Panel */}
            <div className="lg:col-span-5">
              <AgencyDeskShowcase />
            </div>
          </div>
        </div>
      </section>

      {/* ── MOBILE-FIRST SECTIONS (< 1024px) ── */}
      <MobileHomeSections />

      {/* ── DESKTOP SECTIONS (>= 1024px) — PRESERVED UNCHANGED ── */}
      <div className="hidden lg:block">
      {/* ── CAPABILITIES MARQUEE ── */}
      <div className="border-y border-white/10 bg-[#141414] py-3.5 overflow-hidden">
        <div className="marquee-track flex w-max items-center gap-8 whitespace-nowrap">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <div key={`${item}-${i}`} className="flex items-center gap-8">
              <span className="font-stat text-xs font-semibold uppercase tracking-[0.22em] text-white/75">
                {item}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#F04419]" aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>

      {/* ── STATS STRIP ── */}
      <section className="bg-brand-primary overflow-hidden py-8 md:py-11">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-0 md:divide-x md:divide-white/20">
            {STATS.map((s) => (
              <div key={s.label} className="px-4 text-center">
                <p className="font-stat text-4xl font-bold text-white md:text-5xl">{s.value}</p>
                <p className="mt-1 text-sm font-semibold text-white">{s.label}</p>
                <p className="text-xs text-white/75">{s.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── INTERACTIVE ANIMATED DIVISIONS GRID ── */}
      <AnimatedDivisionsGrid />

      {/* ── SERVICES GRID ── */}
      <section className="section-pad bg-brand-light overflow-hidden py-14 dark:bg-[#111111] md:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal
            reduceMotion={reduceMotion}
            className="mb-10 flex flex-col items-start justify-between gap-4 md:mb-14 md:flex-row md:items-end"
          >
            <div>
              <p className="section-subtitle">What We Do</p>
              <h2 className="section-title">
                Our Core <span className="text-brand-primary">Services</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-gray-500 dark:text-gray-400">
              Six integrated service areas engineered to cover strategy, creative production, staffing and live execution.
            </p>
          </Reveal>

          <motion.div
            className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
            variants={reduceMotion ? undefined : stagger(0.06)}
            initial={reduceMotion ? false : "hidden"}
            whileInView={reduceMotion ? undefined : "show"}
            viewport={{ once: true, amount: 0.1 }}
          >
            {SERVICES.map((s) => (
              <motion.div key={s.num} variants={reduceMotion ? undefined : cardAnim}>
                <Link
                  href={s.href}
                  className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-gray-200/80 bg-white p-7 transition-all duration-200 hover:-translate-y-1 hover:border-brand-primary/40 hover:shadow-xl dark:border-white/10 dark:bg-[#161616] dark:hover:border-brand-primary/50"
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${s.accent} opacity-0 transition-opacity duration-200 group-hover:opacity-100`}
                  />
                  <div className="relative">
                    <div className="mb-5 flex items-start justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-primary/10 transition-colors duration-200 group-hover:bg-brand-primary">
                        <s.icon className="text-lg text-brand-primary transition-colors duration-200 group-hover:text-white" />
                      </div>
                      <span className="font-stat text-4xl font-bold text-gray-200 transition-colors duration-200 group-hover:text-brand-primary/25 dark:text-white/10">
                        {s.num}
                      </span>
                    </div>
                    <h3 className="mb-2 font-serif text-xl font-bold text-brand-dark dark:text-white">
                      {s.title}
                    </h3>
                    <p className="mb-5 text-sm leading-relaxed text-gray-500 dark:text-gray-400">{s.desc}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {s.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-gray-100 px-2.5 py-1 text-[11px] font-medium text-gray-600 transition-colors group-hover:bg-white/90 dark:bg-white/[0.07] dark:text-gray-300 dark:group-hover:bg-white/15"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="relative mt-6 flex items-center gap-1.5 border-t border-gray-100 pt-4 text-xs font-semibold text-brand-primary dark:border-white/10">
                    Explore service
                    <FaArrowRight className="text-[10px] transition-transform duration-200 group-hover:translate-x-1" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>

          <div className="mt-10 text-center">
            <Link href="/services" className="btn-outline">
              View All Services &amp; Deliverables
            </Link>
          </div>
        </div>
      </section>

      {/* ── WHY SPARK ── */}
      <section className="section-pad relative overflow-hidden bg-brand-dark py-14 md:py-20 lg:py-24">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(232,57,14,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(232,57,14,0.04)_1px,transparent_1px)] bg-[size:48px_48px]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal reduceMotion={reduceMotion} className="lg:col-span-4">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-brand-primary">
                Why Choose Us
              </p>
              <h2 className="mb-5 font-serif text-3xl font-bold text-white md:text-4xl">
                One Partner.
                <br />
                <span className="text-brand-primary">Multiple Solutions.</span>
              </h2>
              <p className="mb-8 text-sm leading-relaxed text-gray-400">
                Choosing the right event and marketing partner saves coordination overhead and elevates brand consistency. SPARK aligns strategy, creative and ground execution under one roof.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-xl border border-brand-primary/40 bg-brand-primary/10 px-5 py-2.5 text-sm font-semibold text-brand-primary transition-all duration-200 hover:bg-brand-primary hover:text-white"
              >
                About Spark <FaArrowRight className="text-xs" />
              </Link>
            </Reveal>

            <motion.div
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8"
              variants={reduceMotion ? undefined : stagger(0.06)}
              initial={reduceMotion ? false : "hidden"}
              whileInView={reduceMotion ? undefined : "show"}
              viewport={{ once: true, amount: 0.1 }}
            >
              {WHY_SPARK.map((item) => (
                <motion.div
                  key={item.title}
                  variants={reduceMotion ? undefined : cardAnim}
                  className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition-colors duration-200 hover:border-brand-primary/40 hover:bg-white/[0.08]"
                >
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-primary/15">
                    <FaCheckCircle className="text-sm text-brand-primary" />
                  </div>
                  <div>
                    <h3 className="mb-1 text-sm font-semibold text-white">{item.title}</h3>
                    <p className="text-xs leading-relaxed text-gray-400">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section className="section-pad overflow-hidden bg-white py-14 dark:bg-[#0B0B0B] md:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal reduceMotion={reduceMotion} className="mb-10 text-center md:mb-14">
            <p className="section-subtitle">Our Approach</p>
            <h2 className="section-title">
              From Idea to <span className="text-brand-primary">Impact</span>
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-gray-500 dark:text-gray-400">
              A clear five-step workflow that keeps timelines tight, teams aligned and outcomes measurable.
            </p>
          </Reveal>

          <motion.div
            className="relative grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-5"
            variants={reduceMotion ? undefined : stagger(0.06)}
            initial={reduceMotion ? false : "hidden"}
            whileInView={reduceMotion ? undefined : "show"}
            viewport={{ once: true, amount: 0.1 }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-10 right-10 top-12 hidden h-px bg-gradient-to-r from-brand-primary/10 via-brand-primary/40 to-brand-primary/10 lg:block"
            />
            {PROCESS.map((p) => (
              <motion.div
                key={p.step}
                variants={reduceMotion ? undefined : cardAnim}
                className="relative"
              >
                <div className="group h-full rounded-2xl border border-gray-200/80 bg-white p-6 text-center transition-all duration-200 hover:-translate-y-1 hover:border-brand-primary/40 hover:shadow-lg dark:border-white/10 dark:bg-[#141414]">
                  <div className="relative z-10 mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-primary/10 transition-colors duration-200 group-hover:bg-brand-primary">
                    <span className="font-stat font-bold text-brand-primary transition-colors duration-200 group-hover:text-white">
                      {p.step}
                    </span>
                  </div>
                  <h3 className="mb-2 text-base font-semibold text-brand-dark dark:text-white">{p.title}</h3>
                  <p className="text-xs leading-relaxed text-gray-500 dark:text-gray-400">{p.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── INDUSTRIES ── */}
      <section className="section-pad overflow-hidden bg-brand-cream py-14 dark:bg-[#121212] md:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal reduceMotion={reduceMotion} className="lg:col-span-4">
              <p className="section-subtitle">Industries We Serve</p>
              <h2 className="section-title mb-4">
                Working Across <span className="text-brand-primary">Multiple Sectors</span>
              </h2>
              <p className="mb-6 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                From corporate boardrooms to college campuses, from retail malls to outdoor marathons — Spark delivers tailored execution across every sector.
              </p>
              <Link
                href="/industries"
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand-primary transition-all hover:gap-3"
              >
                Explore All Industries <FaArrowRight className="text-xs" />
              </Link>
            </Reveal>

            <motion.div
              className="grid grid-cols-1 gap-3 min-[460px]:grid-cols-2 sm:grid-cols-3 lg:col-span-8"
              variants={reduceMotion ? undefined : stagger(0.04)}
              initial={reduceMotion ? false : "hidden"}
              whileInView={reduceMotion ? undefined : "show"}
              viewport={{ once: true, amount: 0.1 }}
            >
              {INDUSTRIES.map((ind) => (
                <motion.div key={ind} variants={reduceMotion ? undefined : cardAnim}>
                  <Link
                    href="/industries"
                    className="flex h-full items-center justify-between rounded-xl border border-brand-primary/15 bg-white px-4 py-3.5 text-sm font-medium text-gray-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-primary hover:text-brand-primary hover:shadow-sm dark:border-white/10 dark:bg-[#1A1A1A] dark:text-gray-200 dark:hover:border-brand-primary"
                  >
                    <span>{ind}</span>
                    <FaArrowRight className="shrink-0 text-[10px] opacity-40" />
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="section-pad relative overflow-hidden bg-[#0D0D0D] py-14 md:py-20 lg:py-24">
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#F04419] via-[#E8390E] to-[#B92805] px-6 py-12 text-center shadow-2xl sm:px-12 md:py-16">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.2),transparent_55%)]" />
            <div className="relative">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-white/80">
                Let&apos;s Collaborate
              </p>
              <h2 className="mb-5 font-serif text-3xl font-bold leading-tight text-white md:text-5xl">
                Have an Idea?
                <br />
                Let&apos;s Make It Happen.
              </h2>
              <p className="mx-auto mb-8 max-w-2xl text-base leading-relaxed text-white/85 md:text-lg">
                Whether you are planning a corporate event, launching a product, running a mall activation or looking for dependable event manpower, SPARK is ready to execute.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-3.5 text-base font-semibold text-[#C42D08] shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-cream"
                >
                  Contact Our Team <FaArrowRight className="text-xs" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/35 bg-white/10 px-8 py-3.5 text-base font-semibold text-white transition-all duration-200 hover:bg-white/20"
                >
                  Our Services
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      </div>
    </>
  );
}
