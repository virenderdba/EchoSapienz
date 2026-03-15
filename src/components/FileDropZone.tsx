import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { Upload, Loader2, CheckCircle2, Sparkles } from "lucide-react";

type DropState = "idle" | "hover" | "processing" | "complete";

export function FileDropZone() {
  const [state, setState] = useState<DropState>("idle");

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setState("hover");
  }, []);

  const handleDragLeave = useCallback(() => {
    setState("idle");
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    simulateProcess();
  }, []);

  const handleClick = useCallback(() => {
    simulateProcess();
  }, []);

  const simulateProcess = () => {
    setState("processing");
    setTimeout(() => setState("complete"), 3500);
    setTimeout(() => setState("idle"), 7000);
  };

  return (
    <motion.div
      onClick={handleClick}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`
        relative cursor-pointer rounded-2xl border-2 border-dashed p-10 text-center transition-all duration-500
        ${state === "hover" ? "neon-border bg-primary/5 scale-[1.01]" : "border-border/60 hover:border-primary/30 hover:bg-secondary/20"}
        ${state === "processing" ? "neon-border" : ""}
        ${state === "complete" ? "border-success/40" : ""}
      `}
      whileHover={{ scale: state === "idle" ? 1.005 : 1 }}
      whileTap={{ scale: 0.995 }}
    >
      {state === "processing" && (
        <div className="absolute inset-0 overflow-hidden rounded-2xl">
          <div className="scanline absolute inset-0" />
          <div className="absolute bottom-0 left-0 h-1 bg-primary/80 rounded-full animate-pulse-bar" style={{ width: "100%" }} />
        </div>
      )}

      <div className="relative z-10">
        {state === "idle" || state === "hover" ? (
          <>
            <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center transition-all duration-300 ${
              state === "hover" ? "bg-primary/15" : "bg-secondary"
            }`}>
              <Upload className={`w-7 h-7 transition-colors ${state === "hover" ? "text-primary" : "text-muted-foreground"}`} />
            </div>
            <p className="text-base font-semibold text-foreground mb-1">
              Drop files to start a Pre-Audit
            </p>
            <p className="text-sm text-muted-foreground">
              PDFs, CSVs — utility bills, invoices, emissions reports
            </p>
          </>
        ) : state === "processing" ? (
          <>
            <Loader2 className="w-12 h-12 mx-auto mb-4 text-primary animate-spin" />
            <p className="text-base font-semibold text-foreground mb-1">Agents Processing...</p>
            <p className="text-sm text-muted-foreground mb-4">Chain of thought analysis in progress</p>
            <div className="space-y-2 max-w-xs mx-auto">
              <ThoughtStep text="Scavenger: Extracting structured data..." done delay={0} />
              <ThoughtStep text="Auditor: Mapping to emissions categories..." done={false} delay={1.2} />
              <ThoughtStep text="Strategist: Generating preliminary insights..." done={false} delay={2.4} />
            </div>
          </>
        ) : (
          <>
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-success/10 flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8 text-success" />
            </div>
            <p className="text-base font-semibold text-foreground mb-1">Pre-Audit Complete</p>
            <p className="text-sm text-muted-foreground">
              <Sparkles className="w-3.5 h-3.5 inline mr-1 text-accent" />
              Found 12 data points across 3 emission scopes
            </p>
          </>
        )}
      </div>
    </motion.div>
  );
}

function ThoughtStep({ text, done, delay }: { text: string; done: boolean; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.3 }}
      className="flex items-center gap-2 text-xs font-mono text-left"
    >
      {done ? (
        <CheckCircle2 className="w-3.5 h-3.5 text-success shrink-0" />
      ) : (
        <div className="w-3.5 h-3.5 rounded-full border-2 border-primary/50 shrink-0 animate-pulse-glow" />
      )}
      <span className={done ? "text-muted-foreground" : "text-foreground"}>{text}</span>
    </motion.div>
  );
}
