import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Download Nexus Ring Core Engine | Windows, Mac, Linux, Android & iOS",
  description:
    "Download the official Nexus Ring Core Engine for Windows, macOS and Linux, plus the Android & iOS companion apps. 100% offline, zero-latency desktop orchestration.",
  keywords: [
    "Download Nexus Ring",
    "Nexus Ring Windows Setup",
    "Nexus Ring APK",
    "Desktop Focus Daemon",
    "Tangible Productivity Software",
    "Hardware Focus Controller",
  ],
  alternates: {
    canonical: "/download",
  },
  openGraph: {
    title: "Download Nexus Ring Core Engine | Windows, Mac, Linux, Android & iOS",
    description:
      "Physical focus meets zero-latency desktop orchestration. Download the official installers for Windows, macOS and Linux, plus the Android & iOS companion apps.",
    url: "https://www.nexusring.tech/download",
  },
};

export default function DownloadLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
