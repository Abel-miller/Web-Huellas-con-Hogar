import { Injectable } from '@nestjs/common';
import type { User } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service.js';
import type { AuthUser } from './auth-user.js';

export interface UserResponse extends AuthUser {
  active: boolean;
  createdAt: Date;
}

type UserRow = Omit<User, 'passwordHash'>;

const publicFields = {
  id: true,
  email: true,
  name: true,
  role: true,
  active: true,
  createdAt: true,
} as const;

export function toAuthUser(u: Pick<User, 'id' | 'email' | 'name' | 'role'>): AuthUser {
  return { id: u.id, email: u.email, name: u.name, role: u.role === 'ADMIN' ? 'admin' : 'staff' };
}

export function toUserResponse(u: UserRow): UserResponse {
  return { ...toAuthUser(u), active: u.active, createdAt: u.createdAt };
}

/** Único lugar que lee `passwordHash`: el resto de la app recibe usuarios sin él. */
@Injectable()
export class UsersRepository {
  constructor(private readonly prisma: PrismaService) {}

  /** Solo usuarios activos: desactivar a alguien corta su acceso en la siguiente petición. */
  async findActiveById(id: string): Promise<AuthUser | null> {
    const user = await this.prisma.user.findFirst({ where: { id, active: true } });
    return user ? toAuthUser(user) : null;
  }

  async findCredentials(email: string): Promise<{ user: AuthUser; passwordHash: string } | null> {
    const found = await this.prisma.user.findFirst({ where: { email: email.toLowerCase(), active: true } });
    return found ? { user: toAuthUser(found), passwordHash: found.passwordHash } : null;
  }

  async list(): Promise<UserResponse[]> {
    const rows = await this.prisma.user.findMany({ select: publicFields, orderBy: { createdAt: 'asc' } });
    return rows.map(toUserResponse);
  }

  async create(data: { email: string; name: string; role: 'ADMIN' | 'STAFF'; passwordHash: string }) {
    const row = await this.prisma.user.create({ data, select: publicFields });
    return toUserResponse(row);
  }
}
