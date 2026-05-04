import { Building2, MapPin, Globe, Phone, Briefcase } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { CompanyProfile } from "@/types";
import { useNavigate } from "react-router";

interface CompanyCardProps {
  company: CompanyProfile;
}

const CompanyCard = ({ company }: CompanyCardProps) => {
  const navigate = useNavigate();
  const openJobs = company.jobs.filter((j) => j.status === "OPEN").length ?? 0;
  const initials = company.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div
      onClick={() => navigate(`/companies/${company.id}`)}
      className="border border-border rounded-2xl p-4 bg-background hover:border-border/80 hover:bg-muted/20 transition-all cursor-pointer w-full space-y-3"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary text-sm font-semibold shrink-0">
            {initials}
          </div>
          <div>
            <h2 className="text-sm font-semibold text-foreground leading-tight">
              {company.name}
            </h2>
            {company.address && (
              <div className="flex items-center gap-1 mt-0.5">
                <MapPin className="w-3 h-3 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">
                  {company.address}
                </span>
              </div>
            )}
          </div>
        </div>
        <Badge
          variant="outline"
          className={cn(
            "shrink-0 text-xs",
            company.status === "ACTIVE"
              ? "bg-green-50 text-green-700 border-green-100"
              : company.status === "MERGED"
                ? "bg-amber-50 text-amber-700 border-amber-100"
                : "text-muted-foreground",
          )}
        >
          {company.status === "ACTIVE"
            ? "Active"
            : company.status === "MERGED"
              ? "Merged"
              : "Inactive"}
        </Badge>
      </div>

      {/* Description */}
      {company.description && (
        <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
          {company.description}
        </p>
      )}

      {/* Pills */}
      <div className="flex flex-wrap gap-1.5">
        {company.imo && (
          <span className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg bg-muted text-muted-foreground border border-border">
            <Building2 className="w-3 h-3" />
            IMO {company.imo}
          </span>
        )}
        {company.website && (
          <span className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg bg-muted text-muted-foreground border border-border">
            <Globe className="w-3 h-3" />
            {company.website.replace(/^https?:\/\//, "")}
          </span>
        )}
        {company.phone && (
          <span className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg bg-muted text-muted-foreground border border-border">
            <Phone className="w-3 h-3" />
            {company.phone}
          </span>
        )}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-2 border-t border-border/50">
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Briefcase className="w-3 h-3" />
          <span>
            <span className="font-medium text-foreground">{openJobs}</span> open{" "}
            {openJobs === 1 ? "job" : "jobs"}
          </span>
        </div>
        {company.year && (
          <span className="text-xs text-muted-foreground">
            Est. {company.year}
          </span>
        )}
      </div>
    </div>
  );
};

export default CompanyCard;
