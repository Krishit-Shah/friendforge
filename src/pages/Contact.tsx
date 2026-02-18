import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Send } from "lucide-react";
import SectionWrapper from "@/components/SectionWrapper";
import SectionHeader from "@/components/SectionHeader";

const CONTACT_EMAIL = "friendforge.in@gmail.com";
const LOCATION = "Ahmedabad";

const budgetOptions = [
  { value: "5k-15k", label: "₹5,000 – ₹15,000", sub: "Small website / landing page" },
  { value: "15k-30k", label: "₹15,000 – ₹30,000", sub: "Business website / redesign" },
  { value: "30k-60k", label: "₹30,000 – ₹60,000", sub: "Web app / dashboard / custom features" },
  { value: "60k-plus", label: "₹60,000+", sub: "Complex or long-term project" },
  { value: "custom", label: "Not sure yet / Custom", sub: null },
];

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    projectType: "",
    budget: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMessage("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus("error");
        setErrorMessage(data.error || "Something went wrong. Please try again.");
        return;
      }
      setStatus("success");
      setForm({ name: "", email: "", projectType: "", budget: "", message: "" });
    } catch {
      setStatus("error");
      setErrorMessage("Network error. Please check your connection or email us directly.");
    }
  };

  return (
    <div className="pt-20">
      <SectionWrapper>
        <SectionHeader
          badge="Contact Us"
          title={<>Let's build something <span className="gradient-text">amazing</span></>}
          description="Get a free consultation. No strings attached — just a friendly conversation about your project."
        />

        <div className="grid lg:grid-cols-5 gap-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="glass-card p-6 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-accent" />
              </div>
              <div>
                <p className="font-semibold text-sm">Email Us</p>
                <a href={`mailto:${CONTACT_EMAIL}`} className="text-sm text-muted-foreground hover:text-accent transition-colors">
                  {CONTACT_EMAIL}
                </a>
              </div>
            </div>
            <div className="glass-card p-6 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-accent" />
              </div>
              <div>
                <p className="font-semibold text-sm">Location</p>
                <p className="text-sm text-muted-foreground">{LOCATION}</p>
              </div>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="lg:col-span-3 glass-card p-8"
          >
            <div className="grid sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="text-sm font-medium mb-1.5 block">Name</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 transition-shadow"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">Email</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 transition-shadow"
                  placeholder="you@example.com"
                />
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="text-sm font-medium mb-1.5 block">Project Type</label>
                <select
                  value={form.projectType}
                  onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 transition-shadow"
                >
                  <option value="">Select project type</option>
                  <option value="web">Web Development</option>
                  <option value="ai/ml">AI/ML Development</option>
                  <option value="chatbots">AI Chatbots</option>
                  <option value="design">UI/UX Design</option>
                  <option value="backend">API & Backend Systems</option>
                  <option value="full">Web + Design</option>
                  <option value="mobile">Mobile App Development</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block"> Project Budget</label>
                <select
                  value={form.budget}
                  onChange={(e) => setForm({ ...form, budget: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 transition-shadow"
                >
                  <option value="">Select budget range</option>
                  {budgetOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.sub ? `${opt.label} (${opt.sub})` : opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="mb-6">
              <label className="text-sm font-medium mb-1.5 block">Message</label>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 transition-shadow resize-none"
                placeholder="Tell us about your project..."
              />
            </div>
            {status === "success" && (
              <p className="mb-4 text-sm font-medium text-green-600 dark:text-green-400">
                Thanks! We'll get back to you within 24 hours.
              </p>
            )}
            {status === "error" && (
              <p className="mb-4 text-sm font-medium text-destructive">
                {errorMessage}
              </p>
            )}
            <button
              type="submit"
              disabled={status === "sending"}
              className="btn-gradient w-full inline-flex items-center justify-center gap-2 text-sm disabled:opacity-70 disabled:pointer-events-none"
            >
              {status === "sending" ? "Sending…" : "Send Message"}
              {status !== "sending" && <Send className="w-4 h-4" />}
            </button>
          </motion.form>
        </div>
      </SectionWrapper>
    </div>
  );
};

export default Contact;
