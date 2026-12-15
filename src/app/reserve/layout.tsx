import type { Metadata } from "next";
export const metadata: Metadata = { title: "Reserve your spot", description: "Nexus Ring Kickstarter prelaunch: reserve priority access with a refundable $1 deposit or join the free waitlist.", alternates: { canonical: "/reserve" } };
export default function ReserveLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
