import { proxyAdminRequest } from "@/server/backend-proxy";

export async function POST(request: Request) {
  return proxyAdminRequest(request, "/admin/animals", "POST");
}
