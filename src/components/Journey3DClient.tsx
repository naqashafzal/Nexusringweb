"use client";
import dynamic from "next/dynamic";

const Journey3D = dynamic(() => import("@/components/Journey3D"), {
  ssr: false,
  loading: () => (
    <section className="flex h-screen items-center justify-center bg-[#08080D] px-5 text-center text-white">
      <p className="text-5xl font-bold uppercase leading-none sm:text-7xl">Less scroll.<br />More life.</p>
    </section>
  ),
});

export default function Journey3DClient() {
  return <Journey3D />;
}
