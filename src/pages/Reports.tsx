import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileSearch, X, ExternalLink, ChevronRight, CheckCircle2, AlertTriangle, Info } from "lucide-react";
import heroDashboard from "@/assets/hero-dashboard.png";

const mockReportData = [
  {
    category: "Scope 1 — Direct Emissions",
    items: [
      { label: "Natural Gas Combustion", value: "3,240 tCO₂e", status: "verified", source: { type: "invoice", ref: "INV-2024-0456", text: "Consolidated gas utility invoice from National Grid, Jan–Dec 2024. Total consumption: 58,200 therms across 4 facilities." } },
      { label: "Fleet Vehicles", value: "1,890 tCO₂e", status: "verified", source: { type: "calculation", ref: "EPA-EF-2024", text: "Calculated using EPA emission factors for diesel (10.21 kg CO₂/gallon) and gasoline (8.89 kg CO₂/gallon). Fleet log data cross-referenced." } },
      { label: "Refrigerant Leakage", value: "420 tCO₂e", status: "flagged", source: { type: "estimate", ref: "ASHRAE-34", text: "⚠ Estimated based on equipment age. Recommend conducting refrigerant leak audit per ASHRAE Standard 34 for verified figures." } },
    ],
  },
  {
    category: "Scope 2 — Purchased Energy",
    items: [
      { label: "Electricity (Market-based)", value: "5,670 tCO₂e", status: "verified", source: { type: "invoice", ref: "ELEC-Q1-Q4-2024", text: "Aggregated from 12 monthly utility statements. Grid emission factor: 0.42 kg CO₂/kWh (EPA eGRID 2024, RFCW subregion)." } },
      { label: "District Heating", value: "1,230 tCO₂e", status: "verified", source: { type: "invoice", ref: "HEAT-2024-ANNUAL", text: "Annual district heating statement from Veolia. 3,400 MWh consumed. Emission factor provided by supplier." } },
    ],
  },
  {
    category: "Scope 3 — Value Chain",
    items: [
      { label: "Business Travel", value: "890 tCO₂e", status: "verified", source: { type: "calculation", ref: "DEFRA-2024", text: "Calculated from SAP Concur travel data using DEFRA emission factors. 234 flights, 12,000 km rail, 45,000 km car rental." } },
      { label: "Purchased Goods", value: "8,450 tCO₂e", status: "estimated", source: { type: "estimate", ref: "EEIO-MODEL", text: "Spend-based estimate using EPA EEIO model. Covers $42M in procurement. Recommend supplier-specific data collection." } },
      { label: "Employee Commuting", value: "560 tCO₂e", status: "estimated", source: { type: "survey", ref: "SURVEY-2024-Q3", text: "Based on employee commuting survey (68% response rate). Average commute: 28 km/day. Modal split: 60% car, 25% transit, 15% bike/walk." } },
    ],
  },
];

export default function ReportsPage() {
  const [selectedSource, setSelectedSource] = useState<typeof mockReportData[0]["items"][0] | null>(null);

  const statusIcon = (status: string) => {
    switch (status) {
      case "verified": return <CheckCircle2 className="w-3.5 h-3.5 text-primary" />;
      case "flagged": return <AlertTriangle className="w-3.5 h-3.5 text-accent" />;
      case "estimated": return <Info className="w-3.5 h-3.5 text-sky" />;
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
              <FileSearch className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-serif text-foreground">Evidence-Backed Reports</h1>
              <p className="text-sm text-muted-foreground">Click any metric for source evidence</p>
            </div>
          </div>
          <p className="text-muted-foreground mb-10 max-w-2xl mt-3">
            Every data point is auditable. Click any metric to reveal source evidence — invoices, calculations, and regulatory references.
          </p>
        </motion.div>
        </div>
      </section>

      <div className="container max-w-7xl mx-auto px-4 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-5">
            {mockReportData.map((section, si) => (
              <motion.div
                key={section.category}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: si * 0.1 }}
                className="card-natural p-6"
              >
                <h3 className="text-sm font-bold text-foreground mb-4">{section.category}</h3>
                <div className="space-y-2">
                  {section.items.map((item) => (
                    <button
                      key={item.label}
                      onClick={() => setSelectedSource(item)}
                      className={`w-full flex items-center justify-between p-3.5 rounded-xl transition-all duration-300 text-left cursor-pointer group
                        ${selectedSource?.label === item.label
                          ? "bg-primary/10 border border-primary/30"
                          : "bg-secondary hover:bg-secondary/80 border border-transparent hover:border-border"}
                      `}
                    >
                      <div className="flex items-center gap-2.5">
                        {statusIcon(item.status)}
                        <span className="text-sm text-foreground">{item.label}</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <span className="text-sm font-mono font-bold text-foreground">{item.value}</span>
                        <ChevronRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="lg:col-span-1">
            <AnimatePresence mode="wait">
              {selectedSource ? (
                <motion.div
                  key={selectedSource.label}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="card-elevated p-6 sticky top-24"
                >
                  <div className="flex items-center justify-between mb-5">
                    <h3 className="text-sm font-bold text-foreground">Source Evidence</h3>
                    <button onClick={() => setSelectedSource(null)} className="p-1 rounded-lg hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="space-y-5">
                    <div>
                      <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">Metric</span>
                      <p className="text-sm font-bold text-foreground mt-1">{selectedSource.label}</p>
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">Value</span>
                      <p className="text-2xl font-mono font-bold text-primary mt-1">{selectedSource.value}</p>
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">Status</span>
                      <div className="flex items-center gap-2 mt-1">
                        {statusIcon(selectedSource.status)}
                        <span className="text-sm capitalize text-foreground font-medium">{selectedSource.status}</span>
                      </div>
                    </div>
                    <div className="border-t border-border pt-4">
                      <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">Reference</span>
                      <div className="flex items-center gap-2 mt-1.5">
                        <code className="text-xs font-mono text-primary bg-primary/10 px-2.5 py-1 rounded-lg">{selectedSource.source.ref}</code>
                        <span className="text-[10px] text-muted-foreground capitalize">{selectedSource.source.type}</span>
                      </div>
                    </div>
                    <div className="border-t border-border pt-4">
                      <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">Evidence Detail</span>
                      <p className="text-xs text-muted-foreground mt-2 leading-relaxed">{selectedSource.source.text}</p>
                    </div>
                    <button className="w-full flex items-center justify-center gap-2 p-3 rounded-xl bg-secondary border border-border text-sm font-medium text-secondary-foreground hover:bg-secondary/80 hover:border-primary/30 transition-all">
                      <ExternalLink className="w-3.5 h-3.5" />
                      View Original Document
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="card-natural p-10 text-center sticky top-24">
                  <FileSearch className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-20" />
                  <p className="text-sm text-muted-foreground">Click any data point to view<br />its source evidence</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
