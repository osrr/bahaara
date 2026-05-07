import {
  Briefcase,
  Building2,
  Users,
  Ship,
  ArrowRight,
  MapPin,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatDistanceToNow } from "date-fns";
import { useNavigate } from "react-router";
import { useJobs } from "@/hooks/use_jobs";
import { useCompanies } from "@/hooks/use_companies";
import { getPositionLabel } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";
import { useMe } from "@/hooks/use_auth";
import { useProfiles } from "@/hooks/use_profile";
import AuthModal from "@/components/auth/auth_modal";
import { useShips } from "@/hooks/use_ships";

const HomePage = () => {
  const navigate = useNavigate();
  const { data: jobsContext, isLoading: jobsLoading } = useJobs(1, {});
  const jobs = jobsContext?.data;
  const { data: companiesContext, isLoading: companiesLoading } = useCompanies(
    1,
    {},
  );
  const companies = companiesContext?.data;
  const { data: profilesContext, isLoading: profilesLoading } = useProfiles(
    1,
    {},
  );
  const { data: ships } = useShips(1, {});
  // const profiles = profilesContext?.data;
  // const { user } = useAuth();
  const { data: me } = useMe();

  const recentJobs = jobs?.slice(0, 4);
  const recentCompanies = companies?.slice(0, 4);
  const openJobs = jobsContext?.meta.total;
  const activeCompanies = companies?.filter(
    (c) => c.status === "ACTIVE",
  ).length;
  const foundProfiles = profilesContext?.meta?.total;
  const totalShips = ships?.meta.total;

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="border-b border-border bg-background">
        <div className="container mx-auto max-w-4xl px-4 py-14 sm:py-20 text-center space-y-5">
          <div className="inline-flex items-center gap-2 text-xs text-muted-foreground border border-border rounded-full px-3 py-1">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
            {openJobs} open positions available
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-foreground tracking-tight">
            Find your next <span className="text-primary">maritime</span> career
          </h1>
          <p className="text-muted-foreground text-sm sm:text-base max-w-lg mx-auto leading-relaxed">
            Connect with leading shipping companies worldwide. Browse jobs,
            vessels, and opportunities across all maritime departments.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Button
              size="lg"
              className="w-full sm:w-auto"
              onClick={() => navigate("/jobs")}
            >
              Browse jobs
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full sm:w-auto"
              onClick={() => navigate("/companies")}
            >
              View companies
            </Button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-border">
        <div className="container mx-auto max-w-4xl px-4 py-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { icon: Briefcase, label: "Open jobs", value: openJobs ?? "-" },
              {
                icon: Building2,
                label: "Active companies",
                value: activeCompanies ?? "-",
              },
              { icon: Users, label: "Seafarers", value: foundProfiles ?? "-" },
              { icon: Ship, label: "Vessels", value: totalShips ?? "-" },
            ].map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="bg-muted/40 rounded-xl p-4 flex flex-col gap-2"
              >
                <Icon className="w-4 h-4 text-muted-foreground" />
                <p className="text-2xl font-semibold text-foreground">
                  {value}
                </p>
                <p className="text-xs text-muted-foreground">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="container mx-auto max-w-4xl px-4 py-10 space-y-12">
        {/* Recent jobs */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold">Recent jobs</h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                Latest opportunities posted by companies
              </p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="text-xs gap-1 text-muted-foreground hover:text-foreground"
              onClick={() => navigate("/jobs")}
            >
              View all <ArrowRight className="w-3 h-3" />
            </Button>
          </div>

          {jobsLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Skeleton className="w-full" />
              <Skeleton className="w-full" />
              <Skeleton className="w-full" />
              <Skeleton className="w-full" />
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {recentJobs?.map((job) => (
                <div
                  key={job.id}
                  onClick={() => navigate(`/jobs/${job.id}`)}
                  className="border border-border rounded-xl p-4 cursor-pointer hover:border-border/80 hover:bg-muted/20 transition-all space-y-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center text-primary text-xs font-semibold shrink-0">
                        {job.company?.name
                          .split(" ")
                          .map((w: string) => w[0])
                          .join("")
                          .slice(0, 2)
                          .toUpperCase()}
                      </div>
                      <div>
                        <p className="text-sm font-medium leading-tight">
                          {getPositionLabel(job.position)}
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {job.company?.name}
                        </p>
                      </div>
                    </div>
                    <Badge
                      variant="outline"
                      className={
                        job.status === "OPEN"
                          ? "text-green-600 border-green-100 bg-green-50 shrink-0 text-xs"
                          : "shrink-0 text-xs"
                      }
                    >
                      {job.status === "OPEN" ? "Open" : "Closed"}
                    </Badge>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Users className="w-3 h-3" />
                      {getPositionLabel(job.position)}
                    </span>
                    {job.company?.address && (
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {job.company.address}
                      </span>
                    )}
                    <span className="flex items-center gap-1 ml-auto">
                      <Clock className="w-3 h-3" />
                      {formatDistanceToNow(new Date(job.createdAt), {
                        addSuffix: true,
                      })}
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-1 border-t border-border/50">
                    <span className="text-xs font-medium text-foreground">
                      {job.salary.toLocaleString()}{" "}
                      {job.salaryCurrency ?? "USD"}
                      <span className="text-muted-foreground font-normal">
                        {" "}
                        / month
                      </span>
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {job.contract_duration} months
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Recent companies */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold">Companies hiring</h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                Shipping companies actively recruiting
              </p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="text-xs gap-1 text-muted-foreground hover:text-foreground"
              onClick={() => navigate("/companies")}
            >
              View all <ArrowRight className="w-3 h-3" />
            </Button>
          </div>

          {companiesLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Skeleton className="w-full" />
              <Skeleton className="w-full" />
              <Skeleton className="w-full" />
              <Skeleton className="w-full" />
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {recentCompanies?.map((company) => (
                <div
                  key={company.id}
                  onClick={() => navigate(`/companies/${company.id}`)}
                  className="border border-border rounded-xl p-4 cursor-pointer hover:border-border/80 hover:bg-muted/20 transition-all flex items-center gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary text-sm font-semibold shrink-0">
                    {company.name
                      .split(" ")
                      .map((w: string) => w[0])
                      .join("")
                      .slice(0, 2)
                      .toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">
                      {company.name}
                    </p>
                    <div className="flex items-center gap-2 mt-0.5">
                      {company.address && (
                        <span className="text-xs text-muted-foreground flex items-center gap-1 truncate">
                          <MapPin className="w-3 h-3 shrink-0" />
                          {company.address}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm font-medium text-foreground">
                      {
                        jobs?.filter(
                          (j) =>
                            j.companyId === company.id && j.status === "OPEN",
                        ).length
                      }
                    </p>
                    <p className="text-xs text-muted-foreground">open jobs</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* CTA */}
        {!me?.user && (
          <section className="border border-border rounded-2xl p-8 text-center space-y-4 bg-muted/20">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mx-auto">
              <Users className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h2 className="text-base font-semibold">Are you a seafarer?</h2>
              <p className="text-sm text-muted-foreground mt-1 max-w-sm mx-auto">
                Create your profile and let companies find you. Showcase your
                certificates, experience, and availability.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <AuthModal />
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default HomePage;
