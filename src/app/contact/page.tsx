import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us - NewsWave",
  description: "Get in touch with the NewsWave team. We'd love to hear from you.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-12 max-w-4xl">
        <h1 className="text-4xl font-bold mb-6">Contact Us</h1>
        
        <p className="text-lg text-muted-foreground mb-12">
          Have a question, feedback, or story tip? We'd love to hear from you. Reach out to us using any of the methods below.
        </p>
        
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Contact Information */}
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold mb-6">Get in Touch</h2>
            
            <div className="flex items-start gap-4">
              <div className="bg-primary/10 p-3 rounded-lg">
                <Mail className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Email</h3>
                <a href="mailto:contact@newswave.com" className="text-muted-foreground hover:text-primary transition-colors">
                  contact@newswave.com
                </a>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="bg-primary/10 p-3 rounded-lg">
                <Phone className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Phone</h3>
                <a href="tel:+1234567890" className="text-muted-foreground hover:text-primary transition-colors">
                  +1 (234) 567-890
                </a>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="bg-primary/10 p-3 rounded-lg">
                <MapPin className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Address</h3>
                <p className="text-muted-foreground">
                  123 News Street<br />
                  Media City, MC 12345<br />
                  United States
                </p>
              </div>
            </div>
          </div>
          
          {/* Departments */}
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold mb-6">Departments</h2>
            
            <div>
              <h3 className="font-semibold mb-2">Editorial Team</h3>
              <p className="text-muted-foreground text-sm mb-1">For story submissions and editorial inquiries</p>
              <a href="mailto:editorial@newswave.com" className="text-primary hover:underline text-sm">
                editorial@newswave.com
              </a>
            </div>
            
            <div>
              <h3 className="font-semibold mb-2">Advertising</h3>
              <p className="text-muted-foreground text-sm mb-1">For advertising and partnership opportunities</p>
              <a href="mailto:ads@newswave.com" className="text-primary hover:underline text-sm">
                ads@newswave.com
              </a>
            </div>
            
            <div>
              <h3 className="font-semibold mb-2">Technical Support</h3>
              <p className="text-muted-foreground text-sm mb-1">For technical issues and website support</p>
              <a href="mailto:support@newswave.com" className="text-primary hover:underline text-sm">
                support@newswave.com
              </a>
            </div>
            
            <div>
              <h3 className="font-semibold mb-2">Press Inquiries</h3>
              <p className="text-muted-foreground text-sm mb-1">For media and press-related questions</p>
              <a href="mailto:press@newswave.com" className="text-primary hover:underline text-sm">
                press@newswave.com
              </a>
            </div>
          </div>
        </div>
        
        <div className="bg-muted/50 p-8 rounded-lg">
          <h2 className="text-2xl font-semibold mb-4">Business Hours</h2>
          <div className="space-y-2 text-muted-foreground">
            <p><strong>Monday - Friday:</strong> 9:00 AM - 6:00 PM EST</p>
            <p><strong>Saturday:</strong> 10:00 AM - 4:00 PM EST</p>
            <p><strong>Sunday:</strong> Closed</p>
          </div>
          <p className="text-sm text-muted-foreground mt-4">
            * For breaking news and urgent matters, our newsroom operates 24/7
          </p>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
