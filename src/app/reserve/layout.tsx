import type { Metadata } from "next";
export const metadata: Metadata = { title: "Reserve your spot", description: "Nexus Ring Kickstarter prelaunch: reserve free with no payment, then optionally upgrade to the $1 refundable VIP private $89 Founder link.", alternates: { canonical: "/reserve" } };
export default function ReserveLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
