import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import SiteAnalytics from "@/components/Analytics";
import SiteChrome from "@/components/SiteChrome";
import { SITE_CONFIG, getStructuredData } from "@/lib/seo-data";
import "./globals.css";

const audiowide = Manrope({
  weight: ["400","500","600","700"],
  subsets: ["latin"],
  variable: "--font-audiowide",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: "Nexus Ring — Less Scroll. More Life.",
    template: "%s | Nexus Ring",
  },
  description:
    "You're not lazy — the system is designed to steal your focus. Nexus Ring is the physical off-switch on your desk that fights for your freedom across PC, Mac, Linux & phone. Zero subscriptions.",
  keywords: SITE_CONFIG.keywords,
  authors: [{ name: SITE_CONFIG.founder.name }, { name: SITE_CONFIG.name }],
  creator: SITE_CONFIG.founder.name,
  publisher: SITE_CONFIG.name,
  applicationName: "Nexus Ring",
  category: "technology",
  openGraph: {
    title: "Nexus Ring — Less Scroll. More Life.",
    description:
      "It's not just a device. It's a system built to fight for your freedom. Drop the magnetic totem to silence Shorts & feeds across PC, Mac, Linux & phone. Zero subscriptions.",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    locale: "en_US",
    type: "website",
    images: [{ url: "/images/launch/nexus-night-desk-render.webp", width: 1536, height: 1024, alt: "NIGHT Nexus Ring design render" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nexus Ring — Less Scroll. More Life.",
    description:
      "It's not just a device. It's a system built to fight for your freedom. Zero subscriptions. Kickstarter prelaunch 1 Jan 2027.",
    creator: "@Nexusringtech",
    site: "@Nexusringtech",
    images: ["/images/launch/nexus-night-desk-render.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/icon.svg",
  },
  verification: {
    google: "5o9AJyZR_uPHz1PlQxGJH5wW3FFn8a7rmudTYjs3shg",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "light dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const structuredData = getStructuredData();

  return (
    <html
      lang="en"
      data-theme="day"
      suppressHydrationWarning
      className={`${audiowide.variable} h-full antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('nexus-theme');if(t==='day'||t==='night'){document.documentElement.dataset.theme=t;}}catch(e){}})();`,
          }}
        />
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLMs.txt" />
        <link rel="alternate" type="application/rss+xml" href="/feed.xml" title="Nexus Ring RSS Feed" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-black text-[#F5F6F8] selection:bg-[#D83A50]/25 selection:text-white">
        <SiteChrome>{children}</SiteChrome>
        <Analytics />
        <SiteAnalytics />
      </body>
    </html>
  );
}
