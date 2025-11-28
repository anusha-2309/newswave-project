export interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  content: string;
  image: string;
  category: string;
  author: {
    name: string;
    avatar: string;
  };
  date: string;
  readTime: number;
  sourceUrl?: string; // Add source URL for external articles
}

export interface NewsCategory {
  name: string;
  slug: string;
}