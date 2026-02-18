import { ReactNode } from "react";

interface SectionHeaderProps {
  badge?: string;
  title: ReactNode;
  description?: string;
  center?: boolean;
}

const SectionHeader = ({ badge, title, description, center = true }: SectionHeaderProps) => (
  <div className={`max-w-2xl mb-12 lg:mb-16 ${center ? "mx-auto text-center" : ""}`}>
    {badge && (
      <span className="inline-block text-xs font-semibold tracking-widest uppercase text-accent mb-4">
        {badge}
      </span>
    )}
    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight text-balance">
      {title}
    </h2>
    {description && (
      <p className="mt-4 text-muted-foreground text-lg leading-relaxed">{description}</p>
    )}
  </div>
);

export default SectionHeader;
