import JobCard from "../../components/jobs/job_card";
import { useCompanyByUserId } from "@/hooks/use_companies";
import { useParams } from "react-router";
import Loader from "../../components/loader";
import JobsFilter from "../../components/search/jobs_filter";

const CompanyJobs = () => {
  const params = useParams();
  const { data: company, isLoading } = useCompanyByUserId(params.userId!);

  if (isLoading || !company) return <Loader />;

  return (
    <div className="container mx-auto max-w-3xl px-4 my-5">
      <h1 className="text-xl text-primary font-semibold mb-5">
        Jobs by {company.name}
      </h1>
      <JobsFilter>
        <div className="flex flex-col gap-4 my-5">
          {company.jobs.map((job) => (
            <JobCard key={job.id} company={company} job={job} />
          ))}
        </div>
      </JobsFilter>
    </div>
  );
};

export default CompanyJobs;
