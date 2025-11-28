import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Metadata } from "next";
import { Users, Target, TrendingUp, Award, Globe, Shield, Zap, Heart } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us - NewsWave",
  description: "Learn about NewsWave, your trusted source for breaking news and in-depth analysis from around the world.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {/* Hero Banner */}
        <div className="bg-primary text-primary-foreground px-6 py-8 rounded-lg mb-6">
          <h1 className="text-4xl md:text-5xl font-bold mb-3">NewsWave के बारे में</h1>
          <p className="text-lg md:text-xl opacity-90">
            Your Trusted Source for Breaking News & In-Depth Analysis
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-card border border-border rounded-lg p-5 text-center hover:shadow-lg transition-shadow">
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">60K+</div>
            <div className="text-sm text-muted-foreground font-medium">Trusted Sources</div>
          </div>
          <div className="bg-card border border-border rounded-lg p-5 text-center hover:shadow-lg transition-shadow">
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">24/7</div>
            <div className="text-sm text-muted-foreground font-medium">Live Coverage</div>
          </div>
          <div className="bg-card border border-border rounded-lg p-5 text-center hover:shadow-lg transition-shadow">
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">100M+</div>
            <div className="text-sm text-muted-foreground font-medium">Monthly Readers</div>
          </div>
          <div className="bg-card border border-border rounded-lg p-5 text-center hover:shadow-lg transition-shadow">
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">195+</div>
            <div className="text-sm text-muted-foreground font-medium">Countries Covered</div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {/* Left Column - Main Content */}
          <div className="md:col-span-2 space-y-6">
            {/* Mission Section */}
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-start gap-3 mb-4">
                <div className="bg-primary/10 p-2 rounded">
                  <Target className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold mb-2">हमारा मिशन | Our Mission</h2>
                  <div className="h-1 w-16 bg-primary rounded mb-4"></div>
                </div>
              </div>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We are committed to delivering accurate, timely, and unbiased news coverage across multiple categories including technology, business, science, sports, and entertainment. Our mission is to keep you informed about the events that shape our world.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                NewsWave stands as a beacon of truth in an era of information overload. We believe that every citizen deserves access to reliable news that helps them make informed decisions.
              </p>
            </div>

            {/* What We Do */}
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-start gap-3 mb-4">
                <div className="bg-primary/10 p-2 rounded">
                  <Globe className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold mb-2">हम क्या करते हैं | What We Do</h2>
                  <div className="h-1 w-16 bg-primary rounded mb-4"></div>
                </div>
              </div>
              <p className="text-muted-foreground leading-relaxed mb-4">
                At NewsWave, we aggregate news from over 60,000 trusted sources worldwide, bringing you the most important stories in real-time. Our platform uses advanced technology to ensure you never miss breaking news that matters to you.
              </p>
              <div className="grid sm:grid-cols-2 gap-4 mt-4">
                <div className="flex items-start gap-3">
                  <Zap className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-1">Real-Time Updates</h3>
                    <p className="text-sm text-muted-foreground">Breaking news delivered instantly</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Shield className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-1">Verified Sources</h3>
                    <p className="text-sm text-muted-foreground">Only credible news outlets</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <TrendingUp className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-1">Trending Topics</h3>
                    <p className="text-sm text-muted-foreground">Stay ahead of the curve</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Heart className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-1">Personalized Feed</h3>
                    <p className="text-sm text-muted-foreground">News tailored to your interests</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Coverage Areas */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h2 className="text-2xl font-bold mb-4">Coverage Areas</h2>
              <div className="h-1 w-16 bg-primary rounded mb-4"></div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {[
                  "Technology",
                  "Business",
                  "Politics",
                  "Sports",
                  "Entertainment",
                  "Science",
                  "Health",
                  "Education",
                  "Environment",
                  "World News",
                  "Local News",
                  "Opinion"
                ].map((category) => (
                  <div 
                    key={category}
                    className="bg-muted px-3 py-2 rounded text-sm font-medium text-center hover:bg-primary hover:text-primary-foreground transition-colors cursor-pointer"
                  >
                    {category}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Values Section */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h2 className="text-xl font-bold mb-4">मूल्य | Our Values</h2>
              <div className="h-1 w-12 bg-primary rounded mb-4"></div>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Award className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-1">Accuracy</h3>
                    <p className="text-sm text-muted-foreground">Fact-checking and verification</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Shield className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-1">Transparency</h3>
                    <p className="text-sm text-muted-foreground">Clear attribution and sources</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Globe className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-1">Diversity</h3>
                    <p className="text-sm text-muted-foreground">Global perspectives</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Zap className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-1">Innovation</h3>
                    <p className="text-sm text-muted-foreground">Technology-driven delivery</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Recognition */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h2 className="text-xl font-bold mb-4">Recognition</h2>
              <div className="h-1 w-12 bg-primary rounded mb-4"></div>
              <div className="space-y-3">
                <div className="border-l-4 border-primary pl-3">
                  <div className="font-semibold">Best News Platform 2024</div>
                  <div className="text-xs text-muted-foreground">Digital Media Awards</div>
                </div>
                <div className="border-l-4 border-primary pl-3">
                  <div className="font-semibold">Top 10 News Sites</div>
                  <div className="text-xs text-muted-foreground">Tech Review Magazine</div>
                </div>
                <div className="border-l-4 border-primary pl-3">
                  <div className="font-semibold">Excellence in Journalism</div>
                  <div className="text-xs text-muted-foreground">Press Association</div>
                </div>
              </div>
            </div>

            {/* Quick Facts */}
            <div className="bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20 rounded-lg p-6">
              <h2 className="text-xl font-bold mb-4">Quick Facts</h2>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Founded:</span>
                  <span className="font-semibold">2020</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Headquarters:</span>
                  <span className="font-semibold">Global</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Languages:</span>
                  <span className="font-semibold">15+</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Updates/Day:</span>
                  <span className="font-semibold">10,000+</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="bg-card border-2 border-primary/30 rounded-lg p-8 text-center">
          <Users className="h-12 w-12 text-primary mx-auto mb-4" />
          <h2 className="text-3xl font-bold mb-3">Join Our Community</h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Follow us on social media to stay updated with the latest news and join conversations about the stories that matter. Thank you for choosing NewsWave as your trusted news source.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a 
              href="https://facebook.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-primary text-primary-foreground px-6 py-2 rounded-lg font-medium hover:opacity-90 transition-opacity"
            >
              Facebook
            </a>
            <a 
              href="https://twitter.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-primary text-primary-foreground px-6 py-2 rounded-lg font-medium hover:opacity-90 transition-opacity"
            >
              Twitter
            </a>
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-primary text-primary-foreground px-6 py-2 rounded-lg font-medium hover:opacity-90 transition-opacity"
            >
              Instagram
            </a>
            <a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-primary text-primary-foreground px-6 py-2 rounded-lg font-medium hover:opacity-90 transition-opacity"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}