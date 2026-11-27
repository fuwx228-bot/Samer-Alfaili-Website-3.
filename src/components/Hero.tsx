import { MessageCircle, ChevronDown, ShieldCheck, Droplet } from "lucide-react";
import Image from "next/image";
import { SECTIONS, generalInquiryMessage, whatsappLink } from "@/lib/site";

export default function Hero() {
  return (
    <section
      id={SECTIONS.home}
      className="relative flex min-h-screen items-center overflow-hidden pt-28"
      aria-label="المقدمة"
    >
      {/* Background image */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <Image
          src="/images/hero.jpg"
          alt="سيارة شيفروليه تاهو فخمة"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-deep-black/85 via-deep-black/70 to-deep-black" />
        <div className="absolute inset-0 bg-gradient-to-l from-deep-black/90 via-transparent to-transparent" />
      </div>

      {/* Decorative gold glow */}
      <div className="pointer-events-none absolute -left-40 top-1/3 -z-10 size-[520px] rounded-full bg-gold/10 blur-[120px]" />

      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <span className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-xs font-bold tracking-wide text-gold">
            <ShieldCheck className="size-4" aria-hidden />
            متخصصون في تاهو وجيم سي إم
          </span>

          <h1
            className="animate-fade-up mt-6 text-4xl font-extrabold leading-[1.15] text-white sm:text-5xl lg:text-6xl"
            style={{ animationDelay: "120ms" }}
          >
            العناية بسيارتك تبدأ من{" "}
            <span className="text-gold-gradient">الاختيار الصحيح</span>
          </h1>

          <p
            className="animate-fade-up mt-6 max-w-xl text-lg leading-relaxed text-soft-gray sm:text-xl"
            style={{ animationDelay: "240ms" }}
          >
            مركز سامر الفيلي لخدمات زيوت المحركات والكير والعناية بمنظومات
            السيارات.
          </p>

          <div
            className="animate-fade-up mt-9 flex flex-wrap items-center gap-4"
            style={{ animationDelay: "360ms" }}
          >
            <a
              href={whatsappLink(generalInquiryMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 rounded-full bg-gold px-7 py-4 text-base font-bold text-deep-black shadow-[0_16px_40px_-12px_rgba(198,160,74,0.8)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold-light"
            >
              <MessageCircle className="size-5 transition-transform duration-300 group-hover:-rotate-12" />
              احجز موعدك عبر واتساب
            </a>
            <a
              href={`#${SECTIONS.services}`}
              className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-7 py-4 text-base font-bold text-white transition-all duration-300 hover:border-gold hover:bg-gold/10"
            >
              <Droplet className="size-5 text-gold" aria-hidden />
              استكشف خدماتنا
            </a>
          </div>

          <div
            className="animate-fade-up mt-12 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/10 pt-6"
            style={{ animationDelay: "480ms" }}
          >
            {[
              { label: "تخصص في تاهو وGMC" },
              { label: "زيوت وسوائل أصيلة" },
              { label: "حجز مباشر عبر واتساب" },
            ].map((f) => (
              <span
                key={f.label}
                className="inline-flex items-center gap-2 text-sm font-semibold text-soft-gray"
              >
                <span className="size-1.5 rounded-full bg-gold" />
                {f.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <a
        href={`#${SECTIONS.about}`}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-soft-gray transition-colors hover:text-gold sm:flex"
        aria-label="مرر للأسفل"
      >
        <span className="text-[11px] font-bold tracking-widest">اكتشف المزيد</span>
        <ChevronDown className="animate-float size-5" aria-hidden />
      </a>
    </section>
  );
}
