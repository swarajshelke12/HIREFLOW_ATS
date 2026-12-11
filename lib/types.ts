/**
 * HIREFLOW ATS - Minimal Type Definitions
 */

export interface CountryConfig {
  code: string;
  label: string;
  countryName?: string;
  flag?: string;
  maxLength: number;
  placeholder: string;
}

export interface SubmissionReceipt {
  referenceId: string;
  candidateName: string;
  email: string;
  phone: string;
  roleTitle: string;
  submittedAt: string;
}

export type PortalTab = "apply" | "roles" | "process";

export type IntakeDatasetMode = "demo" | "worst" | "empty";

export interface HiringLead {
  name: string;
  email: string;
  title?: string;
  avatarUrl?: string;
}

export interface RoleOpening {
  id: string;
  code: string;
  title: string;
  department?: string;
  location?: string;
  compensation?: string;
  status: "Open" | "Urgent" | "Closing Soon";
  applicantCount: number;
  openSeats: number;
  postedAt: string;
  lead: HiringLead;
}

export interface HiringStage {
  step: string;
  title: string;
  sla: string;
  summary: string;
}

export interface CandidateDraft {
  name: string;
  countryCode: string;
  phone: string;
  email: string;
  sampleResumeName?: string;
  sampleResumeSizeBytes?: number;
}

export interface PortalDataset {
  mode: IntakeDatasetMode;
  roles: RoleOpening[];
  stages: HiringStage[];
  draft: CandidateDraft;
}
