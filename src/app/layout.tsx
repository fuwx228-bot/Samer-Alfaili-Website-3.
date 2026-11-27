import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://samer-alfaili-center.vercel.app"),
  title: "مركز سامر الفيلي | خدمات العناية بالسيارات",
  description:
    "مركز سامر الفيلي لخدمات زيوت المحركات والكير والعناية بمنظومات السيارات المتخصص في خدمة سيارات شيفروليه تاهو وجيم سي إم. احجز عبر واتساب.",
  keywords: [
    "مركز سامر الفيلي",
    "خدمات السيارات",
    "زيوت المحركات",
    "زيوت الكير",
    "سوائل البريك",
    "سوائل الراديتر",
    "تاهو",
    "GMC",
    "شيفروليه",
    "صيانة السيارات",
  ],
  icons: {
    icon: "/images/favicon.png",
  },
  openGraph: {
    type: "website",
    locale: "ar_IQ",
    title: "مركز سامر الفيلي | خدمات العناية بالسيارات",
    description:
      "مركز متخصص في العناية بالسيارات — زيوت المحركات والكير والعناية بمنظومات تاهو وجيم سي إم.",
    siteName: "مركز سامر الفيلي",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "مركز سامر الفيلي — خدمات العناية بالسيارات",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0D0D0D",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className="scroll-smooth">
      <body className="bg-deep-black text-white antialiased">
        {children}
      </body>
    </html>
  );
}
