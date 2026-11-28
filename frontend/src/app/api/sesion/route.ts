import { NextResponse } from "next/server";
import { apiFetch, ApiError } from "@/lib/api/client";
import { clearSessionToken, setSessionToken } from "@/server/session";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  const password = typeof body?.password === "string" ? body.password : "";

  if (!email || !password) {
    return NextResponse.json({ message: "Correo y contraseña son obligatorios." }, { status: 400 });
  }

  try {
    const result = await apiFetch<{ accessToken: string; expiresIn: string; user: { id: string; email: string; name: string; role: string } }>(
      "/auth/login",
      {
        method: "POST",
        body: JSON.stringify({ email, password }),
        cache: "no-store",
      },
    );
    await setSessionToken(result.accessToken);
    return NextResponse.json({ user: result.user, expiresIn: result.expiresIn });
  } catch (error) {
    if (error instanceof ApiError) {
      return NextResponse.json({ message: error.message }, { status: error.statusCode });
    }
    return NextResponse.json({ message: "No se pudo iniciar sesión." }, { status: 500 });
  }
}

export async function DELETE() {
  await clearSessionToken();
  return NextResponse.json({ ok: true });
}
