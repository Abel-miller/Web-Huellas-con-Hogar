interface PageHeaderProps {
  title: string;
  description?: string;
  action?: React.ReactNode;
}

export function PageHeader({ title, description, action }: PageHeaderProps) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b-2 border-dashed border-ink/20 pb-6">
      <div>
        <h1 className="font-display text-4xl leading-none font-extrabold text-ink sm:text-5xl">{title}</h1>
        {description && <p className="mt-2 max-w-2xl text-cocoa">{description}</p>}
      </div>
      {action}
    </div>
  );
}
