import random
from datetime import timedelta
from django.core.management.base import BaseCommand
from django.contrib.auth.models import User
from django.utils import timezone
from api.models import Category, Tag, BlogPost, SiteAnalytics


CATEGORIES = [
    {"name": "AI & Chatbots", "description": "Latest insights on AI chatbot development, WhatsApp bots, and automation", "keywords": "AI chatbots, WhatsApp bots, chatbot development, automation"},
    {"name": "Web Development", "description": "React, Next.js, Django, and modern web development tutorials", "keywords": "web development, React, Next.js, Django, JavaScript"},
    {"name": "Mobile Development", "description": "iOS, Android, React Native, and Flutter development guides", "keywords": "mobile app development, iOS, Android, React Native, Flutter"},
    {"name": "WordPress", "description": "WordPress development, plugins, and optimization tips", "keywords": "WordPress development, WordPress plugins, WordPress SEO"},
    {"name": "UI/UX Design", "description": "Design trends, UI/UX best practices, and case studies", "keywords": "UI design, UX design, web design, mobile design"},
    {"name": "E-commerce", "description": "Shopify, WooCommerce, and e-commerce optimization strategies", "keywords": "Shopify development, WooCommerce, e-commerce, online store"},
    {"name": "SEO & Marketing", "description": "SEO tips, digital marketing strategies, and growth hacking", "keywords": "SEO, search engine optimization, digital marketing, social media"},
    {"name": "Business Strategy", "description": "Digital transformation, consulting insights, and business growth", "keywords": "business strategy, digital transformation, consulting, growth"},
    {"name": "Tutorials", "description": "Step-by-step guides and how-to articles", "keywords": "tutorials, how-to, guides, programming tutorials"},
    {"name": "Case Studies", "description": "Client success stories and project showcases", "keywords": "case studies, success stories, portfolio, client projects"},
]

TAGS = [
    "WhatsApp", "Chatbot", "AI", "Node.js", "Tutorial", "React", "Next.js",
    "JavaScript", "Web Development", "Mobile Development", "iOS", "Android",
    "React Native", "Flutter", "WordPress", "Plugin Development", "PHP",
    "UI Design", "UX Design", "Design Trends", "Shopify", "WooCommerce",
    "E-commerce", "SEO", "Google Ranking", "Digital Marketing", "Django",
    "REST API", "Python", "Backend Development", "CRM", "Case Study",
    "Enterprise Software", "AI Integration", "Business Automation", "OpenAI",
    "Digital Transformation", "Cost Guide",
]

