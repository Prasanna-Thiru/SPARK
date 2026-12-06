import { Suspense } from "react";
import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import SparkContactForm from "@/components/forms/SparkContactForm";
import { FaClock, FaEnvelope, FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Spark Event Management for event planning, brand activations, manpower solutions or any marketing enquiry. Based in Chennai, Tamil Nadu.",
};

const CONTACT_CARDS = [
  {
    icon: FaEnvelope,
    title: "Email",
    value: "hello@sparkevents.in",
    href: "mailto:hello@sparkevents.in",
    color: "bg-brand-primary/10 text-brand-primary",
  },
  {
    icon: FaMapMarkerAlt,
    title: "Headquarters",
    value: "Chennai, Tamil Nadu, India",
    href: null,
    color: "bg-orange-500/10 text-orange-500",
  },
  {
    icon: FaClock,
    title: "Business Hours",
    value: "Mon – Sat, 9:30 AM – 6:30 PM",
    href: null,
    color: "bg-emerald-500/10 text-emerald-500",
  },
  {
    icon: FaPhoneAlt,
    title: "Consultation",
    value: "Callback within 24 hours",
    href: "#enquiry-form",
    color: "bg-sky-500/10 text-sky-500",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Let's Discuss Your"
        highlight="Next Project"
        subtitle="Have an event to organise? Planning a promotional campaign? Looking for manpower support? Tell us what you have in mind."
        breadcrumb="Contact"
      />

      {/* Contact Info Cards & Form */}
      <section className="section-pad bg-white transition-colors duration-300 dark:bg-[#0B0B0B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 mb-10 sm:mb-14">
            {CONTACT_CARDS.map((item) => (
              <div key={item.title} className="card p-4 sm:p-6 text-center">
                <div
                  className={`mx-auto mb-3 sm:mb-4 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-xl ${item.color}`}
                >
                  <item.icon className="text-lg sm:text-xl" />
                </div>
                <p className="mb-1.5 sm:mb-2 text-[10px] sm:text-xs font-medium uppercase tracking-wide text-gray-400">
                  {item.title}
                </p>
                {item.href ? (
                  <a
                    href={item.href}
                    className="break-words text-xs sm:text-sm font-semibold text-brand-dark hover:text-brand-primary transition-colors dark:text-white dark:hover:text-brand-primary"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="text-xs sm:text-sm font-semibold text-brand-dark dark:text-white">
                    {item.value}
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* Form */}
          <div id="enquiry-form" className="scroll-mt-24 max-w-3xl mx-auto">
            <div className="card p-6 sm:p-8 md:p-10">
              <p className="section-subtitle">Project Brief</p>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brand-dark dark:text-white mb-2">
                Send Us an <span className="text-brand-primary">Enquiry</span>
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-8">
                Fill in the form below and our team will get back to you to discuss scope, timelines and next steps.
              </p>
              <Suspense
                fallback={
                  <div className="py-10 text-center text-sm text-gray-400">
                    Loading enquiry form...
                  </div>
                }
              >
                <SparkContactForm />
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="section-pad bg-[#0D0D0D] border-t border-white/10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl font-bold text-white mb-4">
            Let&apos;s Turn Your Vision into <span className="text-brand-primary">Reality.</span>
          </h2>
          <p className="text-gray-300 leading-relaxed">
            We look forward to understanding your requirements and exploring how Spark can help you create meaningful experiences and achieve your business objectives.
          </p>
        </div>
      </section>
    </>
  );
}
