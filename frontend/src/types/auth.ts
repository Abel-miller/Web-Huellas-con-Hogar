export type UserRole = "admin" | "staff";

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: UserRole;
}
