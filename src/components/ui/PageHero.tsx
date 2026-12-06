"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

interface PageHeroProps {
  title: string;
  highlight?: string;
  subtitle?: string;
  breadcrumb?: string;
}

export default function PageHero({ title, highlight, subtitle, breadcrumb }: PageHeroProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative min-h-[34vh] sm:min-h-[40vh] flex items-end overflow-hidden bg-[#0B0B0B] border-b border-white/10">
      {/* Background layers */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0B0B0B] via-[#141414] to-[#1D1D1D]" />
      <div className="absolute inset-0 bg-[url('/images/pattern.svg')] opacity-[0.06]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(240,68,25,0.2),transparent_50%)]" />

      {/* Decorative glow */}
      <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-brand-primary/15 blur-3xl hidden sm:block" />
      <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-brand-primary/10 blur-3xl hidden sm:block" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pb-10 sm:pb-16 pt-24 sm:pt-36">
        {breadcrumb && (
          <motion.nav
            aria-label="Breadcrumb"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="mb-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span className="text-brand-primary">/</span>
            <span className="text-brand-primary">{breadcrumb}</span>
          </motion.nav>
        )}

        <motion.h1
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="font-serif text-[28px] min-[390px]:text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-bold text-white leading-[1.08]"
        >
          {title}{" "}
          {highlight && <span className="text-[#F04419]">{highlight}</span>}
        </motion.h1>

        {subtitle && (
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.16 }}
            className="mt-4 text-gray-300 text-sm sm:text-base md:text-lg max-w-2xl leading-relaxed"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
}