POSTS = [
    {
        "title": "How to Build a WhatsApp Chatbot in 2025: Complete Guide",
        "description": "Learn how to create a WhatsApp chatbot using the WhatsApp Business API, Node.js, and AI. Step-by-step tutorial with code examples.",
        "category": "AI & Chatbots",
        "tags": ["WhatsApp", "Chatbot", "AI", "Node.js", "Tutorial"],
        "read_time": "12 min read",
        "featured": True,
        "keywords": "WhatsApp chatbot development, WhatsApp Business API, chatbot tutorial, Node.js WhatsApp bot",
        "featured_image_url": "/assets/blog/blog-chatbot.webp",
    },
    {
        "title": "React vs Next.js in 2025: Which Framework Should You Choose?",
        "description": "Comprehensive comparison of React and Next.js for web development. Performance, SEO, features, and use cases explained.",
        "category": "Web Development",
        "tags": ["React", "Next.js", "JavaScript", "Web Development"],
        "read_time": "10 min read",
        "featured": True,
        "keywords": "React vs Next.js, React development, Next.js framework, web development 2025",
        "featured_image_url": "/assets/blog/web-dev-hero.webp",
    },
    {
        "title": "Mobile App Development Cost in 2025: Complete Pricing Guide",
        "description": "Detailed breakdown of iOS and Android app development costs. Factors affecting pricing and how to budget your mobile app project.",
        "category": "Mobile Development",
        "tags": ["Mobile Development", "iOS", "Android", "Cost Guide"],
        "read_time": "15 min read",
        "featured": False,
        "keywords": "mobile app development cost, iOS app cost, Android app cost, app development pricing",
        "featured_image_url": "/assets/tech-company.jpg",
    },
    {
        "title": "WordPress Plugin Development: Build Your First Plugin",
        "description": "Complete guide to WordPress plugin development. Learn hooks, filters, and best practices for creating custom WordPress plugins.",
        "category": "WordPress",
        "tags": ["WordPress", "Plugin Development", "PHP", "Tutorial"],
        "read_time": "20 min read",
        "featured": False,
        "keywords": "WordPress plugin development, custom WordPress plugin, WordPress hooks, WordPress tutorial",
        "featured_image_url": "/assets/blog-discussion.jpg",
    },
    {
        "title": "Top UI/UX Design Trends for 2025: What's Next in Design",
        "description": "Explore the latest UI/UX design trends shaping 2025. From AI-driven design to immersive experiences and accessibility.",
        "category": "UI/UX Design",
        "tags": ["UI Design", "UX Design", "Design Trends"],
        "read_time": "8 min read",
        "featured": True,
        "keywords": "UI/UX design trends 2025, web design trends, mobile design trends, UX trends",
        "featured_image_url": "/assets/healthcare.jpg",
    },
    {
        "title": "Shopify vs WooCommerce: Which E-commerce Platform is Best?",
        "description": "In-depth comparison of Shopify and WooCommerce. Features, pricing, customization, and which platform suits your business.",
        "category": "E-commerce",
        "tags": ["Shopify", "WooCommerce", "E-commerce"],
        "read_time": "14 min read",
        "featured": False,
        "keywords": "Shopify vs WooCommerce, e-commerce platform comparison, online store platform",
        "featured_image_url": "/assets/insurence.jpg",
    },
    {
        "title": "SEO Checklist 2025: 50+ Steps to Rank #1 on Google",
        "description": "Ultimate SEO checklist for 2025. Technical SEO, on-page optimization, content strategy, and link building tactics that work.",
        "category": "SEO & Marketing",
        "tags": ["SEO", "Google Ranking", "Digital Marketing"],
        "read_time": "25 min read",
        "featured": True,
        "keywords": "SEO checklist 2025, Google ranking factors, SEO optimization, search engine optimization",
        "featured_image_url": "/assets/blog/from-data-to-insight.webp",
    },
    {
        "title": "AI Integration for Business: Automate Your Workflow in 2025",
        "description": "How to integrate AI into your business processes. OpenAI, Claude, and custom AI solutions for automation and efficiency.",
        "category": "Business Strategy",
        "tags": ["AI Integration", "Business Automation", "OpenAI", "Digital Transformation"],
        "read_time": "18 min read",
        "featured": False,
        "keywords": "AI business integration, business automation, OpenAI integration, workflow automation",
        "featured_image_url": "/assets/blog/machine-learn.png",
    },
    {
        "title": "Building REST APIs with Django: Complete Tutorial",
        "description": "Step-by-step guide to building RESTful APIs with Django REST Framework. Authentication, serialization, and deployment.",
        "category": "Tutorials",
        "tags": ["Django", "REST API", "Python", "Backend Development"],
        "read_time": "22 min read",
        "featured": False,
        "keywords": "Django REST API, Django REST Framework tutorial, Python API development",
        "featured_image_url": "/assets/menufacturing.jpg",
    },
    {
        "title": "Case Study: Custom CRM Development for 500+ Users",
        "description": "How we built a custom CRM system handling 500+ concurrent users. Architecture, challenges, and solutions explained.",
        "category": "Case Studies",
        "tags": ["CRM", "Case Study", "Enterprise Software"],
        "read_time": "16 min read",
        "featured": False,
        "keywords": "CRM development case study, custom CRM, enterprise software development",
        "featured_image_url": "/assets/realestate.jpg",
    },
]


