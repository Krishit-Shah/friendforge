import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Code, Palette, Server, Brain, ArrowRight, CheckCircle2 } from "lucide-react";
import SectionWrapper from "@/components/SectionWrapper";
import SectionHeader from "@/components/SectionHeader";
import TechStack from "@/components/TechStack";

const reasons = [
    "Young, passionate team that truly cares",
    "Startup speed with agency quality",
    "Transparent pricing, no hidden fees",
    "Dedicated project ownership",
    "Post-launch support & maintenance",
    "100% custom — no templates",
];

const homeServices = [
    { id: "development", icon: Code, title: "Web Development", description: "Custom websites and web apps built with modern frameworks for speed and scale." },
    { id: "design", icon: Palette, title: "UI/UX Design", description: "User-centered designs that are beautiful, intuitive, and conversion-focused." },
    { id: "backend", icon: Server, title: "API & Backend Systems", description: "Robust, secure, and scalable backend systems that power modern applications and ensure long-term performance." },
    { id: "aiml", icon: Brain, title: "AI & Machine Learning Solutions", description: "Intelligent systems using AI and machine learning to automate processes, extract insights, and build smarter digital products." },
];

function Home() {
    return (
        <div className="overflow-hidden">
            {/* Hero */}
            <section className="relative min-h-[90vh] flex items-center pt-24 pb-16 md:pt-32 md:pb-20 overflow-hidden">
                <div className="absolute inset-0 -z-10 overflow-hidden">
                    <div className="absolute top-1/4 right-0 w-1/2 h-1/2 opacity-20 blur-3xl rounded-full bg-accent" />
                    <div className="absolute bottom-0 left-0 w-1/3 h-1/3 opacity-10 blur-3xl rounded-full bg-accent" />
                </div>

                <div className="container-custom grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                        className="text-center lg:text-left"
                    >
                        {/* <span className="inline-block text-xs font-semibold tracking-widest uppercase text-accent mb-6">
              FriendForge
            </span> */}
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-[1.1] text-balance">
                            We build digital products that{" "}
                            <span className="gradient-text">grow your business.</span>
                        </h1>
                        <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-lg mx-auto lg:mx-0 leading-relaxed">
                            A small team building thoughtful digital products.
                        </p>
                        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                            <Link to="/contact" className="btn-gradient inline-flex items-center justify-center gap-2">
                                Get Free Consultation <ArrowRight className="w-4 h-4" />
                            </Link>
                            <Link to="/services" className="btn-outline-hero inline-flex items-center justify-center gap-2">
                                Start Your Project
                            </Link>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="relative mt-8 lg:mt-0 w-full max-w-md mx-auto lg:max-w-none"
                    >
                        <div
                            className="w-full aspect-square sm:aspect-[4/3] rounded-3xl bg-gradient-to-br from-accent/10 via-accent/5 to-background border border-border/50 flex items-center justify-center p-6 sm:p-0"
                            style={{ boxShadow: "var(--shadow-xl)" }}
                        >
                            <div className="grid grid-cols-2 gap-4 w-full sm:w-auto sm:p-8">
                                {["Idea", "Design", "Build", "Launch"].map((label) => (
                                    <div
                                        key={label}
                                        className="rounded-2xl bg-card border border-border/50 p-4 sm:p-6 text-center shadow-sm hover:scale-105 transition-transform duration-300 flex items-center justify-center aspect-[4/3] sm:aspect-auto"
                                    >
                                        <span className="text-lg sm:text-2xl font-bold text-accent">{label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Services */}
            <SectionWrapper className="bg-card">
                <SectionHeader
                    badge="What We Do"
                    title="Services that drive growth"
                    description="We offer end-to-end digital solutions to help startups and businesses thrive online."
                />
                <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
                    {homeServices.map((service, i) => (
                        <motion.div
                            key={service.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="group p-8 rounded-2xl border border-border/50 bg-background hover:border-accent/30 card-hover cursor-pointer"
                        >
                            <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors group-hover:scale-105 transition-transform duration-300">
                                <service.icon className="w-6 h-6 text-accent" />
                            </div>
                            <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                            <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                            <Link
                                to={`/services#${service.id}`}
                                className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent hover:gap-2 transition-all"
                            >
                                Learn More <ArrowRight className="w-4 h-4" />
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </SectionWrapper>

            {/* Why FriendForge / What We Focus On — Premium 2-column */}
            <section className="py-16 sm:py-20 lg:py-24 bg-[#0a0a0f]">
                <div className="container-custom">
                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-80px" }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                        className="grid lg:grid-cols-2 gap-x-14 lg:gap-x-20 gap-y-12 items-start"
                    >
                        {/* LEFT COLUMN — Content */}
                        <div className="min-w-0">
                            <p className="text-xs font-semibold tracking-widest uppercase text-accent mb-4">
                                Why FriendForge
                            </p>
                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-5">
                                A team that feels like your own
                            </h2>
                            <p className="text-base text-white/70 leading-relaxed mb-8 max-w-lg">
                                We're not just vendors — we're partners. Built by friends who believe startups deserve thoughtful digital products.
                            </p>
                            <ul className="space-y-4">
                                {reasons.map((reason) => (
                                    <li key={reason} className="flex items-start gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 shrink-0" />
                                        <span className="text-sm text-white/80 leading-relaxed">{reason}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* RIGHT COLUMN — Focus cards 2×2 (aligned with left baseline) */}
                        <div className="min-w-0 flex flex-col items-stretch w-full">
                            <p className="text-xs font-semibold tracking-widest uppercase text-accent mb-4">
                                What we focus on
                            </p>
                            {/* Responsive Grid: 1 col on mobile, 2 cols on tablet+ */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8 w-full">
                                {[
                                    "Quality-first development",
                                    "Clean & scalable code",
                                    "Modern UI/UX",
                                    "Clear communication",
                                ].map((focus, i) => (
                                    <motion.div
                                        key={focus}
                                        initial={{ opacity: 0, y: 12 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.15 + i * 0.06 }}
                                        whileHover={{ y: -4 }}
                                        // Flexible min-height to accommodate mobile text wrapping
                                        className="group rounded-xl bg-white/[0.06] border border-white/[0.08] border-t-accent/30 p-6 min-h-[100px] sm:min-h-[120px] flex flex-col items-start justify-start text-left hover:border-accent/50 hover:shadow-lg hover:shadow-black/20 transition-all duration-300"
                                    >
                                        <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center mb-3 group-hover:bg-accent/20 transition-colors shrink-0">
                                            <CheckCircle2 className="w-4 h-4 text-accent" />
                                        </div>
                                        <p className="text-sm font-semibold text-white leading-snug">{focus}</p>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Tech Stack */}
            <TechStack />

            {/* CTA */}
            <SectionWrapper>
                <div
                    className="relative rounded-3xl overflow-hidden p-8 sm:p-16 text-center"
                    style={{ backgroundImage: "var(--gradient-hero)" }}
                >
                    <div className="relative z-10">
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-accent-foreground mb-4">
                            Ready to start your project?
                        </h2>
                        <p className="text-accent-foreground/80 text-lg max-w-xl mx-auto mb-8">
                            Let's discuss how we can help you build something amazing. Free consultation, no strings attached.
                        </p>
                        <Link
                            to="/contact"
                            className="inline-flex items-center gap-2 bg-background text-foreground font-semibold rounded-xl px-8 py-4 hover:bg-background/90 transition-colors shadow-lg"
                        >
                            Get Free Consultation <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </SectionWrapper>
        </div>
    );
}

export default Home;
