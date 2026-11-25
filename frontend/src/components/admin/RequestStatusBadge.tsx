import type { RequestStatus } from "@/types/request";
import { requestStatusLabel } from "@/lib/labels";

/** La primera clase de cada estilo es el color de fondo: Reportes la usa para sus barras. */
export const requestStatusStyles: Record<RequestStatus, string> = {
  received: "bg-sky text-ink",
  in_review: "bg-butter text-ink",
  interview: "bg-cocoa text-paper",
  approved: "bg-success text-white",
  rejected: "bg-danger text-white",
  formalized: "bg-ink text-butter",
};

export function RequestStatusBadge({ status }: { status: RequestStatus }) {
  return (
    <span
      className={`inline-block rounded-full border-2 border-ink px-3 py-0.5 font-display text-xs font-bold whitespace-nowrap ${requestStatusStyles[status]}`}
    >
      {requestStatusLabel[status]}
    </span>
  );
}
