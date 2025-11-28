import type { Metadata, Viewport } from "next";
import "./globals.css";
import VisualEditsMessenger from "../visual-edits/VisualEditsMessenger";
import ErrorReporter from "@/components/ErrorReporter";
import Script from "next/script";

export const metadata: Metadata = {
  title: "NewsWave - Breaking News & Latest Updates",
  description: "Stay informed with the latest breaking news, in-depth analysis, and compelling stories from around the world. Coverage of technology, business, science, sports, and more.",
  keywords: ["news", "breaking news", "technology", "business", "science", "sports", "entertainment"],
  authors: [{ name: "NewsWave Team" }],
  openGraph: {
    title: "NewsWave - Breaking News & Latest Updates",
    description: "Stay informed with the latest breaking news, in-depth analysis, and compelling stories from around the world.",
    type: "website",
    locale: "en_US",
    siteName: "NewsWave",
  },
  twitter: {
    card: "summary_large_image",
    title: "NewsWave - Breaking News & Latest Updates",
    description: "Stay informed with the latest breaking news, in-depth analysis, and compelling stories from around the world.",
  },
  robots: "index, follow",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <ErrorReporter />
        <Script
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/scripts//route-messenger.js"
          strategy="afterInteractive"
          data-target-origin="*"
          data-message-type="ROUTE_CHANGE"
          data-include-search-params="true"
          data-only-in-iframe="true"
          data-debug="true"
          data-custom-data='{"appName": "YourApp", "version": "1.0.0", "greeting": "hi"}'
        />
        {children}
        <VisualEditsMessenger />
      </body>
    </html>
  );
}