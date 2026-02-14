import React from "react";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";

const BlogHero = () => (
  <section className="relative w-full min-h-[100vh] flex items-center justify-center px-6 md:px-12 overflow-hidden bg-background">
    {/* Background Image */}
    <div className="absolute inset-0">
      <img
        src="/assets/blog-discussion.jpg"
        alt="Blog & Insights"
        className="w-full h-full object-cover"
      />
      {/* Optional gradient overlay for better text contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-background"></div>
    </div>

    {/* Content */}
    <div className="relative z-10 max-w-5xl mx-auto text-center space-y-6">
      <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white drop-shadow-lg">
        Insights & Innovation
      </h1>
      <p className="text-lg md:text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
        Explore the latest trends in AI, technology, and digital transformation. Our experts
        share insights, best practices, and success stories to help you stay ahead of the curve.
      </p>

      {/* Search Bar */}
      <div className="max-w-2xl mx-auto mt-8">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search articles, topics, or keywords..."
            className="w-full px-12 py-4 rounded-full bg-background/90 backdrop-blur-sm border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
      </div>
    </div>
  </section>
);

export default BlogHero;
