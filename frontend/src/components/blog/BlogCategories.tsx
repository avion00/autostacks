import React from "react";
import { Brain, Code, Sparkles, TrendingUp, Building2, Users } from "lucide-react";

const BlogCategories = () => {
  const categories = [
    {
      icon: Brain,
      name: "Artificial Intelligence",
      count: 45,
      color: "text-blue-500"
    },
    {
      icon: Code,
      name: "Software Development",
      count: 32,
      color: "text-green-500"
    },
    {
      icon: Sparkles,
      name: "Innovation",
      count: 28,
      color: "text-purple-500"
    },
    {
      icon: TrendingUp,
      name: "Business Strategy",
      count: 24,
      color: "text-orange-500"
    },
    {
      icon: Building2,
      name: "Industry Insights",
      count: 38,
      color: "text-cyan-500"
    },
    {
      icon: Users,
      name: "Customer Success",
      count: 19,
      color: "text-pink-500"
    }
  ];

  return (
    <section className="py-20 px-6 md:px-12 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Browse by Category
          </h2>
          <p className="text-lg text-muted-foreground">
            Find articles on topics that matter to you
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <button
              key={index}
              className="p-6 rounded-xl border bg-card hover:shadow-lg transition-all text-left group hover:-translate-y-1"
            >
              <category.icon className={`w-10 h-10 mb-3 ${category.color}`} />
              <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                {category.name}
              </h3>
              <p className="text-sm text-muted-foreground">
                {category.count} articles
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogCategories;
