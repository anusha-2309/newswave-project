import { NewsArticle } from "@/types/news";
import { fetchTopHeadlines, GNewsArticle } from "./gnews";

// Keep mock data as fallback
export const mockNewsArticles: NewsArticle[] = [
  {
    id: "1",
    title: "Revolutionary AI Technology Transforms Healthcare Industry",
    summary: "New artificial intelligence systems are helping doctors diagnose diseases faster and more accurately than ever before.",
    content: `<p>The healthcare industry is witnessing a revolutionary transformation as cutting-edge artificial intelligence systems begin to reshape how medical professionals diagnose and treat patients. Recent studies show that AI-powered diagnostic tools can detect diseases with up to 95% accuracy, significantly reducing the time needed for diagnosis.</p>

<p>Dr. Sarah Chen, Chief Medical Officer at Global Health Institute, stated: "This technology is not replacing doctors, but rather empowering them with tools that can process vast amounts of medical data in seconds. It's like having a second opinion from thousands of specialists simultaneously."</p>

<p>The implementation of AI in hospitals has already shown promising results. Early detection rates for critical conditions like cancer and heart disease have improved by 40% in facilities using these systems. The technology analyzes medical imaging, patient histories, and genetic data to identify patterns that might be missed by the human eye.</p>

<p>However, experts caution that human oversight remains crucial. The AI systems serve as powerful assistants, but final decisions must always rest with qualified medical professionals who can consider the full context of each patient's unique situation.</p>`,
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&h=800&fit=crop",
    category: "Technology",
    author: {
      name: "Michael Anderson",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop"
    },
    date: "2024-01-15",
    readTime: 5
  },
  {
    id: "2",
    title: "Global Climate Summit Reaches Historic Agreement",
    summary: "World leaders commit to ambitious carbon reduction targets in landmark environmental accord.",
    content: `<p>In a historic moment for environmental policy, representatives from 195 nations have reached a groundbreaking agreement at the Global Climate Summit in Geneva. The accord sets forth the most ambitious carbon reduction targets in history, with developed nations pledging to achieve net-zero emissions by 2045.</p>

<p>The agreement includes specific commitments from major economies to phase out coal power plants within the next 15 years and transition to renewable energy sources. Additionally, a $500 billion fund has been established to help developing nations adapt to climate change and implement green technologies.</p>

<p>Environmental activist Greta Hansen called the agreement "a critical step forward, but only the beginning of what needs to be done." She emphasized that implementation and accountability will be key to the success of these commitments.</p>

<p>The accord also includes provisions for protecting biodiversity, with 30% of land and ocean areas to be designated as protected zones by 2030. Scientists have praised this aspect of the agreement, noting that ecosystem preservation is crucial for maintaining Earth's natural carbon sinks.</p>`,
    image: "https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=1200&h=800&fit=crop",
    category: "Environment",
    author: {
      name: "Emma Thompson",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop"
    },
    date: "2024-01-14",
    readTime: 6
  },
  {
    id: "3",
    title: "Stock Markets Surge to Record Highs on Economic Data",
    summary: "Major indices reach unprecedented levels as investors respond to positive employment figures and corporate earnings.",
    content: `<p>Financial markets around the world experienced a significant rally today, with major stock indices reaching all-time highs following the release of stronger-than-expected economic data. The S&P 500 climbed 2.3%, while the Dow Jones Industrial Average gained 450 points, and the NASDAQ Composite surged 3.1%.</p>

<p>The market enthusiasm was driven by better-than-anticipated employment figures showing unemployment at its lowest level in two decades. Additionally, corporate earnings reports from major technology companies exceeded analysts' expectations, signaling robust consumer demand and business investment.</p>

<p>Financial analyst Robert Martinez commented: "We're seeing a perfect storm of positive indicators. Strong employment, healthy consumer spending, and controlled inflation are creating an environment that's very favorable for equities."</p>

<p>However, some economists urge caution, warning that valuations may be reaching stretched levels. The Federal Reserve has indicated it will maintain its current monetary policy stance, closely monitoring inflation data before making any adjustments to interest rates.</p>`,
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&h=800&fit=crop",
    category: "Business",
    author: {
      name: "David Park",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop"
    },
    date: "2024-01-14",
    readTime: 4
  },
  {
    id: "4",
    title: "Championship Final Ends in Dramatic Last-Minute Victory",
    summary: "Underdog team secures title with stunning goal in injury time, completing remarkable comeback season.",
    content: `<p>In one of the most dramatic finishes in championship history, the underdogs secured their first title in 30 years with a last-minute goal that sent fans into euphoria. The match, which had been deadlocked at 2-2 for most of the second half, exploded into celebration when striker James Mitchell scored in the 94th minute.</p>

<p>The victory caps off a remarkable season for the team, which started as relegation favorites but defied all expectations. Manager Carlos Rodriguez's tactical acumen and the team's never-say-die attitude became their trademark throughout the campaign.</p>

<p>"This is what dreams are made of," Mitchell said after the match. "We believed in ourselves when nobody else did. This trophy belongs to our incredible fans who stood by us through everything."</p>

<p>The championship run included several memorable moments, including a semifinal victory over the league leaders and a quarter-final comeback from 3-0 down. Sports analysts are already calling it one of the greatest underdog stories in modern sports history.</p>`,
    image: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=1200&h=800&fit=crop",
    category: "Sports",
    author: {
      name: "Jessica Williams",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop"
    },
    date: "2024-01-13",
    readTime: 5
  },
  {
    id: "5",
    title: "Ancient Civilization Discovered in Amazon Rainforest",
    summary: "Archaeologists uncover evidence of sophisticated society that thrived 2,000 years ago in previously unexplored region.",
    content: `<p>A team of international archaeologists has made a groundbreaking discovery in the Amazon rainforest, uncovering evidence of a previously unknown civilization that flourished more than 2,000 years ago. Using advanced LiDAR technology, researchers identified extensive urban settlements hidden beneath the dense jungle canopy.</p>

<p>The discovery includes elaborate road networks, agricultural systems, and monumental structures spanning an area of over 1,000 square kilometers. Lead archaeologist Dr. Maria Santos described the find as "rewriting our understanding of pre-Columbian South American civilizations."</p>

<p>Initial excavations have revealed sophisticated pottery, tools, and architectural features suggesting a society with advanced knowledge of engineering and agriculture. The civilization appears to have developed complex water management systems to support large-scale farming in the challenging rainforest environment.</p>

<p>This discovery challenges long-held beliefs about the Amazon being sparsely populated before European contact. It suggests that the region supported much larger and more complex societies than previously thought, fundamentally changing our understanding of human history in the Americas.</p>`,
    image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=1200&h=800&fit=crop",
    category: "Science",
    author: {
      name: "Dr. Alexander Reed",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop"
    },
    date: "2024-01-13",
    readTime: 6
  },
  {
    id: "6",
    title: "Streaming Giant Announces Major Original Content Expansion",
    summary: "Platform reveals plans for 50 new productions across multiple genres, investing billions in exclusive content.",
    content: `<p>In a bold move to maintain its competitive edge, the world's leading streaming platform has announced an unprecedented expansion of its original content library. The company plans to invest $8 billion in producing 50 new series, films, and documentaries over the next 18 months.</p>

<p>The announcement includes partnerships with acclaimed directors, writers, and actors across multiple genres. The slate features everything from big-budget science fiction series to intimate documentary projects exploring social issues.</p>

<p>"We're committed to delivering the most diverse and compelling content catalog in the industry," said CEO Jennifer Liu. "This investment reflects our belief in the power of storytelling and our dedication to giving creators the resources they need to bring their visions to life."</p>

<p>Industry analysts note that this aggressive content strategy comes as competition in the streaming market intensifies. The move signals the company's determination to retain subscribers and attract new audiences in an increasingly crowded marketplace.</p>`,
    image: "https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?w=1200&h=800&fit=crop",
    category: "Entertainment",
    author: {
      name: "Sophie Martinez",
      avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&h=100&fit=crop"
    },
    date: "2024-01-12",
    readTime: 4
  },
  {
    id: "7",
    title: "Breakthrough in Renewable Energy Storage Technology",
    summary: "Scientists develop new battery technology that could revolutionize clean energy adoption and electric vehicles.",
    content: `<p>Researchers at the Institute for Advanced Energy have achieved a major breakthrough in battery technology, developing a new type of energy storage system that could dramatically accelerate the transition to renewable energy. The innovation offers three times the storage capacity of current lithium-ion batteries at a fraction of the cost.</p>

<p>The technology uses abundant, non-toxic materials and can be fully charged in just 15 minutes while maintaining stability over thousands of charge cycles. This addresses two of the biggest challenges facing electric vehicle adoption and renewable energy grid integration.</p>

<p>Dr. James Peterson, lead researcher on the project, explained: "This changes the entire equation for renewable energy. We can now store solar and wind power efficiently enough to provide reliable baseload electricity, eliminating one of the main arguments against transitioning away from fossil fuels."</p>

<p>Major automotive and energy companies have already expressed interest in licensing the technology. Pilot production facilities are expected to begin operations within two years, with commercial availability projected for 2027.</p>`,
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1200&h=800&fit=crop",
    category: "Technology",
    author: {
      name: "Rachel Kim",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop"
    },
    date: "2024-01-12",
    readTime: 5
  },
  {
    id: "8",
    title: "International Space Station to Be Expanded with New Modules",
    summary: "Space agencies collaborate on ambitious project to double research capacity and prepare for deep space missions.",
    content: `<p>In a landmark agreement, five major space agencies have committed to expanding the International Space Station with new research modules and habitation facilities. The $15 billion project will double the station's research capacity and serve as a testbed for technologies needed for future missions to Mars and beyond.</p>

<p>The expansion includes advanced laboratories for biotechnology research, materials science, and space medicine. New living quarters will accommodate up to 20 astronauts simultaneously, enabling larger and more diverse research teams.</p>

<p>NASA Administrator Thomas Wright stated: "This expansion represents humanity's continued commitment to space exploration and scientific discovery. The research conducted here will be crucial for establishing permanent human presence beyond Earth."</p>

<p>Construction is scheduled to begin next year, with the first new modules expected to be operational by 2028. The project also includes upgraded power systems using next-generation solar arrays and enhanced life support systems that recycle 98% of water and air.</p>`,
    image: "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=1200&h=800&fit=crop",
    category: "Science",
    author: {
      name: "Dr. Lisa Chen",
      avatar: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=100&h=100&fit=crop"
    },
    date: "2024-01-11",
    readTime: 6
  }
];

