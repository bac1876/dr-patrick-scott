import type { Metadata, Viewport } from "next";
import {
  Cinzel_Decorative,
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import ClickSpark from "@/components/reactbits/ClickSpark";

const cinzelDecorative = Cinzel_Decorative({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-cinzel-decorative",
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-cormorant-garamond",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Dr. Patrick Scott | Integral Life Systems",
    template: "%s | Dr. Patrick Scott",
  },
  description:
    "Dr. Patrick Scott, PhD, LCSW, Kumu — Ancient Hawaiian wisdom, Huna, Ho'o Ku'u, STFU!, Chakra Clearing Meditation, and transformational coaching through Integral Life Systems.",
  openGraph: {
    title: "Dr. Patrick Scott | Integral Life Systems",
    description:
      "Ancient Hawaiian wisdom, clinical mastery, and transformational coaching through Integral Life Systems.",
    type: "website",
    locale: "en_US",
    siteName: "Dr. Patrick Scott · Integral Life Systems",
  },
};

export const viewport: Viewport = {
  themeColor: "#18052B",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cinzelDecorative.variable} ${cormorantGaramond.variable} ${plusJakartaSans.variable}`}
    >
      <body className="min-h-screen bg-[#18052B] font-sans text-white antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-[#FFBC7D] focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[#18052B]"
        >
          Skip to main content
        </a>
        <SmoothScrollProvider>
          <ClickSpark
            sparkColor={["#FFBC7D", "#D8B4FE", "#FFFFFF"]}
            shape="star"
            sparkSize={9}
            sparkRadius={24}
            sparkCount={6}
            duration={440}
            glow={0.55}
            randomness={0.3}
          >
            <Navbar />
            <main id="main-content" className="min-h-screen">
              {children}
            </main>
            <Footer />
          </ClickSpark>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
