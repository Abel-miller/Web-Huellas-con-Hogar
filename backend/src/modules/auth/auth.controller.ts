import { Body, Controller, Get, HttpCode, Post, UnauthorizedException } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser, Public, TokenService } from '@nestjs/authentication';
import { Can } from '@nestjs/authorization';
import { Throttle } from '@nestjs/throttler';
import type { AuthUser } from '../users/auth-user.js';
import { UsersService } from '../users/users.service.js';
import { loginSchema, type Login } from './auth.schemas.js';

@ApiTags('Autenticación')
@Controller('auth')
export class AuthController {
  constructor(
    private readonly users: UsersService,
    private readonly tokens: TokenService,
  ) {}

  /** No crea nada, por eso responde 200 y no 201. Límite estricto contra fuerza bruta. */
  @Public()
  @Throttle({ default: { limit: 5, ttl: 60_000 } })
  @Post('login')
  @HttpCode(200)
  async login(@Body({ schema: loginSchema }) body: Login) {
    const user = await this.users.verifyCredentials(body.email, body.password);
    // Mismo mensaje para correo inexistente y contraseña errónea.
    if (!user) throw new UnauthorizedException('Correo o contraseña incorrectos');
    const { accessToken, expiresIn } = await this.tokens.issue(user.id, { method: 'password' });
    return { accessToken, expiresIn, user };
  }

  @ApiBearerAuth()
  @Can.Anyone()
  @Get('me')
  me(@CurrentUser() user: AuthUser) {
    return user;
  }
}
