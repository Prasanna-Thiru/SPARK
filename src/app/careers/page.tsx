import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import { FaArrowRight, FaCheckCircle, FaUsers } from "react-icons/fa";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join the SPARK Event Management team. Opportunities in event coordination, marketing, creative production and on-ground execution.",
};

const ROLES = [
  { title: "Event Coordinators",                   type: "Full-Time / Project" },
  { title: "Event Volunteers",                     type: "Event-Based" },
  { title: "Promotional Executives",               type: "Campaign-Based" },
  { title: "Brand Promoters",                      type: "Part-Time / Weekend" },
  { title: "Digital Marketing Interns",            type: "Internship" },
  { title: "Graphic Designers",                    type: "Full-Time / Freelance" },
  { title: "Photography & Videography Crew",       type: "Project-Based" },
  { title: "Field Marketing Executives",           type: "Full-Time" },
  { title: "Operations Assistants",                type: "Full-Time / Project" },
];

const PERKS = [
  "Hands-on exposure across corporate, campus and brand activations",
  "Fast-paced collaborative crews with clear on-ground leadership",
  "Flexible full-time, weekend, project and internship tracks",
];

export default function CareersPage() {
  return (
    <>
      <PageHero
        title="Join Our"
        highlight="Team"
        subtitle="Be Part of the Experience."
        breadcrumb="Careers"
      />

      {/* Intro & Opportunities */}
      <section className="section-pad bg-white transition-colors duration-300 dark:bg-[#0B0B0B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <div>
              <p className="section-subtitle">Why Join SPARK</p>
              <h2 className="section-title mb-5">
                Great Experiences Are Created by{" "}
                <span className="text-brand-primary">Passionate People.</span>
              </h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-5">
                We believe unforgettable events and campaigns are built by energetic, detail-oriented people. SPARK welcomes individuals interested in event operations, digital marketing, creative production and on-ground execution.
              </p>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-7">
                Whether you are looking for a full-time career, a weekend crew role, a creative freelance assignment or an internship, we would love to hear from you.
              </p>

              <div className="rounded-2xl border border-gray-200/80 bg-brand-light p-6 dark:border-white/10 dark:bg-[#141414]">
                <p className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-primary">
                  <FaUsers /> What You Can Expect
                </p>
                <ul className="space-y-3">
                  {PERKS.map((perk) => (
                    <li
                      key={perk}
                      className="flex items-start gap-2.5 text-sm text-gray-700 dark:text-gray-300"
                    >
                      <FaCheckCircle className="mt-0.5 shrink-0 text-brand-primary" />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded-3xl border border-gray-200/80 bg-brand-light p-6 sm:p-8 dark:border-white/10 dark:bg-[#141414]">
              <h3 className="font-semibold text-brand-dark dark:text-white mb-5 text-xs uppercase tracking-widest">
                Current Opportunities
              </h3>
              <ul className="space-y-3">
                {ROLES.map((role) => (
                  <li key={role.title}>
                    <Link
                      href={`/contact?service=${encodeURIComponent("Careers / Crew Application")}`}
                      className="group flex flex-col items-start gap-2 rounded-xl border border-gray-200/70 bg-white px-4 py-3 text-sm transition-all hover:border-brand-primary/50 hover:shadow-sm min-[420px]:flex-row min-[420px]:items-center min-[420px]:justify-between dark:border-white/10 dark:bg-[#1B1B1B]"
                    >
                      <span className="flex items-center gap-3 font-medium text-brand-dark dark:text-white">
                        <span className="h-2 w-2 rounded-full bg-brand-primary shrink-0" />
                        {role.title}
                      </span>
                      <span className="flex items-center gap-2">
                        <span className="rounded-full bg-brand-primary/10 px-2.5 py-0.5 text-[11px] font-semibold text-brand-primary">
                          {role.type}
                        </span>
                        <FaArrowRight className="text-[10px] text-gray-400 transition-transform group-hover:translate-x-0.5 group-hover:text-brand-primary" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Apply CTA */}
      <section className="section-pad bg-[#0D0D0D]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-br from-[#F04419] via-[#E8390E] to-[#B92805] px-6 py-12 text-center shadow-2xl sm:px-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-4">
              Interested in Working with Us?
            </h2>
            <p className="text-white/85 text-base sm:text-lg mb-8 max-w-2xl mx-auto">
              Submit your details and area of interest through our contact form. Our team reaches out to suitable applicants as roles and event schedules open up.
            </p>
            <Link
              href={`/contact?service=${encodeURIComponent("Careers / Crew Application")}`}
              className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-3.5 text-base font-semibold text-[#C42D08] shadow-lg transition-all hover:-translate-y-0.5 hover:bg-brand-cream"
            >
              Apply to Join Our Team <FaArrowRight className="text-xs" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
