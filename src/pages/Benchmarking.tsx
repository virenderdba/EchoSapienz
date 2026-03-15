import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { Layers, Upload, ArrowRight, CheckCircle2, XCircle, Loader2, Sparkles } from "lucide-react";
import heroDashboard from "@/assets/hero-dashboard.png";

const mockGapAnalysis = {
  companyName: "Your Company",
  competitorName: "Titan Industries",
  overallScore: { yours: 62, competitor: 78 },
  categories: [
    {
      name: "GHG Emissions Reporting",
      yours: 75, competitor: 90,
      gaps: [
        { item: "Scope 3 Category 15 (Investments)", yours: false, competitor: true, priority: "high" },
        { item: "Location vs Market-based Scope 2", yours: true, competitor: true, priority: "met" },
        { item: "Biogenic CO₂ disclosure", yours: false, competitor: true, priority: "medium" },
      ],
    },
    {
      name: "CSRD Double Materiality",
      yours: 55, competitor: 82,
      gaps: [
        { item: "Financial materiality assessment", yours: false, competitor: true, priority: "high" },
        { item: "Impact materiality assessment", yours: true, competitor: true, priority: "met" },
        { item: "Stakeholder engagement process", yours: false, competitor: true, priority: "high" },
        { item: "Dynamic materiality updates", yours: false, competitor: false, priority: "opportunity" },
      ],
    },
    {
      name: "Science-Based Targets",
      yours: 60, competitor: 70,
      gaps: [
        { item: "SBTi validated near-term target", yours: true, competitor: true, priority: "met" },
        { item: "Net-zero commitment by 2050", yours: false, competitor: true, priority: "medium" },
        { item: "Sector-specific pathway alignment", yours: false, competitor: false, priority: "opportunity" },
      ],
    },
    {
      name: "Governance & Oversight",
      yours: 58, competitor: 65,
      gaps: [
        { item: "Board sustainability committee", yours: true, competitor: true, priority: "met" },
        { item: "Exec compensation linked to ESG", yours: false, competitor: true, priority: "high" },
        { item: "Third-party assurance (limited)", yours: true, competitor: true, priority: "met" },
        { item: "Third-party assurance (reasonable)", yours: false, competitor: false, priority: "opportunity" },
      ],
    },
  ],
};

