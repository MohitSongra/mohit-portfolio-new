import type { Metadata } from "next";
import { Instrument_Serif, Inter, Fraunces } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { Analytics } from "@vercel/analytics/react";
import Nav from "@/components/Nav";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  weight: ["400"],
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "block",
  style: ["normal", "italic"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["SOFT", "opsz"],
});

export const metadata: Metadata = {
  title: {
    default: "Mohit Songra — Full-Stack, Mobile & Applied AI Developer",
    template: "%s — Mohit Songra",
  },
  description:
    "Mohit Songra — Full-Stack, Mobile & Applied AI Developer. Building across Applied AI, RAG pipelines, On-Device ML, Full-Stack Web & Flutter Mobile apps.",
  keywords: [
    "Mohit Songra",
    "full-stack developer",
    "applied AI",
    "RAG",
    "on-device ML",
    "Flutter",
    "Dart",
    "ONNX Runtime",
    "React",
    "Python",
    "Next.js",
    "FastAPI",
    "PyTorch",
    "VIT Mumbai",
    "portfolio",
  ],
  metadataBase: new URL("https://mohitcodes.me"),
  alternates: { canonical: "https://mohitcodes.me" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://mohitcodes.me",
    siteName: "Mohit Songra",
    title: "Mohit Songra — Full-Stack, Mobile & Applied AI Developer",
    description:
      "Building across Applied AI, RAG pipelines, On-Device ML, Full-Stack Web & Flutter Mobile apps.",
    images: [
      { url: "/og.png", width: 1200, height: 630, alt: "Mohit Songra" },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohit Songra — Full-Stack, Mobile & Applied AI Developer",
    description:
      "Building across Applied AI, RAG pipelines, On-Device ML, Full-Stack Web & Flutter Mobile apps.",
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Mohit Singh Songra",
  url: "https://mohitcodes.me",
  image: "https://mohitcodes.me/og.png",
  sameAs: [
    "https://github.com/MohitSongra",
    "https://linkedin.com/in/mohitsinghsongra",
    "https://leetcode.com/u/MohitSongra/",
    "https://www.kaggle.com/mohitsongra",
  ],
  jobTitle: "Full-Stack, Mobile & Applied AI Developer",
  worksFor: {
    "@type": "Organization",
    name: "Vidyalankar Institute of Technology (VIT), Mumbai",
    url: "https://vit.edu",
  },
  description:
    "Final-year B.Tech IT student at VIT Mumbai and former AI & Cloud Research Intern at Intelligent Systems Private Limited (EnterpriseSI). Building across Applied AI, RAG, On-Device ML, Full-Stack Web & Flutter Mobile.",
  alumniOf: [
    { "@type": "Organization", name: "Vidyalankar Institute of Technology (VIT), Mumbai" },
    { "@type": "Organization", name: "Intelligent Systems Private Limited (EnterpriseSI)" },
  ],
  knowsAbout: [
    "Full-Stack Development",
    "Applied AI",
    "RAG Pipelines",
    "On-Device Machine Learning",
    "Flutter",
    "Python",
    "TypeScript",
    "React",
    "Next.js",
    "FastAPI",
    "PyTorch",
    "ONNX Runtime",
    "FAISS",
    "Cloud Computing",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${instrumentSerif.variable} ${inter.variable} ${fraunces.variable}`}
      data-theme="dark" // explicitly setting default theme data attribute
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider
          attribute="data-theme"
          defaultTheme="dark"
          disableTransitionOnChange
        >
          <Nav />
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
