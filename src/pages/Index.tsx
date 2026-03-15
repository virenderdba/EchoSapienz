import { motion } from "framer-motion";
import { ArrowRight, Zap, Shield, Leaf, Target, TrendingUp, FileText, Users, BarChart3, CheckCircle2, ChevronDown, Lightbulb, Globe, Factory, Scale, BookOpen, Brain, Search, ClipboardCheck, Handshake } from "lucide-react";
import { Link } from "react-router-dom";
import { AnimatedCounter } from "@/components/AnimatedElements";
import ComparisonTable from "@/components/ComparisonTable";
import FrameworkLogos from "@/components/FrameworkLogos";
import heroDashboard from "@/assets/hero-dashboard.png";
import agentsNetwork from "@/assets/agents-network.png";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden">
        {/* Background image + gradient overlay */}
        <div className="absolute inset-0">
          <img src={heroDashboard} alt="" className="w-full h-full object-cover" loading="eager" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/65 to-background" />
          <div className="absolute inset-0" style={{
            backgroundImage: "radial-gradient(circle at 20% 50%, hsl(214 80% 52% / 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 20%, hsl(168 60% 42% / 0.1) 0%, transparent 50%)"
          }} />
        </div>
        <div className="container max-w-7xl mx-auto px-4 pt-20 pb-16 md:pt-28 md:pb-24 relative">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <motion.div {...fadeInUp}>
              <span className="badge-tag mb-6 inline-flex">
                <Leaf className="w-3 h-3" />
                AI-Powered Sustainability for MSMEs
              </span>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-foreground leading-[1.1] mb-6">
                Sustainability Made{" "}
                <span className="text-gradient-green">Simple</span>{" "}
                for Growing Businesses
              </h1>

              <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
                EcoSapienz deploys AI agents to automate ESG compliance, risk modeling, and boardroom-ready reporting — so you can focus on what matters.
              </p>

              <div className="flex flex-wrap gap-4 justify-center">
                <Link to="/benchmarking" className="btn-primary group">
                  <Zap className="w-4 h-4" />
                  Instant Gap Analysis
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link to="/solutions" className="btn-secondary">
                  <BookOpen className="w-4 h-4" />
                  Explore Solutions
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 section-green">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Data Points Processed", value: 2400000, suffix: "+" },
              { label: "Reports Generated", value: 12500, suffix: "+" },
              { label: "Compliance Score", value: 99, suffix: "%" },
              { label: "Avg. Audit Time", value: 4, suffix: " min" },
            ].map((stat, i) => (
              <motion.div key={stat.label} {...fadeInUp} transition={{ delay: i * 0.1 }} className="stat-card">
                <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                <p className="text-xs text-muted-foreground mt-2 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Framework Logos */}
      <FrameworkLogos />

      {/* About Us */}
      <section className="py-20">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeInUp} className="space-y-6">
              <span className="badge-tag"><Users className="w-3 h-3" /> About Us</span>
              <h2 className="text-3xl md:text-4xl font-serif text-foreground">
                We believe sustainability shouldn't require a Fortune 500 budget
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                EcoSapienz was founded with a single mission: democratize sustainability intelligence. While large corporations have entire departments dedicated to ESG, MSMEs are left navigating complex regulations alone.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our AI-first platform levels the playing field — giving every business access to the same caliber of sustainability analysis, compliance tracking, and strategic planning that was once reserved for the few.
              </p>
            </motion.div>
            <motion.div {...fadeInUp} transition={{ delay: 0.2 }} className="grid grid-cols-2 gap-4">
              {[
                { icon: Globe, label: "Global Standards", desc: "CSRD, GRI, ISSB aligned" },
                { icon: Brain, label: "AI-Powered", desc: "Autonomous agent fleet" },
                { icon: Shield, label: "Risk Aware", desc: "Predictive modeling" },
                { icon: Target, label: "Goal Driven", desc: "Measurable outcomes" },
              ].map((item) => (
                <div key={item.label} className="card-natural p-5 text-center space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mx-auto">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h4 className="font-semibold text-sm text-foreground">{item.label}</h4>
                  <p className="text-xs text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 section-warm">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div {...fadeInUp} className="card-elevated p-8 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                <Target className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-2xl font-serif text-foreground">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed">
                To empower every MSME with AI-driven sustainability intelligence — making ESG compliance effortless, risk management proactive, and impact measurement automatic. We turn complex environmental data into clear, actionable strategies.
              </p>
            </motion.div>
            <motion.div {...fadeInUp} transition={{ delay: 0.15 }} className="card-elevated p-8 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center">
                <Lightbulb className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-2xl font-serif text-foreground">Our Vision</h3>
              <p className="text-muted-foreground leading-relaxed">
                A world where sustainability is not a burden but a competitive advantage. We envision MSMEs leading the charge in responsible business — powered by AI that works 24/7 so their teams don't have to.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why MSMEs Must Embrace Sustainability */}
      <section className="py-20">
        <div className="container max-w-7xl mx-auto px-4">
          <motion.div {...fadeInUp} className="text-center mb-14">
            <span className="badge-tag mb-4 inline-flex"><Factory className="w-3 h-3" /> The Urgency</span>
            <h2 className="text-3xl md:text-4xl font-serif text-foreground mb-4">
              Why MSMEs Must Embrace Sustainability Now
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Regulatory pressure, supply chain requirements, and market expectations are converging. Businesses that act now gain a lasting competitive edge.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Scale,
                title: "Regulatory Mandates",
                description: "CSRD, BRSR, and ISSB frameworks are making ESG reporting mandatory. Non-compliance risks fines and market exclusion.",
                stat: "50,000+",
                statLabel: "companies now under CSRD",
              },
              {
                icon: TrendingUp,
                title: "Market Advantage",
                description: "Sustainable businesses attract better financing, win larger contracts, and command premium pricing from conscious consumers.",
                stat: "23%",
                statLabel: "higher valuation for ESG leaders",
              },
              {
                icon: Shield,
                title: "Risk Mitigation",
                description: "Climate risks, carbon taxes, and supply chain disruptions threaten unprepared businesses. Proactive management is essential.",
                stat: "₹4.2L Cr",
                statLabel: "potential climate risk exposure in India",
              },
            ].map((item, i) => (
              <motion.div key={item.title} {...fadeInUp} transition={{ delay: i * 0.1 }} className="card-natural-hover p-7 space-y-4">
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                <div className="pt-3 border-t border-border">
                  <p className="text-2xl font-bold font-mono text-primary">{item.stat}</p>
                  <p className="text-xs text-muted-foreground">{item.statLabel}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-20 section-green">
        <div className="container max-w-7xl mx-auto px-4">
          <motion.div {...fadeInUp} className="text-center mb-14">
            <span className="badge-tag mb-4 inline-flex"><Zap className="w-3 h-3" /> Key Features</span>
            <h2 className="text-3xl md:text-4xl font-serif text-foreground mb-4">
              Everything You Need for Sustainability Excellence
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { icon: Search, title: "Automated Data Collection", desc: "AI agents extract and structure data from invoices, bills, and documents automatically." },
              { icon: ClipboardCheck, title: "Multi-Framework Compliance", desc: "Simultaneous alignment with CSRD, GRI, ISSB, BRSR, and more." },
              { icon: Shield, title: "Predictive Risk Modeling", desc: "Monte Carlo simulations and scenario analysis for financial exposure." },
              { icon: FileText, title: "Board-Ready Reports", desc: "Generate comprehensive 50+ page reports with evidence-backed data points." },
              { icon: BarChart3, title: "Competitor Benchmarking", desc: "Upload competitor reports for instant AI-powered gap analysis." },
              { icon: Handshake, title: "Supply Chain Intelligence", desc: "Map, score, and optimize your supply chain sustainability posture." },
            ].map((feature, i) => (
              <motion.div key={feature.title} {...fadeInUp} transition={{ delay: i * 0.08 }} className="card-natural-hover p-6 space-y-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <feature.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <ComparisonTable />

      {/* Agent Gallery (Solutions Preview) */}
      <section className="py-20 relative overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0">
          <img src={agentsNetwork} alt="" className="w-full h-full object-cover" loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/85 via-background/75 to-background/85" />
        </div>
        <div className="container max-w-7xl mx-auto px-4 relative">
          <motion.div {...fadeInUp} className="text-center mb-14">
            <span className="badge-tag mb-4 inline-flex"><Brain className="w-3 h-3" /> AI Agent Fleet</span>
            <h2 className="text-3xl md:text-4xl font-serif text-foreground mb-4">
              Six Agents. One Mission.
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Purpose-built autonomous agents working in concert for complete sustainability intelligence.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { icon: Search, name: "The Scavenger", desc: "Autonomous data hunter. Extracts and structures sustainability data from any document.", tasks: 1247 },
              { icon: ClipboardCheck, name: "The Auditor", desc: "Compliance engine. Cross-references every data point against CSRD, GRI, ISSB.", tasks: 892 },
              { icon: Brain, name: "The Strategist", desc: "Decarbonization architect. Generates pathways backed by evidence and ROI projections.", tasks: 634 },
              { icon: Shield, name: "The Sentinel", desc: "Risk oracle. Runs Monte Carlo simulations to forecast regulatory exposure.", tasks: 423 },
              { icon: Handshake, name: "The Negotiator", desc: "Supply chain optimizer. Analyzes vendor data and identifies leverage points.", tasks: 289 },
              { icon: Target, name: "The Benchmarker", desc: "Competitive intelligence engine. Compares your posture against industry peers.", tasks: 567 },
            ].map((agent, i) => (
              <motion.div key={agent.name} {...fadeInUp} transition={{ delay: i * 0.08 }} className="card-natural-hover p-6 group">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/15 transition-colors">
                    <agent.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground text-sm">{agent.name}</h3>
                    <span className="text-xs font-mono text-muted-foreground">{agent.tasks} tasks completed</span>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{agent.desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.div {...fadeInUp} className="text-center mt-10">
            <Link to="/solutions" className="btn-secondary">
              Explore All Solutions <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 section-warm">
        <div className="container max-w-3xl mx-auto px-4 text-center">
          <motion.div {...fadeInUp}>
            <h2 className="text-3xl md:text-4xl font-serif text-foreground mb-5">
              Ready to make sustainability your{" "}
              <span className="text-gradient-green">competitive advantage?</span>
            </h2>
            <p className="text-muted-foreground mb-10 max-w-xl mx-auto text-lg">
              Upload any ESG report and get an instant AI-powered gap analysis across all major frameworks.
            </p>
            <Link to="/benchmarking" className="btn-primary group text-lg px-8 py-4">
              <Zap className="w-5 h-5" />
              Start Free Gap Analysis
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20">
        <div className="container max-w-3xl mx-auto px-4">
          <motion.div {...fadeInUp} className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-serif text-foreground mb-4">
              Frequently Asked Questions
            </h2>
          </motion.div>

          <div className="space-y-4">
            {[
              { q: "What is EcoSapienz?", a: "EcoSapienz is an AI-powered sustainability platform designed for MSMEs. It automates ESG data collection, compliance checking, risk modeling, and report generation using autonomous AI agents." },
              { q: "Do I need sustainability expertise to use the platform?", a: "Not at all. Our AI agents handle the complexity — from understanding regulatory frameworks to generating compliant reports. You just upload your data and let the agents work." },
              { q: "Which ESG frameworks do you support?", a: "We support CSRD, GRI, ISSB, BRSR (India), and several sector-specific frameworks. Our Auditor agent continuously updates to reflect regulatory changes." },
              { q: "How long does it take to generate a report?", a: "Our AI agents can process data and generate a comprehensive board-ready report in as little as 4 minutes, depending on the volume and complexity of data." },
              { q: "Is my data secure?", a: "Absolutely. We use enterprise-grade encryption for data at rest and in transit. Your data is never shared with third parties or used to train AI models." },
              { q: "What does the gap analysis show?", a: "The gap analysis compares your current sustainability posture against frameworks and industry peers, highlighting specific areas where you're leading, lagging, or missing data entirely." },
            ].map((faq, i) => (
              <motion.details
                key={i}
                {...fadeInUp}
                transition={{ delay: i * 0.05 }}
                className="card-natural group"
              >
                <summary className="flex items-center justify-between p-5 cursor-pointer list-none">
                  <span className="font-semibold text-foreground text-sm pr-4">{faq.q}</span>
                  <ChevronDown className="w-4 h-4 text-muted-foreground shrink-0 group-open:rotate-180 transition-transform" />
                </summary>
                <div className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed border-t border-border pt-4">
                  {faq.a}
                </div>
              </motion.details>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Preview */}
      <section className="py-20 section-green">
        <div className="container max-w-7xl mx-auto px-4">
          <motion.div {...fadeInUp} className="text-center mb-14">
            <span className="badge-tag mb-4 inline-flex"><BookOpen className="w-3 h-3" /> From Our Blog</span>
            <h2 className="text-3xl md:text-4xl font-serif text-foreground mb-4">
              Latest Insights
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: "Why CSRD Matters for Indian MSMEs in 2026", category: "Regulation", date: "Mar 10, 2026", excerpt: "The EU's Corporate Sustainability Reporting Directive is reshaping global supply chains. Here's what Indian MSMEs need to know." },
              { title: "5 Steps to Start Your Sustainability Journey", category: "Guide", date: "Mar 5, 2026", excerpt: "Getting started with sustainability doesn't have to be overwhelming. Follow these five practical steps to begin." },
              { title: "How AI Is Transforming ESG Compliance", category: "Technology", date: "Feb 28, 2026", excerpt: "From automated data collection to predictive risk modeling, AI agents are changing the compliance landscape." },
            ].map((post, i) => (
              <motion.div key={post.title} {...fadeInUp} transition={{ delay: i * 0.1 }}>
                <Link to="/blog" className="card-natural-hover p-6 block space-y-3 h-full">
                  <span className="text-xs font-medium text-primary bg-primary/8 px-2.5 py-1 rounded-full">{post.category}</span>
                  <h3 className="font-semibold text-foreground leading-snug">{post.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{post.excerpt}</p>
                  <p className="text-xs text-muted-foreground">{post.date}</p>
                </Link>
              </motion.div>
            ))}
          </div>

          <motion.div {...fadeInUp} className="text-center mt-10">
            <Link to="/blog" className="btn-secondary">
              View All Posts <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
