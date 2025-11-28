"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FileQuestion } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center px-4">
        <FileQuestion className="h-24 w-24 mx-auto mb-6 text-muted-foreground" />
        <h1 className="text-4xl font-bold mb-4">Article Not Found</h1>
        <p className="text-muted-foreground mb-8 text-lg">
          Sorry, we couldn't find the article you're looking for.
        </p>
        <Link href="/">
          <Button size="lg">Return to Homepage</Button>
        </Link>
      </div>
    </div>
  );
}
