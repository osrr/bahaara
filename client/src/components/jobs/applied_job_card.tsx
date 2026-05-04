import { getPositionLabel } from "@/lib/utils";
import type { JobApplication } from "@/types";
import { Badge } from "../ui/badge";
import { Building2, MapPin } from "lucide-react";
import { useNavigate } from "react-router";

interface AppliedJobCardProps {
  application: JobApplication;
}

const AppliedJobCard = ({ application: ap }: AppliedJobCardProps) => {
  const navigate = useNavigate();
  const initials = ap.job?.company.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return (
    <div
      onClick={() => navigate(`/jobs/${ap.jobId}`)}
      className="border border-border rounded-2xl p-4 bg-background hover:border-border/80 hover:bg-muted/30 transition-all w-full cursor-pointer"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary text-sm font-semibold shrink-0">
            {initials}
          </div>
          <div>
            <h2 className="text-sm font-semibold text-foreground">
              {getPositionLabel(ap.job?.position!)}
            </h2>

            <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
              <Building2 className="w-3 h-3 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">
                {ap.job?.company.name}
              </span>
              {ap.job?.company.address && (
                <>
                  <span className="text-border">&middot;</span>
                  <MapPin className="w-3 h-3 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">
                    {ap.job.company.address}
                  </span>
                </>
              )}
            </div>
          </div>
        </div>
        <div>
          <Badge
            className="text-xs px-2 py-0.5 rounded-full border"
            variant={
              ap.status === "OFFERED"
                ? "emerald"
                : ap.status === "REJECTED" || ap.status === "WITHDRAWN"
                  ? "destructive"
                  : "warning"
            }
          >
            {ap.status}
          </Badge>
        </div>
      </div>
    </div>
  );
};

export default AppliedJobCard;
