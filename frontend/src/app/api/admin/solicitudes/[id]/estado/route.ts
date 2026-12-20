import { proxyAdminRequest } from "@/server/backend-proxy";

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return proxyAdminRequest(request, `/admin/adoption-requests/${encodeURIComponent(id)}/status`, "PATCH");
}
