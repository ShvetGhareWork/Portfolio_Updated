import type { Metadata, Viewport } from "next";
import {
  Instrument_Serif,
  Cormorant_Garamond,
  DM_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ResumeModalProvider } from "@/components/ResumeModalProvider";
import SmoothScroll from "@/components/SmoothScroll";

export const viewport: Viewport = {
  themeColor: "#F6F0E6",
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

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Shvet Ghare — Backend & Distributed Systems Engineer",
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
    title: "Shvet Ghare — Backend & Distributed Systems Engineer",
    description:
      "Backend & Distributed Systems Engineer. Java 21, Spring Boot, Apache Kafka, Redis, Kubernetes.",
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
      className={`scroll-smooth ${instrumentSerif.variable} ${cormorantGaramond.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-warm-cream text-warm-charcoal font-body antialiased selection:bg-terracotta selection:text-on-terracotta">
        <ThemeProvider>
          <ResumeModalProvider>
            <SmoothScroll>{children}</SmoothScroll>
          </ResumeModalProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
