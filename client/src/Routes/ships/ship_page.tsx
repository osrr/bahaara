// pages/ShipPage.tsx
import { useParams, useNavigate } from "react-router";
import {
  Anchor,
  Flag,
  Calendar,
  Gauge,
  Zap,
  Briefcase,
  ArrowLeft,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDistanceToNow } from "date-fns";
import { useShip } from "@/hooks/use_ships";
import { getVesselTypeLabel } from "@/lib/utils";

const ShipPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: ship, isLoading } = useShip(id!);

  if (isLoading || !ship)
    return (
      <div className="container mx-auto max-w-3xl px-4 py-8 space-y-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="h-40 w-full rounded-2xl" />
        ))}
      </div>
    );

  //   const openJobs = ship.jobs?.filter((j) => j.status === "OPEN") ?? [];
  //   const closedJobs = ship.jobs?.filter((j) => j.status === "CLOSED") ?? [];

  return (
    <div className="container mx-auto max-w-3xl px-4 py-8 space-y-4">
      {/* Back */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-2"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Back
      </button>

      {/* Header card */}
      <div className="border border-border rounded-2xl p-5 space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
              <Anchor className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="text-lg font-semibold">{ship.name}</h1>
              {ship.imo && (
                <p className="text-sm text-muted-foreground">IMO {ship.imo}</p>
              )}
            </div>
          </div>
          {/* {openJobs.length > 0 && (
            <span className="text-xs px-2.5 py-1 rounded-full bg-green-50 text-green-700 border border-green-100 shrink-0">
              {openJobs.length} open {openJobs.length === 1 ? "job" : "jobs"}
            </span>
          )} */}
        </div>

        {/* Stat tiles */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {[
            {
              label: "Type",
              value: ship.type ? getVesselTypeLabel(ship.type) : "—",
              icon: Anchor,
            },
            { label: "Flag", value: ship.flag ?? "—", icon: Flag },
            {
              label: "Build year",
              value: ship.year ? new Date(ship.year).getFullYear() : "—",
              icon: Calendar,
            },
            {
              label: "Tonnage",
              value: ship.tonnage ? `${ship.tonnage} GT` : "—",
              icon: Gauge,
            },
            { label: "Engine", value: ship.e_type?.name ?? "—", icon: Zap },
            {
              label: "Engine power",
              value: ship.e_pow ? `${ship.e_pow} kW` : "—",
              icon: Zap,
            },
          ].map(({ label, value, icon: Icon }) => (
            <div key={label} className="bg-muted/40 rounded-xl p-3">
              <div className="flex items-center gap-1.5 mb-1">
                <Icon className="w-3 h-3 text-muted-foreground" />
                <p className="text-xs text-muted-foreground">{label}</p>
              </div>
              <p className="text-sm font-medium">{value}</p>
            </div>
          ))}
        </div>

        <p className="text-xs text-muted-foreground pt-1 border-t border-border/50">
          Added{" "}
          {formatDistanceToNow(new Date(ship.createdAt), { addSuffix: true })}
        </p>
      </div>

      {/* Open jobs */}
      {/* {openJobs.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold">Open positions</h2>
            <span className="text-xs text-muted-foreground">
              {openJobs.length} available
            </span>
          </div>
          {openJobs.map((job) => (
            <JobCard key={job.id} job={job} company={job.company} />
          ))}
        </div>
      )} */}

      {/* Closed jobs */}
      {/* {closedJobs.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-muted-foreground">
              Past positions
            </h2>
            <span className="text-xs text-muted-foreground">
              {closedJobs.length} closed
            </span>
          </div>
          {closedJobs.map((job) => (
            <JobCard key={job.id} job={job} company={job.company} />
          ))}
        </div>
      )} */}

      {/* No jobs */}
      {/* {ship.jobs?.length === 0 && (
        <div className="flex flex-col items-center justify-center py-12 border border-border rounded-2xl text-center">
          <Briefcase className="w-8 h-8 text-muted-foreground/40 mb-2" />
          <p className="text-sm font-medium">No positions yet</p>
          <p className="text-xs text-muted-foreground mt-1">
            No jobs have been posted for this vessel
          </p>
        </div>
      )} */}
    </div>
  );
};

export default ShipPage;
