"use client";

import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function LogoutButton({ compact = false }: { compact?: boolean }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function logout() {
    setLoading(true);
    try {
      await fetch("/api/sesion", { method: "DELETE" });
    } finally {
      router.push("/admin/login");
      router.refresh();
      setLoading(false);
    }
  }

  if (compact) {
    return (
      <button type="button" onClick={logout} disabled={loading} className="inline-flex items-center gap-1.5 rounded-full border-2 border-paper/30 px-3 py-1.5 text-sm font-bold disabled:opacity-60">
        <LogOut aria-hidden="true" className="size-4" />
        {loading ? "..." : "Salir"}
      </button>
    );
  }

  return (
    <button type="button" onClick={logout} disabled={loading} className="inline-flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-paper/80 transition-colors hover:bg-paper/10 hover:text-paper disabled:opacity-60">
      <LogOut aria-hidden="true" className="size-4" />
      {loading ? "Cerrando..." : "Cerrar sesión"}
    </button>
  );
}