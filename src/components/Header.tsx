"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, MessageCircle } from "lucide-react";
import { SITE, SECTIONS, generalInquiryMessage, whatsappLink } from "@/lib/site";

const NAV = [
  { label: "الرئيسية", href: `#${SECTIONS.home}` },
  { label: "من نحن", href: `#${SECTIONS.about}` },
  { label: "خدماتنا", href: `#${SECTIONS.services}` },
  { label: "السيارات", href: `#${SECTIONS.vehicles}` },
  { label: "تواصل", href: `#${SECTIONS.contact}` },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-deep-black/90 backdrop-blur-md shadow-[0_10px_40px_-15px_rgba(0,0,0,0.8)] border-b border-gold/10"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        {/* Brand */}
        <Link
          href={`#${SECTIONS.home}`}
          className="group flex items-center gap-3"
          aria-label={SITE.name}
        >
          <span className="grid size-11 place-items-center rounded-full border border-gold/40 bg-charcoal text-gold transition-transform duration-500 group-hover:scale-105">
            <span className="text-lg font-extrabold leading-none">س</span>
          </span>
          <span className="hidden flex-col leading-tight sm:flex">
            <span className="font-extrabold tracking-wide text-white">
              مركز سامر الفيلي
            </span>
            <span className="text-[11px] font-medium tracking-wider text-gold/80">
              {SITE.tagline}
            </span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav
          className="hidden items-center gap-7 lg:flex"
          aria-label="القائمة الرئيسية"
        >
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative text-sm font-semibold text-soft-gray transition-colors duration-300 hover:text-white"
            >
              {item.label}
              <span className="absolute -bottom-1.5 right-0 h-0.5 w-0 bg-gold transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Desktop WhatsApp CTA */}
        <a
          href={whatsappLink(generalInquiryMessage())}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-bold text-deep-black shadow-[0_8px_24px_-8px_rgba(198,160,74,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold-light lg:inline-flex"
        >
          <MessageCircle className="size-4" aria-hidden />
          احجز عبر واتساب
        </a>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
          aria-expanded={open}
          className="grid size-11 place-items-center rounded-lg border border-gold/30 text-gold lg:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden ${open ? "pointer-events-auto" : "pointer-events-none"}`}
      >
        <div
          className={`overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            open ? "max-h-[80vh] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <nav
            className="flex flex-col gap-1 border-t border-gold/10 bg-deep-black/95 px-5 pb-6 pt-3 backdrop-blur-md"
            aria-label="القائمة المتنقلة"
          >
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-4 py-3 text-base font-semibold text-soft-gray transition-colors hover:bg-charcoal hover:text-gold"
              >
                {item.label}
              </a>
            ))}
            <a
              href={whatsappLink(generalInquiryMessage())}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-gold px-5 py-3 text-sm font-bold text-deep-black"
            >
              <MessageCircle className="size-4" aria-hidden />
              احجز عبر واتساب
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
