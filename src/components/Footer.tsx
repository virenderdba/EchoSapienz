import { Link } from "react-router-dom";
import { Mail, MapPin, Phone } from "lucide-react";
import logoImg from "@/assets/ecosapienz-logo.png";

export function Footer() {
  return (
    <footer className="bg-foreground text-primary-foreground">
      <div className="container max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <div className="inline-flex flex-col rounded-lg bg-card px-3 py-2">
              <img src={logoImg} alt="EcoSapienz logo" className="h-9 w-auto object-contain" />
              <span className="-mt-0.5 text-[10px] font-semibold tracking-wide text-primary">
                Empowering Sustainable Growth
              </span>
            </div>
            <p className="text-sm text-primary-foreground/60 leading-relaxed">
              Empowering businesses to elevate their sustainability performance through tailored ESG strategies and AI-driven insights.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-sm mb-4 uppercase tracking-wider text-primary-foreground/80">Quick Links</h4>
            <ul className="space-y-2.5">
              {[
                { label: "Home", path: "/" },
                { label: "Solutions", path: "/solutions" },
                { label: "Benchmarking", path: "/benchmarking" },
                { label: "Blog", path: "/blog" },
                { label: "Contact", path: "/contact" },
              ].map(link => (
                <li key={link.path}>
                  <Link to={link.path} className="text-sm text-primary-foreground/50 hover:text-primary-foreground transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Platform */}
          <div>
            <h4 className="font-semibold text-sm mb-4 uppercase tracking-wider text-primary-foreground/80">Platform</h4>
            <ul className="space-y-2.5">
              {[
                { label: "Sentinel Risk", path: "/sentinel" },
                { label: "Reports", path: "/reports" },
                { label: "Gap Analysis", path: "/benchmarking" },
              ].map(link => (
                <li key={link.path}>
                  <Link to={link.path} className="text-sm text-primary-foreground/50 hover:text-primary-foreground transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-sm mb-4 uppercase tracking-wider text-primary-foreground/80">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-primary-foreground/50">
                <Mail className="w-4 h-4" />
                info@ecosapienz.com
              </li>
              <li className="flex items-center gap-2 text-sm text-primary-foreground/50">
                <Phone className="w-4 h-4" />
                +91 96501 27774
              </li>
              <li className="flex items-start gap-2 text-sm text-primary-foreground/50">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                Gurugram, Haryana, India
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-primary-foreground/40">© {new Date().getFullYear()} EcoSapienz. All rights reserved.</p>
          <div className="flex gap-6">
            <span className="text-xs text-primary-foreground/40 hover:text-primary-foreground/60 cursor-pointer transition-colors">Privacy Policy</span>
            <span className="text-xs text-primary-foreground/40 hover:text-primary-foreground/60 cursor-pointer transition-colors">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
