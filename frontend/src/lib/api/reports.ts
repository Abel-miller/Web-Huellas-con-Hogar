import type { ReportSummary } from "@/types/report";
import { adminApiFetch } from "@/server/admin-api";

export async function getReportsSummary(): Promise<ReportSummary> {
  return adminApiFetch<ReportSummary>("/admin/reports/summary");
}
