import { Ellipsis, Info, LockOpen, Pen, Lock, Trash } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../ui/alert-dialog";
import { useState } from "react";
import { useNavigate } from "react-router";
import { useDeleteJob, useUpdateJob } from "@/hooks/use_jobs";
import type { Job } from "@/types";

interface JobEditDropdownProps {
  job: Job;
}

const JobEditDropdown = ({ job }: JobEditDropdownProps) => {
  const navigate = useNavigate();
  const { mutate: updateJob } = useUpdateJob(job.id, job.companyId);
  const { mutate: deleteJob } = useDeleteJob(job.id);

  const [openStatusDialog, setOpenStatusDialog] = useState(false);
  const [closedStatusDialog, setClosedStatusDialog] = useState(false);
  const [deleteJobDialog, setDeleteJobDialog] = useState(false);
  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger>
          <Ellipsis />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={() => navigate(`/jobs/${job.id}/edit`)}>
            <Pen />
            Edit
          </DropdownMenuItem>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>
              <Info />
              Status
            </DropdownMenuSubTrigger>
            <DropdownMenuPortal>
              <DropdownMenuSubContent>
                <DropdownMenuItem
                  disabled={job.status === "OPEN"}
                  onClick={() => setOpenStatusDialog(true)}
                >
                  <LockOpen />
                  Open
                </DropdownMenuItem>
                <DropdownMenuItem
                  disabled={job.status === "CLOSED"}
                  onClick={() => setClosedStatusDialog(true)}
                >
                  <Lock />
                  Closed
                </DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuPortal>
          </DropdownMenuSub>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            variant={"destructive"}
            onClick={() => setDeleteJobDialog(true)}
          >
            <Trash />
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <AlertDialog open={deleteJobDialog} onOpenChange={setDeleteJobDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              You're about to delete this job, this action cannot be undone.
              This will permanently delete this job from our servers.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              variant={"destructive"}
              onClick={() =>
                deleteJob(
                  {},
                  {
                    onSuccess: () => {
                      navigate(`/companies/${job.company.userId}`);
                    },
                  },
                )
              }
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog open={openStatusDialog} onOpenChange={setOpenStatusDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              You're about to open this job, and users can apply to this job.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={() => updateJob({ status: "OPEN" })}>
              Open Job
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog
        open={closedStatusDialog}
        onOpenChange={setClosedStatusDialog}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              You're about to change the job status, this will disable users
              from being able to apply to this job.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              variant={"destructive"}
              onClick={() => updateJob({ status: "CLOSED" })}
            >
              Close Job
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

export default JobEditDropdown;
