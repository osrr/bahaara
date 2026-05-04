import { useJobContext } from "@/hooks/use_jobs";
import { cn, getPositionLabel, getTradingAreaLabel } from "@/lib/utils";
import { format } from "date-fns";
import { Banknote, Calendar, Clock, Flag, MapPin, Ship } from "lucide-react";

const JobOverview = ({ jobId }: { jobId: string }) => {
  const { data: context, isLoading } = useJobContext(jobId);
  const job = context?.job;

  if (isLoading || !job) return <h1>loading..</h1>;

  return (
    <div className="rounded-xl border border-border bg-background p-5 space-y-3">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-lg font-semibold">
            {getPositionLabel(job.position)}
          </h1>
          <p className="text-sm text-muted-foreground">{job.company.name}</p>
        </div>
        <span
          className={cn(
            "text-xs px-2 py-0.5 rounded-full border font-medium shrink-0",
            job.status === "OPEN"
              ? "bg-green-100 text-green-700 border-green-200"
              : "bg-gray-100 text-gray-700 border-gray-200",
          )}
        >
          {job.status}
        </span>
      </div>

      <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-muted-foreground">
        {job.ship && (
          <span className="flex items-center gap-1">
            <Ship className="h-3.5 w-3.5" />
            {job.ship.name}
          </span>
        )}
        {job.trad_area && (
          <span className="flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" />
            {getTradingAreaLabel(job.trad_area)}
          </span>
        )}
        {job.salary && (
          <span className="flex items-center gap-1">
            <Banknote className="h-3.5 w-3.5" />
            {job.salary.toLocaleString()} {job.salaryCurrency}
          </span>
        )}
        {job.contract_duration && (
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {job.contract_duration} months
          </span>
        )}
        {job.doj && (
          <span className="flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" />
            Joining {format(new Date(job.doj), "MMM yyyy")}
          </span>
        )}
        {job.req_citizenship && (
          <span className="flex items-center gap-1">
            <Flag className="h-3.5 w-3.5" />
            {job.req_citizenship}
          </span>
        )}
      </div>

      {job.description && (
        <p className="text-sm text-muted-foreground line-clamp-2">
          {job.description}
        </p>
      )}
    </div>
  );
};

export default JobOverview;
