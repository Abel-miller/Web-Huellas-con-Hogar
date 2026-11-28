"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Field, inputClass } from "@/components/ui/Field";

export function LoginForm() {
  const router = useRouter();
  const [errors, setErrors] = useState<{ email?: string; password?: string; form?: string }>({});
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
    try {
      const res = await fetch("/api/sesion", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (!res.ok) {
        const body = (await res.json().catch(() => null)) as { message?: string } | null;
        setErrors({ form: body?.message || "Correo o contraseña incorrectos." });
        return;
      }
      router.push("/admin");
      router.refresh();
    } catch {
      setErrors({ form: "No se pudo conectar con el servidor. Intenta otra vez." });
    } finally {
      setSending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      {errors.form && (
        <p role="alert" className="rounded-2xl border-2 border-danger/40 bg-danger/10 p-3 text-sm font-semibold text-danger">
          {errors.form}
        </p>
      )}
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
