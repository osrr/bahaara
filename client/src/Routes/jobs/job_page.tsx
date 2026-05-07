import AuthModal from "@/components/auth/auth_modal";
import JobApplicationModal from "@/components/jobs/job_application_modal";
import JobEditDropdown from "@/components/jobs/job_edit_dropdown";
import Loader from "@/components/loader";
import ShipDetailsModal from "@/components/ships/ship_details_modal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useMe } from "@/hooks/use_auth";
import { useJobContext } from "@/hooks/use_jobs";
import {
  getCountryLabel,
  getPositionLabel,
  getTradingAreaLabel,
  getVesselTypeLabel,
} from "@/lib/utils";
import {
  Briefcase,
  Ship,
  Building2,
  MapPin,
  Calendar,
  Clock,
  Globe,
  Users,
} from "lucide-react";
import { useNavigate, useParams } from "react-router";

const JobPage = () => {
  const navigate = useNavigate();
  const { jobId } = useParams();
  // const { data: job, isLoading } = useJob(jobId!);
  const { data: context, isLoading } = useJobContext(jobId!);
  // const { user } = useAuth();
  const { data: me } = useMe();

  const isGuest = !me?.user;
  const isJobOwner = context?.isOwner;
  const isSeeker = me?.user.role === "SEEKER";

  const canApply = isGuest || (isSeeker && !isJobOwner);
  // const { data: profile } = useProfile(user?.id!);
  // const { data: hasApplied } = useProfileApplicationStatus(
  // profile?.id!,
  // jobId!,
  // );

  // const isAuth = user?.id === job?.company.userId;

  if (isLoading || !context) return <Loader />;

  return (
    <div className="container mx-auto max-w-3xl px-4 py-8">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
            <Briefcase className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h1 className="text-xl font-semibold text-foreground">
              {getPositionLabel(context.job.position)}
            </h1>
            <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
              <Building2 className="w-3.5 h-3.5" />
              <span>{context.job.company.name}</span>
              {context.job.company.address && (
                <>
                  <span>&middot;</span>
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{context.job.company.address}</span>
                </>
              )}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <Badge
            variant="outline"
            className={
              context.job.status === "OPEN"
                ? "text-green-600 border-green-200 bg-green-50 shrink-0"
                : "text-destructive shrink-0 border-destructive/20 bg-destructive/10"
            }
          >
            {context.job.status === "OPEN" ? "Open" : "Closed"}
          </Badge>
          {context.isOwner && <JobEditDropdown job={context.job} />}
        </div>
      </div>

      {/* Stat tiles */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        <div className="bg-muted/50 rounded-lg p-3">
          <p className="text-xs text-muted-foreground mb-1">Salary</p>
          <p className="text-sm font-medium">
            {context.job.salary.toLocaleString()}{" "}
            {context.job.salaryCurrency ?? "USD"}
          </p>
        </div>
        <div className="bg-muted/50 rounded-lg p-3">
          <p className="text-xs text-muted-foreground mb-1">Contract</p>
          <p className="text-sm font-medium">
            {context.job.contract_duration} months
          </p>
        </div>
        <div className="bg-muted/50 rounded-lg p-3">
          <p className="text-xs text-muted-foreground mb-1">Date of joining</p>
          <p className="text-sm font-medium">
            {new Date(context.job.doj).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </p>
        </div>
        <div className="bg-muted/50 rounded-lg p-3">
          <p className="text-xs text-muted-foreground mb-1">Citizenship</p>
          <p className="text-sm font-medium">
            {context.job.req_citizenship || "Any"}
          </p>
        </div>
      </div>

      {/* Job details + Vessel info */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div className="border border-border rounded-lg p-4">
          <h2 className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-3">
            Job details
          </h2>
          <div className="space-y-2.5 text-sm">
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5" />
                Position
              </span>
              <span className="font-medium">
                {getPositionLabel(context.job.position)}
              </span>
            </div>
            <hr className="border-border/50" />
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5" />
                Trading area
              </span>
              <span className="font-medium">
                {getTradingAreaLabel(context.job.trad_area)}
              </span>
            </div>
            <hr className="border-border/50" />
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                Duration
              </span>
              <span className="font-medium">
                {context.job.contract_duration} months
              </span>
            </div>
            <hr className="border-border/50" />
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                Joining
              </span>
              <span className="font-medium">
                {new Date(context.job.doj).toLocaleDateString()}
              </span>
            </div>
          </div>
        </div>

        <div className="border border-border rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
              Vessel info
            </h2>
            {/* <ShipDetailsModal ship={context.job.ship!} /> */}
            <Button
              variant={"outline"}
              size={"xs"}
              onClick={() => navigate(`/vessels/${context.job.ship.id}`)}
            >
              Show details
            </Button>
          </div>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
              <Ship className="w-4 h-4 text-primary" />
            </div>
            <div>
              <p className="text-sm font-medium">{context.job.ship?.name}</p>
              <p className="text-xs text-muted-foreground">
                IMO {context.job.ship?.imo}
              </p>
            </div>
          </div>
          <div className="space-y-2.5 text-sm">
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Type</span>
              <span className="font-medium">
                {getVesselTypeLabel(context.job.ship?.type) ?? "—"}
              </span>
            </div>
            <hr className="border-border/50" />
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Flag</span>
              <span className="font-medium">
                {getCountryLabel(context.job.ship?.flag) ?? "—"}
              </span>
            </div>
            <hr className="border-border/50" />
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Built</span>
              <span className="font-medium">
                {context.job.ship?.year ?? "—"}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="border border-border rounded-lg p-4 mb-4">
        <h2 className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-3">
          Description
        </h2>
        {context.job.description ? (
          <p className="text-sm text-muted-foreground leading-relaxed">
            {context.job.description}
          </p>
        ) : (
          <p className="text-sm font-semibold text-muted-foreground text-center">
            No description provided
          </p>
        )}
      </div>

      {/* Posted by */}
      <div className="border border-border rounded-lg p-4 mb-6">
        <h2 className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-3">
          Posted by
        </h2>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center text-primary text-xs font-semibold">
              {context.job.company.name.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <p className="text-sm font-medium">{context.job.company.name}</p>
              <p className="text-xs text-muted-foreground">
                IMO {context.job.company.imo} &middot; Since{" "}
                {context.job.company.year ?? "—"}
              </p>
            </div>
          </div>
          <Badge
            variant="outline"
            className="text-xs cursor-pointer hover:bg-muted transition-colors"
            onClick={() => navigate(`/companies/${context.job.companyId}/jobs`)}
          >
            View all jobs
          </Badge>
        </div>
      </div>

      {/* Apply */}
      {canApply ? (
        me?.user ? (
          context.job.status !== "CLOSED" && (
            <JobApplicationModal
              job={context.job}
              hasApplied={context.hasApplied}
            />
          )
        ) : (
          <AuthModal variant="inline" />
        )
      ) : isJobOwner ? (
        <Button
          className="w-full"
          onClick={() => navigate(`/jobs/${jobId}/applications`)}
        >
          View job applications
        </Button>
      ) : (
        <></>
      )}
    </div>
  );
};

export default JobPage;
