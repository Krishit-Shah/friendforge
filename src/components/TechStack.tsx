import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Tech Stack Data Structure
interface Technology {
    name: string;
    logo: string; // URL to official logo
}

interface Category {
    id: string;
    name: string;
    technologies: Technology[];
}

interface Tab {
    id: string;
    name: string;
    categories: Category[];
}

const techStackData: Tab[] = [
    {
        id: "software-engineering",
        name: "Software Engineering",
        categories: [
            {
                id: "backend",
                name: "Backend",
                technologies: [
                    { name: "Node.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
                    { name: "Python", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
                    { name: "Django", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg" },
                    { name: "PHP", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg" },
                ],
            },
            {
                id: "frontend",
                name: "Frontend",
                technologies: [
                    { name: "React", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
                    { name: "JavaScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
                    { name: "TypeScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
                    { name: "HTML5", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
                    { name: "CSS3", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
                    { name: "Tailwind CSS", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
                    { name: "Bootstrap", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg" },
                    { name: "Vite", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitejs/vitejs-original.svg" },
                ],
            },
            {
                id: "fullstack",
                name: "Fullstack",
                technologies: [
                    { name: "MERN Stack", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
                    { name: "React + Django", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
                    { name: "Next.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
                ],
            },
            {
                id: "mobile",
                name: "Mobile",
                technologies: [
                    { name: "React Native", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
                    { name: "Flutter", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg" },
                ],
            },
        ],
    },
    {
        id: "ai-data",
        name: "AI & Data",
        categories: [
            {
                id: "ai-ml",
                name: "AI / ML",
                technologies: [
                    { name: "AI / ML", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg" },
                    { name: "Generative AI", logo: "https://img.icons8.com/color/96/chatgpt.png" },
                    { name: "Large Language Models", logo: "https://img.icons8.com/color/96/artificial-intelligence.png" },
                    { name: "Prompt Engineering", logo: "https://img.icons8.com/fluency/96/bot.png" },
                    { name: "AI APIs", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg" },
                ],
            },
            {
                id: "machine-learning",
                name: "Machine Learning",
                technologies: [
                    { name: "TensorFlow", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg" },
                    { name: "PyTorch", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg" },
                    { name: "Scikit-learn", logo: "https://img.icons8.com/color/96/scatter-plot.png" },
                    // { name: "MLflow", logo: "https://img.icons8.com/fluency/96/workflow.png" },
                    { name: "Matplotlib", logo: "https://img.icons8.com/color/96/bar-chart.png" },
                    { name: "Seaborn", logo: "https://img.icons8.com/color/96/combo-chart.png" },
                ],
            },
            {
                id: "deep-learning",
                name: "Deep Learning",
                technologies: [
                    { name: "Neural Networks", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg" },
                    { name: "Transformers", logo: "https://huggingface.co/front/assets/huggingface_logo-noborder.svg" },
                    { name: "Computer Vision", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opencv/opencv-original.svg" },
                    { name: "Natural Language Processing", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg" },
                ],
            },

        ],
    },
    {
        id: "apis-integrations",
        name: "APIs & Integrations",
        categories: [
            {
                id: "apis",
                name: "APIs & Integrations",
                technologies: [
                    { name: "REST APIs", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg" },
                    { name: "Webhooks", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
                    { name: "OAuth Authentication", logo: "https://img.icons8.com/color/96/key.png" },
                    { name: "Payment Gateway Integration", logo: "https://img.icons8.com/color/96/bank-card-back-side.png" },
                    { name: "Google APIs", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg" },
                    { name: "Maps APIs", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg" },
                    { name: "Email APIs", logo: "https://img.icons8.com/color/96/email.png" },
                    { name: "WhatsApp APIs", logo: "https://img.icons8.com/color/96/whatsapp.png" },
                ],
            },
        ],
    },
    {
        id: "databases-storage",
        name: "Databases & Storage",
        categories: [
            {
                id: "databases",
                name: "Databases & Storage",
                technologies: [
                    { name: "PostgreSQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
                    { name: "MySQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
                    { name: "MongoDB", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
                    { name: "Redis", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg" },
                    // { name: "Cloudinary", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cloudinary/cloudinary-original.svg" },
                ],
            },
        ],
    },
    {
        id: "quality-assurance",
        name: "Quality Assurance",
        categories: [
            {
                id: "qa",
                name: "Quality Assurance",
                technologies: [
                    { name: "Manual Testing", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/chrome/chrome-original.svg" },
                    { name: "API Testing", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg" },
                    { name: "UI Testing", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/selenium/selenium-original.svg" },
                    { name: "Jest", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jest/jest-plain.svg" },
                    { name: "Postman", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg" },
                ],
            },
        ],
    },
    {
        id: "design",
        name: "Design",
        categories: [
            {
                id: "design-tools",
                name: "Design",
                technologies: [
                    { name: "UI/UX Design", logo: "https://img.icons8.com/color/96/design.png" },
                    // { name: "Wireframing", logo: "https://img.icons8.com/color/96/wireframe.png" },
                    { name: "Prototyping", logo: "https://img.icons8.com/fluency/96/prototype.png" },
                    { name: "Design Systems", logo: "https://img.icons8.com/color/96/module.png" },
                    { name: "Figma", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
                    { name: "Canva", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/canva/canva-original.svg" },
                ],
            },
        ],
    },
];

const TechStack = () => {
    const [activeTab, setActiveTab] = useState<string>("software-engineering");
    const [activeCategory, setActiveCategory] = useState<string>("backend");

    const currentTab = techStackData.find((tab) => tab.id === activeTab);
    const currentCategory = currentTab?.categories.find((cat) => cat.id === activeCategory);

    // Set first category when tab changes
    const handleTabChange = (tabId: string) => {
        setActiveTab(tabId);
        const newTab = techStackData.find((tab) => tab.id === tabId);
        if (newTab && newTab.categories.length > 0) {
            setActiveCategory(newTab.categories[0].id);
        }
    };

    return (
        <section className="py-16 sm:py-20 lg:py-24 bg-background">
            <div className="container-custom">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-12"
                >
                    <span className="inline-block text-xs font-semibold tracking-widest uppercase text-accent mb-4">
                        Our Tech Stack
                    </span>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
                        Technologies we actively use
                    </h2>
                    <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
                        Technologies we actively use to build modern, scalable, and intelligent digital products.
                    </p>
                </motion.div>

                {/* Top-Level Tabs */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="mb-8"
                >
                    <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
                        {techStackData.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => handleTabChange(tab.id)}
                                className={`
                  px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg font-semibold text-sm sm:text-base
                  transition-all duration-300
                  ${activeTab === tab.id
                                        ? "bg-accent text-accent-foreground shadow-lg"
                                        : "bg-card text-muted-foreground hover:bg-card/80 hover:text-foreground border border-border"
                                    }
                `}
                            >
                                {tab.name}
                            </button>
                        ))}
                    </div>
                </motion.div>

                {/* Content Area: Sidebar + Grid */}
                <div className="grid lg:grid-cols-[280px_1fr] gap-8">
                    {/* Left Sidebar - Categories */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="hidden lg:block"
                    >
                        <div className="sticky top-24 space-y-2">
                            <p className="text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-4 px-4">
                                Categories
                            </p>
                            {currentTab?.categories.map((category) => (
                                <button
                                    key={category.id}
                                    onClick={() => setActiveCategory(category.id)}
                                    className={`
                    w-full text-left px-4 py-3 rounded-lg font-medium text-sm
                    transition-all duration-300
                    ${activeCategory === category.id
                                            ? "bg-accent/10 text-accent border-l-4 border-accent"
                                            : "text-muted-foreground hover:bg-card hover:text-foreground"
                                        }
                  `}
                                >
                                    {category.name}
                                </button>
                            ))}
                        </div>
                    </motion.div>

                    {/* Mobile Category Dropdown */}
                    <div className="lg:hidden mb-6">
                        <select
                            value={activeCategory}
                            onChange={(e) => setActiveCategory(e.target.value)}
                            className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground font-medium"
                        >
                            {currentTab?.categories.map((category) => (
                                <option key={category.id} value={category.id}>
                                    {category.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Right Content - Technology Grid */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                    >
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={`${activeTab}-${activeCategory}`}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.3 }}
                                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6"
                            >
                                {currentCategory?.technologies.map((tech, index) => (
                                    <motion.div
                                        key={tech.name}
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: index * 0.05 }}
                                        className="group relative bg-card rounded-xl p-6 border border-border/50 
                               hover:border-accent/30 hover:shadow-lg transition-all duration-300
                               hover:-translate-y-1 cursor-default"
                                    >
                                        <div className="flex flex-col items-center text-center space-y-3">
                                            {/* Logo */}
                                            <div className="w-16 h-16 flex items-center justify-center">
                                                <img
                                                    src={tech.logo}
                                                    alt={`${tech.name} logo`}
                                                    loading="eager"
                                                    className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                                                    onError={(e) => {
                                                        // Fallback if logo fails to load
                                                        e.currentTarget.src = "https://via.placeholder.com/64?text=" + tech.name.charAt(0);
                                                    }}
                                                />
                                            </div>
                                            {/* Technology Name */}
                                            <p className="text-sm font-semibold text-foreground leading-tight">
                                                {tech.name}
                                            </p>
                                        </div>
                                    </motion.div>
                                ))}
                            </motion.div>
                        </AnimatePresence>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default TechStack;
