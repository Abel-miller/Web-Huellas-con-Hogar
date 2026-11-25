import Link from "next/link";
import type { ButtonHTMLAttributes, ComponentProps } from "react";

/**
 * primary: amarillo, reservado a la acción principal de la pantalla.
 * secondary: contorno granate. ghost: solo texto. inverse: para fondos granate.
 */
type Variant = "primary" | "secondary" | "ghost" | "inverse";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full border-2 font-display font-bold transition-[background-color,color,translate,box-shadow] duration-300 ease-expo active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary: "border-ink bg-butter text-ink shadow-stuck hover:bg-ink hover:text-butter",
  secondary: "border-ink text-ink hover:bg-ink hover:text-paper",
  ghost: "border-transparent text-ink hover:bg-ink/8",
  inverse: "border-paper text-paper hover:bg-paper hover:text-ink",
};

const sizes: Record<Size, string> = {
  md: "px-5 py-2.5 text-base",
  lg: "px-7 py-3.5 text-lg",
};

export function buttonClasses(variant: Variant = "primary", size: Size = "md", extra = "") {
  return `${base} ${variants[variant]} ${sizes[size]} ${extra}`.trim();
}

type ButtonLinkProps = ComponentProps<typeof Link> & { variant?: Variant; size?: Size };

export function ButtonLink({ variant, size, className, ...props }: ButtonLinkProps) {
  return <Link className={buttonClasses(variant, size, className)} {...props} />;
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: Size };

export function Button({ variant, size, className, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={buttonClasses(variant, size, className)} {...props} />;
}
