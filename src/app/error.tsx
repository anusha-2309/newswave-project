"use client";

import { useEffect } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ErrorState } from "@/components/ErrorState";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Homepage error:', error);
  }, [error]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        <ErrorState 
          message="Failed to load news articles. Please check your connection and try again."
          onRetry={reset}
        />
      </main>
      
      <Footer />
    </div>
  );
}
