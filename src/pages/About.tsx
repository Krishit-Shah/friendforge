import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

// --- Types & Data ---

const philosophyData = [
  {
    title: "Ownership Mindset",
    description: "We don't just execute tasks. We adopt your product's success as our own metric.",
  },
  {
    title: "Craftsmanship",
    description: "No templates. No shortcuts. Every pixel and line of code is intentional.",
  },
  {
    title: "Systems Thinking",
    description: "Building for today while architecting for tomorrow's scale.",
  },
  {
    title: "Radical Transparency",
    description: "Complex problems require simple, honest communication.",
  },
];

const values = [
  {
    title: "Precision",
    desc: "We obsess over every pixel and every line of code.",
    color: "bg-blue-500"
  },
  {
    title: "Empathy",
    desc: "Building for humans first, understanding their needs deeply.",
    color: "bg-orange-500"
  },
  {
    title: "Velocity",
    desc: "Moving fast with confidence and stable infrastructure.",
    color: "bg-green-500"
  },
  {
    title: "Integrity",
    desc: "Transparency and honesty in every partnership.",
    color: "bg-purple-500"
  }
];

// --- Editorial Craft Visual Component ---

const EditorialCardsVisual = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] });

  // Subtle staggered parallax for cards
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const y2 = useTransform(scrollYProgress, [0, 1], [40, -20]);
  const y3 = useTransform(scrollYProgress, [0, 1], [80, 0]);

  const cards = [
    {
      title: "Thoughtful Systems",
      desc: "Architecture that scales with your ambition, not just your user base.",
      accent: "bg-blue-500"
    },
    {
      title: "Clean Execution",
      desc: "Code that is readable, maintainable, and built for humans.",
      accent: "bg-accent"
    },
    {
      title: "Long-term Thinking",
      desc: "Decisions made for the next 5 years, not just the next sprint.",
      accent: "bg-green-500"
    }
  ];

  return (
    <div ref={containerRef} className="relative w-full h-full flex flex-col justify-center gap-6 md:pl-12 py-12 md:py-0">
      {cards.map((card, i) => (
        <motion.div
          key={i}
          style={{ y: i === 0 ? y1 : i === 1 ? y2 : y3 }}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 + (i * 0.15), ease: "easeOut" }}
          className="group relative bg-card dark:bg-[#0A0A0C] border border-black/5 dark:border-white/5 p-6 md:p-8 rounded-none hover:shadow-lg transition-shadow duration-500"
        >
          {/* Subtle Accent Line */}
          <div className={`absolute top-0 left-0 w-[2px] h-full ${card.accent} opacity-40 group-hover:opacity-100 group-hover:w-[4px] transition-all duration-300`} />

          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <h3 className="text-lg md:text-xl font-bold text-foreground dark:text-white group-hover:text-accent transition-colors duration-300">
                {card.title}
              </h3>
              <div className={`w-1.5 h-1.5 rounded-full ${card.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
            </div>
            <p className="text-sm text-muted-foreground dark:text-white/60 leading-relaxed max-w-sm">
              {card.desc}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

// --- Reused Components ---

const PhilosophyNode = ({ item, index }: { item: { title: string; description: string }; index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      className="relative pl-12 pb-16 last:pb-0"
    >
      <div className="absolute left-[11px] top-2 bottom-0 w-px bg-black/10 dark:bg-white/10 last:hidden" />
      <div className="absolute left-0 top-2 w-6 h-6 flex items-center justify-center">
        <div className="w-2 h-2 bg-accent rounded-full shadow-[0_0_10px_rgba(234,106,71,0.6)]" />
      </div>
      <h3 className="text-xl font-bold text-foreground dark:text-white mb-2">{item.title}</h3>
      <p className="text-muted-foreground dark:text-white/60 leading-relaxed max-w-md">{item.description}</p>
    </motion.div>
  );
};

const ValueItem = ({ value, index }: { value: { title: string; desc: string; color: string }; index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group relative flex-1 min-w-[200px] border-l border-black/10 dark:border-white/10 first:border-l-0 p-6 md:p-8 hover:bg-black/5 dark:hover:bg-white/5 transition-all duration-500 overflow-hidden min-h-[180px] md:min-h-[240px] flex flex-col justify-between"
    >
      <div className="relative z-10 flex justify-between items-start">
        <span className="text-xs font-mono text-muted-foreground/50 dark:text-white/30 group-hover:text-accent transition-colors duration-300">
          0{index + 1}
        </span>
        <div className={`w-2 h-2 rounded-full ${value.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
      </div>

      <div className="relative z-10 mt-auto">
        <h3 className="text-2xl md:text-3xl font-bold text-foreground dark:text-white mb-2 md:group-hover:-translate-y-1 transition-transform duration-300">
          {value.title}
        </h3>
        <div className="h-auto md:h-0 md:group-hover:h-auto overflow-hidden transition-all duration-500">
          <p className="text-sm text-muted-foreground dark:text-white/60 leading-relaxed opacity-100 md:opacity-0 md:group-hover:opacity-100 md:translate-y-2 md:group-hover:translate-y-0 transition-all duration-500 delay-75">
            {value.desc}
          </p>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-[2px] bg-accent translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500 ease-out" />
    </motion.div>
  );
};

// --- Main Page Component ---

const About = () => {
  const containerRef = useRef(null);

  // Text reveal animation variants - Fixed types
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const }
    }
  };

  return (
    <div ref={containerRef} className="bg-background dark:bg-[#030305] text-foreground selection:bg-accent/30 selection:text-white overflow-hidden min-h-screen">

      {/* Ambient Background - Keeping it very subtle for editorial feel */}
      <div className="fixed inset-0 pointer-events-none opacity-40">
        <div className="absolute top-[-20%] left-[-10%] w-[50vw] h-[50vw] bg-accent/2 rounded-full blur-[120px]" />
      </div>

      {/* SECTION 1: HERO - EDITORIAL LAYOUT */}
      <section className="relative min-h-[90vh] flex items-center pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">
        <div className="container-custom grid lg:grid-cols-12 gap-12 lg:gap-20 items-stretch">

          {/* LEFT COLUMN: Editorial Headline */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={containerVariants}
            >
              <motion.div variants={itemVariants} className="flex items-center gap-4 mb-8">
                <div className="h-px w-12 bg-accent" />
                <span className="text-accent font-mono text-xs tracking-[0.2em] uppercase">The Studio</span>
              </motion.div>

              <motion.h1 variants={itemVariants} className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-[0.95] tracking-tighter text-foreground dark:text-white mb-10">
                Craft <br />
                <span className="text-muted-foreground/30 dark:text-white/20">in Motion.</span>
              </motion.h1>

              <motion.div variants={itemVariants} className="max-w-md border-l border-black/10 dark:border-white/10 pl-6 space-y-4">
                <p className="text-lg md:text-xl font-medium text-foreground dark:text-white leading-relaxed">
                  A small team that builds like founders.
                </p>
                <p className="text-base text-muted-foreground dark:text-white/60 leading-relaxed">
                  We strip away the noise to focus on what matters: clean code, thoughtful systems, and products that last.
                </p>
              </motion.div>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: Craft Showcase (Cards) */}
          <div className="lg:col-span-6 relative mt-12 lg:mt-0 min-h-[400px]">
            <EditorialCardsVisual />
          </div>

        </div>
      </section>

      {/* SECTION 2: PHILOSOPHY */}
      <section className="py-16 md:py-24 relative z-10">
        <div className="container-custom grid lg:grid-cols-12 gap-12 lg:gap-20">
          <div className="lg:col-span-4 mb-8 lg:mb-0">
            <div className="lg:sticky lg:top-32 text-center lg:text-left">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground dark:text-white mb-4 md:mb-6">Our Philosophy</h2>
              <p className="text-muted-foreground dark:text-white/50 leading-relaxed max-w-sm mx-auto lg:mx-0">
                How we approach design, code, and partnerships. A system built on trust and ownership.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8 lg:pl-12">
            <div className="relative border-l border-black/10 dark:border-white/5 pl-6 md:pl-8 space-y-12 md:space-y-0">
              {philosophyData.map((item, i) => (
                <PhilosophyNode key={i} item={item} index={i} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: MISSION & VISION */}
      <section className="py-20 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-muted/20 dark:bg-white/[0.02]" />

        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="max-w-4xl mx-auto text-center px-4"
          >
            <span className="inline-block py-1 px-3 rounded-full bg-foreground/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-[10px] md:text-xs font-mono text-accent mb-6 md:mb-8">
              CORE PRINCIPLES
            </span>

            <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-foreground dark:text-white leading-tight mb-12 md:mb-16">
              "To make <span className="text-accent">high-quality</span> digital products accessible to ambitious startups."
            </h2>

            <div className="grid md:grid-cols-2 gap-8 md:gap-12 text-left border-t border-black/10 dark:border-white/10 pt-8 md:pt-12">
              <div>
                <h4 className="text-foreground dark:text-white font-bold mb-3 md:mb-4 flex items-center gap-2 text-lg">
                  <span className="w-2 h-2 bg-accent rounded-full" />
                  The Mission
                </h4>
                <p className="text-muted-foreground dark:text-white/60 leading-relaxed text-sm md:text-base">
                  We strip away agency bloat to focus purely on the product. No unnecessary layers, just builders building.
                </p>
              </div>
              <div>
                <h4 className="text-foreground dark:text-white font-bold mb-3 md:mb-4 flex items-center gap-2 text-lg">
                  <span className="w-2 h-2 bg-foreground/30 dark:bg-white/50 rounded-full" />
                  The Vision
                </h4>
                <p className="text-muted-foreground dark:text-white/60 leading-relaxed text-sm md:text-base">
                  To become the long-term technology partner for the next generation of category-defining startups.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 4: VALUES */}
      <section className="py-16 md:py-24 border-y border-black/10 dark:border-white/5 bg-background dark:bg-white/[0.01]">
        <div className="container-custom">
          <div className="mb-8 md:mb-12 text-center md:text-left">
            <h2 className="text-xl md:text-3xl font-black font-mono text-accent uppercase tracking-widest flex items-center gap-3 justify-center md:justify-start">
              <span className="w-2 md:w-3 h-2 md:h-3 bg-foreground/20 dark:bg-white/20 rounded-full" />
              Our DNA
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border rounded-2xl border-black/10 dark:border-white/10 bg-card dark:bg-[#050507] overflow-hidden">
            {values.map((val, i) => (
              <div key={i} className="border-b border-black/10 dark:border-white/10 last:border-b-0 sm:nth-last-child(-n+2):border-b-0 lg:border-b-0 lg:border-r lg:last:border-r-0 sm:odd:border-r sm:lg:odd:border-r-0">
                <ValueItem value={val} index={i} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: CTA */}
      <section className="py-20 md:py-32 flex items-center justify-center relative overflow-hidden">
        <div className="container-custom text-center px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl lg:text-6xl font-bold text-foreground dark:text-white mb-6 md:mb-8 tracking-tight"
          >
            Let's build something <br className="hidden md:block" />
            <span className="text-muted-foreground/50 dark:text-white/30 block md:inline mt-2 md:mt-0">worth caring about.</span>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Link
              to="/contact"
              className="group relative inline-flex items-center gap-3 px-6 py-3 md:px-8 md:py-4 bg-foreground dark:bg-white text-background dark:text-black font-bold text-sm md:text-base rounded-full hover:bg-accent hover:text-white transition-all duration-300 shadow-[0_0_20px_rgba(0,0,0,0.1)] dark:shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_25px_rgba(234,106,71,0.4)]"
            >
              <span>Start a conversation</span>
              <ArrowUpRight className="w-4 h-4 md:w-5 md:h-5 group-hover:rotate-45 transition-transform duration-300" />
            </Link>
          </motion.div>
        </div>

        {/* Subtle Footer Glow */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[300px] md:w-[600px] h-[200px] md:h-[300px] bg-accent/5 blur-[60px] md:blur-[100px] pointer-events-none" />
      </section>

    </div>
  );
};

export default About;
