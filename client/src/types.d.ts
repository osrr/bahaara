export type User = {
  email: string;
  id: string;
  role: UserRole;
  hasProfile: boolean;
};

export type UserRole = "SEEKER" | "EMPLOYER" | "ADMIN";

export type UserNotification = {
  id: string;
  senderId: string;
  recipientId: string;
  message: string;
  link?: string;
  readAt?: Date;
  createdAt: Date;
  sender?: {
    profile?: { firstName: string; lastName: string; imageUrl?: string };
    company?: { name: string; logoUrl?: string };
  };
};
// export enum UserRole {
//   SEEKER,
//   EMPLOYER,
//   ADMIN,
// }

export type LinkType = {
  to: string;
  title: string;
};

export type Profile = {
  id: string;
  userId: string;

  firstName: string;
  lastName: string;
  dob: Date;
  nationality: string;
  imageUrl: string;
  description: string;
  user: Omit<User, "role", "hasProfile", "id">;

  experience?: Experience[];
  education?: Education[];
  skills?: ProfileSkill[];
  languages?: ProfileLanguage[];
  certificates?: Certificate[];
};

export type Language = {
  id: string;
  name: string;
};

export type ProfileLanguage = {
  profileId: string;
  languageId: string;
  level: string;

  language: Language;
};

export type SelectOption = {
  value: string;
  label: string;
  category?: string;
};

export type Education = {
  id: string;
  profileId: string;
  institution: string;
  degree: string;
  startDate?: Date;
  endDate?: Date;
};

export type ProfileDocument = {
  id: string;
  profileId: string;

  type: DocumentType;
  documentNumber: string;

  issueDate: Date;
  expiryDate: Date;

  issuingCountry: string;
  issuingAuthority?: string;

  documentUrl?: string;
  isVerified: boolean;

  createdAt: Date;
  updatedAt: Date;
};

export type DocumentType = "PASSPORT" | "SEAMANS_BOOK" | "SID";

export type Certificate = {
  id: string;
  profileId: string;

  name: string;
  certificateNumber: string;

  issuingCountry: string;
  issuedBy?: string;
  issuedAt?: Date;
  expiresAt?: Date;

  documentUrl?: string;
  isVerified: boolean;
};

export type Experience = {
  id: string;
  profileId: string;
  company: string;
  jobRole: string;
  startDate: Date;
  endDate?: Date;
  description?: string;
  ship?: Ship;
  // vessel_name: string;
  // vessel_type?: string;
  // vessel_year?: number;
  // tonnage?: number;
  // engine_type?: string;
  // engine_power?: string;
};

export type Skill = {
  id: string;
  name: string;
};

export type ProfileSkill = {
  profileId: string;
  skillId: string;
  level: string;

  skill: Partial<Skill>;
};

export type AddProfileSkill = {
  skillName: string;
  skillLevel: string;
};

export type CompanyProfile = {
  id: string;
  userId: string;
  name: string;
  imo: string | null;
  email: string | null;
  phone: string | null;
  website: string | null;
  countryCode: string | null;
  description: string | null;
  address: string | null;
  status: CompanyStatus | null;
  year: number | null;
  jobs: Job[];

  createdAt: Date;
  updatedAt?: Date;
};

export type Job = {
  id: string;
  companyId: string;
  shipId: string;
  name: string;
  description: string;
  position: string;
  doj: Date;
  contract_duration: number;
  salary: number;
  salaryCurrency: string;
  trad_area: string;
  req_citizenship: string;
  status: JobStatus;

  company: CompanyProfile;
  ship?: Ship;
  applications?: JobApplication[];

  createdAt: Date;
  updatedAt?: Date;
};

export type JobApplication = {
  id: string;
  jobId: string;
  profileId: string;

  status: JobApplicationStatus;
  coverLetter?: string;
  appliedAt: Date;
  updatedAt: Date;

  job?: Job;
  profile?: Profile;
};

export type JobApplicationStatus =
  | "PENDING"
  | "REVIEWING"
  | "INTERVIEWING"
  | "OFFERED"
  | "REJECTED"
  | "WITHDRAWN";

// export type Ship = {
//   id: string;
//   name: string;
//   imo?: string;
//   type?: string;
//   flag?: string;
//   year?: number;
//   tonnage?: string;
//   engineId?: number;
//   e_type?: EngineType;
//   e_pow?: string;

//   createdAt: Date;
//   updatedAt?: Date;
// };

export type EngineType = {
  id: number;
  name: string;
};

export type FieldConfig = {
  label: string;
  description?: string;
  hint?: string;
  type?:
    | "input"
    | "textarea"
    | "select"
    | "create-select"
    | "multiselect"
    | "grouped-select"
    | "grouped-multiselect"
    | "combo"
    | "date";
  placeholder?: string;
  inputType?: string;
  options?: SelectOption[];
  groupedOptions?: { label: string; options: SelectOption[] }[];
  colSpan?: number;

  selectKey?: string;
  selectOptions?: { value: string; label: string }[];
  selectPlaceholder?: string;
  dateLimit?:
    | { type: "none" } // no limit
    | { type: "past" } // only past dates
    | { type: "future" } // only future dates
    | { type: "after"; fieldKey: string } // after another field's value
    | { type: "before"; fieldKey: string } // before another field's value
    | { type: "range"; min?: Date; max?: Date };
};

export type CompanyStatus = "ACTIVE" | "INACTIVE" | "MERGED";
export type JobStatus = "OPEN" | "CLOSED";
