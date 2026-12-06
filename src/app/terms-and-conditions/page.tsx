import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and Conditions for Spark Event Management services.",
};

const TERMS = [
  {
    title: "1. Scope of Proposals",
    body: "All event management, digital marketing, brand activation, creative production, and manpower services delivered by Spark Event Management are governed by mutually approved written proposals, statements of work, or service agreements.",
  },
  {
    title: "2. Website Enquiries",
    body: "Submitting an enquiry or brief through this website initiates a consultation and does not create a binding service contract until scope, deliverables, schedules, and commercial terms are formally confirmed.",
  },
  {
    title: "3. Intellectual Property",
    body: "Brand assets, copy, visuals, and materials published on this website belong to Spark Event Management or respective rights holders and may not be reproduced commercially without written permission.",
  },
  {
    title: "4. Changes & Contact",
    body: "Spark Event Management may update these general terms periodically. For project-specific terms or questions, please reach out through our Contact page.",
  },
];

export default function TermsAndConditionsPage() {
  return (
    <>
      <PageHero
        title="Terms &"
        highlight="Conditions"
        subtitle="General terms governing enquiries and services with Spark Event Management."
        breadcrumb="Terms & Conditions"
      />
      <section className="section-pad bg-white transition-colors duration-300 dark:bg-[#0B0B0B]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {TERMS.map((t) => (
            <div key={t.title} className="card p-6 sm:p-7">
              <h2 className="font-serif text-lg font-bold text-brand-dark dark:text-white mb-2">
                {t.title}
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                {t.body}
              </p>
            </div>
          ))}
          <div className="pt-2 text-sm text-gray-500 dark:text-gray-400">
            Need clarification?{" "}
            <Link href="/contact" className="font-semibold text-brand-primary hover:underline">
              Contact our team
            </Link>
            .
          </div>
        </div>
      </section>
    </>
  );
}
