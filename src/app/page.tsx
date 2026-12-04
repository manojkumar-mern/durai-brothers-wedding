import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/sections/Hero";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-canvas">
      <Header />
      <main id="main-content">
        <Hero />
      </main>
    </div>
  );
}
