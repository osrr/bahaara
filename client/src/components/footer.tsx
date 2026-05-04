import { Link } from "react-router";
import type { LinkType } from "../types";

const navLinks = [
  { to: "/jobs", title: "Browse jobs" },
  { to: "/companies", title: "Companies" },
  { to: "/seafarers", title: "Seafarers" },
  { to: "/vessels", title: "Vessels" },
  { to: "/about", title: "About" },
];

const legalLinks = [
  { to: "/terms", title: "Terms" },
  { to: "/privacy", title: "Privacy" },
  { to: "/cookies", title: "Cookies" },
];

const Footer = () => {
  return (
    <footer className="border-t border-border bg-background">
      <div className="container mx-auto max-w-5xl px-4 py-10">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-8 mb-10">
          {/* Brand */}
          <div className="space-y-2">
            <Link
              to="/"
              className="text-primary text-lg font-bold tracking-tight block"
            >
              Bahaara
            </Link>
            <p className="text-xs text-muted-foreground max-w-xs leading-relaxed">
              Connecting maritime professionals with leading shipping companies
              worldwide.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-col sm:flex-row gap-8">
            <div className="space-y-2">
              <p className="text-xs font-medium text-foreground">Platform</p>
              <div className="flex flex-col gap-1.5">
                {navLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.title}
                  </Link>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-medium text-foreground">Legal</p>
              <div className="flex flex-col gap-1.5">
                {legalLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border pt-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Bahaara. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Built for the maritime industry
          </p>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
