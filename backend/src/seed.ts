import { NestFactory } from '@nestjs/core';
import { PasswordHasher } from '@nestjs/authentication';
import { AppModule } from './app.module.js';
import { PrismaService } from './prisma/prisma.service.js';
import { sampleAnimals } from './seed/sample-animals.js';

/**
 * Datos iniciales. Se ejecuta con `npm run build && npm run seed`.
 *   SEED_ADMIN_EMAIL y SEED_ADMIN_PASSWORD  → crea el primer administrador (si no existe)
 *   SEED_SAMPLE_DATA=true                   → carga animales de ejemplo (solo si no hay ninguno)
 * La contraseña nunca se imprime ni se guarda en claro.
 */
const app = await NestFactory.createApplicationContext(AppModule, { logger: ['error', 'warn'] });

try {
  const prisma = app.get(PrismaService);
  const hasher = app.get(PasswordHasher);

  const email = process.env.SEED_ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.SEED_ADMIN_PASSWORD;
  if (!email || !password) {
    throw new Error('Define SEED_ADMIN_EMAIL y SEED_ADMIN_PASSWORD en tu .env para crear el administrador.');
  }
  if (password.length < 10) throw new Error('SEED_ADMIN_PASSWORD debe tener al menos 10 caracteres.');

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    console.log(`El administrador ${email} ya existe: no se modifica.`);
  } else {
    await prisma.user.create({
      data: { email, name: 'Administrador', role: 'ADMIN', passwordHash: await hasher.hash(password) },
    });
    console.log(`Administrador creado: ${email}`);
  }

  if (process.env.SEED_SAMPLE_DATA === 'true') {
    if ((await prisma.animal.count()) > 0) {
      console.log('Ya hay animales: no se cargan los de ejemplo.');
    } else {
      await prisma.animal.createMany({ data: sampleAnimals });
      console.log(`Animales de ejemplo cargados: ${sampleAnimals.length}`);
    }
  }
} finally {
  await app.close();
}
