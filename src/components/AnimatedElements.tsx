import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";

interface AnimatedCounterProps {
  end: number;
  duration?: number;
  suffix?: string;
  prefix?: string;
}

export function AnimatedCounter({ end, duration = 2, suffix = "", prefix = "" }: AnimatedCounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;
    const startTime = Date.now();
    const endTime = startTime + duration * 1000;
    
    const tick = () => {
      const now = Date.now();
      const progress = Math.min((now - startTime) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      setCount(Math.round(eased * end));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [hasStarted, end, duration]);

  return (
    <span ref={ref} className="metric-highlight">
      {prefix}{count.toLocaleString()}{suffix}
    </span>
  );
}

export function FloatingOrbs() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="gradient-orb w-[500px] h-[500px] -top-48 -right-48 opacity-20"
        style={{ background: "radial-gradient(circle, hsl(217 91% 60% / 0.3), transparent)" }} />
      <div className="gradient-orb w-[400px] h-[400px] -bottom-32 -left-32 opacity-15 animate-float"
        style={{ background: "radial-gradient(circle, hsl(265 70% 60% / 0.25), transparent)" }} />
      <div className="gradient-orb w-[300px] h-[300px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-10"
        style={{ background: "radial-gradient(circle, hsl(38 92% 55% / 0.2), transparent)" }} />
    </div>
  );
}

export function StatsBar() {
  const stats = [
    { label: "Data Points Processed", value: 2400000, suffix: "+", prefix: "" },
    { label: "Reports Generated", value: 12500, suffix: "+", prefix: "" },
    { label: "Compliance Score", value: 99, suffix: "%", prefix: "" },
    { label: "Avg. Audit Time", value: 4, suffix: " min", prefix: "" },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
          className="stat-card"
        >
          <AnimatedCounter end={stat.value} suffix={stat.suffix} prefix={stat.prefix} />
          <p className="text-xs text-muted-foreground mt-2 font-medium">{stat.label}</p>
        </motion.div>
      ))}
    </div>
  );
}
