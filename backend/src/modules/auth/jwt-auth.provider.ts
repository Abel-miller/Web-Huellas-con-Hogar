import { Injectable } from '@nestjs/common';
import { AuthenticationRegistry, JwtBearerProvider, type JwtClaims } from '@nestjs/authentication';
import type { AuthUser } from '../users/auth-user.js';
import { UsersService } from '../users/users.service.js';

/**
 * Verifica el token Bearer y carga al usuario actual en cada petición: si se desactiva
 * a alguien o cambia su rol, el efecto es inmediato. El rol nunca viaja en el token.
 */
@Injectable()
export class JwtAuth extends JwtBearerProvider<AuthUser> {
  constructor(
    private readonly users: UsersService,
    registry: AuthenticationRegistry,
  ) {
    super();
    registry.registerProvider(this, { order: 1 });
  }

  validate({ sub }: JwtClaims) {
    return sub ? this.users.findActiveById(sub) : null;
  }
}
