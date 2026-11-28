import { NextResponse } from "next/server";
import { apiFetch, ApiError } from "@/lib/api/client";
import { getSessionToken, clearSessionToken } from "@/server/session";

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const token = await getSessionToken();
  if (!token) return NextResponse.json({ message: "No autenticado" }, { status: 401 });
  const body = await request.json().catch(() => null);
  try {
    const result = await apiFetch(`/admin/adoption-requests/${id}/status`, {
      method: "PATCH",
      token,
      body: JSON.stringify(body),
      cache: "no-store",
    });
    return NextResponse.json(result);
  } catch (error) {
    if (error instanceof ApiError) {
      if (error.statusCode === 401) await clearSessionToken();
      return NextResponse.json({ message: error.message }, { status: error.statusCode });
    }
    return NextResponse.json({ message: "Error interno" }, { status: 500 });
  }
}