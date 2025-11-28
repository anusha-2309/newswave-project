import { NextResponse } from "next/server";
import { fetchNewsArticles } from "@/lib/news-data";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category") || "all";
    const limit = parseInt(searchParams.get("limit") || "50");

    // Fetch real-time news from GNews API
    const articles = await fetchNewsArticles(category, limit);
    
    return NextResponse.json(articles, {
      headers: {
        'Cache-Control': 'public, s-maxage=1800, stale-while-revalidate=3600',
      },
    });
  } catch (error) {
    console.error('API route error:', error);
    return NextResponse.json(
      { error: "Failed to fetch news articles" },
      { status: 500 }
    );
  }
}