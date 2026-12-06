import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import PageHero from "@/components/ui/PageHero";
import {
  FaArrowRight,
  FaBullhorn,
  FaCalendarAlt,
  FaCamera,
  FaChartLine,
  FaCheck,
  FaMobileAlt,
  FaUsers,
} from "react-icons/fa";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Spark Event Management offers event management, digital marketing, brand activation, manpower solutions, creative media production and lead generation services in Chennai.",
};

const SERVICES = [
  {
    id: "event-management",
    icon: FaCalendarAlt,
    image: "/images/services/event-management.jpg",
    title: "Event Management",
    tagline: "Every Detail Planned. Every Experience Delivered.",
    desc: "We provide end-to-end event planning, vendor coordination, stage production and live on-ground execution tailored to your scale and audience.",
    idealFor: ["Corporate Teams", "Colleges", "Trade Associations"],
    items: [
      "Corporate events and conferences",
      "Product launches and brand launches",
      "College festivals and cultural events",
      "Annual days and award ceremonies",
      "Exhibitions and trade shows",
      "Promotional events and roadshows",
      "Sports and outdoor events",
      "Inauguration and opening ceremonies",
    ],
  },
  {
    id: "digital-marketing",
    icon: FaMobileAlt,
    image: "/images/services/digital-marketing.jpg",
    title: "Digital Marketing",
    tagline: "Build Your Brand. Reach Your Audience.",
    desc: "We strengthen your digital presence through consistent social media management, performance creatives, reels production and online campaign coordination.",
    idealFor: ["D2C Brands", "Startups", "Local Businesses"],
    items: [
      "Social media account management",
      "Instagram and Facebook marketing",
      "Digital advertising campaign coordination",
      "Promotional graphics and creatives",
      "Short-form video and reels production",
      "Content strategy and development",
      "Online brand awareness campaigns",
      "Digital lead generation support",
    ],
  },
  {
    id: "brand-activation",
    icon: FaBullhorn,
    image: "/images/services/brand-activation.jpg",
    title: "Brand Activation & Promotions",
    tagline: "Turn Brand Awareness into Brand Experiences.",
    desc: "We create high-energy, interactive on-ground activations across malls, retail outlets, campuses and high-footfall venues.",
    idealFor: ["FMCG", "Retail Malls", "Consumer Tech"],
    items: [
      "Product demonstrations",
      "Product sampling campaigns",
      "In-store and mall promotions",
      "Roadshows and outdoor promotions",
      "Promotional stalls and kiosks",
      "Brand ambassador coordination",
      "Customer engagement activities",
      "College and campus promotions",
    ],
  },
  {
    id: "manpower-solutions",
    icon: FaUsers,
    image: "/images/services/manpower-staffing.jpg",
    title: "Manpower & Staffing Solutions",
    tagline: "The Right People. The Right Place. The Right Execution.",
    desc: "Our briefed, dependable temporary and project-based teams keep registrations, hospitality, promotions and floor operations running smoothly.",
    idealFor: ["Exhibitions", "Event Agencies", "Field Teams"],
    items: [
      "Event volunteers and coordinators",
      "Registration executives",
      "Promotional staff and brand promoters",
      "Hospitality and guest management teams",
      "Exhibition assistants",
      "Crowd management support",
      "Field marketing teams",
      "Data collection executives",
    ],
  },
  {
    id: "creative-media",
    icon: FaCamera,
    image: "/images/services/creative-media.jpg",
    title: "Creative & Media Production",
    tagline: "Stories That Capture Attention.",
    desc: "From crisp event coverage and corporate photography to social creatives and highlight aftermovies, we craft visuals that extend your campaign reach.",
    idealFor: ["Brand Launches", "Conferences", "Social Campaigns"],
    items: [
      "Event photography and videography",
      "Promotional videos",
      "Corporate photography",
      "Social media creatives",
      "Posters and banners",
      "Digital advertisements",
      "Promotional reels",
      "Event highlight videos",
    ],
  },
  {
    id: "lead-generation",
    icon: FaChartLine,
    image: "/images/services/lead-generation.jpg",
    title: "Marketing & Lead Generation",
    tagline: "Connecting Businesses with Potential Customers.",
    desc: "We help businesses reach qualified prospects through structured field outreach, registration drives and measurable campaign reporting.",
    idealFor: ["B2B & B2C", "Education", "Real Estate & Auto"],
    items: [
      "Lead generation campaigns",
      "On-ground customer acquisition",
      "Event-based lead collection",
      "Registration campaigns",
      "Promotional outreach",
      "Customer engagement activities",
      "Campaign coordination and reporting",
      "Audience database management support",
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Our"
        highlight="Services"
        subtitle="A complete range of event and marketing solutions to support brands, organisations and businesses."
        breadcrumb="Services"
      />

      {/* Quick Jump Bar */}
      <div className="border-b border-gray-200/80 bg-brand-light py-3.5 md:py-4 transition-colors duration-300 dark:border-white/10 dark:bg-[#111111]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="no-scrollbar -mx-4 flex items-center gap-2 overflow-x-auto px-4 md:mx-0 md:flex-wrap md:overflow-visible md:px-0">
            <span className="mr-1 shrink-0 text-xs font-semibold uppercase tracking-wider text-gray-400">
              Jump to:
            </span>
            {SERVICES.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="inline-flex min-h-[38px] shrink-0 items-center rounded-full border border-gray-200 bg-white px-3.5 py-1.5 text-xs font-medium text-gray-700 transition-colors hover:border-brand-primary hover:text-brand-primary dark:border-white/10 dark:bg-[#1A1A1A] dark:text-gray-300 dark:hover:border-brand-primary dark:hover:text-white"
              >
                {s.title}
              </a>
            ))}
          </div>
        </div>
      </div>

      <section className="section-pad bg-white transition-colors duration-300 dark:bg-[#0B0B0B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8 md:space-y-16 lg:space-y-20">
            {SERVICES.map((s, i) => (
              <div
                key={s.id}
                id={s.id}
                className="scroll-mt-20 md:scroll-mt-24 grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-10 lg:gap-12 items-start rounded-3xl border border-gray-200/80 bg-white p-5 sm:p-8 lg:p-10 shadow-sm dark:border-white/10 dark:bg-[#121212]"
              >
                <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                  {/* Mobile Visual Banner (< 768px) */}
                  <div className="relative mb-5 aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#121212] md:hidden">
                    <Image
                      src={s.image}
                      alt={s.title}
                      fill
                      sizes="(max-width: 767px) 100vw, 50vw"
                      className="object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                  </div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-14 h-14 rounded-2xl bg-brand-primary/10 flex items-center justify-center">
                      <s.icon className="text-brand-primary text-2xl" />
                    </div>
                    <span className="font-stat text-4xl font-bold text-gray-200 dark:text-white/10">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="text-brand-primary text-xs font-semibold uppercase tracking-widest mb-2">
                    {s.tagline}
                  </p>
                  <h2 className="font-serif text-2xl md:text-3xl font-bold text-brand-dark dark:text-white mb-4">
                    {s.title}
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-5">
                    {s.desc}
                  </p>
                  <div className="mb-6 flex flex-wrap items-center gap-2">
                    <span className="text-xs font-semibold text-gray-400">Ideal for:</span>
                    {s.idealFor.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-brand-primary/10 px-3 py-1 text-xs font-medium text-brand-primary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/contact?service=${encodeURIComponent(s.title)}`}
                    className="btn-primary w-full sm:w-auto min-h-[48px]"
                  >
                    Enquire About This Service <FaArrowRight className="text-sm" />
                  </Link>
                </div>

                <div
                  className={`rounded-2xl border border-gray-200/70 bg-brand-light p-6 sm:p-8 dark:border-white/10 dark:bg-[#191919] ${
                    i % 2 === 1 ? "lg:order-1" : ""
                  }`}
                >
                  <h3 className="font-semibold text-brand-dark dark:text-white mb-4 text-xs uppercase tracking-widest">
                    What&apos;s Included
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {s.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-gray-700 dark:text-gray-300"
                      >
                        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-brand-primary/15 text-brand-primary">
                          <FaCheck className="text-[9px]" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-pad bg-[#0D0D0D]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-br from-[#F04419] via-[#E8390E] to-[#B92805] px-6 py-12 text-center shadow-2xl sm:px-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-4">
              Let&apos;s Discuss Your Project
            </h2>
            <p className="text-white/85 text-base sm:text-lg mb-8 max-w-2xl mx-auto">
              Tell us what you have in mind. Our team will connect with you to scope deliverables, crew and timelines.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-3.5 text-base font-semibold text-[#C42D08] shadow-lg transition-all hover:-translate-y-0.5 hover:bg-brand-cream"
            >
              Send an Enquiry <FaArrowRight className="text-xs" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
