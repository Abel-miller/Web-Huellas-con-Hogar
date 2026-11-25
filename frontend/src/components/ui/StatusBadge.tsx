import type { AnimalStatus } from "@/types/animal";
import { statusLabel } from "@/lib/labels";

// El amarillo marca solo lo disponible ahora.
const styles: Record<AnimalStatus, string> = {
  draft: "border-ink/40 bg-card text-cocoa",
  available: "border-ink bg-butter text-ink",
  in_process: "border-ink bg-sky text-ink",
  adopted: "border-cocoa bg-cocoa text-paper",
  unavailable: "border-ink bg-ink text-paper",
};

export function StatusBadge({ status }: { status: AnimalStatus }) {
  return (
    <span className={`inline-block rounded-full border-2 px-3 py-0.5 font-display text-xs font-bold ${styles[status]}`}>
      {statusLabel[status]}
    </span>
  );
}
