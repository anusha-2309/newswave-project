// GNews API integration for real-time news
const GNEWS_API_KEY = process.env.GNEWS_API_KEY;
const GNEWS_BASE_URL = 'https://gnews.io/api/v4';

export interface GNewsArticle {
  title: string;
  description: string;
  content: string;
  url: string;
  image: string | null;
  publishedAt: string;
  source: {
    name: string;
    url: string;
  };
}

export interface GNewsResponse {
  totalArticles: number;
  articles: GNewsArticle[];
}

/**
 * Fetch top headlines from GNews API
 * @param category - Category slug (general, world, nation, business, technology, entertainment, sports, science, health)
 * @param max - Maximum number of articles (default 10, max 100)
 */
export async function fetchTopHeadlines(
  category: string = 'general',
  max: number = 10
): Promise<GNewsResponse> {
  if (!GNEWS_API_KEY) {
    throw new Error('GNEWS_API_KEY is not configured');
  }

  // Map our category names to GNews categories
  const categoryMap: Record<string, string> = {
    'all': 'general',
    'technology': 'technology',
    'business': 'business',
    'science': 'science',
    'environment': 'world',
    'sports': 'sports',
    'entertainment': 'entertainment'
  };

  const gNewsCategory = categoryMap[category.toLowerCase()] || 'general';

  const params = new URLSearchParams({
    apikey: GNEWS_API_KEY,
    category: gNewsCategory,
    lang: 'en',
    max: String(Math.min(max, 100)),
  });

  const response = await fetch(
    `${GNEWS_BASE_URL}/top-headlines?${params.toString()}`,
    {
      next: { revalidate: 1800 }, // Cache for 30 minutes
      headers: {
        'User-Agent': 'NewsApp/1.0',
      },
    }
  );

  if (!response.ok) {
    throw new Error(`GNews API error: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

/**
 * Search news articles from GNews API
 * @param query - Search query
 * @param max - Maximum number of articles (default 10, max 100)
 */
export async function searchNews(
  query: string,
  max: number = 10
): Promise<GNewsResponse> {
  if (!GNEWS_API_KEY) {
    throw new Error('GNEWS_API_KEY is not configured');
  }

  const params = new URLSearchParams({
    apikey: GNEWS_API_KEY,
    q: query,
    lang: 'en',
    max: String(Math.min(max, 100)),
    sortby: 'publishedAt',
  });

  const response = await fetch(
    `${GNEWS_BASE_URL}/search?${params.toString()}`,
    {
      next: { revalidate: 1800 }, // Cache for 30 minutes
      headers: {
        'User-Agent': 'NewsApp/1.0',
      },
    }
  );

  if (!response.ok) {
    throw new Error(`GNews search error: ${response.status} ${response.statusText}`);
  }

  return response.json();
}