export default function BenchmarkingPage() {
  const [state, setState] = useState<"upload" | "processing" | "results">("upload");

  const handleUpload = useCallback(() => {
    setState("processing");
    setTimeout(() => setState("results"), 4000);
  }, []);

  const priorityBadge = (priority: string) => {
    switch (priority) {
      case "high": return <span className="text-[10px] font-mono px-2 py-0.5 rounded-lg bg-destructive/10 text-destructive border border-destructive/20">HIGH GAP</span>;
      case "medium": return <span className="text-[10px] font-mono px-2 py-0.5 rounded-lg bg-accent/10 text-accent border border-accent/20">MEDIUM</span>;
      case "met": return <span className="text-[10px] font-mono px-2 py-0.5 rounded-lg bg-primary/10 text-primary border border-primary/20">MET</span>;
      case "opportunity": return <span className="text-[10px] font-mono px-2 py-0.5 rounded-lg bg-sky/10 text-sky border border-sky/20">OPPORTUNITY</span>;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen">
      <section className="relative overflow-hidden py-12">
        <div className="absolute inset-0">
          <img src={heroDashboard} alt="" className="w-full h-full object-cover" loading="eager" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/65 to-background" />
        </div>
        <div className="container max-w-7xl mx-auto px-4 relative">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-xl bg-primary/10">
              <Layers className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-serif text-foreground">Competitor Benchmarking</h1>
              <p className="text-sm text-muted-foreground">AI-powered gap analysis</p>
            </div>
          </div>
          <p className="text-muted-foreground mb-10 max-w-2xl mt-3">
            Upload a competitor's ESG report and get an instant gap analysis across all major sustainability frameworks.
          </p>
        </motion.div>
      </div>
      </section>

      <div className="container max-w-7xl mx-auto px-4 pb-12">

        {state === "upload" && (
          <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="max-w-xl mx-auto">
            <div onClick={handleUpload} className="card-natural-hover p-14 text-center cursor-pointer">
              <div className="w-20 h-20 mx-auto mb-5 rounded-2xl bg-secondary flex items-center justify-center">
                <Upload className="w-9 h-9 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">Upload Competitor Report</h3>
              <p className="text-sm text-muted-foreground mb-8">PDF, CSV, or paste a URL to their public ESG report</p>
              <div className="btn-primary group inline-flex">
                <Sparkles className="w-4 h-4" />
                Start Gap Analysis
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </motion.div>
        )}

        {state === "processing" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-xl mx-auto">
            <div className="card-elevated p-14 text-center relative overflow-hidden">
              <Loader2 className="w-14 h-14 text-primary mx-auto mb-5 animate-spin relative z-10" />
              <h3 className="text-xl font-bold text-foreground mb-5 relative z-10">Agents Analyzing Report...</h3>
              <div className="space-y-3 text-left max-w-sm mx-auto relative z-10">
                <AgentStep text="Scavenger: Extracting data points..." done delay={0} />
                <AgentStep text="Benchmarker: Cross-referencing frameworks..." done={false} delay={1} />
                <AgentStep text="Auditor: Validating compliance claims..." done={false} delay={2} />
                <AgentStep text="Strategist: Generating gap analysis..." done={false} delay={3} />
              </div>
            </div>
          </motion.div>
        )}

        {state === "results" && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <div className="card-natural p-6 text-center">
                <p className="text-xs text-muted-foreground mb-2 font-medium">Your Score</p>
                <p className="text-5xl font-mono font-extrabold text-accent">{mockGapAnalysis.overallScore.yours}</p>
                <p className="text-xs text-muted-foreground mt-1">/ 100</p>
              </div>
              <div className="card-natural p-6 flex items-center justify-center">
                <div className="text-center">
                  <span className="text-lg font-mono text-muted-foreground">vs</span>
                  <div className="w-12 h-px bg-border mx-auto mt-2" />
                </div>
              </div>
              <div className="card-natural p-6 text-center">
                <p className="text-xs text-muted-foreground mb-2 font-medium">{mockGapAnalysis.competitorName}</p>
                <p className="text-5xl font-mono font-extrabold text-primary">{mockGapAnalysis.overallScore.competitor}</p>
                <p className="text-xs text-muted-foreground mt-1">/ 100</p>
              </div>
            </div>

            <div className="space-y-5">
              {mockGapAnalysis.categories.map((cat, ci) => (
                <motion.div key={cat.name} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: ci * 0.1 }} className="card-natural p-6">
                  <div className="flex items-center justify-between mb-5">
                    <h3 className="text-sm font-bold text-foreground">{cat.name}</h3>
                    <div className="flex items-center gap-4 text-xs font-mono">
                      <span className="text-accent font-bold">You: {cat.yours}%</span>
                      <span className="text-primary font-bold">Them: {cat.competitor}%</span>
                    </div>
                  </div>
                  <div className="flex gap-2 mb-5">
                    <div className="flex-1">
                      <div className="h-2.5 rounded-full bg-secondary overflow-hidden">
                        <motion.div className="h-full rounded-full bg-accent" initial={{ width: 0 }} animate={{ width: `${cat.yours}%` }} transition={{ duration: 1, delay: ci * 0.1 }} />
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="h-2.5 rounded-full bg-secondary overflow-hidden">
                        <motion.div className="h-full rounded-full bg-primary" initial={{ width: 0 }} animate={{ width: `${cat.competitor}%` }} transition={{ duration: 1, delay: ci * 0.1 + 0.1 }} />
                      </div>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    {cat.gaps.map(gap => (
                      <div key={gap.item} className="flex items-center justify-between p-3 rounded-xl bg-secondary border border-border text-xs hover:border-primary/30 transition-colors">
                        <span className="text-muted-foreground flex-1">{gap.item}</span>
                        <div className="flex items-center gap-3">
                          <div className="flex items-center gap-1.5">
                            <span className="text-[10px] text-muted-foreground">You</span>
                            {gap.yours ? <CheckCircle2 className="w-4 h-4 text-primary" /> : <XCircle className="w-4 h-4 text-destructive/50" />}
                          </div>
                          <div className="flex items-center gap-1.5">
                            <span className="text-[10px] text-muted-foreground">Them</span>
                            {gap.competitor ? <CheckCircle2 className="w-4 h-4 text-primary" /> : <XCircle className="w-4 h-4 text-destructive/50" />}
                          </div>
                          {priorityBadge(gap.priority)}
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-10 text-center">
              <button onClick={() => setState("upload")} className="btn-secondary">
                Analyze Another Competitor
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

function AgentStep({ text, done, delay }: { text: string; done: boolean; delay: number }) {
  return (
    <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay, duration: 0.3 }} className="flex items-center gap-2.5 text-xs font-mono">
      {done ? (
        <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
      ) : (
        <div className="w-4 h-4 rounded-full border-2 border-primary/50 shrink-0 animate-pulse" />
      )}
      <span className={done ? "text-muted-foreground" : "text-foreground"}>{text}</span>
    </motion.div>
  );
}
