import { NextResponse } from "next/server";
import { apiFetch, ApiError, getApiUrl } from "@/lib/api/client";
import { clearSessionToken, getSessionToken } from "./session";

type MutationMethod = "POST" | "PATCH" | "PUT" | "DELETE";

export async function proxyAdminRequest(request: Request, backendPath: string, method: MutationMethod) {
  const token = await getSessionToken();
  if (!token) {
    return NextResponse.json({ message: "Tu sesión expiró. Vuelve a iniciar sesión." }, { status: 401 });
  }

  const body = method === "DELETE" ? null : await request.json().catch(() => null);
  try {
    const result = await apiFetch(backendPath, {
      method,
      token,
      body: body === null ? undefined : JSON.stringify(body),
      cache: "no-store",
    });
    if (method === "DELETE" && result === undefined) {
      return new NextResponse(null, { status: 204 });
    }
    return NextResponse.json(result ?? { ok: true }, { status: method === "POST" ? 201 : 200 });
  } catch (error) {
    if (error instanceof ApiError) {
      if (error.statusCode === 401) await clearSessionToken();
      return NextResponse.json({ message: error.message }, { status: error.statusCode });
    }
    return NextResponse.json({ message: "No se pudo completar la operación en el servidor." }, { status: 500 });
  }
}

export async function proxyAdminMultipart(request: Request, backendPath: string) {
  const token = await getSessionToken();
  if (!token) {
    return NextResponse.json({ message: "Tu sesión expiró. Vuelve a iniciar sesión." }, { status: 401 });
  }

  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.includes("multipart/form-data")) {
    return NextResponse.json({ message: "Envía el archivo como multipart/form-data." }, { status: 400 });
  }

  try {
    const payload = await request.arrayBuffer();
    const response = await fetch(getApiUrl(backendPath), {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": contentType,
      },
      body: payload,
      cache: "no-store",
    });

    if (response.status === 401) await clearSessionToken();

    const responseType = response.headers.get("content-type") ?? "";
    const body = responseType.includes("application/json")
      ? await response.json().catch(() => null)
      : { message: (await response.text().catch(() => "")) || response.statusText };

    return NextResponse.json(body ?? { ok: response.ok }, { status: response.status });
  } catch {
    return NextResponse.json({ message: "No se pudo subir el archivo al servidor." }, { status: 500 });
  }
}
