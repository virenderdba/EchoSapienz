import { useState } from "react";
import { motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import logoImg from "@/assets/ecosapienz-logo.png";

const navItems = [
  { label: "Home", path: "/" },
  { label: "Solutions", path: "/solutions" },
  { label: "Sentinel", path: "/sentinel" },
  { label: "Reports", path: "/reports" },
  { label: "Benchmarking", path: "/benchmarking" },
  { label: "Blog", path: "/blog" },
  { label: "Contact", path: "/contact" },
];

export function AppHeader() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card/80 backdrop-blur-xl">
      <div className="container max-w-7xl mx-auto flex items-center justify-between h-16 px-4">
        <Link to="/" className="flex items-center group">
          <div className="flex flex-col leading-none">
            <img src={logoImg} alt="EcoSapienz logo" className="h-9 w-auto object-contain" />
            <span className="text-[9px] md:text-[10px] font-semibold tracking-wide text-primary -mt-0.5">
              Empowering Sustainable Growth
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {navItems.map(item => (
            <Link
              key={item.path}
              to={item.path}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                location.pathname === item.path
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Link to="/benchmarking" className="px-5 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-all">
            Get Started
          </Link>
        </div>

        <button className="md:hidden text-foreground p-2" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="md:hidden border-t border-border bg-card px-4 py-3 space-y-1"
        >
          {navItems.map(item => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium ${
                location.pathname === item.path
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-2">
            <Link to="/benchmarking" className="block text-center px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold">
              Get Started
            </Link>
          </div>
        </motion.div>
      )}
    </header>
  );
}
