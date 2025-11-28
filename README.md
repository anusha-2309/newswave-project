# NewsWave - Modern News/Media Front Page

A fully responsive, feature-rich news portal built with Next.js 15, TypeScript, and Shadcn/UI. This project showcases modern web development practices with **Incremental Static Regeneration (ISR)**, optimized images, and comprehensive error handling.

![NewsWave](https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1200&h=400&fit=crop)

## 🚀 Features

- **Incremental Static Regeneration (ISR)**: Pages pre-rendered at build time, revalidated every 30 minutes
- **Real-Time News API**: Integration with GNews API (60,000+ sources) with fallback to mock data
- **Responsive Design**: Fully responsive layout that works seamlessly across desktop, tablet, and mobile devices
- **Server Components**: Leverages Next.js 15's App Router with Server Components for optimal performance
- **Dynamic Routing**: Individual article pages with dynamic routes (`/news/[id]`)
- **Category Filtering**: Filter news articles by category (Technology, Business, Science, Sports, etc.)
- **Image Optimization**: Automatic image optimization using Next.js Image component
- **Loading States**: Skeleton loaders for better UX during data fetching
- **Error Handling**: Comprehensive error handling with retry functionality and fallback UI
- **SEO Optimized**: Complete metadata implementation with Open Graph and Twitter Card support
- **Accessibility**: Built with semantic HTML and ARIA attributes
- **Modern UI**: Clean, professional design using Shadcn/UI components

## 📊 Data Fetching Strategy

### ✅ **Implemented: Incremental Static Regeneration (ISR)**

This application uses **Next.js 15 ISR** for optimal performance and fresh content delivery:

```typescript
// src/app/page.tsx
export const revalidate = 1800; // Revalidate every 30 minutes

export default async function Home() {
  // Server-side data fetching
  const articles = await fetchNewsArticles("all", 50);
  // ... render pre-generated HTML
}
```

### Why ISR?

**Justification for choosing ISR over other strategies:**

1. **Performance**: Pages are pre-rendered at build time → instant load times
2. **Fresh Content**: Revalidates every 30 minutes → balance between freshness and cost
3. **SEO**: Fully rendered HTML → perfect for search engine crawlers
4. **API Efficiency**: Reduces API calls to GNews (100/day limit) through caching
5. **Scalability**: Serves thousands of users with minimal API requests
6. **User Experience**: No loading spinners on initial page load

### Alternative Strategies Comparison

| Strategy | Performance | Freshness | SEO | API Efficiency | Best For |
|----------|--------------|-----------|-----|----------------|----------|
| **ISR** ✅ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | **News portals** |
| SSR | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐ | Real-time dashboards |
| SSG | ⭐⭐⭐⭐⭐ | ⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | Documentation sites |
| CSR | ⭐⭐ | ⭐⭐⭐⭐ | ⭐ | ⭐⭐ | Web applications |

**Why NOT other options:**
- ❌ **SSR (getServerSideProps)**: Would hit API on every request, exhausting daily limits quickly
- ❌ **SSG (getStaticProps)**: News content would be stale without regular rebuilds
- ❌ **CSR (useEffect)**: Slower initial load, worse SEO, more API calls

### Data Sources

**Primary: GNews API**
- 60,000+ news sources worldwide
- Real-time news updates
- API endpoint: `/api/news`
- Rate limit: 100 requests/day
- Categories: Technology, Business, Science, Sports, Entertainment

**Fallback: Mock Data**
- 8 comprehensive articles across 6 categories
- Automatic fallback when API fails or limit reached
- Consistent testing and development data

### Implementation Details

```typescript
// Server Component - automatically cached and revalidated
export default async function Home() {
  const articles = await fetchNewsArticles("all", 50);
  return <NewsGrid articles={articles} />;
}

// Automatic loading UI (loading.tsx)
export default function Loading() {
  return <LoadingState />;
}

// Automatic error handling (error.tsx)
export default function Error({ error, reset }) {
  return <ErrorState onRetry={reset} />;
}
```

// ... keep existing code from "## 📁 Project Structure" through "## 🎨 Design Decisions" ...

## ⚡ Performance Optimizations

1. **Incremental Static Regeneration**: Pre-rendered pages with 30-minute revalidation
2. **Image Optimization**: Next.js Image component with automatic WebP/AVIF conversion
3. **Code Splitting**: Automatic code splitting per route
4. **Server Components**: Reduced JavaScript sent to client
5. **Lazy Loading**: Components and images loaded on-demand
6. **Font Optimization**: Using next/font for optimal font loading
7. **API Response Caching**: 30-minute cache with stale-while-revalidate

## 🚧 Challenges & Solutions

### Challenge 1: Data Fetching Pattern
**Problem**: Assignment requires Next.js data fetching (ISR/SSR/SSG), not client-side  
**Solution**: Converted to Server Components with ISR (`export const revalidate = 1800`)

### Challenge 2: API Rate Limits
**Problem**: GNews API limited to 100 requests/day  
**Solution**: ISR caching dramatically reduces API calls; fallback to mock data when limit reached

### Challenge 3: Image Error Handling
**Problem**: External images (from Unsplash/GNews) sometimes fail to load  
**Solution**: Implemented error state handling with `onError` callback and fallback UI

// ... keep remaining content ...

## 📦 Installation & Setup

```bash
# Clone the repository
git clone <repository-url>
cd newswave

# Install dependencies
npm install
# or
bun install

# Set up environment variables (optional - for GNews API)
cp .env.local.example .env.local
# Add your GNews API key to .env.local:
# GNEWS_API_KEY=your_api_key_here

# Run development server
npm run dev
# or
bun dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

**Note**: The app works without API keys using mock data fallback.

## 📋 Assignment Requirements Fulfillment

✅ **All requirements met** - See [ASSIGNMENT_FULFILLMENT.md](./ASSIGNMENT_FULFILLMENT.md) for detailed analysis:

1. ✅ Layout & UI (LiveHindustan-inspired design)
2. ✅ Data Source (GNews API + mock fallback)
3. ✅ **Next.js Data Fetching (ISR with justification)**
4. ✅ Dynamic Routing (`/news/[id]`)
5. ✅ Image Optimization (Next.js Image)
6. ✅ CSS/Styling (TailwindCSS v4)
7. ✅ Responsiveness (Mobile + Desktop)
8. ✅ SEO (Comprehensive metadata & Open Graph)

// ... keep remaining sections ...

