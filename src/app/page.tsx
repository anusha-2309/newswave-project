import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { NewsGrid } from "@/components/NewsGrid";
import { Footer } from "@/components/Footer";
import { fetchNewsArticles } from "@/lib/news-data";
import { NewsArticle } from "@/types/news";

// ISR: Revalidate every 30 minutes (1800 seconds)
export const revalidate = 1800;

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  // Await searchParams to get the category filter
  const params = await searchParams;
  const category = params.category || "all";
  
  // Server-side data fetching with category filter
  const articles: NewsArticle[] = await fetchNewsArticles(category, 50);
  
  const featuredArticle = articles[0] || null;
  const remainingArticles = articles.slice(1);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        {featuredArticle && <HeroSection article={featuredArticle} />}
        <NewsGrid articles={remainingArticles} />
      </main>
      
      <Footer />
    </div>
  );
}