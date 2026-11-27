import Reveal from "@/components/Reveal";
import Image from "next/image";
import { SECTIONS } from "@/lib/site";
import { Droplet, Cog, Gauge, Wrench } from "lucide-react";

const PILLARS = [
  {
    icon: Droplet,
    title: "الزيوت والسوائل",
    text: "زيوت المحركات والكير وسوائل البريك والراديتر وفق المعايير المناسبة لكل سيارة.",
  },
  {
    icon: Cog,
    title: "منظومات المحرك",
    text: "عناية شاملة بمنظومة البنزين والمحرك للحفاظ على الأداء والكفاءة.",
  },
  {
    icon: Gauge,
    title: "دقّة في التنفيذ",
    text: "فحص دقيق واستبدال مدروس يركّز على ما تحتاجه سيارتك فعليًا.",
  },
  {
    icon: Wrench,
    title: "تصحيح الفلنجات",
    text: "تصفير الفلنجات والدسكات لفرملة نظيفة وآمنة وخالية من الضجيج.",
  },
];

export default function About() {
  return (
    <section
      id={SECTIONS.about}
      className="relative py-24 sm:py-28"
      aria-label="من نحن"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Text */}
          <Reveal>
            <span className="text-sm font-bold tracking-widest text-gold">
              من نحن
            </span>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
              شغفنا هو أن تصل سيارتك دائمًا{" "}
              <span className="text-gold-gradient">بأفضل حال</span>
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-loose text-soft-gray">
              مركز سامر الفيلي يقدم خدمات العناية بالسيارات، مع التركيز على
              خدمات الزيوت والسوائل وصيانة منظومات المحرك، للسيارات التي
              نتخصص بخدمتها.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {PILLARS.map((p) => {
                const Icon = p.icon;
                return (
                  <div
                    key={p.title}
                    className="rounded-2xl border border-white/5 bg-charcoal/60 p-5 transition-colors duration-300 hover:border-gold/30"
                  >
                    <Icon className="size-6 text-gold" aria-hidden />
                    <h3 className="mt-3 font-bold text-white">{p.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-soft-gray">
                      {p.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </Reveal>

          {/* Image */}
          <Reveal delay={120}>
            <div className="relative">
              <div className="absolute -inset-3 -z-10 rounded-[2rem] bg-gradient-to-tr from-gold/20 via-transparent to-transparent blur-2xl" />
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-gold/15 shadow-2xl">
                <Image
                  src="/images/about-engine.jpg"
                  alt="مقطع توضيحي لفلتر زيت المحرك"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-[1200ms] hover:scale-105"
                />
              </div>
              <div className="absolute bottom-6 right-6 rounded-2xl bg-deep-black/85 px-6 py-4 text-center backdrop-blur">
                <p className="text-2xl font-extrabold text-gold">تاهو · GMC</p>
                <p className="text-xs font-semibold text-soft-gray">
                  تخصص واضح في منظومات هذه السيارات
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
