import type { Metadata } from "next";
import {
  Plus_Jakarta_Sans,
  Newsreader,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL = "https://sujalgarg.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Sujal Garg — Independent Product Builder & Full-Stack Developer",
    template: "%s | Sujal Garg",
  },
  description:
    "Sujal Garg is an Independent Product Builder, Full-Stack Developer, and AI Automation Engineer based in India. Building AI products, SaaS platforms, and interactive web experiences.",
  keywords: [
    "Sujal Garg",
    "Independent Product Builder",
    "Full-Stack Developer",
    "AI Automation Engineer",
    "Next.js",
    "TypeScript",
    "Scenara",
    "VoxFlow",
    "ZenTower",
    "Roast Arena",
    "India",
  ],
  authors: [{ name: "Sujal Garg", url: SITE_URL }],
  creator: "Sujal Garg",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Sujal Garg",
    title: "Sujal Garg — Independent Product Builder & Full-Stack Developer",
    description:
      "Independent Product Builder, Full-Stack Developer, and AI Automation Engineer based in India. Explore Scenara, VoxFlow, ZenTower, Roast Arena, and more.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sujal Garg — Independent Product Builder & Full-Stack Developer",
    description:
      "Independent Product Builder, Full-Stack Developer, and AI Automation Engineer based in India.",
    creator: "@sujal_twt",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${newsreader.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        {children}
      </body>
    </html>
  );
}
