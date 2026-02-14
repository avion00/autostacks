import React from "react";
import { Button } from "@/components/ui/button";
import { Mail } from "lucide-react";

const BlogNewsletter = () => (
  <section className="py-20 px-6 md:px-12 bg-primary/5">
    <div className="max-w-4xl mx-auto text-center">
      <Mail className="w-16 h-16 mx-auto mb-6 text-primary" />
      <h2 className="text-3xl md:text-4xl font-bold mb-4">
        Stay Updated with Our Newsletter
      </h2>
      <p className="text-lg text-muted-foreground mb-8">
        Get the latest insights, trends, and industry news delivered directly to your inbox.
        Join 10,000+ professionals who trust our content.
      </p>

      <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
        <input
          type="email"
          placeholder="Enter your email address"
          className="flex-1 px-6 py-3 rounded-full border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <Button className="px-8 py-3 rounded-full whitespace-nowrap">
          Subscribe Now
        </Button>
      </form>

      <p className="text-sm text-muted-foreground mt-4">
        No spam, unsubscribe anytime. We respect your privacy.
      </p>
    </div>
  </section>
);

export default BlogNewsletter;
