"use client";

import { useState, useEffect } from "react";
import { NewsArticle } from "@/types/news";
import { NewsCard } from "./NewsCard";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { categories } from "@/lib/news-data";
import { Loader2 } from "lucide-react";

interface NewsGridProps {
  articles: NewsArticle[];
}

export function NewsGrid({ articles: initialArticles }: NewsGridProps) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [displayCount, setDisplayCount] = useState(6);
  const [articles, setArticles] = useState<NewsArticle[]>(initialArticles);
  const [loading, setLoading] = useState(false);

  // Fetch news when category changes
  useEffect(() => {
    if (selectedCategory === "all") {
      setArticles(initialArticles);
      setDisplayCount(6);
      return;
    }

    const fetchCategoryNews = async () => {
      setLoading(true);
      try {
        const response = await fetch(`/api/news?category=${selectedCategory}&limit=50`);
        if (response.ok) {
          const data = await response.json();
          setArticles(data);
          setDisplayCount(6);
        }
      } catch (error) {
        console.error('Failed to fetch category news:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategoryNews();
  }, [selectedCategory, initialArticles]);

  const displayedArticles = articles.slice(0, displayCount);
  const hasMore = displayCount < articles.length;

  return (
    <section className="container mx-auto px-4 py-12">
      <div className="mb-8">
        <h2 className="text-3xl font-bold mb-6">Latest News</h2>
        
        {/* Category Filter */}
        <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
          <TabsList className="flex-wrap h-auto gap-2">
            {categories.map((category) => (
              <TabsTrigger 
                key={category.slug} 
                value={category.slug}
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                {category.name}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      {/* Loading State */}
      {loading ? (
        <div className="flex justify-center items-center py-16">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : (
        <>
          {/* News Grid */}
          {displayedArticles.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {displayedArticles.map((article) => (
                  <NewsCard key={article.id} article={article} />
                ))}
              </div>

              {/* Load More Button */}
              {hasMore && (
                <div className="text-center">
                  <Button 
                    variant="outline" 
                    size="lg"
                    onClick={() => setDisplayCount(prev => prev + 6)}
                  >
                    Load More Articles
                  </Button>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-16">
              <p className="text-xl text-muted-foreground">
                No news available in this category.
              </p>
            </div>
          )}
        </>
      )}
    </section>
  );
}