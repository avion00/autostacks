import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Clock, User } from "lucide-react";

const BlogFeatured = () => {
  const featuredPosts = [
    {
      title: "The Future of AI-Driven Automation in Enterprise",
      excerpt: "Discover how leading companies are leveraging AI to transform their operations and drive unprecedented efficiency.",
      author: "Sarah Johnson",
      date: "Dec 15, 2024",
      readTime: "8 min read",
      image: "/assets/blog/blog-chatbot.webp",
      category: "AI & Automation",
      slug: "future-of-ai-driven-automation"
    },
    {
      title: "Building Scalable Web Applications with Modern Architecture",
      excerpt: "Learn the best practices for creating web applications that can handle millions of users while maintaining performance.",
      author: "Michael Chen",
      date: "Dec 12, 2024",
      readTime: "6 min read",
      image: "/assets/blog/web-dev-hero.webp",
      category: "Development",
      slug: "building-scalable-web-applications"
    },
    {
      title: "From Data to Insights: Machine Learning in Action",
      excerpt: "Real-world case studies showing how machine learning models are solving complex business problems.",
      author: "Emily Rodriguez",
      date: "Dec 10, 2024",
      readTime: "10 min read",
      image: "/assets/blog/from-data-to-insight.webp",
      category: "Machine Learning",
      slug: "machine-learning-in-action"
    }
  ];

  return (
    <section className="py-20 px-6 md:px-12 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Featured Articles
          </h2>
          <p className="text-lg text-muted-foreground">
            Our most popular and impactful content
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {featuredPosts.map((post, index) => (
            <Link
              key={index}
              to={`/blog/${post.slug}`}
              className="group rounded-xl overflow-hidden border bg-card hover:shadow-xl transition-all hover:-translate-y-2 block"
            >
              <article>
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-semibold">
                      {post.category}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                    <div className="flex items-center space-x-2">
                      <User className="w-4 h-4" />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  <div className="flex items-center text-primary font-semibold group-hover:gap-2 transition-all">
                    Read Article <ArrowRight className="ml-1 w-4 h-4" />
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogFeatured;
