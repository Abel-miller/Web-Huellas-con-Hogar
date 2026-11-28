import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface PageHeaderProps {
  title: string;
  description?: string;
  subtitle?: string;
  backHref?: string;
  action?: React.ReactNode;
}

export function PageHeader({ title, description, subtitle, backHref, action }: PageHeaderProps) {
  const text = description ?? subtitle;
  return (
    <div className="mb-8 border-b-2 border-dashed border-ink/20 pb-6">
      {backHref && (
        <Link href={backHref} className="mb-3 inline-flex items-center gap-1.5 text-sm font-bold text-cocoa hover:text-ink">
          <ArrowLeft aria-hidden="true" className="size-4" />
          Volver
        </Link>
      )}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl leading-none font-extrabold text-ink sm:text-5xl">{title}</h1>
          {text && <p className="mt-2 max-w-2xl text-cocoa">{text}</p>}
        </div>
        {action}
      </div>
    </div>
  );
}
