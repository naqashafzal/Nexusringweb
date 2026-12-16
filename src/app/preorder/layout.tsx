import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Choose Your Nexus Ring Tier — Kickstarter Rewards",
  description:
    "Explore Nexus Ring Kickstarter rewards (Maker Edition $79, Founder Edition waves: $89 Early Bird for the first 10, $109 Kickstarter Special for the next 100, then $199). Choose Day (Silver) or Night (Obsidian Black) finish on the Founder Edition.",
  keywords: [
    "Nexus Ring Kickstarter",
    "Nexus Ring Preorder",
    "Day Silver Nexus Ring",
    "Night Obsidian Black Nexus Ring",
    "Maker Edition",
    "Focus Hardware",
  ],
  alternates: {
    canonical: "/preorder",
  },
  openGraph: {
    title: "Choose Your Nexus Ring Tier — Kickstarter Rewards",
    description:
      "Explore Nexus Ring Kickstarter rewards (Maker Edition $79, Founder Edition $89–$199) with lifetime core desktop, Android & iOS apps.",
    url: "https://www.nexusring.tech/preorder",
  },
};

export default function PreorderLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
