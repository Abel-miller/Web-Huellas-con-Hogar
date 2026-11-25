"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Field, inputClass } from "@/components/ui/Field";

export function LoginForm() {
  const router = useRouter();
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [sending, setSending] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const email = String(data.get("email") ?? "").trim();
    const password = String(data.get("password") ?? "");

    const next: typeof errors = {};
    if (!/^\S+@\S+\.\S+$/.test(email)) next.email = "Escribe tu correo institucional.";
    if (password.length < 1) next.password = "Escribe tu contraseña.";
    setErrors(next);
    if (next.email) return document.getElementById("email")?.focus();
    if (next.password) return document.getElementById("password")?.focus();

    setSending(true);
    // TODO(Dev 2): POST /api/auth/login, guardar la sesión (cookie httpOnly) y manejar
    // credenciales inválidas. Por ahora cualquier dato válido entra en modo demostración.
    await new Promise((r) => setTimeout(r, 400));
    router.push("/admin");
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <p className="rounded-2xl border-2 border-dashed border-ink/30 bg-sky/40 p-3 text-sm font-semibold text-ink">
        Modo demostración: el acceso aún no está conectado al servidor. Puedes entrar con cualquier correo y
        contraseña.
      </p>
      <Field id="email" label="Correo" error={errors.email}>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="username"
          className={inputClass}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? "email-error" : undefined}
        />
      </Field>
      <Field id="password" label="Contraseña" error={errors.password}>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          className={inputClass}
          aria-invalid={errors.password ? true : undefined}
          aria-describedby={errors.password ? "password-error" : undefined}
        />
      </Field>
      <Button type="submit" size="lg" disabled={sending} className="w-full">
        {sending ? "Entrando…" : "Entrar"}
      </Button>
    </form>
  );
}
