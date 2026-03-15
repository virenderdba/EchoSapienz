import { useState } from "react";
import { motion } from "framer-motion";
import { TrendingDown, Globe, ArrowUpRight, ArrowDownRight } from "lucide-react";

export function DoubleMaterialityToggle() {
  const [mode, setMode] = useState<"financial" | "impact">("financial");

  return (
    <div className="glass-panel p-6">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-sm font-bold text-foreground">Double Materiality</h3>
          <p className="text-[11px] text-muted-foreground mt-0.5">Toggle perspective view</p>
        </div>
        <div className="flex items-center bg-secondary rounded-xl p-0.5 border border-border/50">
          <button
            onClick={() => setMode("financial")}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-300 flex items-center gap-1.5 ${
              mode === "financial" ? "bg-accent/15 text-accent shadow-sm" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <TrendingDown className="w-3 h-3" />
            Financial Risk
          </button>
          <button
            onClick={() => setMode("impact")}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-300 flex items-center gap-1.5 ${
              mode === "impact" ? "bg-primary/15 text-primary shadow-sm" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Globe className="w-3 h-3" />
            Impact View
          </button>
        </div>
      </div>

      <motion.div
        key={mode}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
      >
        <p className="text-xs text-muted-foreground mb-4 italic">
          {mode === "financial"
            ? "How the world affects your business"
            : "How your business affects the world"}
        </p>
        {mode === "financial" ? (
          <div className="space-y-2">
            <MetricRow label="Carbon Tax Exposure" value="$2.4M" change="+12%" negative />
            <MetricRow label="Supply Chain Risk" value="67/100" change="-5pts" negative />
            <MetricRow label="Compliance Gap" value="23%" change="+3%" negative />
            <MetricRow label="Stranded Asset Risk" value="$890K" change="+8%" negative />
          </div>
        ) : (
          <div className="space-y-2">
            <MetricRow label="Carbon Footprint (tCO₂e)" value="12,450" change="-8%" positive />
            <MetricRow label="Water Usage (ML)" value="3.2" change="-12%" positive />
            <MetricRow label="Biodiversity Score" value="B+" change="+1" positive />
            <MetricRow label="Community Investment" value="$1.2M" change="+15%" positive />
          </div>
        )}
      </motion.div>
    </div>
  );
}

function MetricRow({ label, value, change, positive, negative }: {
  label: string; value: string; change: string; positive?: boolean; negative?: boolean;
}) {
  return (
    <div className="flex items-center justify-between p-3 rounded-xl bg-secondary/30 border border-border/30 hover:border-border/60 transition-colors group">
      <span className="text-xs text-muted-foreground group-hover:text-foreground transition-colors">{label}</span>
      <div className="flex items-center gap-3">
        <span className="text-sm font-mono font-bold text-foreground">{value}</span>
        <span className={`flex items-center gap-0.5 text-[11px] font-mono font-semibold ${
          positive ? "text-success" : negative ? "text-destructive" : "text-muted-foreground"
        }`}>
          {positive ? <ArrowDownRight className="w-3 h-3" /> : <ArrowUpRight className="w-3 h-3" />}
          {change}
        </span>
      </div>
    </div>
  );
}
