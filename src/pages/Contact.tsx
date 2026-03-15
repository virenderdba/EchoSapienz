import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send, CheckCircle2, Leaf } from "lucide-react";
import heroDashboard from "@/assets/hero-dashboard.png";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

interface FormData {
  name: string;
  email: string;
  company: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

function validate(data: FormData): FormErrors {
  const errors: FormErrors = {};
  if (!data.name.trim()) errors.name = "Name is required";
  else if (data.name.trim().length > 100) errors.name = "Name must be under 100 characters";
  if (!data.email.trim()) errors.email = "Email is required";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) errors.email = "Enter a valid email";
  if (!data.message.trim()) errors.message = "Message is required";
  else if (data.message.trim().length > 1000) errors.message = "Message must be under 1000 characters";
  return errors;
}

export default function ContactPage() {
  const [form, setForm] = useState<FormData>({ name: "", email: "", company: "", message: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setSending(true);
    // Simulate submission
    setTimeout(() => {
      setSending(false);
      setSubmitted(true);
    }, 1500);
  };

  const handleChange = (field: keyof FormData, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="py-20 section-green relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroDashboard} alt="" className="w-full h-full object-cover" loading="eager" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/65 to-background" />
        </div>
        <div className="container max-w-7xl mx-auto px-4 text-center relative">
          <motion.div {...fadeInUp}>
            <span className="badge-tag mb-6 inline-flex"><Mail className="w-3 h-3" /> Contact Us</span>
            <h1 className="text-4xl md:text-5xl font-serif text-foreground mb-5">
              Let's Talk Sustainability
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Have a question about our platform, pricing, or how AI can help your sustainability journey? We'd love to hear from you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Form + Info */}
      <section className="py-20">
        <div className="container max-w-5xl mx-auto px-4">
          <div className="grid md:grid-cols-5 gap-10">
            {/* Contact Info */}
            <motion.div {...fadeInUp} className="md:col-span-2 space-y-8">
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-4">Get in Touch</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Whether you're exploring ESG compliance for the first time or looking to upgrade your sustainability strategy, our team is here to help.
                </p>
              </div>

              <div className="space-y-5">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">Email</p>
                    <a href="mailto:info@ecosapienz.com" className="text-sm text-muted-foreground hover:text-primary transition-colors">info@ecosapienz.com</a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">Phone</p>
                    <a href="tel:+919650127774" className="text-sm text-muted-foreground hover:text-primary transition-colors">+91 96501 27774</a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">Location</p>
                    <p className="text-sm text-muted-foreground">Gurugram, Haryana, India</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Leaf className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">Response Time</p>
                    <p className="text-sm text-muted-foreground">Within 24 hours</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Form */}
            <motion.div {...fadeInUp} transition={{ delay: 0.15 }} className="md:col-span-3">
              {submitted ? (
                <div className="card-elevated p-12 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">Message Sent!</h3>
                  <p className="text-sm text-muted-foreground max-w-sm mx-auto">
                    Thank you for reaching out. We'll get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: "", email: "", company: "", message: "" }); }}
                    className="btn-secondary mt-4 inline-flex"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="card-elevated p-8 space-y-5">
                  <div>
                    <label className="text-sm font-medium text-foreground block mb-1.5">Name *</label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={e => handleChange("name", e.target.value)}
                      maxLength={100}
                      placeholder="Your full name"
                      className={`w-full px-4 py-3 rounded-xl border bg-background text-sm focus:outline-none transition-colors ${
                        errors.name ? "border-destructive focus:border-destructive" : "border-border focus:border-primary"
                      }`}
                    />
                    {errors.name && <p className="text-xs text-destructive mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <label className="text-sm font-medium text-foreground block mb-1.5">Email *</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={e => handleChange("email", e.target.value)}
                      maxLength={255}
                      placeholder="you@company.com"
                      className={`w-full px-4 py-3 rounded-xl border bg-background text-sm focus:outline-none transition-colors ${
                        errors.email ? "border-destructive focus:border-destructive" : "border-border focus:border-primary"
                      }`}
                    />
                    {errors.email && <p className="text-xs text-destructive mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <label className="text-sm font-medium text-foreground block mb-1.5">Company</label>
                    <input
                      type="text"
                      value={form.company}
                      onChange={e => handleChange("company", e.target.value)}
                      maxLength={100}
                      placeholder="Your company name (optional)"
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium text-foreground block mb-1.5">Message *</label>
                    <textarea
                      value={form.message}
                      onChange={e => handleChange("message", e.target.value)}
                      maxLength={1000}
                      rows={5}
                      placeholder="How can we help you?"
                      className={`w-full px-4 py-3 rounded-xl border bg-background text-sm focus:outline-none transition-colors resize-none ${
                        errors.message ? "border-destructive focus:border-destructive" : "border-border focus:border-primary"
                      }`}
                    />
                    <div className="flex justify-between mt-1">
                      {errors.message && <p className="text-xs text-destructive">{errors.message}</p>}
                      <p className="text-xs text-muted-foreground ml-auto">{form.message.length}/1000</p>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={sending}
                    className="btn-primary w-full justify-center disabled:opacity-60"
                  >
                    {sending ? (
                      <>Sending...</>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
