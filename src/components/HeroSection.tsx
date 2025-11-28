"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { NewsArticle } from "@/types/news";
import { Clock, User, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface HeroSectionProps {
  article: NewsArticle;
}

export function HeroSection({ article }: HeroSectionProps) {
  const router = useRouter();
  const isExternal = !!article.sourceUrl;
  
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    
    if (isExternal && article.sourceUrl) {
      // Check if running inside an iframe
      const isInIframe = window.self !== window.top;
      
      if (isInIframe) {
        // Post message to parent window to open URL
        window.parent.postMessage(
          { type: "OPEN_EXTERNAL_URL", data: { url: article.sourceUrl } },
          "*"
        );
      } else {
        // Open in new tab directly
        window.open(article.sourceUrl, "_blank", "noopener,noreferrer");
      }
    } else {
      // Navigate to internal article page
      router.push(`/news/${article.id}`);
    }
  };

  return (
    <section className="relative bg-gradient-to-b from-muted/50 to-background">
      <div className="container mx-auto px-4 py-12 lg:py-16">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Content */}
          <div className="order-2 lg:order-1">
            <Badge className="mb-4" variant="default">
              Featured Story
            </Badge>
            <h1 className="text-4xl lg:text-5xl font-bold mb-4 leading-tight">
              {article.title}
            </h1>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              {article.summary}
            </p>
            
            {/* Meta Information */}
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-6">
              <div className="flex items-center gap-2">
                <div className="relative h-8 w-8 rounded-full overflow-hidden">
                  <Image
                    src={article.author.avatar}
                    alt={article.author.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <span className="font-medium">{article.author.name}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                <span>{article.readTime} min read</span>
              </div>
              <Badge variant="secondary">{article.category}</Badge>
              <span>{new Date(article.date).toLocaleDateString()}</span>
            </div>

            <Button size="lg" className="group" onClick={handleClick}>
              Read Full Story
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2">
            <div 
              onClick={handleClick}
              className="cursor-pointer"
            >
              <div className="relative h-[400px] lg:h-[500px] rounded-xl overflow-hidden shadow-2xl hover:shadow-3xl transition-shadow">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  priority
                  className="object-cover hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1200&h=800&fit=crop";
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}