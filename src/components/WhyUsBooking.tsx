import Reveal from "@/components/Reveal";
import { SECTIONS, SITE, whatsappLink } from "@/lib/site";
import { Shield, Sparkles, PhoneCall, CheckCircle } from "lucide-react";

export default function WhyUsBooking() {
  return (
    <section id={SECTIONS.booking} className="relative bg-charcoal/30 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-16 lg:grid-cols-2">
          {/* Why Choose Us */}
          <Reveal>
            <span className="text-sm font-bold tracking-widest text-gold">
              لماذا مركز سامر الفيلي؟
            </span>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
              تخصص وانضباط في العناية بسيارتك
            </h2>

            <ul className="mt-8 space-y-6">
              {[
                {
                  title: "خبرة وتخصص عالي",
                  text: "معرفة دقيقة باحتياجات سيارات شيفروليه تاهو وGMC",
                },
                {
                  title: "منتجات وزيوت أصيلة",
                  text: "الاعتماد على سوائل وزيوت تلبي المواصفات الموصى بها.",
                },
                {
                  title: "وضوح وشفافية",
                  text: "توضيح حالة السيارة والخدمات المطلوبة بكل أمانة.",
                },
              ].map((item) => (
                <li key={item.title} className="flex gap-4">
                  <span className="mt-1 flex size-8 shrink-0 items-center justify-center rounded-full bg-gold/10 text-gold">
                    <CheckCircle className="size-5" />
                  </span>
                  <div>
                    <h3 className="font-bold text-white">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-soft-gray">
                      {item.text}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Booking card */}
          <Reveal delay={120}>
            <div className="relative overflow-hidden rounded-3xl border border-gold/30 bg-deep-black p-8 sm:p-10 shadow-2xl">
              <div className="absolute -right-20 -top-20 size-60 rounded-full bg-gold/10 blur-3xl" />
              <div className="relative z-10">
                <span className="inline-flex items-center gap-2 rounded-full bg-gold/10 px-4 py-1.5 text-xs font-bold text-gold">
                  <Sparkles className="size-4" />
                  حجز فوري عبر واتساب
                </span>
                <h3 className="mt-6 text-2xl font-extrabold text-white sm:text-3xl">
                  تواصل معنا للحجز والاستفسار
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-soft-gray">
                  احجز موعدك أو استفسر عن تفاصيل خدماتنا للسيارات عبر واتساب المركز
                  الرسمي بكل سهولة.
                </p>

                <div className="mt-8 flex flex-col gap-4">
                  <a
                    href={whatsappLink("السلام عليكم، أرغب بحجز موعد واستفسار عن خدمات مركز سامر الفيلي.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-3 rounded-2xl bg-gold py-4 text-base font-bold text-deep-black shadow-[0_12px_32px_-10px_rgba(198,160,74,0.7)] transition-all duration-300 hover:bg-gold-light"
                  >
                    <PhoneCall className="size-5" />
                    تواصل عبر واتساب ({SITE.whatsappDisplay})
                  </a>
                </div>

                <div className="mt-6 flex items-center justify-center gap-2 text-xs font-medium text-soft-gray">
                  <Shield className="size-4 text-gold" />
                  رقم الواتساب المعتمد للمركز
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
