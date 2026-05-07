import { Prisma } from "@prisma/client";

export type {
  User,
  Role,
  Notification,
  NotificationEnum,
  Profile,
  MaritimeDocument,
  DocType,
  Experience,
  Education,
  Skill,
  ProfileSkill,
  SkillLevel,
  Language,
  LanguageLevel,
  ProfileLanguage,
  Certificate,
  CompanyProfile,
  CompanyStatus,
  Job,
  JobStatus,
  JobApplication,
  ApplicationStatus,
  Ship,
} from "@prisma/client";

export type ShipWithCompany = Prisma.ShipGetPayload<{
  include: { company: true };
}>;
