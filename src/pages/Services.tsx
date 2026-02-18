import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Sparkles, Brain } from "lucide-react";
import SectionWrapper from "@/components/SectionWrapper";
import { serviceCategories } from "@/data/services";
import { Code, Palette, Server } from "lucide-react";

const categoryIcons = { development: Code, design: Palette, backend: Server, aiml: Brain } as const;

const Services = () => {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="pt-24 pb-16 sm:pt-28 sm:pb-20">
        <div className="container-custom text-center max-w-3xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs font-semibold tracking-widest uppercase text-accent mb-4"
          >
            Our Services
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-balance"
          >
            Everything you need to{" "}
            <span className="gradient-text">go digital</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-6 text-lg text-muted-foreground leading-relaxed"
          >
            We offer comprehensive digital solutions tailored to your business needs and budget.
          </motion.p>
        </div>
      </section>

      {/* Services list */}
      <section className="pb-20 sm:pb-28">
        <div className="container-custom">
          <div className="space-y-6 sm:space-y-8">
            {serviceCategories.map((cat, i) => {
              const Icon = categoryIcons[cat.id as keyof typeof categoryIcons] ?? Code;
              const isDesign = "designFocus" in cat && cat.designFocus;
              const isEven = i % 2 === 0;

              return (
                <motion.article
                  key={cat.id}
                  id={cat.id}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: 0.05 }}
                  className={`relative overflow-hidden rounded-2xl sm:rounded-3xl border border-border/50 bg-card shadow-sm transition-shadow duration-300 hover:shadow-lg ${isEven ? "sm:bg-card" : "sm:bg-muted/30"
                    }`}
                >
                  <div className="absolute left-0 top-0 bottom-0 w-1 sm:w-1.5 bg-accent opacity-80 rounded-r-full" />

                  <div className="p-6 sm:p-8 lg:p-10 pl-8 sm:pl-10 lg:pl-12">
                    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8 lg:gap-12">
                      {/* Left: Icon, title, description, deliverables */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start gap-4 sm:gap-5">
                          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-accent/10 flex items-center justify-center shrink-0">
                            <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-accent" />
                          </div>
                          <div>
                            <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
                              {cat.title}
                            </h2>
                            <p className="mt-2 text-muted-foreground leading-relaxed">
                              {cat.description}
                            </p>
                          </div>
                        </div>

                        <div className="mt-6 sm:mt-8">
                          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                            What we deliver
                          </p>
                          <ul className="space-y-2.5">
                            {cat.items.map((item) => (
                              <li key={item} className="flex items-center gap-2.5">
                                <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                                <span className="text-sm text-foreground">{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Right: Design Focus or Tools + CTA */}
                      <div className="lg:w-[340px] xl:w-[380px] shrink-0 flex flex-col gap-6">
                        {isDesign ? (
                          <div className="rounded-xl bg-background/80 border border-border/60 p-5 sm:p-6">
                            <p className="text-xs font-semibold uppercase tracking-wider text-foreground mb-3 flex items-center gap-2">
                              <Sparkles className="w-3.5 h-3.5 text-accent" />
                              Design Focus
                            </p>
                            <ul className="space-y-2.5">
                              {cat.designFocus.map((item) => (
                                <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                                  <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>
                        ) : cat.tools ? (
                          <div className="rounded-xl bg-background/80 border border-border/60 p-5 sm:p-6">
                            <p className="text-xs font-semibold uppercase tracking-wider text-foreground mb-3">
                              Tools & Technologies
                            </p>
                            <div className="flex flex-wrap gap-2">
                              {cat.tools.map((tool) => (
                                <span
                                  key={tool}
                                  className="px-2.5 py-1 rounded-md bg-muted/80 text-xs font-medium text-muted-foreground border border-border/50"
                                >
                                  {tool}
                                </span>
                              ))}
                            </div>
                          </div>
                        ) : null}

                        <Link
                          to="/contact"
                          className="btn-gradient inline-flex items-center justify-center gap-2 w-full sm:w-auto sm:min-w-[180px] text-sm py-3 rounded-xl"
                        >
                          Request Quote
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 sm:py-20 border-t border-border/50">
        <div className="container-custom text-center">
          <p className="text-muted-foreground mb-6">
            Not sure which service fits? We'll help you choose.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 rounded-lg"
          >
            Get a free consultation
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Services;
