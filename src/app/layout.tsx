import type { Metadata, Viewport } from "next";
import { Inter_Tight, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL = "https://sujalgarg.vercel.app";
const TITLE = "Sujal Garg — Full-Stack Developer & AI Automation Engineer";
const DESCRIPTION =
  "Sujal Garg is a full-stack developer and AI automation engineer from India building AI-powered products, SaaS applications and automation tools, including Scenara, VoxFlow and Roast Arena.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: "%s | Sujal Garg" },
  description: DESCRIPTION,
  keywords: [
    "Sujal Garg",
    "Full-Stack Developer",
    "AI Automation Engineer",
    "Indie maker",
    "SaaS",
    "AI agents",
    "Next.js",
    "TypeScript",
    "Scenara",
    "VoxFlow",
    "Roast Arena",
    "India",
  ],
  authors: [{ name: "Sujal Garg", url: SITE_URL }],
  creator: "Sujal Garg",
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Sujal Garg",
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    creator: "@sujal_twt",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#f7f6f2",
};

/* Hides the hero until the motion layer takes over, so it never flashes before
   its intro. Falls back to showing everything if scripts fail to boot. */
const PRE_HIDE = `(function(d){d.classList.add('js');setTimeout(function(){if(!window.__motionReady)d.classList.remove('js')},2500)})(document.documentElement)`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${interTight.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: PRE_HIDE }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
