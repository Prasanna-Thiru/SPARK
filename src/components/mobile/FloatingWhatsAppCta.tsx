"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaWhatsapp } from "react-icons/fa";

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/[^\d]/g, "");

export default function FloatingWhatsAppCta() {
  const [visible, setVisible] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        setVisible(window.scrollY > 320);
        ticking = false;
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  // Hide on contact page so it never overlaps the primary form submit button
  if (pathname === "/contact") return null;

  const isHome = pathname === "/";
  const href = WHATSAPP_NUMBER
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        "Hi SPARK Events, I'd like to discuss an upcoming event or campaign."
      )}`
    : isHome
      ? "#mobile-enquiry"
      : "/contact#enquiry-form";

  const sharedClasses = `fixed bottom-5 right-4 z-40 inline-flex h-12 items-center gap-2 rounded-full bg-[#25D366] px-4 text-xs font-bold tracking-wide text-white shadow-[0_10px_28px_rgba(37,211,102,0.38)] ring-2 ring-white/20 transition-all duration-300 active:scale-95 lg:hidden ${
    visible
      ? "pointer-events-auto translate-y-0 opacity-100"
      : "pointer-events-none translate-y-4 opacity-0"
  }`;

  if (WHATSAPP_NUMBER) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Enquire on WhatsApp"
        className={sharedClasses}
      >
        <FaWhatsapp aria-hidden="true" className="h-5 w-5 shrink-0" />
        <span>WhatsApp</span>
      </a>
    );
  }

  return (
    <Link href={href} aria-label="Quick event enquiry" className={sharedClasses}>
      <FaWhatsapp aria-hidden="true" className="h-5 w-5 shrink-0" />
      <span>Quick Quote</span>
    </Link>
  );
}
