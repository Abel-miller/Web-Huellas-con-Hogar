import { proxyAdminMultipart } from "@/server/backend-proxy";

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return proxyAdminMultipart(request, `/admin/animals/${encodeURIComponent(id)}/media`);
}
