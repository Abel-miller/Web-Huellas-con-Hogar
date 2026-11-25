export const inputClass =
  "mt-1.5 w-full rounded-xl border-2 border-ink/30 bg-card px-4 py-3 text-base text-ink placeholder:text-cocoa/70 transition-colors hover:border-ink/55 focus:border-ink focus:outline-none aria-[invalid=true]:border-danger";

interface FieldProps {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}

/** Campo de formulario con etiqueta, ayuda y mensaje de error accesibles. */
export function Field({ id, label, error, hint, children }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="font-display font-bold text-ink">
        {label}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="text-sm text-cocoa">
          {hint}
        </p>
      )}
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm font-bold text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
