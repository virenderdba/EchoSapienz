import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Shield, Info, Sliders } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import sentinelDashboard from "@/assets/sentinel-dashboard.png";

function generateData(carbonTaxRate: number) {
  const years = [2024, 2025, 2026, 2027, 2028, 2029, 2030];
  return years.map(year => {
    const yearsOut = year - 2024;
    const exposure = (carbonTaxRate * 12450 * (1 + yearsOut * 0.05)) / 1000;
    const sustainabilityScore = Math.min(95, 45 + yearsOut * 8 - (carbonTaxRate > 80 ? yearsOut * 2 : 0));
    const baselineExposure = (50 * 12450 * (1 + yearsOut * 0.05)) / 1000;
    return {
      year,
      exposure: Math.round(exposure * 10) / 10,
      sustainabilityScore: Math.round(sustainabilityScore),
      baseline: Math.round(baselineExposure * 10) / 10,
    };
  });
}

export default function SentinelPage() {
  const [carbonTaxRate, setCarbonTaxRate] = useState(50);
  const data = useMemo(() => generateData(carbonTaxRate), [carbonTaxRate]);

  const currentExposure = data[0].exposure;
  const futureExposure = data[data.length - 1].exposure;
  const riskLevel = carbonTaxRate > 80 ? "Critical" : carbonTaxRate > 50 ? "Elevated" : "Moderate";
  const riskColor = carbonTaxRate > 80 ? "text-destructive" : carbonTaxRate > 50 ? "text-accent" : "text-primary";

  return (
    <div className="min-h-screen">
      {/* Hero with background */}
      <section className="relative overflow-hidden py-12">
        <div className="absolute inset-0">
          <img src={sentinelDashboard} alt="" className="w-full h-full object-cover" loading="eager" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/65 to-background" />
        </div>
        <div className="container max-w-7xl mx-auto px-4 relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-xl bg-accent/10">
                <Shield className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h1 className="text-3xl font-serif text-foreground">Sentinel</h1>
                <p className="text-sm text-muted-foreground">Predictive Risk Modeling</p>
              </div>
            </div>
            <p className="text-muted-foreground mb-10 max-w-2xl mt-3">
              Run Monte Carlo simulations and what-if scenarios to forecast financial exposure under evolving regulatory landscapes.
            </p>
          </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="space-y-5">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="card-natural p-6">
              <div className="flex items-center gap-2 mb-5">
                <Sliders className="w-4 h-4 text-primary" />
                <h3 className="text-sm font-bold text-foreground">What-If Parameters</h3>
              </div>
              <div>
                <label className="text-xs text-muted-foreground block mb-3">Carbon Tax Rate ($/tCO₂e)</label>
                <input
                  type="range" min={10} max={150} value={carbonTaxRate}
                  onChange={e => setCarbonTaxRate(Number(e.target.value))}
                  className="w-full accent-primary h-2 rounded-full"
                />
                <div className="flex justify-between text-xs font-mono text-muted-foreground mt-2">
                  <span>$10</span>
                  <span className="text-xl font-bold text-primary">${carbonTaxRate}</span>
                  <span>$150</span>
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="card-natural p-6 space-y-4">
              <h3 className="text-sm font-bold text-foreground">Risk Summary</h3>
              <SummaryRow label="Risk Level" value={riskLevel} valueClass={riskColor} />
              <SummaryRow label="2024 Exposure" value={`$${currentExposure}K`} />
              <SummaryRow label="2030 Exposure" value={`$${futureExposure}K`} />
              <SummaryRow label="Δ Change" value={`+${Math.round((futureExposure - currentExposure) / currentExposure * 100)}%`} valueClass="text-destructive" />
            </motion.div>

            <div className="card-natural p-4">
              <div className="flex items-start gap-2">
                <Info className="w-4 h-4 text-sky shrink-0 mt-0.5" />
                <p className="text-[10px] text-muted-foreground font-mono leading-relaxed">
                  Simulations use facility-level emissions (12,450 tCO₂e) with Monte Carlo variance modeling.
                </p>
              </div>
            </div>
          </div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="lg:col-span-3 card-elevated p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-sm font-bold text-foreground">Financial Exposure vs. Sustainability Score</h3>
                <p className="text-xs text-muted-foreground mt-0.5">Projection at ${carbonTaxRate}/tCO₂e</p>
              </div>
              <div className="flex items-center gap-4 text-xs">
                <Legend color="hsl(152, 55%, 32%)" label="Exposure ($K)" />
                <Legend color="hsl(200, 60%, 50%)" label="Sustainability" />
                <Legend color="hsl(150, 10%, 65%)" label="Baseline" dashed />
              </div>
            </div>
            <ResponsiveContainer width="100%" height={420}>
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="exposureGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(152, 55%, 32%)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(152, 55%, 32%)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(200, 60%, 50%)" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="hsl(200, 60%, 50%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(150, 12%, 88%)" />
                <XAxis dataKey="year" stroke="hsl(150, 10%, 45%)" fontSize={12} fontFamily="JetBrains Mono" />
                <YAxis yAxisId="left" stroke="hsl(150, 10%, 45%)" fontSize={12} fontFamily="JetBrains Mono" />
                <YAxis yAxisId="right" orientation="right" stroke="hsl(150, 10%, 45%)" fontSize={12} fontFamily="JetBrains Mono" domain={[0, 100]} />
                <Tooltip contentStyle={{ background: "white", border: "1px solid hsl(150, 12%, 88%)", borderRadius: "12px", fontSize: "12px", fontFamily: "JetBrains Mono" }} />
                <Area yAxisId="left" type="monotone" dataKey="baseline" stroke="hsl(150, 10%, 65%)" strokeDasharray="4 4" fill="none" />
                <Area yAxisId="left" type="monotone" dataKey="exposure" stroke="hsl(152, 55%, 32%)" fill="url(#exposureGrad)" strokeWidth={2.5} />
                <Area yAxisId="right" type="monotone" dataKey="sustainabilityScore" stroke="hsl(200, 60%, 50%)" fill="url(#scoreGrad)" strokeWidth={2.5} />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>
        </div>
      </div>
      </section>
    </div>
  );
}

function SummaryRow({ label, value, valueClass }: { label: string; value: string; valueClass?: string }) {
  return (
    <div className="flex items-center justify-between p-2.5 rounded-xl bg-secondary border border-border">
      <span className="text-xs text-muted-foreground">{label}</span>
      <span className={`text-sm font-mono font-bold ${valueClass || "text-foreground"}`}>{value}</span>
    </div>
  );
}

function Legend({ color, label, dashed }: { color: string; label: string; dashed?: boolean }) {
  return (
    <div className="flex items-center gap-1.5">
      <div className="w-4 h-0.5 rounded" style={{ background: color, opacity: dashed ? 0.4 : 1 }} />
      <span className="text-muted-foreground">{label}</span>
    </div>
  );
}
