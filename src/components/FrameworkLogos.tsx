import { motion } from "framer-motion";
import { Shield } from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

const frameworks = [
  { name: "CSRD", fullName: "Corporate Sustainability Reporting Directive" },
  { name: "GRI", fullName: "Global Reporting Initiative" },
  { name: "ISSB", fullName: "International Sustainability Standards Board" },
  { name: "BRSR", fullName: "Business Responsibility & Sustainability Reporting" },
  { name: "SASB", fullName: "Sustainability Accounting Standards Board" },
  { name: "TCFD", fullName: "Task Force on Climate-related Financial Disclosures" },
  { name: "SBTi", fullName: "Science Based Targets initiative" },
];

export default function FrameworkLogos() {
  return (
    <section className="py-12 border-b border-border">
      <div className="container max-w-7xl mx-auto px-4">
        <motion.div {...fadeInUp} className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Shield className="w-4 h-4 text-primary" />
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Our Agents Are Trained On
            </span>
          </div>
        </motion.div>

        <motion.div
          {...fadeInUp}
          transition={{ delay: 0.1 }}
          className="flex flex-wrap items-center justify-center gap-3"
        >
          {frameworks.map((fw, i) => (
            <motion.div
              key={fw.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="group relative"
            >
              <div className="px-5 py-2.5 rounded-xl bg-card border border-border text-sm font-bold font-mono text-foreground hover:border-primary/30 hover:bg-primary/[0.03] transition-all cursor-default">
                {fw.name}
              </div>
              {/* Tooltip */}
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 rounded-lg bg-foreground text-background text-[10px] font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                {fw.fullName}
                <div className="absolute top-full left-1/2 -translate-x-1/2 w-2 h-2 bg-foreground rotate-45 -mt-1" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
