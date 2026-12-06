import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import {
  FaArrowRight,
  FaBullhorn,
  FaCalendarAlt,
  FaCamera,
  FaCheckCircle,
  FaMobileAlt,
  FaUsers,
} from "react-icons/fa";

export const metadata: Metadata = {
  title: "About Spark",
  description:
    "Learn about Spark Event Management — our vision, mission, values and integrated approach to event management and marketing solutions in Chennai.",
};

const HIGHLIGHTS = [
  { label: "Execution Model", value: "Single-Window", desc: "Strategy, creative, staffing & ops under one roof." },
  { label: "Specialised Teams", value: "5 Divisions", desc: "Events, Digital, Promotions, Workforce & Media." },
  { label: "Service Footprint", value: "Pan-India", desc: "Headquartered in Chennai with multi-city delivery." },
];

const VALUES = [
  { title: "Creativity",      desc: "We approach every brief with fresh ideas and tailored experiential concepts." },
  { title: "Professionalism", desc: "We maintain clear communication, accountability and disciplined execution." },
  { title: "Teamwork",        desc: "We believe seamless experiences come from aligned coordinators, vendors and crew." },
  { title: "Commitment",      desc: "We treat client milestones, brand guidelines and show-times as non-negotiable." },
  { title: "Adaptability",    desc: "We customise setups rapidly around venue realities, scale and audience dynamics." },
  { title: "Growth",          desc: "We continuously refine our production playbooks, creative craft and team training." },
];

const MISSION = [
  "Deliver professionally managed events and brand campaigns on schedule.",
  "Help brands build genuine engagement with their target audiences.",
  "Provide dependable, briefed manpower and on-ground operational support.",
  "Unite creative storytelling, digital reach and live execution seamlessly.",
  "Build long-term client partnerships rooted in quality and transparency.",
];

