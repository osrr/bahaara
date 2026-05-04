import type {
  Certificate,
  CompanyProfile,
  Experience,
  Job,
  JobApplication,
  Language,
  Profile,
  ProfileDocument,
  Skill,
  UserNotification,
} from "@/types";

export type MeContext = {
  user: {
    id: string;
    profileId?: string;
    companyId?: string;

    email: string;
    role: string;
  };
  target: string;
  isEmployer: boolean;
};

export type NotificationResponse = {
  data: UserNotification[];
  meta: {
    total: number;
    totalUnread: number;
  };
};

export type PaginatedResponse<T> = {
  data: T[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    isOwner?: boolean;
  };
};

export type JobContext = {
  job: Job;
  hasApplied: boolean;
  isOwner: boolean;
};

type JobWithApplications = Job & { applications?: JobApplication[] };
export type CompanyContext = {
  company: CompanyProfile;
  jobs: JobWithApplications[];
  isOwner: boolean;
};

export type ProfileContext = {
  profile: Profile;
  isOwner: boolean;
};

export type ProfileApplicationsContext = {
  jobs: JobApplication[];
  isOwner: boolean;
};

export type ProfileExperienceResponse = {
  data: Experience[];
  meta: {
    total: number;
    isOwner: boolean;
  };
};

export type ProfileCertificatesResponse = {
  data: Certificate[];
  meta: {
    total: number;
    isOwner: boolean;
  };
};

export type ProfileDocumentsResponse = {
  data: ProfileDocument[];
  meta: {
    total: number;
    isOwner: boolean;
  };
};

export type SkillsResponse = {
  data: Skill[];
  total: number;
};

export type LangsResponse = {
  data: Language[];
  total: number;
};
