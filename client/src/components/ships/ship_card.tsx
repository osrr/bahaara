import { useNavigate } from "react-router";
import { Anchor, Flag, Calendar, Gauge, Zap } from "lucide-react";
import {
  cn,
  getCountryLabel,
  getEngineTypeLabel,
  getVesselTypeLabel,
} from "@/lib/utils";
import { formatDistanceToNow } from "date-fns";
import type { EngineType, Job } from "@/types";
import type { Ship } from "@shared/types";

interface ShipCardProps {
  ship: Ship & { jobs?: Job[] };
}

const ShipCard = ({ ship }: ShipCardProps) => {
  const navigate = useNavigate();
  const openJobs = ship.jobs?.filter((j) => j.status === "OPEN").length ?? 0;

  return (
    <div
      onClick={() => navigate(`/vessels/${ship.id}`)}
      className="border border-border rounded-2xl p-4 bg-background hover:border-border/80 hover:bg-muted/20 transition-all cursor-pointer space-y-3"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
            <Anchor className="w-4 h-4 text-primary" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-foreground leading-tight">
              {ship.name}
            </h2>
            {ship.imo && (
              <p className="text-xs text-muted-foreground mt-0.5">
                IMO {ship.imo}
              </p>
            )}
          </div>
        </div>
        {openJobs > 0 && (
          <span className="text-xs px-2 py-0.5 rounded-full bg-green-50 text-green-700 border border-green-100 shrink-0">
            {openJobs} open {openJobs === 1 ? "job" : "jobs"}
          </span>
        )}
      </div>

      {/* Pills */}
      <div className="flex flex-wrap gap-1.5">
        {ship.type && (
          <span className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg bg-muted text-muted-foreground border border-border">
            <Anchor className="w-3 h-3" />
            {getVesselTypeLabel(ship.type)}
          </span>
        )}
        {ship.flag && (
          <span className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg bg-muted text-muted-foreground border border-border">
            <Flag className="w-3 h-3" />
            {getCountryLabel(ship.flag)}
          </span>
        )}
        {ship.year && (
          <span className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg bg-muted text-muted-foreground border border-border">
            <Calendar className="w-3 h-3" />
            {ship.year}
          </span>
        )}
        {ship.tonnage && (
          <span className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg bg-muted text-muted-foreground border border-border">
            <Gauge className="w-3 h-3" />
            {ship.tonnage} GT
          </span>
        )}
        {ship.e_type && (
          <span className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg bg-muted text-muted-foreground border border-border">
            <Zap className="w-3 h-3" />
            {getEngineTypeLabel(ship.e_type)}
          </span>
        )}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-2 border-t border-border/50">
        {ship.e_pow ? (
          <span className="text-xs text-muted-foreground">
            <span className="font-medium text-foreground">{ship.e_pow}</span> kW
          </span>
        ) : (
          <span />
        )}
        <span className="text-xs text-muted-foreground">
          Added{" "}
          {formatDistanceToNow(new Date(ship.createdAt), { addSuffix: true })}
        </span>
      </div>
    </div>
  );
};

export default ShipCard;
