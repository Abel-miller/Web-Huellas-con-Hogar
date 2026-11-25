import type { LucideIcon } from "lucide-react";

type Tone = "default" | "alert" | "good";

const tones: Record<Tone, { card: string; chip: string }> = {
  default: { card: "border-ink", chip: "bg-sky text-ink" },
  alert: { card: "border-danger", chip: "bg-danger text-white" },
  good: { card: "border-success", chip: "bg-success text-white" },
};

interface StatCardProps {
  label: string;
  value: string | number;
  hint?: string;
  tone?: Tone;
  icon?: LucideIcon;
}

/** Una cifra del panel, con forma de cromo: borde troquelado y número grande. */
export function StatCard({ label, value, hint, tone = "default", icon: Icon }: StatCardProps) {
  const t = tones[tone];
  return (
    <div className={`flex flex-col rounded-[22px] border-2 bg-card p-5 shadow-stuck ${t.card}`}>
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-bold text-cocoa">{label}</p>
        {Icon && (
          <span className={`flex size-9 shrink-0 items-center justify-center rounded-full border-2 border-ink ${t.chip}`}>
            <Icon aria-hidden="true" className="size-[18px]" />
          </span>
        )}
      </div>
      <p className="tabular mt-2 font-display text-5xl leading-none font-extrabold text-ink">{value}</p>
      {hint && <p className="mt-2 text-sm text-cocoa">{hint}</p>}
    </div>
  );
}
