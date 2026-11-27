export const SITE = {
  name: "مركز سامر الفيلي",
  tagline: "خدمات العناية بالسيارات",
  whatsappDisplay: "07750020700",
  whatsappIntl: "9647750020700",
  instagram: "https://www.instagram.com/orvagroup.iq",
  developer: "ORVA Group",
} as const;

export const WHATSAPP_BASE = "https://wa.me/9647750020700";

export type Service = {
  id: string;
  name: string;
  description: string;
  image: string;
};

export const SERVICES: Service[] = [
  {
    id: "engine-oil",
    name: "زيوت المحركات العامة",
    description:
      "تغيير وقياس زيوت المحركات بأنواعها لضمان أداء المحرك المثالي وحمايته من التآكل والحرارة الزائدة.",
    image: "/images/svc-oil.jpg",
  },
  {
    id: "transmission-oil",
    name: "زيوت الكير",
    description:
      "خدمة متكاملة لزيوت القير (الكير) — الفحص والاستبدال للحفاظ على انتقال سلس وحماية نظام القيادة.",
    image: "/images/svc-trans.jpg",
  },
  {
    id: "brake-fluid",
    name: "سوائل البريك",
    description:
      "استبدال وفحص سوائل فرامل السيارة لاستجابة فورية وفعالة مع كل ضغط على دواسة الكبح.",
    image: "/images/svc-brake.jpg",
  },
  {
    id: "radiator-fluid",
    name: "سوائل الراديتر",
    description:
      "تعبئة وقياس سوائل التبريد (الراديتر) للحفاظ على استقرار حرارة المحرك والحماية من الغليان.",
    image: "/images/svc-radiator.jpg",
  },
  {
    id: "gasket-brake",
    name: "تصفير الفلنجات والدسكات",
    description:
      "تسوية وتصفير فلنجات ودسكات الكبح لقطع فرملة نظيفة وخالية من الضجيج والاهتزاز.",
    image: "/images/svc-gasket.jpg",
  },
  {
    id: "fuel-system",
    name: "أدمة المحرك ومنظومة البنزين",
    description:
      "أدمة وتنظيف المحرك ومنظومة الوقود والبنزين لاستعادة الأداء والكفاءة وقوة العزم.",
    image: "/images/svc-fuel.jpg",
  },
];

export type Vehicle = {
  name: string;
  arabicName: string;
  image: string;
  note: string;
};

export const VEHICLES: Vehicle[] = [
  {
    name: "Chevrolet Tahoe",
    arabicName: "شيفروليه تاهو",
    image: "/images/vehicle-tahoe.jpg",
    note: "عناية متخصصة بمنظومات محرك وقير تاهو",
  },
  {
    name: "GMC",
    arabicName: "جيم سي إم",
    image: "/images/vehicle-gmc.jpg",
    note: "خدمات الزيوت والسوائل لنظام جيم سي إم",
  },
];

export const SECTIONS = {
  home: "home",
  about: "about",
  services: "services",
  vehicles: "vehicles",
  booking: "booking",
  contact: "contact",
} as const;

/** Build a WhatsApp link with a pre-filled Arabic message. */
export function whatsappLink(message: string) {
  return `${WHATSAPP_BASE}?text=${encodeURIComponent(message)}`;
}

export function serviceInquiryMessage(serviceName: string) {
  return `السلام عليكم، أرغب بالاستفسار عن خدمة ${serviceName} في مركز سامر الفيلي.`;
}

export function generalInquiryMessage() {
  return "السلام عليكم، أرغب بالحجز والاستفسار عن خدمات مركز سامر الفيلي.";
}
