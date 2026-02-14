import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { Calendar, Clock, User, ArrowLeft, Share2, Tag, ChevronRight, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { sampleBlogPosts, formatBlogDate, getRelatedPosts, blogCategories } from "@/lib/blog";
import { publicBlogApi } from "@/lib/api";
import SandboxedContent from "@/components/SandboxedContent";

// Premium content generator with stunning visual design
const generateBlogContent = (post: any) => {
  const content = `
    <!-- Hero Introduction -->
    <div class="hero-intro">
      <div class="intro-badge">
        <span class="badge-icon">✨</span>
        <span class="badge-text">Featured Article</span>
      </div>
      <p class="hero-description">
        ${post.description}
      </p>
      <div class="intro-stats">
        <div class="stat-item">
          <span class="stat-icon">📖</span>
          <span class="stat-value">${post.readTime}</span>
        </div>
        <div class="stat-item">
          <span class="stat-icon">🏆</span>
          <span class="stat-value">Expert Level</span>
        </div>
        <div class="stat-item">
          <span class="stat-icon">💡</span>
          <span class="stat-value">10+ Insights</span>
        </div>
      </div>
    </div>

    <!-- Table of Contents -->
    <div class="table-of-contents">
      <h3 class="toc-title">📚 What You'll Learn</h3>
      <div class="toc-grid">
        <a href="#overview" class="toc-item">
          <span class="toc-number">01</span>
          <span class="toc-text">Overview & Introduction</span>
        </a>
        <a href="#why-matters" class="toc-item">
          <span class="toc-number">02</span>
          <span class="toc-text">Why This Matters</span>
        </a>
        <a href="#concepts" class="toc-item">
          <span class="toc-number">03</span>
          <span class="toc-text">Core Concepts</span>
        </a>
        <a href="#implementation" class="toc-item">
          <span class="toc-number">04</span>
          <span class="toc-text">Implementation Guide</span>
        </a>
        <a href="#best-practices" class="toc-item">
          <span class="toc-number">05</span>
          <span class="toc-text">Best Practices</span>
        </a>
        <a href="#challenges" class="toc-item">
          <span class="toc-number">06</span>
          <span class="toc-text">Common Challenges</span>
        </a>
      </div>
    </div>

    <!-- Section 1: Overview -->
    <div class="content-section" id="overview">
      <div class="section-header">
        <div class="section-badge">
          <span class="badge-number">01</span>
        </div>
        <h2 class="section-title">Overview & Introduction</h2>
      </div>
      <div class="section-content">
        <p class="section-lead">
          In the rapidly evolving landscape of <span class="highlight">${post.tags[0] || 'technology'}</span>, 
          understanding the fundamentals and staying ahead of the curve is essential for success.
        </p>
        <div class="info-cards">
          <div class="info-card blue">
            <div class="card-icon">🎯</div>
            <h4>Objective</h4>
            <p>Master the essential concepts and practical applications that drive real business value.</p>
          </div>
          <div class="info-card green">
            <div class="card-icon">🚀</div>
            <h4>Outcome</h4>
            <p>Implement solutions that deliver measurable results and competitive advantage.</p>
          </div>
          <div class="info-card purple">
            <div class="card-icon">💎</div>
            <h4>Value</h4>
            <p>Transform your approach with industry-proven strategies and best practices.</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Section 2: Why This Matters -->
    <div class="content-section" id="why-matters">
      <div class="section-header">
        <div class="section-badge">
          <span class="badge-number">02</span>
        </div>
        <h2 class="section-title">Why This Matters</h2>
      </div>
      <div class="section-content">
        <div class="impact-banner">
          <div class="impact-icon">📈</div>
          <div class="impact-content">
            <h3>The Business Impact</h3>
            <div class="impact-stats">
              <div class="impact-stat">
                <span class="stat-number">40%</span>
                <span class="stat-label">Efficiency Gain</span>
              </div>
              <div class="impact-stat">
                <span class="stat-number">25%</span>
                <span class="stat-label">Cost Reduction</span>
              </div>
              <div class="impact-stat">
                <span class="stat-number">3x</span>
                <span class="stat-label">ROI Increase</span>
              </div>
            </div>
          </div>
        </div>
        <p class="section-text">
          In today's competitive market, staying informed about <span class="highlight">${post.title.toLowerCase()}</span> 
          isn't just an advantage—it's a necessity. Organizations that fail to adapt risk falling behind their 
          competitors and missing out on significant growth opportunities.
        </p>
      </div>
    </div>

    <!-- Section 3: Core Concepts -->
    <div class="content-section" id="concepts">
      <div class="section-header">
        <div class="section-badge">
          <span class="badge-number">03</span>
        </div>
        <h2 class="section-title">Core Concepts</h2>
      </div>
      <div class="section-content">
        <p class="section-lead">
          Master these fundamental concepts to build a strong foundation:
        </p>
        <div class="concept-cards">
          <div class="concept-card gradient-1">
            <div class="card-header">
              <span class="card-emoji">🎯</span>
              <h4>Fundamental Principles</h4>
            </div>
            <p>Understanding the basic building blocks and how they work together to create powerful solutions.</p>
            <div class="card-footer">
              <span class="learn-more">Learn more →</span>
            </div>
          </div>
          <div class="concept-card gradient-2">
            <div class="card-header">
              <span class="card-emoji">🔧</span>
              <h4>Technical Architecture</h4>
            </div>
            <p>Design systems that are scalable, maintainable, and aligned with business objectives.</p>
            <div class="card-footer">
              <span class="learn-more">Learn more →</span>
            </div>
          </div>
          <div class="concept-card gradient-3">
            <div class="card-header">
              <span class="card-emoji">📊</span>
              <h4>Performance Metrics</h4>
            </div>
            <p>Key indicators to track success and identify areas for improvement.</p>
            <div class="card-footer">
              <span class="learn-more">Learn more →</span>
            </div>
          </div>
          <div class="concept-card gradient-4">
            <div class="card-header">
              <span class="card-emoji">🚀</span>
              <h4>Best Practices</h4>
            </div>
            <p>Industry-proven approaches that maximize efficiency and minimize risks.</p>
            <div class="card-footer">
              <span class="learn-more">Learn more →</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="content-section">
      <h2><span class="section-number">04</span> Implementation Strategy</h2>
      <p>
        A successful implementation requires careful planning and execution. Here's our recommended approach:
      </p>
      <div class="strategy-timeline">
        <div class="timeline-item">
          <div class="timeline-marker">1</div>
          <div class="timeline-content">
            <h4>Assessment & Planning</h4>
            <p>Evaluate your current state, define objectives, and create a detailed roadmap.</p>
          </div>
        </div>
        <div class="timeline-item">
          <div class="timeline-marker">2</div>
          <div class="timeline-content">
            <h4>Proof of Concept</h4>
            <p>Start with a small pilot project to validate assumptions and build confidence.</p>
          </div>
        </div>
        <div class="timeline-item">
          <div class="timeline-marker">3</div>
          <div class="timeline-content">
            <h4>Gradual Rollout</h4>
            <p>Expand implementation in phases, learning and adjusting as you go.</p>
          </div>
        </div>
        <div class="timeline-item">
          <div class="timeline-marker">4</div>
          <div class="timeline-content">
            <h4>Optimization</h4>
            <p>Continuously monitor, measure, and improve based on real-world performance.</p>
          </div>
        </div>
      </div>
    </div>

    <div class="content-section">
      <h2><span class="section-number">05</span> Best Practices</h2>
      <p>
        Based on our extensive experience working with industry leaders, here are the practices that 
        consistently deliver results:
      </p>
      <ul class="best-practices-list">
        <li>
          <strong>Start with Clear Objectives:</strong>
          <span>Define specific, measurable goals before beginning any implementation. This provides direction and helps measure success.</span>
        </li>
        <li>
          <strong>Embrace Iterative Development:</strong>
          <span>Build in small increments, gather feedback, and adjust. This reduces risk and ensures alignment with actual needs.</span>
        </li>
        <li>
          <strong>Invest in Team Training:</strong>
          <span>Ensure your team has the skills and knowledge needed. The best technology fails without proper expertise.</span>
        </li>
        <li>
          <strong>Document Everything:</strong>
          <span>Maintain comprehensive documentation for future reference, troubleshooting, and knowledge transfer.</span>
        </li>
        <li>
          <strong>Plan for Scale:</strong>
          <span>Design with growth in mind. What works for 100 users may fail at 10,000.</span>
        </li>
      </ul>
    </div>

    <div class="content-section">
      <h2><span class="section-number">06</span> Common Challenges</h2>
      <p>
        Every implementation faces obstacles. Here's how to overcome the most common challenges:
      </p>
      <div class="challenge-solution">
        <div class="challenge">
          <h4>⚠️ Technical Complexity</h4>
          <p class="challenge-desc">Modern systems involve multiple technologies and integrations.</p>
          <p class="solution"><strong>Solution:</strong> Break down complex problems into manageable components. Use proven architectures and patterns. Don't reinvent the wheel.</p>
        </div>
        <div class="challenge">
          <h4>⚠️ Resource Limitations</h4>
          <p class="challenge-desc">Budget, time, and talent constraints are common.</p>
          <p class="solution"><strong>Solution:</strong> Prioritize high-impact features. Consider phased implementation. Leverage existing tools and platforms where possible.</p>
        </div>
        <div class="challenge">
          <h4>⚠️ Resistance to Change</h4>
          <p class="challenge-desc">People and processes may resist new approaches.</p>
          <p class="solution"><strong>Solution:</strong> Communicate benefits clearly. Involve stakeholders early. Provide comprehensive training and support.</p>
        </div>
      </div>
    </div>

    <div class="content-section">
      <h2><span class="section-number">07</span> Real-World Applications</h2>
      <p>
        Let's look at how leading organizations are applying these concepts:
      </p>
      <blockquote class="case-study">
        <p>
          "By implementing ${post.tags[0] || 'these solutions'}, we reduced our processing time by 60% and 
          improved accuracy to 99.9%. The ROI was evident within the first quarter."
        </p>
        <cite>— Tech Director, Fortune 500 Company</cite>
      </blockquote>
      <p>
        These results aren't unique. Organizations across industries are seeing similar improvements when 
        they apply the right strategies with proper execution.
      </p>
    </div>

    <div class="content-section">
      <h2><span class="section-number">08</span> Future Outlook</h2>
      <p>
        The landscape of ${post.tags[0] || 'technology'} continues to evolve at an unprecedented pace. 
        Here's what we expect to see in the coming years:
      </p>
      <div class="future-trends">
        <div class="trend">
          <span class="trend-icon">🔮</span>
          <h4>Increased Automation</h4>
          <p>AI and machine learning will handle more complex tasks automatically.</p>
        </div>
        <div class="trend">
          <span class="trend-icon">🌐</span>
          <h4>Greater Integration</h4>
          <p>Systems will become more interconnected and interoperable.</p>
        </div>
        <div class="trend">
          <span class="trend-icon">⚡</span>
          <h4>Enhanced Performance</h4>
          <p>Faster, more efficient solutions will become the standard.</p>
        </div>
      </div>
    </div>

    <div class="content-section conclusion-section">
      <h2><span class="section-number">09</span> Key Takeaways</h2>
      <div class="takeaways-grid">
        <div class="takeaway">
          <span class="takeaway-number">1</span>
          <p>Understanding ${post.title.toLowerCase()} is essential for staying competitive in today's market.</p>
        </div>
        <div class="takeaway">
          <span class="takeaway-number">2</span>
          <p>Success requires careful planning, proper execution, and continuous optimization.</p>
        </div>
        <div class="takeaway">
          <span class="takeaway-number">3</span>
          <p>Start small, measure results, and scale based on proven success.</p>
        </div>
        <div class="takeaway">
          <span class="takeaway-number">4</span>
          <p>The right partner can accelerate your journey and help avoid common pitfalls.</p>
        </div>
      </div>
      <div class="cta-section">
        <p>
          Ready to transform your business with ${post.tags[0] || 'cutting-edge technology'}? 
          The AutoStacks team is here to help you navigate this journey with confidence.
        </p>
      </div>
    </div>
  `;
  
  return content;
};

const BlogPostPageNew = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [apiPost, setApiPost] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [relatedApiPosts, setRelatedApiPosts] = useState<any[]>([]);
  
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(Math.min(progress, 100));
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    publicBlogApi.get(slug).then((data) => {
      setApiPost(data);
      // Fetch related posts
      if (data.category_slug) {
        publicBlogApi.list(`category__slug=${data.category_slug}&page_size=4`).then((res) => {
          setRelatedApiPosts((res.results || []).filter((p: any) => p.slug !== slug).slice(0, 3));
        }).catch(() => {});
      }
    }).catch(() => {
      setApiPost(null);
    }).finally(() => setLoading(false));
  }, [slug]);

  // Merge: prefer API post, fallback to static
  const staticPost = sampleBlogPosts.find(p => p.slug === slug);
  const post = apiPost ? {
    title: apiPost.title,
    slug: apiPost.slug,
    description: apiPost.description,
    content: apiPost.content,
    image: apiPost.image || apiPost.featured_image_url,
    date: apiPost.published_at || apiPost.created_at,
    author: apiPost.author_name || 'AutoStacks Team',
    category: apiPost.category_slug || '',
    categoryName: apiPost.category_name || '',
    tags: (apiPost.tags || []).map((t: any) => t.name || t),
    readTime: apiPost.read_time || '',
    keywords: apiPost.keywords || '',
    featured: apiPost.featured,
  } : staticPost;
  
  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-background text-foreground">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <div className="animate-pulse text-muted-foreground">Loading...</div>
        </div>
        <Footer />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col bg-background text-foreground">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Blog Post Not Found</h1>
            <p className="text-muted-foreground mb-6">The blog post you're looking for doesn't exist.</p>
            <Link to="/blog">
              <Button>Back to Blog</Button>
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }
  
  // Get related posts (prefer API, fallback static)
  const relatedPosts = relatedApiPosts.length > 0
    ? relatedApiPosts.map((p: any) => ({ slug: p.slug, title: p.title, description: p.description, image: p.image, date: p.published_at }))
    : (staticPost ? getRelatedPosts(staticPost, sampleBlogPosts, 3) : []);
  
  // Get category info
  const categoryInfo = blogCategories.find(cat => cat.slug === post.category) || { name: (post as any).categoryName || post.category };
  
  // Generate content – use API content if available, else generate from template
  const blogContent = apiPost?.content || generateBlogContent(post);

  return (
    <div className="min-h-screen bg-background">
      <SEO 
        title={`${post.title} | AutoStacks Blog`}
        description={post.description}
        keywords={post.keywords}
        url={`/blog/${post.slug}`}
        type="article"
        author={post.author}
        publishedTime={post.date}
        image={post.image}
      />
      
      {/* Reading Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 bg-muted z-50">
        <div 
          className="h-full bg-gradient-to-r from-primary to-primary/60 transition-all duration-300"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
      
      <Header />
      
      {/* Hero Section with Image Background */}
      <div className="relative -mt-36 pt-36">
        <div className="absolute inset-0 h-[600px] overflow-hidden">
          <img 
            src={post.image} 
            alt={post.title}
            className="w-full h-full object-cover"
          />
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-background"></div>
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-6 pt-32 pb-16">
          {/* Category Badge */}
          <div className="mb-6">
            <span className="inline-block px-4 py-2 bg-primary/90 backdrop-blur-sm text-primary-foreground text-sm font-medium rounded-full">
              {categoryInfo?.name || post.category}
            </span>
          </div>
          
          {/* Title */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 text-white drop-shadow-2xl">
            {post.title}
          </h1>
          
          {/* Meta Info */}
          <div className="flex flex-wrap items-center gap-6 text-primary/80">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <User size={18} />
              </div>
              <span className="font-medium">{post.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar size={18} />
              <span>{formatBlogDate(post.date)}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock  size={18} />
              <span >{post.readTime}</span>
            </div>
          </div>
        </div>
      </div>
      
      <article className="pb-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-3 gap-16">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Back Button */}
              <Link to="/blog" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-12 transition-colors group">
                <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                <span>Back to Blog</span>
              </Link>

              {/* Share Buttons */}
              <div className="flex items-center gap-4 mb-12 pb-8 border-b border-border">
                <span className="text-sm text-muted-foreground">Share this article:</span>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="hover:bg-primary hover:text-primary-foreground">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                  </Button>
                  <Button variant="outline" size="sm" className="hover:bg-primary hover:text-primary-foreground">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                    </svg>
                  </Button>
                  <Button variant="outline" size="sm" className="hover:bg-primary hover:text-primary-foreground">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </Button>
                  <Button variant="outline" size="sm" className="hover:bg-primary hover:text-primary-foreground">
                    <Share2 size={16} />
                  </Button>
                </div>
              </div>

              {/* Premium Article Styles */}
              <style dangerouslySetInnerHTML={{ __html: `
                /* Hero Introduction */
                .hero-intro {
                  background: linear-gradient(135deg, rgba(var(--primary-rgb), 0.05) 0%, rgba(var(--primary-rgb), 0.02) 100%);
                  border-radius: 1.5rem;
                  padding: 3rem;
                  margin-bottom: 3rem;
                  border: 1px solid rgba(var(--primary-rgb), 0.1);
                  position: relative;
                  overflow: hidden;
                }
                
                .hero-intro::before {
                  content: '';
                  position: absolute;
                  top: -50%;
                  right: -10%;
                  width: 300px;
                  height: 300px;
                  background: radial-gradient(circle, rgba(var(--primary-rgb), 0.1) 0%, transparent 70%);
                  border-radius: 50%;
                }
                
                .intro-badge {
                  display: inline-flex;
                  align-items: center;
                  gap: 0.5rem;
                  background: linear-gradient(135deg, var(--primary), var(--primary) / 0.8);
                  padding: 0.5rem 1rem;
                  border-radius: 2rem;
                  font-size: 0.875rem;
                  font-weight: 600;
                  margin-bottom: 1.5rem;
                  animation: pulse 2s infinite;
                }
                
                @keyframes pulse {
                  0%, 100% { transform: scale(1); }
                  50% { transform: scale(1.05); }
                }
                
                .hero-description {
                  font-size: 1.75rem;
                  line-height: 1.6;
                  color: var(--foreground);
                  font-weight: 300;
                  margin-bottom: 2rem;
                  position: relative;
                  z-index: 1;
                }
                
                .intro-stats {
                  display: flex;
                  gap: 2rem;
                  flex-wrap: wrap;
                }
                
                .stat-item {
                  display: flex;
                  align-items: center;
                  gap: 0.75rem;
                  padding: 0.75rem 1.25rem;
                  background: var(--background);
                  border-radius: 0.75rem;
                  border: 1px solid var(--border);
                }
                
                .stat-icon {
                  font-size: 1.5rem;
                }
                
                .stat-value {
                  font-weight: 600;
                  color: var(--foreground);
                }
                
                /* Table of Contents */
                .table-of-contents {
                  background: var(--card);
                  border-radius: 1.5rem;
                  padding: 2rem;
                  margin-bottom: 3rem;
                  border: 1px solid var(--border);
                }
                
                .toc-title {
                  font-size: 1.25rem;
                  font-weight: 700;
                  margin-bottom: 1.5rem;
                  color: var(--foreground);
                }
                
                .toc-grid {
                  display: grid;
                  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                  gap: 1rem;
                }
                
                .toc-item {
                  display: flex;
                  align-items: center;
                  gap: 1rem;
                  padding: 1rem;
                  background: var(--background);
                  border-radius: 0.75rem;
                  text-decoration: none;
                  color: var(--muted-foreground);
                  transition: all 0.3s ease;
                  border: 1px solid transparent;
                }
                
                .toc-item:hover {
                  transform: translateY(-2px);
                  border-color: var(--primary);
                  color: var(--primary);
                  box-shadow: 0 4px 12px rgba(var(--primary-rgb), 0.15);
                }
                
                .toc-number {
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  width: 2rem;
                  height: 2rem;
                  background: var(--primary) / 0.1;
                  color: var(--primary);
                  border-radius: 0.5rem;
                  font-weight: 700;
                  font-size: 0.875rem;
                }
                
                /* Content Sections */
                .content-section {
                  margin-bottom: 4rem;
                  scroll-margin-top: 5rem;
                }
                
                .section-header {
                  display: flex;
                  align-items: center;
                  gap: 1.5rem;
                  margin-bottom: 2rem;
                }
                
                .section-badge {
                  position: relative;
                }
                
                .badge-number {
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  width: 3.5rem;
                  height: 3.5rem;
                  background: linear-gradient(135deg, var(--primary), var(--primary) / 0.7);
                  border-radius: 1rem;
                  font-size: 1.5rem;
                  font-weight: 700;
                  box-shadow: 0 4px 12px rgba(var(--primary-rgb), 0.3);
                }
                
                .section-title {
                  font-size: 2.5rem;
                  font-weight: 700;
                  color: var(--foreground);
                  margin: 0;
                }
                
                .section-content {
                  padding-left: 5rem;
                }
                
                .section-lead {
                  font-size: 1.25rem;
                  line-height: 1.7;
                  color: var(--muted-foreground);
                  margin-bottom: 2rem;
                }
                
                .section-text {
                  font-size: 1.125rem;
                  line-height: 1.8;
                  color: var(--muted-foreground);
                  margin-bottom: 1.5rem;
                }
                
                .highlight {
                  color: var(--primary);
                  font-weight: 500;
                }
                
                /* Info Cards */
                .info-cards {
                  display: grid;
                  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                  gap: 1.5rem;
                  margin-top: 2rem;
                }
                
                .info-card {
                  padding: 2rem;
                  border-radius: 1.25rem;
                  position: relative;
                  overflow: hidden;
                  transition: all 0.3s ease;
                }
                
                .info-card::before {
                  content: '';
                  position: absolute;
                  top: 0;
                  left: 0;
                  right: 0;
                  height: 4px;
                  background: linear-gradient(90deg, transparent, currentColor, transparent);
                }
                
                .info-card.blue {
                  background: linear-gradient(135deg, #667eea15, #764ba215);
                  border: 1px solid #667eea30;
                  color: #667eea;
                }
                
                .info-card.green {
                  background: linear-gradient(135deg, #48bb7815, #38a16915);
                  border: 1px solid #48bb7830;
                  color: #48bb78;
                }
                
                .info-card.purple {
                  background: linear-gradient(135deg, #9f7aea15, #805ad515);
                  border: 1px solid #9f7aea30;
                  color: #9f7aea;
                }
                
                .info-card:hover {
                  transform: translateY(-4px);
                  box-shadow: 0 12px 24px rgba(0,0,0,0.1);
                }
                
                .card-icon {
                  font-size: 2.5rem;
                  margin-bottom: 1rem;
                }
                
                .info-card h4 {
                  font-size: 1.25rem;
                  font-weight: 700;
                  margin-bottom: 0.75rem;
                  color: var(--foreground);
                }
                
                .info-card p {
                  color: var(--muted-foreground);
                  line-height: 1.6;
                }
                
                /* Impact Banner */
                .impact-banner {
                  display: flex;
                  gap: 2rem;
                  padding: 2rem;
                  background: linear-gradient(135deg, var(--primary) / 0.05, var(--primary) / 0.02);
                  border-radius: 1.25rem;
                  border: 1px solid var(--primary) / 0.2;
                  margin-bottom: 2rem;
                }
                
                .impact-icon {
                  font-size: 3rem;
                }
                
                .impact-content {
                  flex: 1;
                }
                
                .impact-content h3 {
                  font-size: 1.5rem;
                  font-weight: 700;
                  margin-bottom: 1rem;
                  color: var(--foreground);
                }
                
                .impact-stats {
                  display: flex;
                  gap: 3rem;
                }
                
                .impact-stat {
                  text-align: center;
                }
                
                .stat-number {
                  display: block;
                  font-size: 2rem;
                  font-weight: 700;
                  color: var(--primary);
                  margin-bottom: 0.25rem;
                }
                
                .stat-label {
                  font-size: 0.875rem;
                  color: var(--muted-foreground);
                }
                
                /* Concept Cards */
                .concept-cards {
                  display: grid;
                  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
                  gap: 1.5rem;
                  margin-top: 2rem;
                }
                
                .concept-card {
                  padding: 1.75rem;
                  border-radius: 1.25rem;
                  position: relative;
                  overflow: hidden;
                  transition: all 0.3s ease;
                  cursor: pointer;
                }
                
                .concept-card.gradient-1 {
                  background: linear-gradient(135deg, #667eea20, #764ba220);
                  border: 1px solid #667eea40;
                }
                
                .concept-card.gradient-2 {
                  background: linear-gradient(135deg, #f687b320, #ed8e5320);
                  border: 1px solid #f687b340;
                }
                
                .concept-card.gradient-3 {
                  background: linear-gradient(135deg, #48bb7820, #38a16920);
                  border: 1px solid #48bb7840;
                }
                
                .concept-card.gradient-4 {
                  background: linear-gradient(135deg, #ed8e5320, #f687b320);
                  border: 1px solid #ed8e5340;
                }
                
                .concept-card:hover {
                  transform: translateY(-6px) scale(1.02);
                  box-shadow: 0 20px 40px rgba(0,0,0,0.1);
                }
                
                .card-header {
                  display: flex;
                  align-items: center;
                  gap: 1rem;
                  margin-bottom: 1rem;
                }
                
                .card-emoji {
                  font-size: 2rem;
                }
                
                .concept-card h4 {
                  font-size: 1.25rem;
                  font-weight: 700;
                  color: var(--foreground);
                }
                
                .concept-card p {
                  color: var(--muted-foreground);
                  line-height: 1.6;
                  margin-bottom: 1rem;
                }
                
                .card-footer {
                  margin-top: auto;
                }
                
                .learn-more {
                  color: var(--primary);
                  font-weight: 600;
                  font-size: 0.875rem;
                  transition: all 0.3s ease;
                }
                
                .concept-card:hover .learn-more {
                  transform: translateX(4px);
                }
                
                /* Keep existing styles for other elements */
                .section-number {
                  display: inline-block;
                  width: 3rem;
                  height: 3rem;
                  line-height: 3rem;
                  text-align: center;
                  background: linear-gradient(135deg, var(--primary), var(--primary) / 0.7);
                  border-radius: 0.75rem;
                  font-size: 1.25rem;
                  font-weight: 700;
                  margin-right: 1rem;
                }
                
                .highlight-box {
                  background: linear-gradient(135deg, var(--primary) / 0.1, var(--primary) / 0.05);
                  border-left: 4px solid var(--primary);
                  padding: 1.5rem;
                  border-radius: 0.5rem;
                  margin: 2rem 0;
                }
                
                .concept-grid {
                  display: grid;
                  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                  gap: 1.5rem;
                  margin: 2rem 0;
                }
                
                .concept-card {
                  background: var(--card);
                  padding: 1.5rem;
                  border-radius: 1rem;
                  border: 1px solid var(--border);
                  transition: all 0.3s ease;
                }
                
                .concept-card:hover {
                  transform: translateY(-4px);
                  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
                  border-color: var(--primary);
                }
                
                .concept-card h4 {
                  font-size: 1.125rem;
                  font-weight: 600;
                  margin-bottom: 0.75rem;
                  color: var(--foreground);
                }
                
                .concept-card p {
                  color: var(--muted-foreground);
                  line-height: 1.6;
                }
                
                .strategy-timeline {
                  position: relative;
                  padding-left: 3rem;
                  margin: 2rem 0;
                }
                
                .strategy-timeline::before {
                  content: '';
                  position: absolute;
                  left: 1.25rem;
                  top: 2rem;
                  bottom: 0;
                  width: 2px;
                  background: linear-gradient(180deg, var(--primary), transparent);
                }
                
                .timeline-item {
                  position: relative;
                  margin-bottom: 2rem;
                }
                
                .timeline-marker {
                  position: absolute;
                  left: -2.25rem;
                  width: 2.5rem;
                  height: 2.5rem;
                  background: var(--primary);
                  border-radius: 50%;
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  font-weight: 700;
                  box-shadow: 0 0 0 4px var(--background);
                }
                
                .timeline-content h4 {
                  font-size: 1.25rem;
                  font-weight: 600;
                  margin-bottom: 0.5rem;
                  color: var(--foreground);
                }
                
                .timeline-content p {
                  color: var(--muted-foreground);
                  line-height: 1.6;
                }
                
                .best-practices-list {
                  list-style: none;
                  padding: 0;
                  margin: 2rem 0;
                }
                
                .best-practices-list li {
                  position: relative;
                  padding: 1.5rem;
                  margin-bottom: 1rem;
                  background: var(--card);
                  border-radius: 0.75rem;
                  border: 1px solid var(--border);
                  transition: all 0.3s ease;
                }
                
                .best-practices-list li:hover {
                  transform: translateX(8px);
                  border-color: var(--primary);
                }
                
                .best-practices-list strong {
                  display: block;
                  color: var(--foreground);
                  font-size: 1.125rem;
                  margin-bottom: 0.5rem;
                }
                
                .best-practices-list span {
                  color: var(--muted-foreground);
                  line-height: 1.6;
                }
                
                .challenge-solution {
                  margin: 2rem 0;
                }
                
                .challenge {
                  background: var(--card);
                  padding: 1.5rem;
                  border-radius: 1rem;
                  border: 1px solid var(--border);
                  margin-bottom: 1.5rem;
                }
                
                .challenge h4 {
                  font-size: 1.25rem;
                  font-weight: 600;
                  margin-bottom: 0.75rem;
                  color: var(--foreground);
                }
                
                .challenge-desc {
                  color: var(--muted-foreground);
                  margin-bottom: 1rem;
                  font-style: italic;
                }
                
                .solution {
                  background: linear-gradient(135deg, var(--primary) / 0.05, transparent);
                  padding: 1rem;
                  border-radius: 0.5rem;
                  border-left: 3px solid var(--primary);
                }
                
                .case-study {
                  background: linear-gradient(135deg, var(--primary) / 0.1, var(--primary) / 0.05);
                  border-left: 4px solid var(--primary);
                  padding: 2rem;
                  border-radius: 0.5rem;
                  margin: 2rem 0;
                  font-size: 1.25rem;
                  line-height: 1.8;
                }
                
                .case-study cite {
                  display: block;
                  margin-top: 1rem;
                  font-size: 1rem;
                  color: var(--primary);
                  font-weight: 600;
                }
                
                .future-trends {
                  display: grid;
                  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                  gap: 1.5rem;
                  margin: 2rem 0;
                }
                
                .trend {
                  text-align: center;
                  padding: 1.5rem;
                  background: var(--card);
                  border-radius: 1rem;
                  border: 1px solid var(--border);
                  transition: all 0.3s ease;
                }
                
                .trend:hover {
                  transform: translateY(-4px);
                  border-color: var(--primary);
                }
                
                .trend-icon {
                  font-size: 2.5rem;
                  display: block;
                  margin-bottom: 1rem;
                }
                
                .trend h4 {
                  font-size: 1.125rem;
                  font-weight: 600;
                  margin-bottom: 0.5rem;
                  color: var(--foreground);
                }
                
                .trend p {
                  color: var(--muted-foreground);
                  line-height: 1.5;
                }
                
                .takeaways-grid {
                  display: grid;
                  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                  gap: 1.5rem;
                  margin: 2rem 0;
                }
                
                .takeaway {
                  position: relative;
                  padding: 1.5rem;
                  padding-left: 4rem;
                  background: var(--card);
                  border-radius: 0.75rem;
                  border: 1px solid var(--border);
                }
                
                .takeaway-number {
                  position: absolute;
                  left: 1rem;
                  top: 50%;
                  transform: translateY(-50%);
                  width: 2.5rem;
                  height: 2.5rem;
                  background: var(--primary);
                  border-radius: 50%;
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  font-weight: 700;
                }
                
                .takeaway p {
                  color: var(--muted-foreground);
                  line-height: 1.6;
                }
                
                .cta-section {
                  background: linear-gradient(135deg, var(--primary) / 0.1, var(--primary) / 0.05);
                  padding: 2rem;
                  border-radius: 1rem;
                  text-align: center;
                  margin-top: 2rem;
                }
                
                .cta-section p {
                  font-size: 1.125rem;
                  color: var(--foreground);
                  line-height: 1.8;
                }
              `}} />
              
              <div className="mb-12">
                <SandboxedContent
                  html={blogContent}
                  className="article-content"
                />
              </div>

              {/* Tags */}
              <div className="mt-12 pt-8 border-t border-border">
                <div className="flex items-center gap-2 flex-wrap">
                  <Tag size={16} className="text-muted-foreground" />
                  {post.tags.map(tag => (
                    <span 
                      key={tag}
                      className="px-3 py-1 bg-muted text-sm rounded-full hover:bg-primary/10 transition-colors cursor-pointer"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Author Bio */}
              <div className="mt-12 p-8 bg-gradient-to-br from-card via-card/80 to-card/60 rounded-2xl border border-border shadow-xl">
                <div className="flex items-start gap-6">
                  <div className="relative">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center flex-shrink-0">
                      <User size={32} className="text-primary-foreground" />
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-background" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h4 className="font-bold text-xl">About {post.author}</h4>
                      <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full">Expert Writer</span>
                    </div>
                    <p className="text-muted-foreground mb-4">
                      {post.author} is a technology writer and industry expert at AutoStacks, 
                      specializing in {categoryInfo?.name || post.category}. With years of experience 
                      helping companies implement cutting-edge solutions, they share insights on the 
                      latest trends and best practices.
                    </p>
                    <div className="flex items-center gap-4">
                      <span className="text-sm text-muted-foreground flex items-center gap-1">
                        <BookOpen size={14} />
                        50+ Articles Published
                      </span>
                      <span className="text-sm text-muted-foreground flex items-center gap-1">
                        <User size={14} />
                        10K+ Readers
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Related Posts */}
              {relatedPosts.length > 0 && (
                <div className="mt-12">
                  <h3 className="text-2xl font-bold mb-6">Related Articles</h3>
                  <div className="grid gap-6">
                    {relatedPosts.map(relatedPost => (
                      <Link 
                        key={relatedPost.slug}
                        to={`/blog/${relatedPost.slug}`}
                        className="group flex gap-4 p-4 bg-card rounded-lg border border-border hover:border-primary/50 transition-all"
                      >
                        <img 
                          src={relatedPost.image}
                          alt={relatedPost.title}
                          className="w-24 h-24 rounded-lg object-cover flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2 mb-2">
                            {relatedPost.title}
                          </h4>
                          <p className="text-sm text-muted-foreground line-clamp-2">
                            {relatedPost.description}
                          </p>
                        </div>
                        <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0 mt-8" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-8">
                {/* Latest Posts */}
                <div className="bg-gradient-to-br from-card to-card/50 backdrop-blur-sm rounded-2xl border border-border/50 p-6 shadow-xl">
                  <h3 className="font-bold text-xl mb-6 flex items-center gap-2">
                    <span className="w-1 h-6 bg-primary rounded-full"></span>
                    Latest Posts
                  </h3>
                  <div className="space-y-4">
                    {sampleBlogPosts.slice(0, 5).map(latestPost => (
                      <Link 
                        key={latestPost.slug}
                        to={`/blog/${latestPost.slug}`}
                        className="group flex gap-3 p-2 rounded-lg hover:bg-muted/50 transition-all"
                      >
                        <div className="relative overflow-hidden rounded-lg flex-shrink-0">
                          <img
                            src={latestPost.image}
                            alt={latestPost.title}
                            className="w-20 h-20 object-cover group-hover:scale-110 transition-transform duration-300"
                          />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium text-sm leading-snug mb-2 group-hover:text-primary transition-colors line-clamp-2">
                            {latestPost.title}
                          </h4>
                          <p className="text-xs text-muted-foreground flex items-center gap-1">
                            <Calendar size={12} />
                            {formatBlogDate(latestPost.date)}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                  <Link to="/blog">
                    <Button variant="outline" className="w-full mt-6 hover:bg-primary hover:text-primary-foreground transition-all">
                      View All Posts
                    </Button>
                  </Link>
                </div>

                {/* Categories */}
                <div className="bg-gradient-to-br from-card to-card/50 backdrop-blur-sm rounded-2xl border border-border/50 p-6 shadow-xl">
                  <h3 className="font-bold text-xl mb-6 flex items-center gap-2">
                    <span className="w-1 h-6 bg-primary rounded-full"></span>
                    Categories
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {blogCategories.slice(0, 5).map(cat => (
                      <Link
                        key={cat.slug}
                        to={`/blog?category=${cat.slug}`}
                        className="px-4 py-2 bg-muted/50 text-sm rounded-full hover:bg-primary hover:text-primary-foreground transition-all hover:scale-105 transform"
                      >
                        {cat.name}
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Newsletter */}
                <div className="bg-gradient-to-br from-primary/20 via-primary/10 to-transparent rounded-2xl border border-primary/30 p-6 shadow-xl">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <h3 className="font-bold text-xl mb-3">Stay Updated</h3>
                    <p className="text-sm text-muted-foreground mb-6">
                      Get the latest tech insights and tutorials delivered weekly.
                    </p>
                    <Link to="/contact">
                      <Button className="w-full bg-primary hover:bg-primary/90">Subscribe Now</Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>

      <Footer />
    </div>
  );
};

export default BlogPostPageNew;
