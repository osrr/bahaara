import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import type { JobStatus } from "@/types";
import { useNavigate } from "react-router";

interface CompanyProfileJobProps {
  jobId: string;
  jobRole: string;
  status: JobStatus;
}

const CompanyProfileJob = ({
  jobId,
  jobRole,
  status,
}: CompanyProfileJobProps) => {
  const navigate = useNavigate();
  return (
    <div
      onClick={() => navigate(`/jobs/${jobId}`)}
      className="flex justify-between items-center py-2 px-2.5 bg-secondary rounded-md cursor-pointer"
    >
      <div className="flex items-center gap-2">
        <span className="text-sm text-foreground">{jobRole}</span>
      </div>
      {/* <span
        className={cn(
          "text-xs py-0.5 px-2 rounded-full",
          status === "Open"
            ? "text-emerald-100 bg-emerald-500"
            : "text-secondary bg-foreground",
        )}
      >
        {status}
      </span> */}
      <Badge
        className={cn(status === "OPEN" && "bg-emerald-500")}
        variant={status === "CLOSED" ? "destructive" : "default"}
      >
        {status}
      </Badge>
    </div>
  );
};

export default CompanyProfileJob;