const DIVISIONS = [
  {
    name: "Spark Events",
    desc: "End-to-end event planning, production and show management.",
    href: "/services#event-management",
    icon: FaCalendarAlt,
  },
  {
    name: "Spark Digital",
    desc: "Social media management, reels and digital brand campaigns.",
    href: "/services#digital-marketing",
    icon: FaMobileAlt,
  },
  {
    name: "Spark Promotions",
    desc: "Brand activations, mall campaigns, sampling and roadshows.",
    href: "/services#brand-activation",
    icon: FaBullhorn,
  },
  {
    name: "Spark Workforce",
    desc: "Trained coordinators, promoters, hosts and staffing teams.",
    href: "/services#manpower-solutions",
    icon: FaUsers,
  },
  {
    name: "Spark Media",
    desc: "Event photography, videography, aftermovies and design.",
    href: "/services#creative-media",
    icon: FaCamera,
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About"
        highlight="Spark"
        subtitle="Bringing Creativity, Coordination and Execution Together."
        breadcrumb="About Us"
      />

      {/* Executive Highlights */}
      <section className="border-b border-gray-200/80 bg-brand-light py-8 transition-colors duration-300 dark:border-white/10 dark:bg-[#111111]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 divide-y divide-gray-200 dark:divide-white/10 md:grid-cols-3 md:gap-6 md:divide-x md:divide-y-0">
            {HIGHLIGHTS.map((h) => (
              <div key={h.label} className="pt-4 first:pt-0 md:px-6 md:pt-0 first:md:pl-0 last:md:pr-0">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-primary">
                  {h.label}
                </p>
                <p className="mt-1 font-stat text-2xl font-bold text-brand-dark dark:text-white">
                  {h.value}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-gray-500 dark:text-gray-400">
                  {h.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="section-pad bg-white transition-colors duration-300 dark:bg-[#0B0B0B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <p className="section-subtitle">Who We Are</p>
              <h2 className="section-title mb-5">
                An Integrated Event &amp; <span className="text-brand-primary">Marketing Partner</span>
              </h2>
              <div className="space-y-4 text-gray-600 dark:text-gray-400 leading-relaxed">
                <p>
                  Spark Event Management is an event management and marketing solutions company focused on creating meaningful experiences and helping brands connect with people.
                </p>
                <p>
                  We bring together event planning, digital marketing, brand promotions, creative production and manpower coordination to provide integrated solutions for businesses and organisations.
                </p>
                <p>
                  Our approach combines creative ideas with practical execution. Successful events and marketing campaigns require more than strong concepts — they require structured planning, clear communication, teamwork and attention to every on-ground detail.
                </p>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-[#121212] p-8 sm:p-10 text-white shadow-xl">
              <p className="text-brand-primary text-xs font-semibold uppercase tracking-widest mb-3">
                Our Vision
              </p>
              <p className="font-serif text-xl sm:text-2xl font-bold mb-6 leading-relaxed">
                To become a trusted and recognised event management and marketing partner, delivering creative experiences and impactful brand solutions across India.
              </p>
              <div className="h-px bg-white/10 mb-6" />
              <p className="text-brand-primary text-xs font-semibold uppercase tracking-widest mb-4">
                Our Mission
              </p>
              <ul className="space-y-3">
                {MISSION.map((m) => (
                  <li key={m} className="flex gap-3 text-sm text-gray-300">
                    <FaCheckCircle className="text-brand-primary shrink-0 mt-0.5" />
                    {m}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-pad bg-brand-light transition-colors duration-300 dark:bg-[#111111]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-14">
            <p className="section-subtitle">What Drives Us</p>
            <h2 className="section-title">
              Our Core <span className="text-brand-primary">Values</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {VALUES.map((v, i) => (
              <div key={v.title} className="card p-7 hover:-translate-y-1">
                <span className="font-stat text-4xl font-bold text-brand-primary/25 block mb-3">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-serif text-lg font-bold text-brand-dark dark:text-white mb-2">
                  {v.title}
                </h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Divisions */}
      <section className="section-pad bg-white transition-colors duration-300 dark:bg-[#0B0B0B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-14">
            <p className="section-subtitle">Our Divisions</p>
            <h2 className="section-title">
              Specialised <span className="text-brand-primary">Service Teams</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 min-[420px]:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
            {DIVISIONS.map((d) => (
              <Link
                key={d.name}
                href={d.href}
                className="group flex flex-col justify-between rounded-2xl border border-gray-200/80 bg-white p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-brand-primary/40 hover:shadow-lg dark:border-white/10 dark:bg-[#141414]"
              >
                <div>
                  <div className="w-11 h-11 rounded-xl bg-brand-primary/10 flex items-center justify-center mx-auto mb-4 transition-colors duration-300 group-hover:bg-brand-primary">
                    <d.icon className="text-brand-primary text-base transition-colors duration-300 group-hover:text-white" />
                  </div>
                  <h3 className="font-semibold text-brand-dark dark:text-white text-sm mb-2">
                    {d.name}
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400 text-xs leading-relaxed">
                    {d.desc}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center justify-center gap-1 text-[11px] font-semibold text-brand-primary">
                  Explore <FaArrowRight className="text-[9px] transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-pad bg-[#0D0D0D]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-br from-[#F04419] via-[#E8390E] to-[#B92805] px-6 py-12 text-center shadow-2xl sm:px-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Work Together?
            </h2>
            <p className="text-white/85 text-base sm:text-lg mb-8 max-w-2xl mx-auto">
              Let&apos;s discuss your next event, campaign or project. Our team is ready to collaborate.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-3.5 text-base font-semibold text-[#C42D08] shadow-lg transition-all hover:-translate-y-0.5 hover:bg-brand-cream"
              >
                Contact Our Team <FaArrowRight className="text-xs" />
              </Link>
              <Link href="/services" className="btn-secondary text-base px-8 py-3.5">
                Our Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
