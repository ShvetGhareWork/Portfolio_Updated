import type { Metadata, Viewport } from "next";
import {
  Instrument_Serif,
  Cormorant_Garamond,
  Cinzel,
  Inter,
  JetBrains_Mono,
  Bebas_Neue,
  Caveat,
} from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ResumeModalProvider } from "@/components/ResumeModalProvider";
import ScrollIndicator from "@/components/ScrollIndicator";
import SmoothScroll from "@/components/SmoothScroll";

export const viewport: Viewport = {
  themeColor: "#F4F0E8",
  width: "device-width",
  initialScale: 1,
};

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-cinzel",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bebas",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Shvet Ghare —  Engineer",
  description:
    "Final-year Computer Engineering student building distributed, concurrent, and fault-tolerant backend systems using Java 21, Spring Boot, Apache Kafka, Redis, and Kubernetes.",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Shvet Ghare",
  },
  formatDetection: {
    telephone: false,
  },
  openGraph: {
    title: "Shvet Ghare —  Engineer",
    description:
      " Engineer. Java 21, Spring Boot, Apache Kafka, Redis, Kubernetes.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${instrumentSerif.variable} ${cormorantGaramond.variable} ${cinzel.variable} ${inter.variable} ${jetbrainsMono.variable} ${bebasNeue.variable} ${caveat.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-warm-cream text-warm-charcoal font-body antialiased selection:bg-terracotta selection:text-on-terracotta">
        <ThemeProvider>
          <ResumeModalProvider>
            <SmoothScroll>
              <ScrollIndicator />
              {children}
            </SmoothScroll>
          </ResumeModalProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
