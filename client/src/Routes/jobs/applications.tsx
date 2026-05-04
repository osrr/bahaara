import { ApplicantCard } from "@/components/jobs/application_card";
import JobOverview from "@/components/jobs/job_overview";
import { useJobApplicants } from "@/hooks/use_jobs";
import { useParams } from "react-router";

const JobApplications = () => {
  const { jobId } = useParams();
  const { data: context, isLoading } = useJobApplicants(jobId!, 1);

  const applications = context?.data;

  return (
    <div className="w-full max-w-3xl mx-auto space-y-5 p-4 sm:p-6">
      <JobOverview jobId={jobId!} />

      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold">Applicants</h2>
        <span className="text-xs text-muted-foreground">
          {applications?.length} total
        </span>
      </div>

      <div className="space-y-2">
        {applications?.map((application) => (
          <ApplicantCard
            key={application.id}
            applicationId={application.id}
            onStatusChange={() => {}}
            isUpdating={false}
          />
        ))}
      </div>

      {applications?.length === 0 && (
        <div className="text-center py-16 text-muted-foreground text-sm">
          No applications yet
        </div>
      )}
    </div>
  );
};

export default JobApplications;
