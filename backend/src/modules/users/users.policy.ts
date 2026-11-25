import { Policy } from '@nestjs/authorization';
import type { AuthUser } from './auth-user.js';

/** Quién puede gestionar usuarios del panel: solo administradores. */
@Policy()
export class UsersPolicy {
  manage(user: AuthUser | null): boolean {
    return user?.role === 'admin';
  }
}
