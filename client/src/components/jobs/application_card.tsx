import type { JobApplication, JobApplicationStatus, Profile } from "@/types";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { differenceInYears, format, formatDistanceToNow } from "date-fns";
import { MapPin } from "lucide-react";
import { Button } from "../ui/button";
import {
  cn,
  getCertificateLabel,
  getCountryLabel,
  getPositionLabel,
} from "@/lib/utils";
import { APPLICATION_STATUS, EMPLOYER_STATUSES } from "@/data/job_applications";
import UserAvatar from "../user_avatar";
import { useApplication } from "@/hooks/use_applications";

interface ApplicantCardProps {
  applicationId: string;
  onStatusChange: (id: string, status: JobApplicationStatus) => void;
  isUpdating: boolean;
}

const ApplicantDialog = ({
  applicationId,
  onStatusChange,
  isUpdating,
}: ApplicantCardProps) => {
  const { data, isLoading } = useApplication(applicationId);
  const application = data?.data.application;
  const profile = application?.profile;
  const profileDocuments = data?.data.profileDocuments;
  const fullName = `${profile?.firstName} ${profile?.lastName}`;
  const age = differenceInYears(new Date(), new Date(profile?.dob!)) ?? "-";

  if (isLoading || !application) return <h1>loading...</h1>;

  return (
    <DialogContent className="min-w-3xl w-full max-w-3xl max-h-[90vh] overflow-y-auto p-0">
      {/* Sticky header with status controls */}
      <div className="sticky top-0 z-10 bg-background border-b border-border px-6 py-4">
        <DialogHeader>
          <div className="flex items-start justify-between gap-4">
            <div>
              <DialogTitle>{fullName}</DialogTitle>
              <DialogDescription>
                Applied{" "}
                {formatDistanceToNow(new Date(application.appliedAt), {
                  addSuffix: true,
                })}
              </DialogDescription>
            </div>
            <div className="flex flex-wrap gap-1.5 justify-end">
              {EMPLOYER_STATUSES.map((status) => (
                <button
                  key={status}
                  type="button"
                  disabled={isUpdating}
                  onClick={() => onStatusChange(application.id, status)}
                  className={cn(
                    "px-2.5 py-1 rounded-full text-xs font-medium border transition-all",
                    application.status === status
                      ? APPLICATION_STATUS[status].color
                      : "bg-background text-muted-foreground border-border hover:bg-muted",
                  )}
                >
                  {APPLICATION_STATUS[status].label}
                </button>
              ))}
            </div>
          </div>
        </DialogHeader>
      </div>

      <div className="px-6 py-5 space-y-6">
        {/* Profile header */}
        <div className="flex items-center gap-4">
          <UserAvatar
            imageKey={application.profile?.imageUrl!}
            initials={`${application.profile?.firstName[0]}${application.profile?.lastName[0]}`.toUpperCase()}
            className="w-16 h-16 font-semibold rounded-full flex items-center justify-center"
            fallbackClassname="bg-primary/10 border border-primary/20"
          />
          <div className="space-y-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-semibold text-base">{fullName}</h3>
              <a
                href={`/profile/${profile?.id}`}
                target="_blank"
                className="text-xs text-primary underline underline-offset-2 hover:opacity-70"
              >
                View full profile ↗
              </a>
            </div>
            <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground">
              <span>{age} years old</span>
              <span>{profile?.nationality}</span>
            </div>
            {profile?.description && (
              <p className="text-sm text-muted-foreground line-clamp-2">
                {profile.description}
              </p>
            )}
          </div>{" "}
        </div>

        {/* Cover letter */}
        {application.coverLetter && (
          <div className="space-y-1.5">
            <h4 className="text-sm font-semibold">Cover Letter</h4>
            <p className="text-sm text-muted-foreground leading-relaxed bg-muted/50 rounded-md p-3">
              {application.coverLetter}
            </p>
          </div>
        )}

        {profileDocuments && profileDocuments.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-sm font-semibold">Documents</h4>
            <div className="space-y-2">
              {profileDocuments.map((doc) => (
                <div
                  key={doc.id}
                  className="rounded-lg border border-border p-3 space-y-1.5"
                >
                  <div className="flex items-start justify-between gap-2 flex-wrap">
                    <div>
                      <p className="text-sm font-medium">{doc.type}</p>
                      {doc.issuingAuthority && (
                        <p className="text-xs text-muted-foreground">
                          {doc.issuingAuthority}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      {doc.isVerified && (
                        <span className="text-xs bg-green-100 text-green-700 border border-green-200 px-2 py-0.5 rounded-full">
                          Verified
                        </span>
                      )}
                      {doc.documentUrl && (
                        <a
                          href={doc.documentUrl}
                          target="_blank"
                          className="text-xs text-primary underline underline-offset-2 hover:opacity-70"
                        >
                          View doc ↗
                        </a>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground">
                    {doc.documentNumber && (
                      <span>No. {doc.documentNumber}</span>
                    )}
                    {doc.issuingCountry && (
                      <span>{getCountryLabel(doc.issuingCountry)}</span>
                    )}
                    {doc.issueDate && (
                      <span>
                        Issued {format(new Date(doc.issueDate), "MMM yyyy")}
                      </span>
                    )}
                    {doc.expiryDate && (
                      <span
                        className={cn(
                          new Date(doc.expiryDate) < new Date() &&
                            "text-red-500",
                        )}
                      >
                        {new Date(doc.expiryDate) < new Date()
                          ? "Expired"
                          : "Expires"}{" "}
                        {format(new Date(doc.expiryDate), "MMM yyyy")}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Certificates — full */}
        {profile?.certificates && profile.certificates.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-sm font-semibold">Certificates</h4>
            <div className="space-y-2">
              {profile.certificates.map((cert) => (
                <div
                  key={cert.id}
                  className="rounded-lg border border-border p-3 space-y-1.5"
                >
                  <div className="flex items-start justify-between gap-2 flex-wrap">
                    <div>
                      <p className="text-sm font-medium">
                        {getCertificateLabel(cert.name)}
                      </p>
                      {cert.issuedBy && (
                        <p className="text-xs text-muted-foreground">
                          {cert.issuedBy}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      {cert.isVerified && (
                        <span className="text-xs bg-green-100 text-green-700 border border-green-200 px-2 py-0.5 rounded-full">
                          Verified
                        </span>
                      )}
                      {cert.documentUrl && (
                        <a
                          href={cert.documentUrl}
                          target="_blank"
                          className="text-xs text-primary underline underline-offset-2 hover:opacity-70"
                        >
                          View doc ↗
                        </a>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground">
                    {cert.certificateNumber && (
                      <span>No. {cert.certificateNumber}</span>
                    )}
                    {cert.issuingCountry && <span>{cert.issuingCountry}</span>}
                    {cert.issuedAt && (
                      <span>
                        Issued {format(new Date(cert.issuedAt), "MMM yyyy")}
                      </span>
                    )}
                    {cert.expiresAt && (
                      <span
                        className={cn(
                          new Date(cert.expiresAt) < new Date() &&
                            "text-red-500",
                        )}
                      >
                        {new Date(cert.expiresAt) < new Date()
                          ? "Expired"
                          : "Expires"}{" "}
                        {format(new Date(cert.expiresAt), "MMM yyyy")}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Experience — full */}
        {profile?.experience && profile.experience.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-sm font-semibold">Experience</h4>
            <div className="space-y-2">
              {profile.experience.map((exp) => (
                <div
                  key={exp.id}
                  className="rounded-lg border border-border p-3 space-y-1"
                >
                  <div className="flex items-start justify-between gap-2 flex-wrap">
                    <div>
                      <p className="text-sm font-medium">
                        {getPositionLabel(exp.jobRole)}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {exp.company}
                      </p>
                    </div>
                    <span className="text-xs text-muted-foreground shrink-0">
                      {format(new Date(exp.startDate), "MMM yyyy")} —{" "}
                      {exp.endDate
                        ? format(new Date(exp.endDate), "MMM yyyy")
                        : "Present"}
                    </span>
                  </div>
                  {exp.description && (
                    <p className="text-xs text-muted-foreground">
                      {exp.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Education — smaller */}
        {profile?.education && profile.education.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-sm font-semibold">Education</h4>
            <div className="divide-y divide-border rounded-lg border border-border overflow-hidden">
              {profile.education.map((edu) => (
                <div
                  key={edu.id}
                  className="flex items-center justify-between px-3 py-2 gap-2 flex-wrap"
                >
                  <div>
                    <p className="text-sm font-medium">{edu.degree}</p>
                    <p className="text-xs text-muted-foreground">
                      {edu.institution}
                    </p>
                  </div>
                  {(edu.startDate || edu.endDate) && (
                    <span className="text-xs text-muted-foreground shrink-0">
                      {edu.startDate && format(new Date(edu.startDate), "yyyy")}
                      {edu.endDate &&
                        ` — ${format(new Date(edu.endDate), "yyyy")}`}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Skills — smaller */}
        {profile?.skills && profile.skills.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-sm font-semibold">Skills</h4>
            <div className="flex flex-wrap gap-1.5">
              {profile.skills.map((s) => (
                <span
                  key={s.skillId}
                  className="text-xs bg-muted px-2 py-0.5 rounded-md border border-border"
                >
                  {s.skill?.name}
                  <span className="text-muted-foreground ml-1">
                    · {s.level.toLowerCase()}
                  </span>
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Languages — smaller */}
        {profile?.languages && profile.languages?.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-sm font-semibold">Languages</h4>
            <div className="flex flex-wrap gap-1.5">
              {profile.languages.map((l) => (
                <span
                  key={l.languageId}
                  className="text-xs bg-muted px-2 py-0.5 rounded-md border border-border"
                >
                  {l.language?.name}
                  <span className="text-muted-foreground ml-1">
                    · {l.level.toLowerCase()}
                  </span>
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </DialogContent>
  );
};

export const ApplicantCard = ({
  applicationId,
  onStatusChange,
  isUpdating,
}: ApplicantCardProps) => {
  const { data, isLoading } = useApplication(applicationId);
  const application = data?.data.application;
  const profile = application?.profile;
  const fullName = `${profile?.firstName} ${profile?.lastName}`;
  const status = APPLICATION_STATUS[application?.status!];

  if (isLoading || !application) return <h1>loading...</h1>;

  return (
    <Dialog>
      <DialogTrigger asChild>
        <div className="flex items-center justify-between p-4 rounded-xl border border-border bg-background hover:bg-muted/30 cursor-pointer transition-colors">
          <div className="flex items-center gap-3 min-w-0">
            <UserAvatar
              imageKey={application.profile?.imageUrl!}
              initials={`${application.profile?.firstName[0]}${application.profile?.lastName[0]}`.toUpperCase()}
              className="w-11 h-11 font-semibold rounded-full flex items-center justify-center"
              fallbackClassname="bg-primary/10 border border-primary/20"
            />
            <div className="min-w-0">
              <p className="text-sm font-medium truncate">{fullName}</p>
              <p className="text-xs text-muted-foreground">
                {profile?.nationality}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 shrink-0 ml-3">
            <span
              className={cn(
                "text-xs px-2 py-0.5 rounded-full border font-medium",
                status.color,
              )}
            >
              {status.label}
            </span>
            <span className="text-xs text-muted-foreground hidden sm:block">
              {formatDistanceToNow(new Date(application.appliedAt), {
                addSuffix: true,
              })}
            </span>
          </div>
        </div>
      </DialogTrigger>
      <ApplicantDialog
        applicationId={applicationId}
        onStatusChange={onStatusChange}
        isUpdating={isUpdating}
      />
    </Dialog>
  );
};
