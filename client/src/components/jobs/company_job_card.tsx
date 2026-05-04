import {
  Building2,
  Calendar,
  ChevronDown,
  Clock,
  Globe,
  MapPin,
  Ship as ShipIcon,
  Users,
} from "lucide-react";
import ApplicantCard from "./applicant_card";
import { cn, getPositionLabel, getVesselTypeLabel } from "@/lib/utils";
import { formatDistanceToNow } from "date-fns";
import { useState } from "react";
import type { CompanyProfile, Job, JobApplication, Ship } from "@/types";
import { Button } from "../ui/button";
import { useNavigate } from "react-router";

// components/CompanyJobCard.tsx
interface CompanyJobCardProps {
  company: CompanyProfile;
  job: Job;
}

const CompanyJobCard = ({ company, job }: CompanyJobCardProps) => {
  const navigate = useNavigate();
  const [applicantsOpen, setApplicantsOpen] = useState(false);
  const applicantCount = job.applications?.length ?? 0;

  const initials = company.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="border border-border rounded-2xl bg-background overflow-hidden">
      {/* Main job info */}
      <div className="p-4 space-y-3">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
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
                      : "text-muted-foreground border-border",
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
                    <span className="text-border">·</span>
                    <MapPin className="w-3 h-3 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">
                      {company.address}
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>
          <div className="text-right shrink-0">
            <p className="text-sm font-semibold">
              {job.salary.toLocaleString()}{" "}
              <span className="font-normal text-muted-foreground text-xs">
                {job.salaryCurrency ?? "USD"}
              </span>
            </p>
            <p className="text-xs text-muted-foreground">per month</p>
          </div>
        </div>

        {/* Pills */}
        <div className="flex items-center justify-between">
          <div className="flex flex-wrap gap-1.5">
            <span className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg bg-muted text-muted-foreground border border-border">
              <Users className="w-3 h-3" />
              {getPositionLabel(job.position)}
            </span>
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
              {job.trad_area}
            </span>
          </div>
          <Button
            size={"xs"}
            variant={"ghost"}
            className="text-muted-foreground"
            onClick={() => navigate(`/jobs/${job.id}`)}
          >
            View job
          </Button>
        </div>

        {/* Ship row */}
        <div className="flex items-center gap-2 pt-2 border-t border-border/50">
          <div className="w-6 h-6 rounded-md bg-primary/10 flex items-center justify-center shrink-0">
            <ShipIcon className="w-3.5 h-3.5 text-primary" />
          </div>
          <div className="flex items-center gap-1.5 flex-1 min-w-0 flex-wrap">
            <span className="text-xs font-medium truncate">
              {job.ship?.name}
            </span>
            <span className="text-border text-xs">·</span>
            <span className="text-xs text-muted-foreground">
              IMO {job.ship?.imo}
            </span>
            {job.ship?.type && (
              <>
                <span className="text-border text-xs">·</span>
                <span className="text-xs text-muted-foreground">
                  {getVesselTypeLabel(job.ship.type)}
                </span>
              </>
            )}
          </div>
          <span className="text-xs text-muted-foreground shrink-0">
            {formatDistanceToNow(new Date(job.createdAt), { addSuffix: true })}
          </span>
        </div>
      </div>

      {/* Applicants toggle */}
      <div className="flex items-center justify-between px-4 py-2.5 border-t border-border bg-muted/20 transition-colors">
        <div className="flex items-center gap-2">
          <Users className="w-3.5 h-3.5 text-muted-foreground" />
          <span className="text-xs font-medium">
            {applicantCount} {applicantCount === 1 ? "applicant" : "applicants"}
          </span>
          {applicantCount > 0 && (
            <div className="flex -space-x-1.5">
              {job.applications?.slice(0, 3).map((app) => (
                <div
                  key={app.id}
                  className="w-6 h-6 rounded-full bg-primary/10 border border-background flex items-center justify-center text-primary text-xs font-semibold overflow-hidden"
                >
                  {app.profile?.imageUrl ? (
                    <img
                      src={app.profile.imageUrl}
                      className="w-full h-full object-cover"
                      alt=""
                    />
                  ) : (
                    `${app.profile?.firstName[0]}${app.profile?.lastName[0]}`
                  )}
                </div>
              ))}
              {applicantCount > 3 && (
                <div className="w-5 h-5 rounded-full bg-muted border border-background flex items-center justify-center text-xs text-muted-foreground">
                  +{applicantCount - 3}
                </div>
              )}
            </div>
          )}
        </div>
        {/* <ChevronDown
          className={cn(
            "w-4 h-4 text-muted-foreground transition-transform duration-200",
            applicantsOpen && "rotate-180",
          )}
        /> */}
        <Button
          variant={"ghost"}
          size={"xs"}
          onClick={() => navigate(`/jobs/${job.id}/applications`)}
        >
          View Applications
        </Button>
      </div>

      {/* Applicants list */}
      {/* {applicantsOpen && (
        <div className="border-t border-border">
          {applicantCount === 0 ? (
            <div className="flex flex-col items-center justify-center py-6 text-center">
              <p className="text-xs text-muted-foreground">No applicants yet</p>
            </div>
          ) : (
            <div className="divide-y divide-border/50 px-2 py-1">
              {job.applications?.map((application) => (
                <ApplicantCard key={application.id} application={application} />
              ))}
            </div>
          )}
        </div>
      )} */}
    </div>
  );
};

export default CompanyJobCard;
