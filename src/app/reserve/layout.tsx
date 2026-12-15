import type { Metadata } from "next";
export const metadata: Metadata = { title: "Join the free waitlist", description: "Get Nexus Ring early-access updates and optionally tell us which finish you prefer. No payment required.", alternates: { canonical: "/reserve" } };
export default function ReserveLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
