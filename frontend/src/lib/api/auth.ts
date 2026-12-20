import type { AuthUser } from "@/types/auth";
import { adminApiFetch } from "@/server/admin-api";

export async function getCurrentUser(): Promise<AuthUser> {
  return adminApiFetch<AuthUser>("/auth/me");
}
