import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Reserve Your Nexus Ring — Founder Wave Line & Maker Edition $79",
  description:
    "Reserve your free place in the Nexus Ring Founder Edition wave line: first 10 places at $89, next 100 at $109, then $199. Maker Edition is $79 flat for everyone. Kickstarter prelaunch opens January 1, 2027. Works with Windows, macOS, Linux & Android — no iOS at launch, no subscription.",
  keywords: [
    "Nexus Ring Reserve",
    "Nexus Ring Kickstarter Prelaunch",
    "Founder Edition",
    "Maker Edition $79",
    "Early Bird $89",
    "Focus Hardware",
  ],
  alternates: {
    canonical: "/reserve",
  },
  openGraph: {
    title: "Reserve Your Nexus Ring — Founder Wave Line & Maker Edition $79",
    description:
      "Hold your place in line for the Nexus Ring Founder Edition waves ($89 / $109 / $199) or the $79 Maker Edition. Free reservation — nothing is charged today. Kickstarter prelaunch January 1, 2027.",
    url: "https://www.nexusring.tech/reserve",
  },
};

export default function ReserveLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
