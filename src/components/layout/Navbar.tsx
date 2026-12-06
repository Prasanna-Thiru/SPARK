"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useReducedMotion } from "framer-motion";
import { HiArrowRight, HiX } from "react-icons/hi";
import ThemeToggle from "@/components/theme/ThemeToggle";
import { SparkLogo } from "@/components/brand/SparkLogo";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Industries", href: "/industries" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        setScrolled(window.scrollY > 20);
        ticking = false;
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const html = document.documentElement;
    if (menuOpen) {
      document.body.style.overflow = "hidden";
      html.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      html.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      html.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-50 border-b transition-[box-shadow,background-color,border-color] duration-300 ${
          scrolled
            ? "border-white/10 bg-[#0B0B0B]/90 backdrop-blur-xl shadow-[0_8px_28px_rgba(0,0,0,0.45)] lg:border-[#101010]/[0.06] lg:bg-white/95 lg:backdrop-blur-md lg:shadow-[0_8px_24px_rgba(16,16,16,0.07)] lg:dark:border-white/10 lg:dark:bg-[#0B0B0B]/95 lg:dark:shadow-[0_8px_28px_rgba(0,0,0,0.45)]"
            : "border-white/[0.08] bg-[#0B0B0B]/50 backdrop-blur-md shadow-none lg:border-[#101010]/[0.06] lg:bg-white/95 lg:dark:border-white/10 lg:dark:bg-[#0B0B0B]/95"
        }`}
      >
        {/* ── MOBILE COMPACT HEADER (< 1024px) ── */}
        <div
          className={`mx-auto flex max-w-[1320px] items-center justify-between px-4 transition-[height] duration-300 sm:px-6 lg:hidden ${
            scrolled ? "h-[54px]" : "h-[58px]"
          }`}
        >
          <Link
            href="/"
            aria-label="SPARK — Events, Marketing & Experiences Home"
            onClick={() => setMenuOpen(false)}
            className="flex w-fit items-center rounded-md py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F04419]"
          >
            <SparkLogo
              tone="light-on-dark"
              className={`w-auto transition-[height] duration-300 ${
                scrolled ? "h-8 min-[390px]:h-9" : "h-9 min-[390px]:h-10"
              }`}
            />
          </Link>

          <button
            ref={menuButtonRef}
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] text-white transition-colors duration-200 hover:border-[#F04419]/60 hover:bg-[#F04419]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F04419] active:scale-95"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            <span className="flex w-5 flex-col items-end gap-[5px]" aria-hidden="true">
              <span
                className={`block h-[2px] rounded-full bg-current transition-all duration-300 ${
                  menuOpen ? "w-5 translate-y-[3.5px] rotate-45" : "w-5"
                }`}
              />
              <span
                className={`block h-[2px] rounded-full bg-[#F04419] transition-all duration-300 ${
                  menuOpen ? "w-5 -translate-y-[3.5px] -rotate-45 bg-current" : "w-3.5"
                }`}
              />
            </span>
          </button>
        </div>

        {/* ── DESKTOP HEADER (>= 1024px) — PRESERVED UNCHANGED ── */}
        <div
          className={`mx-auto hidden max-w-[1320px] grid-cols-[1fr_auto_1fr] items-center gap-3 px-8 transition-[height] duration-300 lg:grid ${
            scrolled ? "h-[72px]" : "h-[76px]"
          }`}
        >
          <Link
            href="/"
            aria-label="SPARK — Events, Marketing & Experiences Home"
            className="group flex w-fit items-center justify-self-start rounded-md py-0.5 transition-transform duration-200 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F04419] focus-visible:ring-offset-4 dark:focus-visible:ring-offset-[#0B0B0B]"
          >
            <SparkLogo
              className={`w-auto transition-[height] duration-300 ${
                scrolled ? "h-10 sm:h-11" : "h-11 sm:h-12"
              }`}
            />
          </Link>

          <nav
            aria-label="Main navigation"
            className="flex items-center gap-4 xl:gap-5"
          >
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative whitespace-nowrap py-2 text-sm font-medium transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:rounded-full after:bg-[#F04419] after:transition-[width] after:duration-200 ${
                    active
                      ? "text-[#F04419] after:w-full"
                      : "text-[#343434] after:w-0 hover:text-[#F04419] hover:after:w-full dark:text-gray-300 dark:hover:text-[#FF7A59]"
                  } focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F04419] focus-visible:ring-offset-4 dark:focus-visible:ring-offset-[#0B0B0B]`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5 justify-self-end">
            <ThemeToggle />
            <Link
              href="/contact"
              className="group inline-flex h-[44px] items-center justify-center gap-2 rounded-xl bg-[#F04419] px-4 text-sm font-bold text-white shadow-[0_5px_14px_rgba(240,68,25,0.2)] transition-[background-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:bg-[#D93A14] hover:shadow-[0_8px_18px_rgba(240,68,25,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F04419] focus-visible:ring-offset-2 active:translate-y-0 dark:focus-visible:ring-offset-[#0B0B0B] xl:px-5"
            >
              Let&apos;s Work Together
              <HiArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>
      </header>

      {/* ── MOBILE SLIDE-IN / FULL-SCREEN NAVIGATION DRAWER (< 1024px) ── */}
      <div
        className={`fixed inset-0 z-[60] lg:hidden ${
          menuOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
        aria-hidden={!menuOpen}
      >
        {/* Backdrop */}
        <button
          type="button"
          tabIndex={-1}
          aria-label="Close navigation menu"
          onClick={() => setMenuOpen(false)}
          className={`absolute inset-0 bg-black/75 backdrop-blur-sm transition-opacity ${
            prefersReducedMotion ? "duration-0" : "duration-300"
          } ${menuOpen ? "opacity-100" : "opacity-0"}`}
        />

        {/* Slide-in Panel */}
        <aside
          id="mobile-navigation"
          role="dialog"
          aria-modal={menuOpen}
          aria-label="Mobile navigation"
          className={`relative ml-auto flex h-[100dvh] w-full flex-col justify-between overflow-y-auto bg-[#0B0B0B] text-white shadow-2xl sm:max-w-md sm:border-l sm:border-white/10 ${
            prefersReducedMotion
              ? ""
              : "transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
          } ${menuOpen ? "translate-x-0" : "translate-x-full"}`}
        >
          {/* Subtle top ambient glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#F04419]/15 blur-3xl"
          />

          {/* Drawer Top Bar */}
          <div className="relative flex h-[58px] shrink-0 items-center justify-between border-b border-white/10 px-4 sm:px-6">
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              aria-label="SPARK Home"
              className="flex items-center"
            >
              <SparkLogo tone="light-on-dark" className="h-9 w-auto" />
            </Link>
            <div className="flex items-center gap-2">
              <ThemeToggle className="!h-10 !w-10 !border-white/15 !bg-white/[0.06] !text-white" />
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  menuButtonRef.current?.focus();
                }}
                aria-label="Close navigation menu"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] text-white transition-colors hover:border-[#F04419]/60 hover:bg-[#F04419]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F04419]"
              >
                <HiX aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Navigation Links */}
          <nav aria-label="Mobile navigation links" className="relative flex-1 px-5 py-6 sm:px-7">
            <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.26em] text-[#F04419]">
              Navigation
            </p>
            <ul className="space-y-1">
              {NAV_LINKS.map((link, idx) => {
                const active = isActive(link.href);
                return (
                  <li
                    key={link.href}
                    style={
                      prefersReducedMotion
                        ? undefined
                        : {
                            transitionDelay: menuOpen ? `${idx * 35 + 60}ms` : "0ms",
                          }
                    }
                    className={
                      prefersReducedMotion
                        ? ""
                        : `transition-[opacity,transform] duration-300 ${
                            menuOpen ? "translate-x-0 opacity-100" : "translate-x-4 opacity-0"
                          }`
                    }
                  >
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setMenuOpen(false)}
                      className={`group flex min-h-[52px] items-center justify-between rounded-2xl px-3.5 py-2.5 transition-colors duration-200 ${
                        active
                          ? "bg-[#F04419]/12 text-white"
                          : "text-white/80 hover:bg-white/[0.05] hover:text-white"
                      }`}
                    >
                      <span className="flex items-baseline gap-3.5">
                        <span
                          className={`font-stat text-xs tracking-wider ${
                            active ? "text-[#F04419]" : "text-white/35 group-hover:text-[#F04419]"
                          }`}
                        >
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="font-serif text-2xl font-semibold tracking-tight min-[390px]:text-[26px]">
                          {link.label}
                        </span>
                      </span>
                      <span
                        className={`flex h-8 w-8 items-center justify-center rounded-full transition-all duration-200 ${
                          active
                            ? "bg-[#F04419] text-white"
                            : "bg-white/[0.04] text-white/40 group-hover:bg-[#F04419]/20 group-hover:text-[#F04419]"
                        }`}
                      >
                        <HiArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Drawer Footer CTA */}
          <div className="relative shrink-0 border-t border-white/10 bg-[#12100F] px-5 py-5 sm:px-7">
            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-2xl bg-[#F04419] px-5 py-3.5 text-sm font-bold uppercase tracking-[0.12em] text-white shadow-[0_10px_28px_rgba(240,68,25,0.35)] transition-all hover:bg-[#D93A14] active:scale-[0.98]"
            >
              Get a Quote
              <HiArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
            <div className="mt-4 flex items-center justify-between text-xs text-white/55">
              <span>Chennai • Pan-India</span>
              <a
                href="mailto:hello@sparkevents.in"
                className="font-medium text-white/75 hover:text-[#F04419]"
              >
                hello@sparkevents.in
              </a>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
