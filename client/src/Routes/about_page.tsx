import { Anchor, Briefcase, Building2, Users, Ship, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router";

const AboutPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="border-b border-border">
        <div className="container mx-auto max-w-3xl px-4 py-16 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto">
            <Anchor className="w-5 h-5 text-primary" />
          </div>
          <h1 className="text-3xl font-semibold tracking-tight">
            About Bahaara
          </h1>
          <p className="text-muted-foreground text-sm leading-relaxed max-w-lg mx-auto">
            Bahaara is a maritime recruitment platform built to connect
            qualified seafarers with reputable shipping companies across the
            globe.
          </p>
        </div>
      </section>

      <div className="container mx-auto max-w-3xl px-4 py-12 space-y-12">
        {/* Mission */}
        <section className="space-y-3">
          <h2 className="text-base font-semibold">Our mission</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            The maritime industry is one of the world's most essential yet
            underserved sectors when it comes to digital recruitment. Bahaara
            exists to change that — by building a transparent, efficient, and
            modern platform where seafarers can find the right opportunities and
            companies can find the right crew.
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            We believe every seafarer deserves access to clear job information,
            fair opportunities, and a platform that respects their profession.
            Whether you're a Master with decades of experience or an Ordinary
            Seaman starting your career at sea, Bahaara is built for you.
          </p>
        </section>

        {/* What we offer */}
        <section className="space-y-4">
          <h2 className="text-base font-semibold">What we offer</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              {
                icon: Briefcase,
                title: "Job listings",
                description:
                  "Browse hundreds of maritime positions across all departments and vessel types worldwide.",
              },
              {
                icon: Building2,
                title: "Company profiles",
                description:
                  "Discover shipping companies, learn about their fleet, and see all their open positions in one place.",
              },
              {
                icon: Users,
                title: "Seafarer profiles",
                description:
                  "Build a professional maritime profile showcasing your certificates, experience, and qualifications.",
              },
              {
                icon: Ship,
                title: "Vessel registry",
                description:
                  "Explore vessels, their specifications, and the positions available on each ship.",
              },
            ].map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="border border-border rounded-xl p-4 space-y-2"
              >
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Icon className="w-3.5 h-3.5 text-primary" />
                  </div>
                  <h3 className="text-sm font-medium">{title}</h3>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Who we serve */}
        <section className="space-y-4">
          <h2 className="text-base font-semibold">Who we serve</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="border border-border rounded-xl p-4 space-y-2">
              <h3 className="text-sm font-medium">Seafarers</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Officers, engineers, ratings, and catering crew looking for
                their next contract. Create a profile, upload your certificates,
                and get discovered by top shipping companies.
              </p>
              <Button
                size="sm"
                variant="outline"
                className="text-xs mt-1"
                onClick={() => navigate("/seafarers")}
              >
                Browse seafarers
              </Button>
            </div>
            <div className="border border-border rounded-xl p-4 space-y-2">
              <h3 className="text-sm font-medium">Shipping companies</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Ship owners, managers, and crewing agencies looking to crew
                their fleet with qualified professionals. Post jobs, manage
                applicants, and build your company presence.
              </p>
              <Button
                size="sm"
                variant="outline"
                className="text-xs mt-1"
                onClick={() => navigate("/companies")}
              >
                Browse companies
              </Button>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="border border-border rounded-2xl p-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            {[
              { value: "500+", label: "Job listings" },
              { value: "120+", label: "Companies" },
              { value: "3,000+", label: "Seafarers" },
              { value: "80+", label: "Countries" },
            ].map(({ value, label }) => (
              <div key={label} className="space-y-1">
                <p className="text-2xl font-semibold text-primary">{value}</p>
                <p className="text-xs text-muted-foreground">{label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="border border-border rounded-2xl p-8 text-center space-y-4 bg-muted/20">
          <h2 className="text-base font-semibold">Ready to get started?</h2>
          <p className="text-sm text-muted-foreground max-w-sm mx-auto">
            Join thousands of maritime professionals already using Bahaara to
            find their next opportunity.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button
              onClick={() => navigate("/jobs")}
              className="w-full sm:w-auto"
            >
              Browse jobs
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate("/register")}
              className="w-full sm:w-auto"
            >
              Create account
            </Button>
          </div>
        </section>

        {/* Contact */}
        <section className="space-y-3">
          <h2 className="text-base font-semibold">Get in touch</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Have questions, feedback, or partnership inquiries? We'd love to
            hear from you.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href="mailto:hello@bahaara.com"
              className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
            >
              <Mail className="w-4 h-4" />
              CHANGE:hello@bahaara.com
            </a>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AboutPage;
