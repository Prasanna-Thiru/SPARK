import type { Metadata } from "next";
import Link from "next/link";
import type { IconType } from "react-icons";
import { FaArrowRight } from "react-icons/fa";
import {
  FiActivity,
  FiBookOpen,
  FiBriefcase,
  FiGrid,
  FiMapPin,
  FiMusic,
  FiPackage,
  FiShoppingBag,
  FiTrendingUp,
} from "react-icons/fi";
import PageHero from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description:
    "Spark Event Management works across corporate, education, retail, FMCG, entertainment, exhibitions, sports and hospitality sectors.",
};

const INDUSTRIES: { icon: IconType; title: string; desc: string; focus: string }[] = [
  {
    icon: FiBriefcase,
    title: "Corporate Organisations",
    desc: "Conferences, seminars, employee engagement events, annual celebrations and award ceremonies.",
    focus: "Summits • Townhalls • Offsites",
  },
  {
    icon: FiBookOpen,
    title: "Educational Institutions",
    desc: "College culturals, technical symposiums, workshops, freshers' events and campus promotions.",
    focus: "Campus Fests • Youth Activations",
  },
  {
    icon: FiShoppingBag,
    title: "Retail & Shopping Malls",
    desc: "In-store promotions, mall activations, product demonstrations and customer engagement activities.",
    focus: "Mall Pop-Ups • Weekend Crowd Ops",
  },
  {
    icon: FiPackage,
    title: "Consumer Brands & FMCG",
    desc: "Product launches, sampling campaigns, roadshows and brand activation events.",
    focus: "Sampling • Van Campaigns",
  },
  {
    icon: FiTrendingUp,
    title: "Startups & Growing Businesses",
    desc: "Brand launches, promotional campaigns, lead generation and marketing support.",
    focus: "GTM Launches • Lead Drives",
  },
  {
    icon: FiMusic,
    title: "Entertainment & Lifestyle",
    desc: "Event production, promotional campaigns, media coverage and audience engagement.",
    focus: "Live Shows • Media Reels",
  },
  {
    icon: FiGrid,
    title: "Exhibitions & Trade Shows",
    desc: "Stall coordination, exhibition staffing, visitor registration and brand representation.",
    focus: "Expo Booths • Registration Crew",
  },
  {
    icon: FiActivity,
    title: "Sports & Community Events",
    desc: "Sports events, marathons, cycling events, participant registration and event manpower.",
    focus: "Marathons • Crowd Logistics",
  },
  {
    icon: FiMapPin,
    title: "Hospitality & Tourism",
    desc: "Event coordination, hospitality staffing, guest management and promotional activities.",
    focus: "Guest Desk • Concierge Teams",
  },
];

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        title="Industries"
        highlight="We Serve"
        subtitle="Supporting businesses and organisations across multiple sectors."
        breadcrumb="Industries"
      />

      <section className="section-pad bg-white transition-colors duration-300 dark:bg-[#0B0B0B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-14">
            <p className="section-subtitle">Our Reach</p>
            <h2 className="section-title">
              Working Across <span className="text-brand-primary">Multiple Sectors</span>
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-gray-500 dark:text-gray-400">
              Every sector brings unique venue rules, audience expectations and brand standards — our teams adapt seamlessly to each environment.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {INDUSTRIES.map((ind) => (
              <div
                key={ind.title}
                className="card flex flex-col justify-between p-7 hover:-translate-y-1"
              >
                <div>
                  <div
                    aria-hidden="true"
                    className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-[#F04419]/20 bg-[#F04419]/10 text-[#F04419]"
                  >
                    <ind.icon className="h-5 w-5" strokeWidth={1.8} />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-brand-dark dark:text-white mb-2">
                    {ind.title}
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-4">
                    {ind.desc}
                  </p>
                </div>
                <p className="border-t border-gray-100 pt-3 text-[11px] font-semibold uppercase tracking-wider text-brand-primary dark:border-white/10">
                  {ind.focus}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership */}
      <section className="section-pad bg-[#0D0D0D]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-br from-[#F04419] via-[#E8390E] to-[#B92805] px-6 py-12 text-center shadow-2xl sm:px-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Partner with Spark?
            </h2>
            <p className="text-white/85 text-base sm:text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
              Whether you are a growing startup, an established organisation or a brand planning its next major campaign, Spark is ready to support your goals.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-3.5 text-base font-semibold text-[#C42D08] shadow-lg transition-all hover:-translate-y-0.5 hover:bg-brand-cream"
            >
              Start a Conversation <FaArrowRight className="text-xs" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
