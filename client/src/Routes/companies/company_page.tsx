import CompanyContactDetail from "@/components/company/components/company_contact_detail";
import CompanyProfileJob from "@/components/company/components/company_profile_job";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth, useMe } from "@/hooks/use_auth";
import { useCompanyByUserId, useCompanyContext } from "@/hooks/use_companies";
import { BsThreeDots } from "react-icons/bs";
import { FaEnvelope, FaGlobe, FaMapPin, FaPen, FaPhone } from "react-icons/fa6";
import { Navigate, useNavigate, useParams } from "react-router";
import countries from "country-list";
import { Button } from "@/components/ui/button";
import { getPositionLabel } from "@/lib/utils";

const CompanyPage = () => {
  const params = useParams();
  const navigate = useNavigate();
  // const { user } = useAuth();
  const { data: me } = useMe();
  const { data: context, isLoading } = useCompanyContext(params.companyId!);

  // if (user && user.id === params.userId && !user.hasProfile)
  //   return <Navigate to={`/company/${user.id}/create`} replace />;

  if (isLoading || !context)
    return (
      <div className="container mx-auto my-5 max-w-3xl px-4">
        <div className="flex items-start gap-5 mb-8">
          <Skeleton className="w-18 h-18 rounded-lg" />
          <div className="flex-1">
            <Skeleton className="w-48 h-6" />
            <Skeleton className="w-64 h-6 mt-4" />
          </div>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(0,1fr))] gap-2.5 mb-8">
          <Skeleton className="w-48 h-24" />
          <Skeleton className="w-48 h-24" />
          <Skeleton className="w-48 h-24" />
          <Skeleton className="w-48 h-24" />
        </div>
        <div className="grid grid-cols-2 gap-4 mb-8">
          <Skeleton className="w-full h-72" />
          <Skeleton className="w-full h-72" />
        </div>
      </div>
    );

  return (
    <div className="container mx-auto my-5 max-w-3xl px-4">
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-5 mb-8">
          <div className="w-18 h-18 rounded-lg bg-primary text-background flex items-center justify-center text-xl font-semibold border">
            {context.company.name
              .split(" ")
              .map((w) => w[0])
              .join("")
              .slice(0, 2)
              .toUpperCase()}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2.5 flex-wrap">
              <h1 className="text-xl font-semibold m-0">
                {context.company.name}
              </h1>
              <Badge
                variant={
                  context.company.status === "ACTIVE"
                    ? "emerald"
                    : context.company.status === "INACTIVE"
                      ? "destructive"
                      : "warning"
                }
              >
                {context.company.status}
              </Badge>
            </div>
            <p className="mt-1.5 text-sm text-muted-foreground">
              {context.company.description || "no description"}
            </p>
          </div>
        </div>
        {context.isOwner && (
          <DropdownMenu>
            <DropdownMenuTrigger className="fill-muted-foreground text-muted-foreground hover:text-foreground">
              <BsThreeDots size={18} />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuItem
                onClick={() =>
                  navigate(`/companies/${me?.user.companyId}/edit`)
                }
              >
                <FaPen />
                Edit
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 mb-8">
        <div className="bg-card-background rounded-md py-3.5 px-4">
          <p className="text-xs text-muted-foreground mb-0.75">IMO Number</p>
          <p className="text-md font-medium m-0">{context.company.imo}</p>
        </div>

        <div className="bg-card-background rounded-md py-3.5 px-4">
          <p className="text-xs text-muted-foreground mb-0.75">Country</p>
          <p className="text-md font-medium m-0">
            {context.company.countryCode
              ? countries.getName(context.company.countryCode)
              : "Not provided"}
          </p>
        </div>

        <div className="bg-card-background rounded-md py-3.5 px-4">
          <p className="text-xs text-muted-foreground mb-0.75">
            Open positions
          </p>
          <p className="text-md font-medium m-0">
            {context.jobs.reduce(
              (count, job) => (job.status === "OPEN" ? count + 1 : count),
              0,
            )}
          </p>
        </div>

        <div className="bg-card-background rounded-md py-3.5 px-4">
          <p className="text-xs text-muted-foreground mb-0.75">Member since</p>
          <p className="text-md font-medium m-0">
            {context.company.year ? context.company.year : "Not provided"}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {/* Contact info */}
        <div className="bg-background border rounded-lg p-5">
          <h2 className="text-sm font-semibold mb-3.5 tracking-wider">
            Contact info
          </h2>
          <div className="flex flex-col gap-2.5">
            <CompanyContactDetail
              value={context.company.email}
              icon={FaEnvelope}
            />
            <CompanyContactDetail
              value={context.company.phone}
              icon={FaPhone}
            />
            <CompanyContactDetail
              value={context.company.website}
              icon={FaGlobe}
              asHerf
            />
            <CompanyContactDetail
              value={context.company.address}
              icon={FaMapPin}
            />
          </div>
        </div>
        {/* Jobs list */}
        <div className="bg-background border rounded-lg p-5 flex flex-col items-start">
          <h2 className="text-sm font-semibold mb-3.5 tracking-wider">
            Recent jobs
          </h2>
          {context.jobs.length > 0 ? (
            <div className="flex flex-col gap-2 w-full">
              {context.jobs.slice(0, 3).map((job) => (
                <CompanyProfileJob
                  key={job.id}
                  jobId={job.id}
                  jobRole={getPositionLabel(job.position)}
                  status={job.status}
                />
              ))}
              <button
                onClick={() =>
                  navigate(`/companies/${context.company.id}/jobs`)
                }
                className="mt-1 text-sm text-primary bg-none border-none cursor-pointer text-left p-0"
              >
                View all jobs ↗
              </button>
            </div>
          ) : (
            <div className="w-full flex flex-col items-center flex-1">
              <h1 className="text-center text-muted-foreground text-sm font-semibold mb-auto">
                No jobs listed
              </h1>
              {/* {isAuth && (
                <Button
                  onClick={() => navigate(`/jobs/post/${company.userId}`)}
                  className="w-full mt-auto"
                >
                  Post a job
                </Button>
              )} */}
            </div>
          )}
        </div>
        {context.isOwner && (
          <Button
            onClick={() => navigate(`/jobs/post/${context.company.userId}`)}
            className="col-span-full"
          >
            Post job
          </Button>
        )}
      </div>
    </div>
  );
};

export default CompanyPage;
