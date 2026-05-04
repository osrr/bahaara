import AppliedJobCard from "@/components/jobs/applied_job_card";
import Loader from "@/components/loader";
import { useProfileApplications } from "@/hooks/use_applications";
import { useParams } from "react-router";

const MyJobsPage = () => {
  const params = useParams();
  const { data: context } = useProfileApplications(params.profileId!);

  return (
    <div className="my-5 min-h-fit container mx-auto max-w-3xl">
      <h1 className="text-primary text-xl font-semibold">Job Applications</h1>
      <div className="flex flex-col w-full items-center my-5 gap-3">
        {context?.jobs.map((job) => (
          <AppliedJobCard key={job.id} application={job} />
        ))}
      </div>
    </div>
  );
};

export default MyJobsPage;
