import { LoadingHero, LoadingNewsGrid } from "@/components/LoadingState";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export default function Loading() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <LoadingHero />
        <LoadingNewsGrid />
      </main>
      <Footer />
    </div>
  );
}
