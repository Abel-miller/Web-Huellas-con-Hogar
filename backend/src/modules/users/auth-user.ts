/** Usuario autenticado tal como lo ven guards, políticas y controladores. Nunca incluye el hash. */
export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'staff';
}

// Le dice a @nestjs/authentication cuál es nuestro tipo de usuario: @CurrentUser() lo respeta.
declare module '@nestjs/authentication' {
  interface AuthenticationTypes {
    user: AuthUser;
    refreshTokens: false;
  }
}
