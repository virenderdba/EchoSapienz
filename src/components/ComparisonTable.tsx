import { motion } from "framer-motion";
import { CheckCircle2, XCircle, MinusCircle, Zap, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

type Status = "yes" | "no" | "partial";

interface ComparisonRow {
  feature: string;
  ecosapienz: Status;
  software: Status;
  consultancy: Status;
}

const comparisonData: ComparisonRow[] = [
  { feature: "Autonomous AI Agents (24/7)", ecosapienz: "yes", software: "no", consultancy: "no" },
  { feature: "Real-time Data Ingestion", ecosapienz: "yes", software: "yes", consultancy: "no" },
  { feature: "Multi-Framework Compliance (CSRD, GRI, BRSR, ISSB)", ecosapienz: "yes", software: "partial", consultancy: "yes" },
  { feature: "Predictive Risk Modeling (Monte Carlo)", ecosapienz: "yes", software: "no", consultancy: "partial" },
  { feature: "AI-Powered Gap Analysis", ecosapienz: "yes", software: "partial", consultancy: "no" },
  { feature: "Supply Chain Intelligence", ecosapienz: "yes", software: "partial", consultancy: "partial" },
  { feature: "Board-Ready Reports in Minutes", ecosapienz: "yes", software: "partial", consultancy: "no" },
  { feature: "Strategic Decarbonization Pathways", ecosapienz: "yes", software: "no", consultancy: "yes" },
  { feature: "MSME-Friendly Pricing", ecosapienz: "yes", software: "partial", consultancy: "no" },
  { feature: "No Human Bottleneck", ecosapienz: "yes", software: "partial", consultancy: "no" },
];

const StatusIcon = ({ status }: { status: Status }) => {
  switch (status) {
    case "yes":
      return <CheckCircle2 className="w-5 h-5 text-accent" />;
    case "no":
      return <XCircle className="w-5 h-5 text-destructive/40" />;
    case "partial":
      return <MinusCircle className="w-5 h-5 text-muted-foreground/50" />;
  }
};

export default function ComparisonTable() {
  return (
    <section className="py-20">
      <div className="container max-w-7xl mx-auto px-4">
        <motion.div {...fadeInUp} className="text-center mb-14">
          <span className="badge-tag mb-4 inline-flex">
            <Zap className="w-3 h-3" />
            Why Agentic?
          </span>
          <h2 className="text-3xl md:text-4xl font-serif text-foreground mb-4">
            The Next Generation of Sustainability Intelligence
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Traditional software automates reports. Consultancies offer strategy.
            EcoSapienz delivers both — autonomously, 24/7, at a fraction of the cost.
          </p>
        </motion.div>

        {/* Desktop Table */}
        <motion.div {...fadeInUp} transition={{ delay: 0.1 }} className="hidden md:block">
          <div className="card-elevated overflow-hidden">
            {/* Header */}
            <div className="grid grid-cols-[1fr_140px_140px_140px] border-b border-border">
              <div className="p-5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Capability
              </div>
              <div className="p-5 text-center bg-primary/5 border-x border-border">
                <div className="text-xs font-bold text-primary uppercase tracking-wider">EcoSapienz</div>
                <div className="text-[10px] font-mono text-primary/70 mt-0.5">Agentic AI</div>
              </div>
              <div className="p-5 text-center">
                <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Software</div>
                <div className="text-[10px] font-mono text-muted-foreground/70 mt-0.5">Watershed, Persefoni</div>
              </div>
              <div className="p-5 text-center">
                <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Consultancy</div>
                <div className="text-[10px] font-mono text-muted-foreground/70 mt-0.5">ERM, Guidehouse</div>
              </div>
            </div>

            {/* Rows */}
            {comparisonData.map((row, i) => (
              <motion.div
                key={row.feature}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.03 }}
                className="grid grid-cols-[1fr_140px_140px_140px] border-b border-border last:border-0 hover:bg-secondary/30 transition-colors"
              >
                <div className="p-4 text-sm text-foreground font-medium flex items-center">
                  {row.feature}
                </div>
                <div className="p-4 flex items-center justify-center bg-primary/[0.02] border-x border-border">
                  <StatusIcon status={row.ecosapienz} />
                </div>
                <div className="p-4 flex items-center justify-center">
                  <StatusIcon status={row.software} />
                </div>
                <div className="p-4 flex items-center justify-center">
                  <StatusIcon status={row.consultancy} />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Mobile Cards */}
        <div className="md:hidden space-y-3">
          {comparisonData.map((row, i) => (
            <motion.div
              key={row.feature}
              {...fadeInUp}
              transition={{ delay: i * 0.05 }}
              className="card-natural p-4"
            >
              <p className="text-sm font-medium text-foreground mb-3">{row.feature}</p>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: "EcoSapienz", status: row.ecosapienz, highlight: true },
                  { label: "Software", status: row.software, highlight: false },
                  { label: "Consultancy", status: row.consultancy, highlight: false },
                ].map((col) => (
                  <div
                    key={col.label}
                    className={`flex flex-col items-center gap-1.5 p-2 rounded-xl ${
                      col.highlight ? "bg-primary/5" : "bg-secondary/50"
                    }`}
                  >
                    <StatusIcon status={col.status} />
                    <span className="text-[10px] font-mono text-muted-foreground">{col.label}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Legend + CTA */}
        <motion.div {...fadeInUp} transition={{ delay: 0.2 }} className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-6 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-accent" /> Full support</span>
            <span className="flex items-center gap-1.5"><MinusCircle className="w-3.5 h-3.5 text-muted-foreground/50" /> Partial</span>
            <span className="flex items-center gap-1.5"><XCircle className="w-3.5 h-3.5 text-destructive/40" /> Not available</span>
          </div>
          <Link to="/benchmarking" className="btn-primary group text-sm">
            <Zap className="w-4 h-4" />
            See It In Action
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
