import React from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import BlogHero from "@/components/blog/BlogHero";
import BlogFeatured from "@/components/blog/BlogFeatured";
import BlogCategories from "@/components/blog/BlogCategories";
import BlogShowcase from "@/components/BlogShowcase";
import BlogNewsletter from "@/components/blog/BlogNewsletter";

const BlogPage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground -mt-36">
      <Header />
      <main>
        <BlogHero />
        <BlogFeatured />
        <BlogCategories />
        <BlogShowcase />
        <BlogNewsletter />
      </main>
      <Footer />
    </div>
  );
};

export default BlogPage;
