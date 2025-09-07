"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { GridPattern } from "@/components/magicui/grid-pattern"; // ⬅️ import GridPattern

export default function HomePage() {
  return (
    <div className="relative flex items-center justify-center min-h-screen overflow-hidden">
      {/* 🎨 Background Grid Pattern */}
      <GridPattern
        className={cn(
          "absolute inset-0",
          "[mask-image:radial-gradient(600px_circle_at_center,white,transparent)]"
        )}
      />

      {/* 📌 Foreground Content */}
      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center space-y-8">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
            Welcome to Eventify
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Your premier destination for discovering and managing amazing
            events. Connect with your community and make every moment memorable.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg">
              <Link href="/events">Explore Events</Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="/events/create">Create Event</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