SAMPLE_CONTENT = """
<div class="hero-intro">
  <p class="hero-description">{description}</p>
</div>
<div class="content-section">
  <h2>Overview</h2>
  <p>In the rapidly evolving landscape of technology, understanding the fundamentals and staying ahead of the curve is essential for success. This comprehensive guide covers everything you need to know.</p>
</div>
<div class="content-section">
  <h2>Why This Matters</h2>
  <p>Organizations that embrace modern technologies see 40% efficiency gains and 25% cost reduction. This article explores the key strategies and best practices.</p>
</div>
<div class="content-section">
  <h2>Core Concepts</h2>
  <p>Master these fundamental concepts to build a strong foundation for implementation. We cover architecture, best practices, and proven patterns.</p>
</div>
<div class="content-section">
  <h2>Implementation Guide</h2>
  <p>Follow our step-by-step implementation guide to get started. From planning to deployment, we cover each phase in detail.</p>
</div>
<div class="content-section">
  <h2>Best Practices</h2>
  <ul>
    <li><strong>Start with Clear Objectives:</strong> Define specific, measurable goals before beginning.</li>
    <li><strong>Embrace Iterative Development:</strong> Build in small increments, gather feedback, and adjust.</li>
    <li><strong>Invest in Team Training:</strong> Ensure your team has the skills needed.</li>
    <li><strong>Document Everything:</strong> Maintain comprehensive documentation.</li>
  </ul>
</div>
<div class="content-section">
  <h2>Conclusion</h2>
  <p>By following the strategies outlined in this guide, you'll be well-positioned to achieve meaningful results. Contact AutoStacks for expert assistance with your project.</p>
</div>
"""


class Command(BaseCommand):
    help = 'Seed database with initial blog categories, tags, and sample posts'

    def handle(self, *args, **options):
        # Create admin user if not exists
        admin_user, created = User.objects.get_or_create(
            username='admin',
            defaults={
                'email': 'admin@autostacks.com',
                'is_staff': True,
                'is_superuser': True,
                'first_name': 'AutoStacks',
                'last_name': 'Admin',
            }
        )
        if created:
            admin_user.set_password('AutoStacks@2025!')
            admin_user.save()
            self.stdout.write(self.style.SUCCESS('Created admin user (admin / AutoStacks@2025!)'))
        else:
            self.stdout.write('Admin user already exists')

        # Categories
        cat_map = {}
        for c in CATEGORIES:
            obj, _ = Category.objects.get_or_create(name=c['name'], defaults=c)
            cat_map[c['name']] = obj
        self.stdout.write(self.style.SUCCESS(f'Seeded {len(CATEGORIES)} categories'))

        # Tags
        tag_map = {}
        for t in TAGS:
            obj, _ = Tag.objects.get_or_create(name=t)
            tag_map[t] = obj
        self.stdout.write(self.style.SUCCESS(f'Seeded {len(TAGS)} tags'))

        # Posts
        now = timezone.now()
        for i, p in enumerate(POSTS):
            post, created = BlogPost.objects.get_or_create(
                title=p['title'],
                defaults={
                    'description': p['description'],
                    'content': SAMPLE_CONTENT.format(description=p['description']),
                    'category': cat_map.get(p['category']),
                    'author': admin_user,
                    'status': 'published',
                    'featured': p['featured'],
                    'read_time': p['read_time'],
                    'keywords': p['keywords'],
                    'featured_image_url': p['featured_image_url'],
                    'published_at': now - timedelta(days=i),
                    'views_count': random.randint(50, 500),
                }
            )
            if created:
                tags_to_add = [tag_map[t] for t in p['tags'] if t in tag_map]
                post.tags.set(tags_to_add)
        self.stdout.write(self.style.SUCCESS(f'Seeded {len(POSTS)} blog posts'))

        # Analytics (last 30 days)
        for i in range(30):
            date = (now - timedelta(days=i)).date()
            SiteAnalytics.objects.get_or_create(
                date=date,
                defaults={
                    'visitors': random.randint(100, 800),
                    'page_views': random.randint(200, 2000),
                    'new_contacts': random.randint(0, 10),
                    'blog_views': random.randint(50, 500),
                }
            )
        self.stdout.write(self.style.SUCCESS('Seeded 30 days of analytics'))
        self.stdout.write(self.style.SUCCESS('Database seeding complete!'))
