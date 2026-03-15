import { motion } from "framer-motion";
import { Search, ClipboardCheck, Brain, Shield, Handshake, Target } from "lucide-react";

const agents = [
  {
    name: "The Scavenger",
    icon: Search,
    gradient: "from-primary to-info-blue",
    description: "Autonomous data hunter. Extracts, OCRs, and structures sustainability data from any document format.",
    skills: ["OCR Processing", "Invoice Parsing", "Data Structuring", "Multi-format Support"],
    currentTask: "Processing 456 utility bills from 12 facilities",
    status: "active" as const,
    completedTasks: 1247,
  },
  {
    name: "The Auditor",
    icon: ClipboardCheck,
    gradient: "from-success to-primary",
    description: "Compliance verification engine. Cross-references every data point against CSRD, GRI, ISSB frameworks.",
    skills: ["CSRD Compliance", "GRI Standards", "ISSB Alignment", "Anomaly Detection"],
    currentTask: "Cross-referencing Scope 2 data with CSRD Article 29",
    status: "active" as const,
    completedTasks: 892,
  },
  {
    name: "The Strategist",
    icon: Brain,
    gradient: "from-cyber-violet to-primary",
    description: "Decarbonization architect. Generates actionable pathways backed by evidence and ROI projections.",
    skills: ["Pathway Modeling", "ROI Analysis", "Peer Benchmarking", "Target Setting"],
    currentTask: "Modeling 3 decarbonization scenarios for 2030 targets",
    status: "active" as const,
    completedTasks: 634,
  },
  {
    name: "The Sentinel",
    icon: Shield,
    gradient: "from-accent to-warm-amber",
    description: "Predictive risk oracle. Runs Monte Carlo simulations to forecast regulatory and financial exposure.",
    skills: ["Monte Carlo Sims", "Carbon Tax Modeling", "Risk Quantification", "Scenario Analysis"],
    currentTask: "Updating EU CBAM exposure model with latest rates",
    status: "idle" as const,
    completedTasks: 423,
  },
  {
    name: "The Negotiator",
    icon: Handshake,
    gradient: "from-info-blue to-cyber-violet",
    description: "Supply chain optimizer. Analyzes vendor sustainability data and identifies leverage points.",
    skills: ["Vendor Scoring", "Supply Chain Mapping", "Negotiation Briefs", "Scope 3 Tracking"],
    currentTask: "Awaiting supply chain data upload",
    status: "idle" as const,
    completedTasks: 289,
  },
  {
    name: "The Benchmarker",
    icon: Target,
    gradient: "from-destructive to-accent",
    description: "Competitive intelligence engine. Compares your sustainability posture against peers and generates gap analyses.",
    skills: ["Peer Comparison", "Gap Analysis", "Industry Rankings", "Report Parsing"],
    currentTask: "Indexing 23 competitor ESG reports",
    status: "active" as const,
    completedTasks: 567,
  },
];

export function AgentGallery() {
  return (
    <section className="py-24 relative">
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="container max-w-7xl mx-auto px-4 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs font-mono text-primary mb-4">
            AI AGENT FLEET
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Six Agents. One Mission.
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Purpose-built autonomous agents working in concert for complete sustainability intelligence.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {agents.map((agent, i) => (
            <motion.div
              key={agent.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="glass-panel-hover p-6 group"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-xl bg-gradient-to-br ${agent.gradient} bg-opacity-20`}
                    style={{ background: `linear-gradient(135deg, hsl(var(--secondary)), hsl(var(--secondary)))` }}>
                    <agent.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground text-sm">{agent.name}</h3>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <div className={`w-1.5 h-1.5 rounded-full ${agent.status === "active" ? "bg-success" : "bg-muted-foreground/50"} ${agent.status === "active" ? "animate-pulse-glow" : ""}`}
                        style={agent.status === "active" ? { boxShadow: "0 0 6px hsl(152 69% 45% / 0.6)" } : undefined}
                      />
                      <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                        {agent.status}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-mono font-bold text-foreground">{agent.completedTasks}</p>
                  <p className="text-[9px] font-mono text-muted-foreground uppercase">tasks done</p>
                </div>
              </div>

              <p className="text-xs text-muted-foreground mb-4 leading-relaxed">{agent.description}</p>

              <div className="flex flex-wrap gap-1.5 mb-4">
                {agent.skills.map(skill => (
                  <span key={skill} className="text-[10px] font-mono px-2.5 py-1 rounded-lg bg-secondary/80 text-secondary-foreground border border-border/50">
                    {skill}
                  </span>
                ))}
              </div>

              <div className="p-3 rounded-xl bg-secondary/30 border border-border/50 group-hover:border-primary/20 transition-colors">
                <p className="text-[10px] font-mono text-muted-foreground leading-relaxed">
                  <span className="text-primary font-semibold">→</span> {agent.currentTask}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
