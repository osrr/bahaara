import type { CompanyProfile, Job } from "@/types";
import {
  Building2,
  MapPin,
  Calendar,
  Clock,
  Globe,
  Flag,
  Ship,
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import {
  cn,
  getCountryLabel,
  getPositionLabel,
  getTradingAreaLabel,
  getVesselTypeLabel,
} from "@/lib/utils";
import { useNavigate } from "react-router";

interface JobCardProps {
  company: CompanyProfile;
  job: Job;
}

const JobCard = ({ company, job }: JobCardProps) => {
  const navigate = useNavigate();
  const initials = company.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div
      onClick={() => navigate(`/jobs/${job.id}`)}
      className="border border-border rounded-2xl p-4 bg-background hover:border-border/80 hover:bg-muted/30 transition-all cursor-pointer w-full"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-start gap-3">
          <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary text-sm font-semibold shrink-0">
            {initials}
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-sm font-semibold text-foreground">
                {getPositionLabel(job.position)}
              </h2>
              <span
                className={cn(
                  "text-xs px-2 py-0.5 rounded-full border",
                  job.status === "OPEN"
                    ? "bg-green-50 text-green-700 border-green-100"
                    : "bg-muted text-muted-foreground border-border",
                )}
              >
                {job.status === "OPEN" ? "Open" : "Closed"}
              </span>
            </div>
            <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
              <Building2 className="w-3 h-3 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">
                {company.name}
              </span>
              {company.address && (
                <>
                  <span className="text-border">&middot;</span>
                  <MapPin className="w-3 h-3 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">
                    {company.address}
                  </span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Salary */}
        <div className="text-right shrink-0">
          <p className="text-sm font-semibold text-foreground">
            {job.salary.toLocaleString()}{" "}
            <span className="font-normal text-muted-foreground">
              {job.salaryCurrency ?? "USD"}
            </span>
          </p>
          <p className="text-xs text-muted-foreground">per month</p>
        </div>
      </div>

      {/* Pill tags */}
      <div className="flex flex-wrap gap-1.5 mb-3">
        {/* <span className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg bg-muted text-muted-foreground border border-border">
          <Users className="w-3 h-3" />
          {job.position}
        </span> */}
        <span className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg bg-muted text-muted-foreground border border-border">
          <Calendar className="w-3 h-3" />
          {new Date(job.doj).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })}
        </span>
        <span className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg bg-muted text-muted-foreground border border-border">
          <Clock className="w-3 h-3" />
          {job.contract_duration} months
        </span>
        <span className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg bg-muted text-muted-foreground border border-border">
          <Globe className="w-3 h-3" />
          {getTradingAreaLabel(job.trad_area)}
        </span>
        <span
          className={cn(
            "inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg border",
            job.req_citizenship === "Any"
              ? "bg-muted text-muted-foreground border-border"
              : "bg-amber-50 text-amber-700 border-amber-100",
          )}
        >
          <Flag className="w-3 h-3" />
          {job.req_citizenship === "Any"
            ? "Any citizenship"
            : job.req_citizenship}
        </span>
      </div>

      {/* Ship row */}
      <div className="flex items-center gap-2 pt-3 border-t border-border/50">
        <div className="w-6 h-6 rounded-md bg-primary/10 flex items-center justify-center shrink-0">
          <Ship className="w-3.5 h-3.5 text-primary" />
        </div>
        <div className="flex items-center gap-1.5 flex-1 min-w-0 flex-wrap">
          <span className="text-xs font-medium text-foreground truncate">
            {job.ship?.name}
          </span>
          <span className="text-border text-xs">&middot;</span>
          <span className="text-xs text-muted-foreground">
            IMO {job.ship?.imo}
          </span>
          {job.ship?.type && (
            <>
              <span className="text-border text-xs">&middot;</span>
              <span className="text-xs text-muted-foreground">
                {getVesselTypeLabel(job.ship.type)}
              </span>
            </>
          )}
          {job.ship?.flag && (
            <>
              <span className="text-border text-xs">&middot;</span>
              <span className="text-xs text-muted-foreground">
                {getCountryLabel(job.ship.flag)} flag
              </span>
            </>
          )}
        </div>
        <span className="text-xs text-muted-foreground shrink-0">
          {formatDistanceToNow(new Date(job.createdAt), { addSuffix: true })}
        </span>
      </div>
    </div>
  );
};

export default JobCard;
