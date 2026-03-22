import Hero from "@/components/Hero";
import ScentFinder from "@/components/ScentFinder";
import Timeline from "@/components/Timeline";

export default function Home() {
  return (
    <main className="min-h-screen bg-background flex flex-col font-sans">
      <Hero />
      <Timeline />
      <ScentFinder />
      <footer className="bg-emerald-900 text-sand-500/60 text-center py-10 font-sans text-sm border-t border-emerald-800">
        &copy; 2026 Kannauj Luxury Perfumes. All Rights Reserved.
      </footer>
    </main>
  );
}
