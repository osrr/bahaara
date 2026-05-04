import { Eye } from "lucide-react";
import { Button } from "../ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { ScrollArea } from "../ui/scroll-area";
import { cn } from "@/lib/utils";
import type { JobApplication } from "@/types";

// components/ApplicantCard.tsx
interface ApplicantCardProps {
  application: JobApplication;
}

const ApplicantCard = ({ application }: ApplicantCardProps) => {
  const profile = application.profile;

  return (
    <div className="flex items-center justify-between gap-3 py-2.5 px-3 rounded-lg hover:bg-muted/50 transition-colors">
      <div className="flex items-center gap-3 min-w-0">
        <div className="w-8 h-8 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary text-xs font-semibold shrink-0 overflow-hidden">
          {profile?.imageUrl ? (
            <img
              src={profile.imageUrl}
              alt="profile"
              className="w-full h-full object-cover"
            />
          ) : (
            `${profile?.firstName[0]}${profile?.lastName[0]}`.toUpperCase()
          )}
        </div>
        <div className="min-w-0">
          <p className="text-sm font-medium truncate">
            {profile?.firstName} {profile?.lastName}
          </p>
          <p className="text-xs text-muted-foreground truncate">
            {profile?.user.email}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2 shrink-0">
        <span
          className={cn(
            "text-xs px-2 py-0.5 rounded-full border",
            application.status === "PENDING"
              ? "bg-amber-50 text-amber-700 border-amber-100"
              : application.status === "OFFERED"
                ? "bg-green-50 text-green-700 border-green-100"
                : "bg-muted text-muted-foreground border-border",
          )}
        >
          {application.status.toLowerCase()}
        </span>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="ghost" size="icon" className="h-7 w-7">
              <Eye className="w-3.5 h-3.5" />
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] flex flex-col overflow-hidden">
            <DialogHeader>
              <DialogTitle>
                {profile?.firstName} {profile?.lastName}
              </DialogTitle>
              <DialogDescription>{profile?.user.email}</DialogDescription>
            </DialogHeader>
            {/* you plug in the applicant detail content here */}
            <ScrollArea className="flex-1 overflow-y-auto pr-1">
              <div className="py-2 text-sm text-muted-foreground">
                Applicant details go here
              </div>
            </ScrollArea>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default ApplicantCard;
