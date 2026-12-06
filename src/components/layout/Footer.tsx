"use client";

import Link from "next/link";
import { SparkLogo } from "@/components/brand/SparkLogo";
import {
  FaClock,
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaWhatsapp,
  FaYoutube,
} from "react-icons/fa";

const QUICK_LINKS = [
  { label: "Home",       href: "/" },
  { label: "About Us",   href: "/about" },
  { label: "Services",   href: "/services" },
  { label: "Portfolio",  href: "/portfolio" },
  { label: "Industries", href: "/industries" },
  { label: "Careers",    href: "/careers" },
  { label: "Contact",    href: "/contact" },
];

const SERVICES = [
  { label: "Event Management",    href: "/services#event-management" },
  { label: "Digital Marketing",   href: "/services#digital-marketing" },
  { label: "Brand Activation",    href: "/services#brand-activation" },
  { label: "Manpower Solutions",  href: "/services#manpower-solutions" },
  { label: "Creative Production", href: "/services#creative-media" },
  { label: "Lead Generation",     href: "/services#lead-generation" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0B0B0B] text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" aria-label="SPARK Event Management Home" className="inline-block mb-3">
              <SparkLogo tone="light-on-dark" className="h-12 w-auto" />
            </Link>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-primary mb-3">
              Events • Marketing • Experiences
            </p>
            <p className="text-sm text-gray-400 mb-2 leading-relaxed">
              Creating Experiences. Connecting Brands. Making Things Happen.
            </p>
            <p className="text-xs text-gray-500 mb-5">Chennai, Tamil Nadu, India</p>
            <div className="flex gap-3">
              {[
                { icon: FaInstagram,  label: "Instagram", href: "/contact" },
                { icon: FaLinkedinIn, label: "LinkedIn",  href: "/contact" },
                { icon: FaFacebookF,  label: "Facebook",  href: "/contact" },
                { icon: FaYoutube,    label: "YouTube",   href: "/contact" },
                { icon: FaWhatsapp,   label: "WhatsApp",  href: "/contact" },
              ].map(({ icon: Icon, label, href }) => (
                <Link
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-primary hover:text-white transition-all duration-300 text-gray-400"
                >
                  <Icon size={14} />
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-5">Quick Links</h4>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-brand-primary transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-brand-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-5">Our Services</h4>
            <ul className="space-y-2.5">
              {SERVICES.map((s) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    className="text-sm text-gray-400 hover:text-brand-primary transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-brand-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-2 md:col-span-1">
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-5">Contact Us</h4>
            <ul className="space-y-4 mb-6">
              <li className="flex gap-3 text-sm text-gray-400">
                <FaMapMarkerAlt className="text-brand-primary mt-0.5 shrink-0" />
                <span>Chennai, Tamil Nadu, India</span>
              </li>
              <li className="flex gap-3 text-sm">
                <FaEnvelope className="text-brand-primary mt-0.5 shrink-0" />
                <a
                  href="mailto:hello@sparkevents.in"
                  className="text-gray-400 hover:text-brand-primary transition-colors"
                >
                  hello@sparkevents.in
                </a>
              </li>
              <li className="flex gap-3 text-sm text-gray-400">
                <FaClock className="text-brand-primary mt-0.5 shrink-0" />
                <span>Mon – Sat, 9:30 AM – 6:30 PM</span>
              </li>
            </ul>
            <Link
              href="/contact"
              className="inline-flex w-full md:w-auto min-h-[44px] items-center justify-center rounded-xl bg-brand-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-primary-dark transition-colors"
            >
              Send Enquiry
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-20 lg:py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} Spark Event Management. All Rights Reserved.
          </p>
          <div className="flex gap-5 text-xs text-gray-500">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
