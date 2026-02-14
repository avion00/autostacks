import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import { Calendar, Clock, Search, TrendingUp, ChevronRight, Tag } from 'lucide-react';
import { blogCategories as staticCategories, sampleBlogPosts, formatBlogDate } from '@/lib/blog';
import { publicBlogApi } from '@/lib/api';

const BlogListingPage = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [posts, setPosts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [featuredPosts, setFeaturedPosts] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [blogRes, catRes, featuredRes] = await Promise.all([
          publicBlogApi.list(buildParams()),
          publicBlogApi.categories(),
          publicBlogApi.list('featured=true&page_size=5'),
        ]);
        setPosts(blogRes.results || []);
        setCategories(Array.isArray(catRes) ? catRes : catRes.results || []);
        setFeaturedPosts(featuredRes.results || []);
      } catch {
        // Fallback to static data on API error
        setPosts(sampleBlogPosts.map(p => ({
          ...p, image: p.image, category_name: staticCategories.find(c => c.slug === p.category)?.name || p.category,
          category_slug: p.category, author_name: p.author, published_at: p.date, read_time: p.readTime,
          tags: p.tags.map(t => ({ name: t, slug: t.toLowerCase() })),
        })));
        setCategories(staticCategories);
        setFeaturedPosts([]);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [selectedCategory, searchQuery]);

  const buildParams = () => {
    const params = new URLSearchParams();
    if (selectedCategory !== 'all') params.set('category__slug', selectedCategory);
    if (searchQuery) params.set('search', searchQuery);
    params.set('page_size', '20');
    return params.toString();
  };

  const filteredPosts = posts;
  const heroFeaturedPosts = filteredPosts.slice(0, 2);
  const remainingPosts = filteredPosts.slice(2);
  const sidebarFeaturedPosts = featuredPosts.length > 0 ? featuredPosts : filteredPosts.filter((p: any) => p.featured).slice(0, 5);

  const blogListSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "name": "AutoStacks Blog",
    "description": "Latest insights on AI, web development, mobile apps, and digital transformation",
    "url": "https://autostacks.com/blog",
    "publisher": {
      "@type": "Organization",
      "name": "AutoStacks",
      "logo": {
        "@type": "ImageObject",
        "url": "https://autostacks.com/logo.png"
      }
    },
    "blogPost": filteredPosts.map(post => ({
      "@type": "BlogPosting",
      "headline": post.title,
      "description": post.description,
      "datePublished": post.date,
      "author": {
        "@type": "Person",
        "name": post.author
      },
      "image": `https://autostacks.com${post.image}`,
      "url": `https://autostacks.com/blog/${post.slug}`,
      "keywords": post.keywords
    }))
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <SEO 
        title="Blog - AI, Web Development, Mobile Apps & Tech Insights | AutoStacks"
        description="Read the latest articles on AI chatbot development, web development (React, Next.js), mobile app development, WordPress, UI/UX design, SEO, and digital transformation from AutoStacks experts."
        keywords="tech blog, AI chatbot articles, web development blog, mobile app tutorials, WordPress guides, UI/UX design articles, SEO tips, programming tutorials, Nepal tech blog"
        url="/blog"
        type="website"
        structuredData={blogListSchema}
      />
      
      <Header />
      
      <main className="flex-1 -mt-36">
        {/* Hero Section with Dark Background */}
        <section className="py-32 mt-32 px-4 bg-gradient-to-b from-background via-background to-background/95">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-5xl md:text-6xl font-bold mb-6 text-foreground">
                AutoStacks Blog
              </h1>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
                Stay updated with the latest in AI, web development, mobile apps, and digital
                transformation. Expert insights, tutorials, and industry news.
              </p>
              
              {/* Search Bar */}
              <div className="max-w-xl mx-auto">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search articles..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 rounded-full border border-border/50 bg-background/50 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:bg-background/80 transition-all"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Category Filter */}
        <section className="py-6 px-4 border-b border-border bg-muted/30">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-wrap gap-2 justify-center">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === 'all' 
                    ? 'bg-primary text-primary-foreground' 
                    : 'bg-background hover:bg-primary/10'
                }`}
              >
                All Posts
              </button>
              {categories.map(category => (
                <button
                  key={category.slug}
                  onClick={() => setSelectedCategory(category.slug)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedCategory === category.slug 
                      ? 'bg-primary text-primary-foreground' 
                      : 'bg-background hover:bg-primary/10'
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Posts Hero */}
        {heroFeaturedPosts.length > 0 && (
          <section className="py-12 px-4">
            <div className="max-w-7xl mx-auto">
              <div className="grid md:grid-cols-2 gap-8">
                {heroFeaturedPosts.map((post, index) => (
                  <article 
                    key={post.slug}
                    className="group relative overflow-hidden rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300"
                  >
                    <Link to={`/blog/${post.slug}`}>
                      <div className="aspect-[16/9] overflow-hidden bg-muted">
                        <img 
                          src={post.image} 
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="p-8">
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                          <span className="px-3 py-1 bg-primary/10 text-primary rounded-full font-medium">
                            {post.category_name || post.category}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {formatBlogDate(post.published_at || post.date)}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {post.read_time || post.readTime}
                          </span>
                        </div>
                        <h2 className="text-2xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors">
                          {post.title}
                        </h2>
                        <p className="text-muted-foreground line-clamp-2 mb-4">
                          {post.description}
                        </p>
                        <span className="inline-flex items-center text-primary font-medium group-hover:gap-2 transition-all">
                          Read Article
                          <ChevronRight className="w-4 h-4 ml-1" />
                        </span>
                      </div>
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Main Content */}
        <section className="py-12 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Blog Posts Grid */}
              <div className="lg:col-span-2">
                {remainingPosts.length > 0 ? (
                  <>
                    <div className="grid gap-6">
                      {remainingPosts.map(post => (
                        <article 
                          key={post.slug}
                          className="group flex gap-6 p-6 bg-card rounded-xl border border-border hover:border-primary/50 transition-all duration-300"
                        >
                          <Link to={`/blog/${post.slug}`} className="flex-shrink-0">
                            <div className="w-64 h-44 rounded-lg overflow-hidden bg-muted">
                              <img 
                                src={post.image} 
                                alt={post.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                              />
                            </div>
                          </Link>
                          
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                              <span className="flex items-center gap-1">
                                <Calendar className="w-4 h-4" />
                                {formatBlogDate(post.published_at || post.date)}
                              </span>
                              <span className="flex items-center gap-1">
                                <Clock className="w-4 h-4" />
                                {post.read_time || post.readTime}
                              </span>
                            </div>
                            
                            <Link to={`/blog/${post.slug}`}>
                              <h2 className="text-xl font-semibold mb-2 text-foreground hover:text-primary transition-colors">
                                {post.title}
                              </h2>
                            </Link>
                            
                            <p className="text-muted-foreground mb-4 line-clamp-2">
                              {post.description}
                            </p>
                            
                            <div className="flex items-center justify-between">
                              <div className="flex flex-wrap gap-2">
                                {(post.tags || []).slice(0, 2).map((tag: any) => (
                                  <span 
                                    key={tag.name || tag}
                                    className="text-xs px-2 py-1 bg-muted rounded-full"
                                  >
                                    {tag.name || tag}
                                  </span>
                                ))}
                              </div>
                              
                              <Link 
                                to={`/blog/${post.slug}`}
                                className="text-primary hover:text-primary/80 text-sm font-medium flex items-center gap-1"
                              >
                                Read More
                                <ChevronRight className="w-4 h-4" />
                              </Link>
                            </div>
                          </div>
                        </article>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="text-center py-12">
                    <p className="text-muted-foreground">No posts found matching your criteria.</p>
                  </div>
                )}
              </div>

              {/* Sidebar */}
              <aside className="space-y-8">
                {/* Featured Posts */}
                <div className="bg-card rounded-lg border border-border p-6">
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-primary" />
                    Featured Articles
                  </h3>
                  <div className="space-y-4">
                    {sidebarFeaturedPosts.map(post => (
                      <Link 
                        key={post.slug}
                        to={`/blog/${post.slug}`}
                        className="block group"
                      >
                        <h4 className="font-medium text-foreground group-hover:text-primary transition-colors mb-1">
                          {post.title}
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          {formatBlogDate(post.published_at || post.date)} • {post.read_time || post.readTime}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Categories */}
                <div className="bg-card rounded-lg border border-border p-6">
                  <h3 className="text-lg font-semibold mb-4">Categories</h3>
                  <div className="space-y-2">
                    {categories.map((category: any) => (
                      <button
                        key={category.slug}
                        onClick={() => setSelectedCategory(category.slug)}
                        className="w-full text-left px-3 py-2 rounded-lg hover:bg-muted transition-colors flex justify-between items-center"
                      >
                        <span className="text-foreground">{category.name}</span>
                        <span className="text-sm text-muted-foreground">
                          {category.post_count ?? ''}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Popular Tags */}
                <div className="bg-card rounded-lg border border-border p-6">
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Tag className="w-5 h-5 text-primary" />
                    Popular Tags
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {['AI Chatbot', 'WhatsApp Bot', 'React', 'Next.js', 'WordPress', 'Mobile App', 'UI/UX', 'SEO', 'E-commerce', 'Django'].map(tag => (
                      <button
                        key={tag}
                        onClick={() => setSearchQuery(tag)}
                        className="px-3 py-1 bg-muted rounded-full text-sm hover:bg-primary/10 transition-colors"
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Newsletter CTA */}
                <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-lg border border-primary/20 p-6">
                  <h3 className="text-lg font-semibold mb-2">Stay Updated</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Get the latest tech insights and tutorials delivered to your inbox.
                  </p>
                  <Link 
                    to="/contact"
                    className="block w-full text-center px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium"
                  >
                    Subscribe
                  </Link>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* SEO Content Section */}
        <section className="py-12 px-4 bg-muted/30">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold mb-6">Learn from AutoStacks Experts</h2>
            <p className="text-muted-foreground mb-4">
              The AutoStacks blog is your go-to resource for staying ahead in technology. 
              We cover everything from AI chatbot development and WhatsApp bot creation to 
              React/Next.js tutorials, mobile app development guides, WordPress tips, and SEO strategies.
            </p>
            <p className="text-muted-foreground">
              Whether you're looking to build your first chatbot, develop a mobile app, 
              optimize your website for search engines, or transform your business with AI, 
              our expert-written articles provide practical insights and step-by-step tutorials 
              to help you succeed.
            </p>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default BlogListingPage;
