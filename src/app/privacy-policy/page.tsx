import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Spark Event Management.",
};

const SECTIONS = [
  {
    title: "1. Information We Collect",
    body: "When you submit an enquiry or career interest form on our website, Spark Event Management collects the contact and project details you provide—such as your name, company name, email address, phone number, event location, and project requirements.",
  },
  {
    title: "2. How We Use Information",
    body: "We use this information solely to respond to your enquiry, prepare event or marketing proposals, coordinate staffing or production requirements, and communicate regarding active projects.",
  },
  {
    title: "3. Data Sharing & Security",
    body: "We do not sell, rent, or trade your personal or business contact details to third parties. Access to enquiry records is restricted to authorised Spark coordinators handling your request.",
  },
  {
    title: "4. Contact & Updates",
    body: "If you would like us to update or remove enquiry details you previously shared, please reach out via our Contact page or email hello@sparkevents.in.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        title="Privacy"
        highlight="Policy"
        subtitle="How Spark Event Management handles and protects enquiry information."
        breadcrumb="Privacy Policy"
      />
      <section className="section-pad bg-white transition-colors duration-300 dark:bg-[#0B0B0B]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {SECTIONS.map((s) => (
            <div key={s.title} className="card p-6 sm:p-7">
              <h2 className="font-serif text-lg font-bold text-brand-dark dark:text-white mb-2">
                {s.title}
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                {s.body}
              </p>
            </div>
          ))}
          <div className="pt-2 text-sm text-gray-500 dark:text-gray-400">
            Have a question?{" "}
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
