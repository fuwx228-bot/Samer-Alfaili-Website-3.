import Reveal from "@/components/Reveal";
import Image from "next/image";
import { SECTIONS, SERVICES, serviceInquiryMessage, whatsappLink } from "@/lib/site";
import { MessageCircle } from "lucide-react";

export default function Services() {
  return (
    <section
      id={SECTIONS.services}
      className="relative bg-charcoal/30 py-24 sm:py-28"
      aria-label="خدماتنا"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="text-center">
          <span className="text-sm font-bold tracking-widest text-gold">
            خدمات المركز
          </span>
          <h2 className="mt-4 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
            عناية شاملة بسيارتك
          </h2>
          <p className="mt-4 text-lg text-soft-gray">
            نركز على أدق التفاصيل لضمان أداء يدوم طويلاً.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.id} delay={i * 80} as="article">
              <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/5 bg-deep-black transition-all duration-500 hover:border-gold/30 hover:shadow-[0_20px_40px_-20px_rgba(198,160,74,0.3)]">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={s.image}
                    alt={s.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-extrabold text-white">
                    {s.name}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-soft-gray">
                    {s.description}
                  </p>
                  <a
                    href={whatsappLink(serviceInquiryMessage(s.name))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 flex items-center justify-center gap-2 rounded-xl border border-gold/30 py-3 text-sm font-bold text-gold transition-colors hover:bg-gold hover:text-deep-black"
                  >
                    <MessageCircle className="size-4" />
                    استفسر عن هذه الخدمة
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