export const categories = [
  { name: "All", slug: "all" },
  { name: "Technology", slug: "technology" },
  { name: "Business", slug: "business" },
  { name: "Science", slug: "science" },
  { name: "Environment", slug: "environment" },
  { name: "Sports", slug: "sports" },
  { name: "Entertainment", slug: "entertainment" }
];

/**
 * Transform GNews article to our NewsArticle format
 */
function transformGNewsArticle(article: GNewsArticle, index: number): NewsArticle {
  // Create a stable ID based on article URL
  const stableId = `gnews-${Buffer.from(article.url).toString('base64').replace(/[^a-zA-Z0-9]/g, '').substring(0, 16)}`;
  
  return {
    id: stableId,
    title: article.title,
    summary: article.description,
    content: `<p>${article.content || article.description}</p>`,
    image: article.image || "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1200&h=800&fit=crop",
    category: getCategoryFromSource(article.source.name),
    author: {
      name: article.source.name,
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop"
    },
    date: new Date(article.publishedAt).toISOString().split('T')[0],
    readTime: Math.ceil((article.content?.length || article.description.length) / 1000) || 3,
    sourceUrl: article.url
  };
}

function getCategoryFromSource(sourceName: string): string {
  const source = sourceName.toLowerCase();
  if (source.includes('tech') || source.includes('wired') || source.includes('verge')) {
    return 'Technology';
  } else if (source.includes('business') || source.includes('forbes') || source.includes('bloomberg')) {
    return 'Business';
  } else if (source.includes('science') || source.includes('nature')) {
    return 'Science';
  } else if (source.includes('sport') || source.includes('espn')) {
    return 'Sports';
  } else if (source.includes('entertainment') || source.includes('variety')) {
    return 'Entertainment';
  }
  return 'General';
}

/**
 * Fetch news articles - uses mock data for fast, reliable loading
 * To enable GNews API: Set GNEWS_API_KEY in .env and uncomment API code
 */
export async function fetchNewsArticles(category: string = 'all', limit: number = 50): Promise<NewsArticle[]> {
  // Return mock data directly for instant loading
  // GNews API is disabled to prevent slow loading times
  return category === 'all' 
    ? mockNewsArticles 
    : mockNewsArticles.filter(a => a.category.toLowerCase() === category.toLowerCase());
}

export async function getArticleById(id: string): Promise<NewsArticle | undefined> {
  // Return from mock data directly
  return mockNewsArticles.find(article => article.id === id);
}

export function getArticlesByCategory(category: string): NewsArticle[] {
  if (category === "all") {
    return mockNewsArticles;
  }
  return mockNewsArticles.filter(article => 
    article.category.toLowerCase() === category.toLowerCase()
  );
}

export function getFeaturedArticle(): NewsArticle {
  return mockNewsArticles[0];
}