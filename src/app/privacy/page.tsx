import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy - NewsWave",
  description: "Learn about how NewsWave collects, uses, and protects your personal information.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-12 max-w-4xl">
        <h1 className="text-4xl font-bold mb-6">Privacy Policy</h1>
        
        <p className="text-muted-foreground mb-8">
          Last Updated: November 27, 2024
        </p>
        
        <div className="prose prose-lg max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-semibold mb-4">Introduction</h2>
            <p className="text-muted-foreground leading-relaxed">
              At NewsWave, we are committed to protecting your privacy and ensuring the security of your personal information. 
              This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website.
            </p>
          </section>
          
          <section>
            <h2 className="text-2xl font-semibold mb-4">Information We Collect</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We may collect information about you in various ways, including:
            </p>
            
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold mb-2">Personal Data</h3>
                <p className="text-muted-foreground text-sm">
                  When you register on our site, subscribe to our newsletter, or contact us, we may collect personally 
                  identifiable information such as your name, email address, and other contact details.
                </p>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold mb-2">Usage Data</h3>
                <p className="text-muted-foreground text-sm">
                  We automatically collect certain information about your device, including information about your web browser, 
                  IP address, time zone, and cookies installed on your device. We also collect information about how you 
                  interact with our website.
                </p>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold mb-2">Cookies and Tracking</h3>
                <p className="text-muted-foreground text-sm">
                  We use cookies and similar tracking technologies to track activity on our website and hold certain information. 
                  You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent.
                </p>
              </div>
            </div>
          </section>
          
          <section>
            <h2 className="text-2xl font-semibold mb-4">How We Use Your Information</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We use the information we collect in various ways, including to:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground text-sm">
              <li>Provide, operate, and maintain our website</li>
              <li>Improve, personalize, and expand our website</li>
              <li>Understand and analyze how you use our website</li>
              <li>Develop new products, services, features, and functionality</li>
              <li>Send you newsletters, marketing communications, and other information</li>
              <li>Find and prevent fraud</li>
              <li>Comply with legal obligations</li>
            </ul>
          </section>
          
          <section>
            <h2 className="text-2xl font-semibold mb-4">Sharing Your Information</h2>
            <p className="text-muted-foreground leading-relaxed">
              We do not sell, trade, or otherwise transfer your personally identifiable information to outside parties without 
              your consent, except as described in this Privacy Policy. We may share information with:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground text-sm mt-4">
              <li>Service providers who assist us in operating our website and conducting our business</li>
              <li>Business partners with whom we jointly offer products or services</li>
              <li>Legal authorities when required by law or to protect our rights</li>
            </ul>
          </section>
          
          <section>
            <h2 className="text-2xl font-semibold mb-4">Data Security</h2>
            <p className="text-muted-foreground leading-relaxed">
              We implement appropriate technical and organizational security measures to protect your personal information. 
              However, no method of transmission over the Internet or electronic storage is 100% secure, and we cannot 
              guarantee absolute security.
            </p>
          </section>
          
          <section>
            <h2 className="text-2xl font-semibold mb-4">Your Data Protection Rights</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Depending on your location, you may have the following rights:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground text-sm">
              <li><strong>Access:</strong> Request copies of your personal data</li>
              <li><strong>Rectification:</strong> Request correction of inaccurate information</li>
              <li><strong>Erasure:</strong> Request deletion of your personal data</li>
              <li><strong>Restriction:</strong> Request restriction of processing your personal data</li>
              <li><strong>Objection:</strong> Object to our processing of your personal data</li>
              <li><strong>Data Portability:</strong> Request transfer of your data to another organization</li>
            </ul>
          </section>
          
          <section>
            <h2 className="text-2xl font-semibold mb-4">Third-Party Links</h2>
            <p className="text-muted-foreground leading-relaxed">
              Our website may contain links to third-party websites. We are not responsible for the privacy practices or 
              content of these external sites. We encourage you to review the privacy policies of any third-party sites you visit.
            </p>
          </section>
          
          <section>
            <h2 className="text-2xl font-semibold mb-4">Children's Privacy</h2>
            <p className="text-muted-foreground leading-relaxed">
              Our website is not intended for children under 13 years of age. We do not knowingly collect personal information 
              from children under 13. If you are a parent or guardian and believe your child has provided us with personal 
              information, please contact us.
            </p>
          </section>
          
          <section>
            <h2 className="text-2xl font-semibold mb-4">Changes to This Privacy Policy</h2>
            <p className="text-muted-foreground leading-relaxed">
              We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new 
              Privacy Policy on this page and updating the "Last Updated" date at the top of this policy.
            </p>
          </section>
          
          <section>
            <h2 className="text-2xl font-semibold mb-4">Contact Us</h2>
            <p className="text-muted-foreground leading-relaxed">
              If you have any questions about this Privacy Policy, please contact us:
            </p>
            <ul className="list-none space-y-2 text-muted-foreground text-sm mt-4">
              <li>Email: <a href="mailto:privacy@newswave.com" className="text-primary hover:underline">privacy@newswave.com</a></li>
              <li>Phone: <a href="tel:+1234567890" className="text-primary hover:underline">+1 (234) 567-890</a></li>
              <li>Address: 123 News Street, Media City, MC 12345, United States</li>
            </ul>
          </section>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
