import { ConflictException, Injectable } from '@nestjs/common';
import { PasswordHasher } from '@nestjs/authentication';
import { isUniqueViolation } from '../../common/prisma-errors.js';
import type { AuthUser } from './auth-user.js';
import type { CreateUser } from './users.schemas.js';
import { UsersRepository, type UserResponse } from './users.repository.js';

@Injectable()
export class UsersService {
  constructor(
    private readonly repository: UsersRepository,
    private readonly passwordHasher: PasswordHasher,
  ) {}

  findActiveById(id: string): Promise<AuthUser | null> {
    return this.repository.findActiveById(id);
  }

  /**
   * Devuelve el usuario si el correo y la contraseña son correctos, o null.
   * `verify` compara contra un hash falso cuando el correo no existe, así tarda lo mismo
   * y no revela qué correos están registrados.
   */
  async verifyCredentials(email: string, password: string): Promise<AuthUser | null> {
    const found = await this.repository.findCredentials(email);
    const valid = await this.passwordHasher.verify(password, found?.passwordHash);
    return valid && found ? found.user : null;
  }

  list(): Promise<UserResponse[]> {
    return this.repository.list();
  }

  async create(input: CreateUser): Promise<UserResponse> {
    const passwordHash = await this.passwordHasher.hash(input.password);
    try {
      return await this.repository.create({
        email: input.email,
        name: input.name,
        role: input.role === 'admin' ? 'ADMIN' : 'STAFF',
        passwordHash,
      });
    } catch (error) {
      if (isUniqueViolation(error)) throw new ConflictException('Ya existe un usuario con ese correo');
      throw error;
    }
  }
}
