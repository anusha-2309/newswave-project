"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { NewsArticle } from "@/types/news";
import { Clock, User, ExternalLink } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface NewsCardProps {
  article: NewsArticle;
}

export function NewsCard({ article }: NewsCardProps) {
  const router = useRouter();
  const isExternal = !!article.sourceUrl;
  
  const handleClick = (e: React.MouseEvent) => {
    if (isExternal && article.sourceUrl) {
      e.preventDefault();
      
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
      e.preventDefault();
      router.push(`/news/${article.id}`);
    }
  };

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300 h-full flex flex-col">
      <div 
        onClick={handleClick}
        className="block cursor-pointer"
      >
        <div className="relative h-48 w-full overflow-hidden bg-muted">
          <Image
            src={article.image}
            alt={article.title}
            fill
            className="object-cover hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1200&h=800&fit=crop";
            }}
          />
          {isExternal && (
            <div className="absolute top-2 right-2 bg-background/80 backdrop-blur-sm rounded-full p-1.5">
              <ExternalLink className="h-3 w-3 text-muted-foreground" />
            </div>
          )}
        </div>
      </div>

      <CardHeader className="flex-grow">
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="secondary" className="text-xs">
            {article.category}
          </Badge>
        </div>
        <div 
          onClick={handleClick}
          className="cursor-pointer"
        >
          <h3 className="font-bold text-lg line-clamp-2 hover:text-primary transition-colors">
            {article.title}
          </h3>
        </div>
        <p className="text-muted-foreground text-sm line-clamp-3 mt-2">
          {article.summary}
        </p>
      </CardHeader>

      <CardFooter className="text-xs text-muted-foreground flex items-center justify-between pt-0">
        <div className="flex items-center gap-1">
          <User className="h-3 w-3" />
          <span className="line-clamp-1">{article.author.name}</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            <span>{article.readTime} min</span>
          </div>
          <span>{new Date(article.date).toLocaleDateString()}</span>
        </div>
      </CardFooter>
    </Card>
  );
}