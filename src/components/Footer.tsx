import { Link } from "react-router-dom";
import { Instagram, Mail, MapPin } from "lucide-react";

const CONTACT_EMAIL = "friendforge.in@gmail.com";
const LOCATION = "Ahmedabad";
const INSTAGRAM_URL = "https://www.instagram.com/friendforge.in?igsh=ZnNnaXd3N2l1bjBx";

const footerLinks = {
  Services: [
    { label: "Web Development", to: "/services#development" },
    { label: "UI/UX Design", to: "/services#design" },
    { label: "API & Backend Systems", to: "/services#backend" },
    { label: "AI & Machine Learning Solutions", to: "/services#aiml" },
  ],
  Company: [
    { label: "About Us", to: "/about" },
  ],
  Support: [
    { label: "Contact", to: "/contact" },
    { label: "Process", to: "/process" },
    { label: "Legal", to: "/legal" },
  ],
};

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-custom py-16 lg:py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 lg:gap-14">
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="text-xl font-extrabold tracking-tight">
              Friend<span className="text-accent">Forge</span>
            </Link>
            <p className="mt-5 text-sm text-primary-foreground/70 leading-relaxed max-w-xs">
              We build digital products that grow your business. Web development, UI/UX design, API & backend systems, and AI & machine learning solutions.
            </p>
            <div className="mt-5 space-y-2">
              <a href={`mailto:${CONTACT_EMAIL}`} className="flex items-center gap-2 text-sm text-primary-foreground/70 hover:text-accent transition-colors">
                <Mail className="w-4 h-4 shrink-0" />
                {CONTACT_EMAIL}
              </a>
              <p className="flex items-center gap-2 text-sm text-primary-foreground/70">
                <MapPin className="w-4 h-4 shrink-0" />
                {LOCATION}
              </p>
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold text-sm uppercase tracking-wider text-primary-foreground/90 mb-5">
                {title}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-sm text-primary-foreground/60 hover:text-accent transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-8 border-t border-primary-foreground/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-primary-foreground/50">
            © {new Date().getFullYear()} FriendForge. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-xs text-primary-foreground/50">
            <span>Follow us</span>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-primary-foreground/70 hover:text-accent transition-colors"
            >
              <Instagram className="w-4 h-4" />
              Instagram
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
