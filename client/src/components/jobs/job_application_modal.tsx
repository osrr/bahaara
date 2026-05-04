import { Button } from "../ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { useProfile } from "@/hooks/use_profile";
import { useApplyJob } from "@/hooks/use_applications";
import { useAuth, useMe } from "@/hooks/use_auth";
import { dispatchEscapeKey } from "@/lib/utils";
import toast from "react-hot-toast";
import type { Job } from "@/types";

interface JobApplicationModalProps {
  job: Job;
  hasApplied: boolean;
}

const JobApplicationModal = ({ job, hasApplied }: JobApplicationModalProps) => {
  const { data: me, isLoading } = useMe();
  const user = me?.user;

  const { mutate: applyJob, isPending } = useApplyJob(job.id, user?.profileId!);

  const handleApply = () => {
    applyJob(
      { profileId: user?.profileId, companyId: job.companyId },
      {
        onSuccess: () => {
          dispatchEscapeKey();
          toast.success("Applied to this job");
        },

        onError: () => {
          toast.error("Failed to apply. Try again later");
        },
      },
    );
  };

  return (
    <div className="w-full flex flex-col">
      {hasApplied && (
        <span className="text-sm mb-2 border bg-emerald-500/20 w-full font-semibold text-emerald-600 border-emerald-500/20 py-0.5 px-2 rounded-md">
          You already have applied to this job
        </span>
      )}

      <Dialog>
        <DialogTrigger asChild>
          <div>
            <Button className="w-full" disabled={hasApplied}>
              {hasApplied ? "View Application" : "Apply Now"}
            </Button>
          </div>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Apply</DialogTitle>
            <DialogDescription>Fill this form to apply</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button disabled={isLoading || isPending} onClick={handleApply}>
              Apply
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default JobApplicationModal;
