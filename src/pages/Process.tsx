import { motion } from "framer-motion";
import SectionWrapper from "@/components/SectionWrapper";
import SectionHeader from "@/components/SectionHeader";
import { processSteps } from "@/data/process";

const Process = () => {
  return (
    <div className="pt-24 md:pt-32">
      <SectionWrapper>
        <SectionHeader
          badge="Our Process"
          title={<>How we bring ideas <span className="gradient-text">to life</span></>}
          description="A proven 6-step workflow: Discovery, Planning, Design, Development, Testing, and Launch & Support."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {processSteps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-8 relative"
            >
              <span className="absolute top-4 right-4 text-5xl font-extrabold text-accent/10">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                <step.icon className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-bold text-lg mb-2">{step.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>
    </div>
  );
};

export default Process;
