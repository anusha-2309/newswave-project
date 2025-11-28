import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Metadata } from "next";
import { Briefcase, Users, Zap, Heart } from "lucide-react";

export const metadata: Metadata = {
  title: "Careers - NewsWave",
  description: "Join the NewsWave team and help shape the future of digital journalism.",
};

export default function CareersPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-12 max-w-4xl">
        <h1 className="text-4xl font-bold mb-6">Careers at NewsWave</h1>
        
        <p className="text-lg text-muted-foreground mb-12">
          Join our team of passionate journalists, developers, and innovators who are reshaping how the world consumes news.
        </p>
        
        {/* Why Join Us */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-6">Why Join NewsWave?</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex gap-4">
              <div className="bg-primary/10 p-3 rounded-lg h-fit">
                <Zap className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold mb-2">Innovation First</h3>
                <p className="text-muted-foreground text-sm">
                  Work with cutting-edge technology and contribute to innovative solutions in digital journalism.
                </p>
              </div>
            </div>
            
            <div className="flex gap-4">
              <div className="bg-primary/10 p-3 rounded-lg h-fit">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold mb-2">Collaborative Culture</h3>
                <p className="text-muted-foreground text-sm">
                  Be part of a diverse, inclusive team that values every voice and perspective.
                </p>
              </div>
            </div>
            
            <div className="flex gap-4">
              <div className="bg-primary/10 p-3 rounded-lg h-fit">
                <Heart className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold mb-2">Work-Life Balance</h3>
                <p className="text-muted-foreground text-sm">
                  Flexible working arrangements, generous PTO, and comprehensive benefits package.
                </p>
              </div>
            </div>
            
            <div className="flex gap-4">
              <div className="bg-primary/10 p-3 rounded-lg h-fit">
                <Briefcase className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold mb-2">Career Growth</h3>
                <p className="text-muted-foreground text-sm">
                  Professional development opportunities, mentorship programs, and clear career paths.
                </p>
              </div>
            </div>
          </div>
        </section>
        
        {/* Open Positions */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-6">Open Positions</h2>
          
          <div className="space-y-4">
            <div className="border rounded-lg p-6 hover:border-primary transition-colors">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-semibold text-lg">Senior Software Engineer</h3>
                  <p className="text-muted-foreground text-sm">Engineering • Full-time • Remote</p>
                </div>
                <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm">New</span>
              </div>
              <p className="text-muted-foreground text-sm mb-4">
                We're looking for an experienced full-stack engineer to help build and scale our news platform using Next.js, TypeScript, and modern web technologies.
              </p>
              <a href="mailto:careers@newswave.com?subject=Application: Senior Software Engineer" 
                 className="text-primary hover:underline text-sm font-medium">
                Apply Now →
              </a>
            </div>
            
            <div className="border rounded-lg p-6 hover:border-primary transition-colors">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-semibold text-lg">Investigative Journalist</h3>
                  <p className="text-muted-foreground text-sm">Editorial • Full-time • Hybrid</p>
                </div>
              </div>
              <p className="text-muted-foreground text-sm mb-4">
                Join our editorial team to research, investigate, and write in-depth stories that make an impact. Experience in data journalism is a plus.
              </p>
              <a href="mailto:careers@newswave.com?subject=Application: Investigative Journalist" 
                 className="text-primary hover:underline text-sm font-medium">
                Apply Now →
              </a>
            </div>
            
            <div className="border rounded-lg p-6 hover:border-primary transition-colors">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-semibold text-lg">Product Designer</h3>
                  <p className="text-muted-foreground text-sm">Design • Full-time • Remote</p>
                </div>
                <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm">New</span>
              </div>
              <p className="text-muted-foreground text-sm mb-4">
                Help shape the user experience of our platform. We need a creative designer who understands both aesthetics and usability.
              </p>
              <a href="mailto:careers@newswave.com?subject=Application: Product Designer" 
                 className="text-primary hover:underline text-sm font-medium">
                Apply Now →
              </a>
            </div>
            
            <div className="border rounded-lg p-6 hover:border-primary transition-colors">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-semibold text-lg">Content Editor</h3>
                  <p className="text-muted-foreground text-sm">Editorial • Full-time • On-site</p>
                </div>
              </div>
              <p className="text-muted-foreground text-sm mb-4">
                Review, edit, and polish articles for publication. Ensure accuracy, clarity, and consistency across all content.
              </p>
              <a href="mailto:careers@newswave.com?subject=Application: Content Editor" 
                 className="text-primary hover:underline text-sm font-medium">
                Apply Now →
              </a>
            </div>
          </div>
        </section>
        
        {/* Application Process */}
        <section className="bg-muted/50 p-8 rounded-lg">
          <h2 className="text-2xl font-semibold mb-4">How to Apply</h2>
          <p className="text-muted-foreground mb-4">
            Interested in joining our team? Send your resume and cover letter to{" "}
            <a href="mailto:careers@newswave.com" className="text-primary hover:underline">
              careers@newswave.com
            </a>
            . Please include the position title in your email subject line.
          </p>
          <p className="text-sm text-muted-foreground">
            We're an equal opportunity employer and welcome applications from candidates of all backgrounds.
            We'll review your application and reach out if there's a good fit.
          </p>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}
