import { proxyAdminRequest } from "@/server/backend-proxy";

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string; mediaId: string }> },
) {
  const { id, mediaId } = await params;
  return proxyAdminRequest(
    request,
    `/admin/animals/${encodeURIComponent(id)}/media/${encodeURIComponent(mediaId)}`,
    "DELETE",
  );
}
