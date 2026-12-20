import type { RequestStatus } from "./request";

export interface ReportGoals {
  profiles: number;
  responsePct: number;
}

export interface ReportSummary {
  activeProfiles: number;
  totalRequests: number;
  newRequests: number;
  overdueRequests: number;
  respondedInTimePct: number;
  formalizedAdoptions: number;
  byStatus: Record<RequestStatus, number>;
  goals: ReportGoals;
}
