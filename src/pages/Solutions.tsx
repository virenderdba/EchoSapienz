import { motion } from "framer-motion";
import { ArrowRight, Search, ClipboardCheck, Brain, Shield, Handshake, Target, FileText, BarChart3, Zap, Leaf } from "lucide-react";
import { Link } from "react-router-dom";
import solutionsHero from "@/assets/solutions-hero.png";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

const solutions = [
  {
    icon: Search,
    name: "Automated Data Collection",
    agent: "The Scavenger",
    description: "Our Scavenger agent autonomously extracts, processes, and structures sustainability data from utility bills, invoices, operational records, and any document format. It uses advanced OCR and NLP to ensure no data point is missed.",
    features: ["Multi-format OCR", "Invoice & bill parsing", "Automated data structuring", "Real-time processing"],
  },
  {
    icon: ClipboardCheck,
    name: "Compliance & Audit",
    agent: "The Auditor",
    description: "Continuous compliance verification against CSRD, GRI, ISSB, BRSR, and sector-specific frameworks. The Auditor flags anomalies, identifies gaps, and suggests corrective actions before they become issues.",
    features: ["Multi-framework alignment", "Anomaly detection", "Gap identification", "Corrective action suggestions"],
  },
  {
    icon: Brain,
    name: "Strategic Decarbonization",
    agent: "The Strategist",
    description: "Generate evidence-backed decarbonization pathways with ROI projections. The Strategist models multiple scenarios and benchmarks against industry peers to recommend the optimal path forward.",
    features: ["Pathway modeling", "ROI analysis", "Peer benchmarking", "Science-based target setting"],
  },
  {
    icon: Shield,
    name: "Predictive Risk Intelligence",
    agent: "The Sentinel",
    description: "Advanced Monte Carlo simulations and scenario analysis to forecast regulatory changes, carbon tax exposure, and financial impact. Stay ahead of risks before they materialize.",
    features: ["Monte Carlo simulations", "Carbon tax modeling", "Regulatory forecasting", "Financial exposure analysis"],
  },
  {
    icon: Handshake,
    name: "Supply Chain Sustainability",
    agent: "The Negotiator",
    description: "Map, score, and optimize your supply chain sustainability posture. The Negotiator analyzes vendor data, identifies leverage points, and generates negotiation briefs for greener procurement.",
    features: ["Vendor scoring", "Supply chain mapping", "Scope 3 tracking", "Procurement optimization"],
  },
  {
    icon: Target,
    name: "Competitive Benchmarking",
    agent: "The Benchmarker",
    description: "Upload competitor reports for instant AI-powered gap analysis. Understand where you lead, where you lag, and exactly what actions will close the gap across all major frameworks.",
    features: ["Peer comparison", "Gap analysis", "Industry rankings", "Actionable recommendations"],
  },
];

export default function SolutionsPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={solutionsHero} alt="" className="w-full h-full object-cover" loading="eager" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/65 to-background" />
        </div>
        <div className="container max-w-7xl mx-auto px-4 text-center relative">
          <motion.div {...fadeInUp}>
            <span className="badge-tag mb-6 inline-flex"><Leaf className="w-3 h-3" /> Our Solutions</span>
            <h1 className="text-4xl md:text-5xl font-serif text-foreground mb-5">
              Complete Sustainability Intelligence
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Six AI agents working autonomously to handle every aspect of your sustainability journey — from raw data to boardroom decisions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-20">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="space-y-8">
            {solutions.map((solution, i) => (
              <motion.div
                key={solution.name}
                {...fadeInUp}
                transition={{ delay: i * 0.08 }}
                className="card-natural-hover p-8 grid md:grid-cols-3 gap-8 items-center"
              >
                <div className="md:col-span-2 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center">
                      <solution.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-foreground">{solution.name}</h3>
                      <span className="text-xs font-mono text-primary">Powered by {solution.agent}</span>
                    </div>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">{solution.description}</p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Capabilities</h4>
                  <ul className="space-y-2">
                    {solution.features.map(f => (
                      <li key={f} className="flex items-center gap-2 text-sm text-foreground">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20 section-warm">
        <div className="container max-w-7xl mx-auto px-4">
          <motion.div {...fadeInUp} className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-serif text-foreground mb-4">Also Included</h2>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: FileText, title: "Board-Ready Reports", desc: "50+ page comprehensive ESG reports with evidence-backed data points and source citations." },
              { icon: BarChart3, title: "Real-Time Dashboards", desc: "Live monitoring of all sustainability KPIs with trend analysis and anomaly alerts." },
              { icon: Zap, title: "Instant Gap Analysis", desc: "Upload any ESG report and receive a complete framework alignment analysis in minutes." },
            ].map((item, i) => (
              <motion.div key={item.title} {...fadeInUp} transition={{ delay: i * 0.1 }} className="card-natural p-7 space-y-4 text-center">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground text-lg">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container max-w-3xl mx-auto px-4 text-center">
          <motion.div {...fadeInUp}>
            <h2 className="text-3xl md:text-4xl font-serif text-foreground mb-5">
              Ready to get started?
            </h2>
            <p className="text-muted-foreground mb-10 text-lg">
              Try our instant gap analysis — no signup required.
            </p>
            <Link to="/benchmarking" className="btn-primary group text-lg px-8 py-4">
              <Zap className="w-5 h-5" />
              Start Gap Analysis
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
