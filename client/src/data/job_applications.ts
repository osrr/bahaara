export const APPLICATION_STATUS = {
  PENDING: {
    label: "Pending",
    color: "bg-yellow-100 text-yellow-700 border-yellow-200",
  },
  REVIEWING: {
    label: "Reviewing",
    color: "bg-blue-100 text-blue-700 border-blue-200",
  },
  INTERVIEWING: {
    label: "Interviewing",
    color: "bg-purple-100 text-purple-700 border-purple-200",
  },
  OFFERED: {
    label: "Offered",
    color: "bg-green-100 text-green-700 border-green-200",
  },
  REJECTED: {
    label: "Rejected",
    color: "bg-red-100 text-red-700 border-red-200",
  },
  WITHDRAWN: {
    label: "Withdrawn",
    color: "bg-gray-100 text-gray-700 border-gray-200",
  },
} as const;

// statuses the employer can manually set (not PENDING, not WITHDRAWN)
export const EMPLOYER_STATUSES = [
  "REVIEWING",
  "INTERVIEWING",
  "OFFERED",
  "REJECTED",
] as const;
