import Reveal from "@/components/Reveal";
import Image from "next/image";
import { SECTIONS, VEHICLES } from "@/lib/site";

export default function Vehicles() {
  return (
    <section
      id={SECTIONS.vehicles}
      className="py-24 sm:py-28"
      aria-label="السيارات التي نخدمها"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="text-center">
          <h2 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl">
            السيارات التي نخدمها بامتياز
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {VEHICLES.map((v, i) => (
            <Reveal key={v.name} delay={i * 100} as="article">
              <div className="group relative aspect-[16/9] overflow-hidden rounded-3xl border border-white/10 bg-charcoal">
                <Image
                  src={v.image}
                  alt={v.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-black/90 via-deep-black/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <h3 className="text-2xl font-extrabold text-white">
                    {v.arabicName}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-gold">
                    {v.note}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
