import type { LucideIcon } from "lucide-react";
import { MessageSquare, Lightbulb, PenTool, Code, TestTube, Rocket } from "lucide-react";

export const processSteps: {
  icon: LucideIcon;
  title: string;
  description: string;
}[] = [
  {
    icon: MessageSquare,
    title: "Discovery",
    description: "We learn about your business, goals, and challenges in a free consultation.",
  },
  {
    icon: Lightbulb,
    title: "Planning",
    description: "We create a roadmap with clear milestones, timelines, and deliverables.",
  },
  {
    icon: PenTool,
    title: "Design",
    description: "Our designers craft wireframes and mockups for your approval before development.",
  },
  {
    icon: Code,
    title: "Development",
    description: "We build your product with clean, scalable code and regular progress updates.",
  },
  {
    icon: TestTube,
    title: "Testing",
    description: "QA, cross-browser testing, and performance checks so everything works flawlessly.",
  },
  {
    icon: Rocket,
    title: "Launch & Support",
    description: "Deployment, handover, and post-launch support so you can grow with confidence.",
  },
];
