import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Shield, FileText, Receipt } from "lucide-react";

const sections = [
  { id: "privacy", label: "Privacy Policy", icon: Shield },
  { id: "terms", label: "Terms & Conditions", icon: FileText },
  { id: "refund", label: "Refund Policy", icon: Receipt },
];

const Legal = () => {
  const [activeId, setActiveId] = useState("privacy");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-20% 0px -70% 0px", threshold: 0 }
    );

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="pt-24 md:pt-32 min-h-screen">
      <div className="container-custom py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl font-extrabold mb-2">Legal</h1>
          <p className="text-muted-foreground">
            Privacy Policy, Terms & Conditions, and Refund Policy in one place.
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12">
          <nav className="lg:w-56 shrink-0">
            <div className="sticky top-24 flex lg:flex-col gap-1 overflow-x-auto pb-4 lg:pb-0 scrollbar-hide">
              {sections.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => scrollTo(id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-left text-sm font-medium whitespace-nowrap transition-colors ${activeId === id
                      ? "bg-accent text-accent-foreground"
                      : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                    }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  {label}
                </button>
              ))}
            </div>
          </nav>

          <article className="flex-1 min-w-0 max-w-3xl space-y-16">
            {/* Privacy Policy */}
            <section id="privacy" className="scroll-mt-28">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Shield className="w-6 h-6 text-accent" />
                Privacy Policy
              </h2>
              <div className="prose prose-neutral dark:prose-invert max-w-none text-muted-foreground space-y-4">
                <p className="leading-relaxed">
                  <strong className="text-foreground">Data collection.</strong> FriendForge collects
                  information you provide when you contact us (name, email, project details, and
                  messages). We use this only to respond to inquiries, deliver services, and improve
                  our offerings. We do not sell your data to third parties.
                </p>
                <p className="leading-relaxed">
                  <strong className="text-foreground">Cookies.</strong> Our website may use cookies
                  and similar technologies for analytics and to improve your experience. You can
                  control cookie preferences in your browser settings.
                </p>
                <p className="leading-relaxed">
                  <strong className="text-foreground">Your rights.</strong> You may request access
                  to, correction of, or deletion of your personal data. Contact us at{" "}
                  <a href="mailto:friendforge.in@gmail.com" className="text-accent hover:underline">
                    friendforge.in@gmail.com
                  </a>{" "}
                  to exercise these rights.
                </p>
                <p className="leading-relaxed">
                  <strong className="text-foreground">Contact.</strong> For privacy-related
                  questions, reach us at friendforge.in@gmail.com.
                </p>
              </div>
            </section>

            {/* Terms & Conditions */}
            <section id="terms" className="scroll-mt-28">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <FileText className="w-6 h-6 text-accent" />
                Terms & Conditions
              </h2>
              <div className="prose prose-neutral dark:prose-invert max-w-none text-muted-foreground space-y-4">
                <p className="leading-relaxed">
                  <strong className="text-foreground">Service usage.</strong> By using FriendForge
                  services, you agree to these terms. Our services are provided for lawful business
                  purposes. You are responsible for the content and materials you provide to us.
                </p>
                <p className="leading-relaxed">
                  <strong className="text-foreground">Intellectual property.</strong> Upon full
                  payment, agreed deliverables and custom work created for your project are
                  transferred to you as per the project agreement. FriendForge retains the right to
                  use anonymized portfolio pieces and case studies unless otherwise agreed.
                </p>
                <p className="leading-relaxed">
                  <strong className="text-foreground">Payment terms.</strong> Payment terms are
                  defined in each project agreement (e.g., milestone-based or upon completion).
                  Invoices are due within the stated period unless otherwise agreed in writing.
                </p>
                <p className="leading-relaxed">
                  <strong className="text-foreground">Liability limitation.</strong> FriendForge
                  provides services &quot;as is.&quot; Our liability is limited to the amount paid
                  for the specific project. We are not liable for indirect, incidental, or
                  consequential damages.
                </p>
                <p className="leading-relaxed">
                  <strong className="text-foreground">Governing law.</strong> These terms are
                  governed by the laws of the jurisdiction in which FriendForge operates. Disputes
                  shall be resolved in the applicable courts.
                </p>
              </div>
            </section>

            {/* Refund Policy */}
            <section id="refund" className="scroll-mt-28">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Receipt className="w-6 h-6 text-accent" />
                Refund Policy
              </h2>
              <div className="prose prose-neutral dark:prose-invert max-w-none text-muted-foreground space-y-4">
                <p className="leading-relaxed">
                  <strong className="text-foreground">Eligibility.</strong> Refund requests are
                  considered on a case-by-case basis. If we have not met the agreed scope or
                  deliverables as stated in the project agreement, you may be eligible for a
                  partial or full refund.
                </p>
                <p className="leading-relaxed">
                  <strong className="text-foreground">Non-refundable cases.</strong> Once work has
                  been delivered and accepted, or after significant development or design work has
                  been completed per the agreement, refunds may not be granted. Change of mind or
                  change of scope after approval is not grounds for a refund.
                </p>
                <p className="leading-relaxed">
                  <strong className="text-foreground">Refund timeline.</strong> If a refund is
                  approved, we will process it within 14 business days to the original payment
                  method.
                </p>
                <p className="leading-relaxed">
                  <strong className="text-foreground">Contact for disputes.</strong> For refund
                  requests or disputes, contact us at friendforge.in@gmail.com with your project
                  name and reason. We aim to resolve all issues fairly and promptly.
                </p>
              </div>
            </section>
          </article>
        </div>
      </div>
    </div>
  );
};

export default Legal;
