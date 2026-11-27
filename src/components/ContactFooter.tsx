import Reveal from "@/components/Reveal";
import { SECTIONS, SITE, whatsappLink, generalInquiryMessage } from "@/lib/site";
import { MessageCircle } from "lucide-react";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function ContactFooter() {
  return (
    <footer id={SECTIONS.contact} className="bg-deep-black border-t border-white/10 pt-24 pb-12">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="text-center max-w-2xl mx-auto">
          <span className="text-sm font-bold tracking-widest text-gold">
            اتصل بنا
          </span>
          <h2 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">
            مركز سامر الفيلي
          </h2>
          <p className="mt-4 text-soft-gray text-base">
            تواصل معنا عبر واتساب لأي استفسار أو حجز خدمات العناية بسيارتك.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href={whatsappLink(generalInquiryMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-full bg-gold px-8 py-4 text-base font-bold text-deep-black shadow-[0_10px_30px_-10px_rgba(198,160,74,0.7)] transition-all hover:bg-gold-light"
            >
              <MessageCircle className="size-5" />
              مراسلة واتساب ({SITE.whatsappDisplay})
            </a>
          </div>
        </Reveal>

        <div className="hairline my-16" />

        <div className="flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-right">
          <div>
            <p className="text-lg font-bold text-white">{SITE.name}</p>
            <p className="mt-1 text-sm text-soft-gray">جميع الحقوق محفوظة</p>
          </div>

          <div className="flex items-center gap-6">
            <a
              href={SITE.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-soft-gray transition-colors hover:text-gold"
            >
              <InstagramIcon className="size-4 text-gold" />
              ORVA Group
            </a>
          </div>

          <div>
            <p className="text-xs text-soft-gray">
              تم تطوير هذا الموقع بواسطة{" "}
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-gold hover:underline"
              >
                {SITE.developer}
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
