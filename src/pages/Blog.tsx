import { motion } from "framer-motion";
import { BookOpen, ArrowRight, Calendar, Clock, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import heroDashboard from "@/assets/hero-dashboard.png";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

const blogPosts = [
  {
    title: "Why CSRD Matters for Indian MSMEs in 2026",
    excerpt: "The EU's Corporate Sustainability Reporting Directive is reshaping global supply chains. With 50,000+ companies now under its scope, Indian MSMEs supplying to European markets must prepare for cascading compliance requirements.",
    category: "Regulation",
    date: "Mar 10, 2026",
    readTime: "6 min read",
    featured: true,
    url: "https://www.europarl.europa.eu/topics/en/article/20231019STO07632/corporate-sustainability-reporting",
  },
  {
    title: "5 Steps to Start Your Sustainability Journey",
    excerpt: "Getting started with sustainability doesn't have to be overwhelming. From materiality assessment to your first report, here's a practical roadmap for MSMEs.",
    category: "Guide",
    date: "Mar 5, 2026",
    readTime: "4 min read",
    featured: true,
    url: "https://www.unep.org/explore-topics/sustainable-development-goals",
  },
  {
    title: "How AI Is Transforming ESG Compliance",
    excerpt: "From automated data collection to predictive risk modeling, autonomous AI agents are fundamentally changing how businesses approach sustainability compliance.",
    category: "Technology",
    date: "Feb 28, 2026",
    readTime: "5 min read",
    featured: true,
    url: "https://www.weforum.org/stories/2024/02/ai-sustainability-environment/",
  },
  {
    title: "Understanding Double Materiality: A Practical Guide",
    excerpt: "Double materiality considers both how sustainability issues affect your business AND how your business affects the world. Here's why it matters.",
    category: "Framework",
    date: "Feb 20, 2026",
    readTime: "7 min read",
    featured: false,
    url: "https://www.efrag.org/lab6",
  },
  {
    title: "Carbon Tax 2026: What MSMEs Need to Know",
    excerpt: "With India's carbon market taking shape, understanding your exposure is critical. We break down the potential financial impact and mitigation strategies.",
    category: "Policy",
    date: "Feb 15, 2026",
    readTime: "5 min read",
    featured: false,
    url: "https://pib.gov.in/PressReleasePage.aspx?PRID=1882478",
  },
  {
    title: "Scope 3 Emissions: The Supply Chain Challenge",
    excerpt: "Scope 3 often represents 80% of a company's emissions. Learn how AI-driven supply chain mapping can simplify this complex tracking challenge.",
    category: "Supply Chain",
    date: "Feb 10, 2026",
    readTime: "6 min read",
    featured: false,
    url: "https://ghgprotocol.org/scope-3-calculation-guidance-2",
  },
  {
    title: "BRSR Reporting: A Step-by-Step Walkthrough",
    excerpt: "India's BRSR framework is evolving rapidly. This step-by-step guide covers what you need to report and how to gather the data efficiently.",
    category: "Guide",
    date: "Feb 5, 2026",
    readTime: "8 min read",
    featured: false,
    url: "https://www.sebi.gov.in/legal/circulars/may-2021/business-responsibility-and-sustainability-reporting-by-listed-entities_50096.html",
  },
  {
    title: "The ROI of Sustainability: Real Numbers from Indian MSMEs",
    excerpt: "Sustainability isn't just good for the planet — it's good for business. We share real ROI data from MSMEs who invested in ESG practices.",
    category: "Case Study",
    date: "Jan 28, 2026",
    readTime: "5 min read",
    featured: false,
    url: "https://www.mckinsey.com/capabilities/sustainability/our-insights/does-esg-really-matter-and-why",
  },
];

const categories = ["All", "Regulation", "Guide", "Technology", "Framework", "Policy", "Supply Chain", "Case Study"];

export default function BlogPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="py-20 section-green relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroDashboard} alt="" className="w-full h-full object-cover" loading="eager" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/65 to-background" />
        </div>
        <div className="container max-w-7xl mx-auto px-4 text-center relative">
          <motion.div {...fadeInUp}>
            <span className="badge-tag mb-6 inline-flex"><BookOpen className="w-3 h-3" /> Blog</span>
            <h1 className="text-4xl md:text-5xl font-serif text-foreground mb-5">
              Insights & Resources
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Stay ahead with the latest on sustainability regulations, AI innovation, and practical guides for MSMEs.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-6 border-b border-border sticky top-16 bg-card/80 backdrop-blur-xl z-40">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="flex gap-2 overflow-x-auto pb-1">
            {categories.map((cat, i) => (
              <button
                key={cat}
                className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  i === 0 ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Posts */}
      <section className="py-16">
        <div className="container max-w-7xl mx-auto px-4">
          <h2 className="text-xl font-semibold text-foreground mb-8">Featured</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {blogPosts.filter(p => p.featured).map((post, i) => (
              <motion.article key={post.title} {...fadeInUp} transition={{ delay: i * 0.1 }}>
                <a href={post.url} target="_blank" rel="noopener noreferrer" className="card-natural-hover p-6 space-y-4 block h-full group">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-primary bg-primary/8 px-2.5 py-1 rounded-full">{post.category}</span>
                    <ExternalLink className="w-3.5 h-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground leading-snug group-hover:text-primary transition-colors">{post.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{post.excerpt}</p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground pt-2">
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{post.date}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{post.readTime}</span>
                  </div>
                </a>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* All Posts */}
      <section className="py-16 section-warm">
        <div className="container max-w-7xl mx-auto px-4">
          <h2 className="text-xl font-semibold text-foreground mb-8">All Posts</h2>
          <div className="grid md:grid-cols-2 gap-5">
            {blogPosts.filter(p => !p.featured).map((post, i) => (
              <motion.article key={post.title} {...fadeInUp} transition={{ delay: i * 0.08 }}>
                <a href={post.url} target="_blank" rel="noopener noreferrer" className="card-natural-hover p-6 space-y-3 block h-full group">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-medium text-primary bg-primary/8 px-2.5 py-1 rounded-full">{post.category}</span>
                    <span className="text-xs text-muted-foreground">{post.date}</span>
                    <ExternalLink className="w-3.5 h-3.5 text-muted-foreground ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <h3 className="font-semibold text-foreground leading-snug group-hover:text-primary transition-colors">{post.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{post.excerpt}</p>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="w-3 h-3" />{post.readTime}
                  </div>
                </a>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20">
        <div className="container max-w-xl mx-auto px-4 text-center">
          <motion.div {...fadeInUp} className="card-elevated p-10 space-y-5">
            <h2 className="text-2xl font-serif text-foreground">Stay Updated</h2>
            <p className="text-sm text-muted-foreground">Get the latest sustainability insights delivered to your inbox monthly.</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="you@company.com"
                className="flex-1 px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:border-primary transition-colors"
              />
              <button className="px-6 py-3 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors">
                Subscribe
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
