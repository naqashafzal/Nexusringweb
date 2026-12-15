import Link from "next/link";

const links = [
  ["/campaign", "Roadmap"], ["/journal", "Journal"], ["/digital-distraction", "Mission"],
  ["/press", "Press"], ["/about", "About"], ["/support", "Support"],
];
export default function Footer() {
  return <footer className="mt-auto border-t border-[#303A48]">
    <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-5 px-5 py-7 text-sm text-[#A5AFBD] sm:px-10">
      <Link href="/" className="font-nexus-brand text-[#F5F6F8]">nexus ring</Link>
      <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-3">{links.map(([href, label]) => <Link key={href} href={href} className="hover:underline">{label}</Link>)}</nav>
    </div>
  </footer>;
}
