import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Activity, Circle } from "lucide-react";

const agentLogs = [
  { agent: "Scavenger", icon: "🔍", message: "Analyzing 456 utility bills...", status: "running" },
  { agent: "Risk Agent", icon: "⚡", message: "Running Monte Carlo simulations...", status: "running" },
  { agent: "Auditor", icon: "📋", message: "Cross-referencing CSRD standards...", status: "complete" },
  { agent: "Strategist", icon: "🧠", message: "Generating decarbonization pathway...", status: "running" },
  { agent: "Scavenger", icon: "🔍", message: "OCR processing invoice batch #47...", status: "running" },
  { agent: "Sentinel", icon: "🛡️", message: "Updating carbon tax exposure model...", status: "complete" },
  { agent: "Risk Agent", icon: "⚡", message: "Probability distribution converging...", status: "running" },
  { agent: "Auditor", icon: "📋", message: "Flagged 3 data anomalies in Scope 2...", status: "warning" },
  { agent: "Strategist", icon: "🧠", message: "Benchmarking against sector peers...", status: "running" },
  { agent: "Scavenger", icon: "🔍", message: "Extracting emissions factors from EPA DB...", status: "complete" },
  { agent: "Sentinel", icon: "🛡️", message: "Regulatory change detected: EU CBAM...", status: "warning" },
  { agent: "Risk Agent", icon: "⚡", message: "VaR calculation: 95th percentile...", status: "running" },
];

export function SystemHealthIndicator() {
  const [isOnline] = useState(true);

  return (
    <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-secondary/60 border border-border">
      <div className={`w-2 h-2 rounded-full ${isOnline ? "bg-success animate-pulse-glow" : "bg-destructive"}`}
        style={isOnline ? { boxShadow: "0 0 8px hsl(152 69% 45% / 0.8)" } : undefined}
      />
      <span className="text-xs font-mono text-muted-foreground">
        {isOnline ? "All Systems Operational" : "Degraded"}
      </span>
    </div>
  );
}

export function AgentActivityFeed() {
  const [logs, setLogs] = useState(agentLogs.slice(0, 4));
  const [currentIndex, setCurrentIndex] = useState(4);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex(prev => {
        const next = (prev + 1) % agentLogs.length;
        setLogs(current => [agentLogs[next], ...current.slice(0, 6)]);
        return next;
      });
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  const statusColor = (status: string) => {
    switch (status) {
      case "running": return "text-primary";
      case "complete": return "text-success";
      case "warning": return "text-accent";
      default: return "text-muted-foreground";
    }
  };

  const statusDot = (status: string) => {
    switch (status) {
      case "running": return "bg-primary";
      case "complete": return "bg-success";
      case "warning": return "bg-accent";
      default: return "bg-muted-foreground";
    }
  };

  return (
    <div className="glass-panel p-5 h-full overflow-hidden">
      <div className="flex items-center gap-2 mb-5">
        <div className="p-1.5 rounded-lg bg-primary/10">
          <Activity className="w-4 h-4 text-primary" />
        </div>
        <h3 className="text-sm font-semibold text-foreground">Live Agent Activity</h3>
        <div className="ml-auto flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-success animate-pulse-glow" />
          <span className="text-[10px] font-mono text-success">LIVE</span>
        </div>
      </div>
      <div className="space-y-1.5 overflow-hidden">
        <AnimatePresence mode="popLayout">
          {logs.map((log, i) => (
            <motion.div
              key={`${log.message}-${i}-${Date.now()}`}
              initial={{ opacity: 0, x: 30, height: 0 }}
              animate={{ opacity: i === 0 ? 1 : 1 - i * 0.1, x: 0, height: "auto" }}
              exit={{ opacity: 0, x: -20, height: 0 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="flex items-start gap-2.5 p-2.5 rounded-xl bg-secondary/40 text-xs border border-transparent hover:border-border transition-colors"
            >
              <span className="text-sm mt-0.5">{log.icon}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5 mb-0.5">
                  <span className="font-mono font-semibold text-foreground text-[11px]">{log.agent}</span>
                  <div className={`w-1.5 h-1.5 rounded-full ${statusDot(log.status)} ${log.status === "running" ? "animate-pulse-glow" : ""}`} />
                </div>
                <span className="text-muted-foreground text-[11px] leading-relaxed">{log.message}</span>
              </div>
              <span className={`font-mono text-[9px] uppercase tracking-wider ${statusColor(log.status)} mt-1`}>
                {log.status}
              </span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
