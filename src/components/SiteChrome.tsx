"use client";

import { usePathname } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Standalone funnel pages render with no global site chrome (no Navbar /
// Footer). The reserve page carries its own announcement bar and footer
// strip, so it stays a single self-contained page like a classic
// reservation funnel.
const CHROMELESS_PATHS = ["/reserve"];

export default function SiteChrome({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const chromeless =
    pathname !== null &&
    CHROMELESS_PATHS.some(
      (path) => pathname === path || pathname.startsWith(`${path}/`),
    );

  if (chromeless) {
    return <>{children}</>;
  }

  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}
