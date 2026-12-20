import { Test } from '@nestjs/testing';
import type { INestApplication } from '@nestjs/common';
import { PasswordHasher } from '@nestjs/authentication';
import request from 'supertest';
import { AppModule } from '../src/app.module.js';
import { configureApp } from '../src/configure-app.js';
import { MEDIA_STORAGE, type MediaStorage } from '../src/modules/photos/media-storage.port.js';
import { PrismaService } from '../src/prisma/prisma.service.js';

const animalRow = {
  id: '3f1d9c1e-6a7b-4f5e-9d2a-1b2c3d4e5f60',
  name: 'Max',
  species: 'DOG',
  breed: null,
  sex: 'MALE',
  ageMonths: 26,
  size: 'MEDIUM',
  temperament: ['Juguetón'],
  description: 'Un perro muy cariñoso que busca familia.',
  vaccinated: true,
  sterilized: true,
  status: 'AVAILABLE',
  intakeDate: null,
  createdAt: new Date('2027-02-01T10:00:00Z'),
  updatedAt: new Date('2027-02-01T10:00:00Z'),
  photos: [{ id: 'p2', animalId: 'x', url: '/b.jpg', position: 1 }, { id: 'p1', animalId: 'x', url: '/a.jpg', position: 0 }],
};

const REQUEST_ID = '8a6e0f52-2c1d-4a3b-8f7e-5d4c3b2a1908';
const detailRow = {
  id: REQUEST_ID,
  trackingCode: 'HCH-ABC234',
  animalId: animalRow.id,
  animal: { id: animalRow.id, name: 'Max' },
  applicantName: 'Ana Torres',
  phone: '0990000001',
  email: 'ana@example.com',
  housingType: 'Departamento',
  hasOtherPets: false,
  petExperience: null,
  message: null,
  consentAcceptedAt: new Date('2027-02-23T09:00:00Z'),
  status: 'IN_REVIEW',
  createdAt: new Date('2027-02-23T09:00:00Z'),
  firstResponseAt: new Date('2027-02-24T09:00:00Z'),
  updatedAt: new Date('2027-02-24T09:00:00Z'),
  notes: [],
  history: [{ id: 'h1', requestId: REQUEST_ID, fromStatus: null, toStatus: 'RECEIVED', changedBy: null, changedAt: new Date('2027-02-23T09:00:00Z'), user: null }],
};

const PASSWORD = 'clave-de-prueba-123';

describe('API (e2e, base de datos simulada)', () => {
  let app: INestApplication;
  let prisma: ReturnType<typeof buildPrismaMock>;
  let storage: { save: ReturnType<typeof vi.fn>; delete: ReturnType<typeof vi.fn> };
  let adminToken: string;
  let staffToken: string;

  function buildPrismaMock() {
    const tx = {
      adoptionRequest: { updateMany: vi.fn().mockResolvedValue({ count: 1 }) },
      requestStatusHistory: { create: vi.fn().mockResolvedValue({}) },
      animal: { updateMany: vi.fn().mockResolvedValue({ count: 1 }), update: vi.fn() },
      animalPhoto: { delete: vi.fn(), findMany: vi.fn().mockResolvedValue([]), update: vi.fn() },
    };
    return {
      tx,
      $queryRaw: vi.fn().mockResolvedValue([{ '?column?': 1 }]),
      $transaction: vi.fn((arg: unknown) => {
        if (typeof arg === 'function') return (arg as (t: typeof tx) => unknown)(tx);
        return Promise.all(arg as Promise<unknown>[]);
      }),
      user: { findFirst: vi.fn(), findMany: vi.fn().mockResolvedValue([]), create: vi.fn() },
      animal: { findMany: vi.fn(), findFirst: vi.fn(), findUnique: vi.fn(), create: vi.fn(), update: vi.fn(), count: vi.fn() },
      animalPhoto: {
        findMany: vi.fn().mockResolvedValue([]),
        findFirst: vi.fn(),
        create: vi.fn(),
        updateMany: vi.fn().mockResolvedValue({ count: 1 }),
      },
      adoptionRequest: { findUnique: vi.fn(), findMany: vi.fn(), create: vi.fn(), updateMany: vi.fn() },
      requestNote: { create: vi.fn() },
    };
  }

  beforeAll(async () => {
    prisma = buildPrismaMock();
    storage = {
      save: vi.fn(async ({ animalId, extension }: { animalId: string; extension: string }) => ({
        key: `animals/${animalId}/mock.${extension}`,
        url: `/uploads/animals/${animalId}/mock.${extension}`,
      })),
      delete: vi.fn().mockResolvedValue(undefined),
    };
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(PrismaService)
      .useValue(prisma)
      .overrideProvider(MEDIA_STORAGE)
      .useValue(storage satisfies MediaStorage)
      // El costo por defecto del hash (~0.3 s y 128 MiB) alarga las pruebas sin aportar nada.
      .overrideProvider(PasswordHasher)
      .useValue(new PasswordHasher({ logN: 10 }))
      .compile();

    app = moduleRef.createNestApplication();
    configureApp(app);
    await app.init();

    const passwordHash = await app.get(PasswordHasher).hash(PASSWORD);
    const users = {
      'admin-id': { id: 'admin-id', email: 'admin@example.com', name: 'Admin', role: 'ADMIN', active: true, passwordHash },
      'staff-id': { id: 'staff-id', email: 'staff@example.com', name: 'Carla', role: 'STAFF', active: true, passwordHash },
    };
    prisma.user.findFirst.mockImplementation(({ where }: { where: { id?: string; email?: string } }) =>
      Promise.resolve(Object.values(users).find((u) => u.id === where.id || u.email === where.email) ?? null),
    );

    const login = async (email: string) =>
      (await request(app.getHttpServer()).post('/api/auth/login').send({ email, password: PASSWORD })).body.accessToken as string;
    adminToken = await login('admin@example.com');
    staffToken = await login('staff@example.com');
  });

  afterAll(() => app.close());

  describe('salud', () => {
    it('GET /health responde 200 sin tocar la base de datos', async () => {
      await request(app.getHttpServer()).get('/health').expect(200, { status: 'ok' });
    });

    it('GET /ready responde 200 con base de datos y 503 sin ella', async () => {
      await request(app.getHttpServer()).get('/ready').expect(200);
      prisma.$queryRaw.mockRejectedValueOnce(new Error('sin conexión'));
      await request(app.getHttpServer()).get('/ready').expect(503);
    });
  });

  describe('catálogo público', () => {
    it('lista animales con la forma que espera el frontend', async () => {
      prisma.animal.findMany.mockResolvedValueOnce([animalRow]);
      const res = await request(app.getHttpServer()).get('/api/animals?species=dog').expect(200);
      expect(res.body[0]).toMatchObject({
        name: 'Max',
        species: 'dog',
        sex: 'male',
        size: 'medium',
        status: 'available',
        breed: '',
        photos: ['/a.jpg', '/b.jpg'],
      });
      expect(['olive', 'blush', 'cream', 'brown']).toContain(res.body[0].tone);
    });

    it('rechaza un id que no es UUID con 400', async () => {
      await request(app.getHttpServer()).get('/api/animals/max').expect(400);
    });

    it('devuelve 404 si el animal no está publicado', async () => {
      prisma.animal.findFirst.mockResolvedValueOnce(null);
      await request(app.getHttpServer()).get(`/api/animals/${animalRow.id}`).expect(404);
    });
  });

  describe('solicitudes públicas', () => {
    const valid = {
      animalId: animalRow.id,
      applicantName: 'Ana Torres',
      phone: '0990000001',
      email: 'ana@example.com',
      housingType: 'Departamento',
      consentAccepted: true,
    };

    it('exige el consentimiento de privacidad', async () => {
      await request(app.getHttpServer())
        .post('/api/adoption-requests')
        .send({ ...valid, consentAccepted: false })
        .expect(400);
    });

    it('registra la solicitud y devuelve solo el código de seguimiento', async () => {
      prisma.animal.findFirst.mockResolvedValueOnce({ id: animalRow.id, name: 'Max' });
      prisma.adoptionRequest.create.mockImplementationOnce(({ data }: { data: { trackingCode: string } }) =>
        Promise.resolve({ ...detailRow, trackingCode: data.trackingCode }),
      );
      const res = await request(app.getHttpServer()).post('/api/adoption-requests').send(valid).expect(201);
      expect(res.body).toEqual({ trackingCode: expect.stringMatching(/^HCH-[A-Z0-9]{6}$/) });
    });

    it('no admite solicitar un animal no disponible', async () => {
      prisma.animal.findFirst.mockResolvedValueOnce(null);
      await request(app.getHttpServer()).post('/api/adoption-requests').send(valid).expect(404);
    });
  });

  describe('autenticación y permisos', () => {
    it('rechaza credenciales incorrectas con 401', async () => {
      await request(app.getHttpServer())
        .post('/api/auth/login')
        .send({ email: 'admin@example.com', password: 'otra-clave-incorrecta' })
        .expect(401);
    });

    it('las rutas del panel exigen sesión', async () => {
      await request(app.getHttpServer()).get('/api/admin/animals').expect(401);
      await request(app.getHttpServer()).get('/api/admin/adoption-requests').expect(401);
    });

    it('GET /api/auth/me devuelve al usuario sin el hash', async () => {
      const res = await request(app.getHttpServer()).get('/api/auth/me').set('Authorization', `Bearer ${adminToken}`).expect(200);
      expect(res.body).toEqual({ id: 'admin-id', email: 'admin@example.com', name: 'Admin', role: 'admin' });
    });

    it('solo el administrador gestiona usuarios', async () => {
      await request(app.getHttpServer()).get('/api/admin/users').set('Authorization', `Bearer ${adminToken}`).expect(200);
      await request(app.getHttpServer()).get('/api/admin/users').set('Authorization', `Bearer ${staffToken}`).expect(403);
    });
  });

  describe('revisión de solicitudes (panel)', () => {
    const patch = (to: string) =>
      request(app.getHttpServer())
        .patch(`/api/admin/adoption-requests/${REQUEST_ID}/status`)
        .set('Authorization', `Bearer ${staffToken}`)
        .send({ status: to });

    it('rechaza saltarse pasos con 409', async () => {
      prisma.adoptionRequest.findUnique.mockResolvedValueOnce({ id: REQUEST_ID, status: 'RECEIVED', animalId: animalRow.id });
      const res = await patch('approved').expect(409);
      expect(prisma.$transaction).not.toHaveBeenCalled();
      expect(res.body.message).toContain('received');
    });

    it('aplica un cambio válido, registra el historial y fija la primera respuesta', async () => {
      prisma.adoptionRequest.findUnique
        .mockResolvedValueOnce({ id: REQUEST_ID, status: 'RECEIVED', animalId: animalRow.id })
        .mockResolvedValueOnce(detailRow);
      const res = await patch('in_review').expect(200);

      expect(prisma.tx.adoptionRequest.updateMany).toHaveBeenCalledWith(
        expect.objectContaining({ where: { id: REQUEST_ID, status: 'RECEIVED' }, data: { status: 'IN_REVIEW' } }),
      );
      expect(prisma.tx.adoptionRequest.updateMany).toHaveBeenCalledWith(
        expect.objectContaining({ where: { id: REQUEST_ID, firstResponseAt: null } }),
      );
      expect(prisma.tx.requestStatusHistory.create).toHaveBeenCalledWith({
        data: expect.objectContaining({ fromStatus: 'RECEIVED', toStatus: 'IN_REVIEW', changedBy: 'staff-id' }),
      });
      expect(res.body.status).toBe('in_review');
      expect(res.body.history[0].by).toBe('Sistema');
    });

    it('responde 409 si otra persona cambió el estado mientras tanto', async () => {
      prisma.adoptionRequest.findUnique.mockResolvedValueOnce({ id: REQUEST_ID, status: 'RECEIVED', animalId: animalRow.id });
      prisma.tx.adoptionRequest.updateMany.mockResolvedValueOnce({ count: 0 });
      await patch('in_review').expect(409);
    });
  });

  describe('medios de animales (panel)', () => {
    const MEDIA_A = '11111111-1111-4111-8111-111111111111';
    const MEDIA_B = '22222222-2222-4222-8222-222222222222';
    const pngBuffer = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x00]);
    const mp4Buffer = Buffer.from([0x00, 0x00, 0x00, 0x18, ...Buffer.from('ftypisom'), 0x00, 0x00]);

    it('exige sesión para gestionar medios', async () => {
      await request(app.getHttpServer()).get(`/api/admin/animals/${animalRow.id}/media`).expect(401);
      await request(app.getHttpServer())
        .post(`/api/admin/animals/${animalRow.id}/media`)
        .attach('file', pngBuffer, { filename: 'foto.png', contentType: 'image/png' })
        .expect(401);
    });

    it('sube una foto PNG válida y devuelve 201', async () => {
      prisma.animal.findUnique.mockResolvedValueOnce({ id: animalRow.id });
      prisma.animalPhoto.findMany.mockResolvedValueOnce([]);
      prisma.animalPhoto.create.mockImplementationOnce(({ data }: { data: Record<string, unknown> }) =>
        Promise.resolve({ id: MEDIA_A, ...data, createdAt: new Date('2027-02-24T10:00:00Z') }),
      );

      const res = await request(app.getHttpServer())
        .post(`/api/admin/animals/${animalRow.id}/media`)
        .set('Authorization', `Bearer ${staffToken}`)
        .attach('file', pngBuffer, { filename: 'foto.png', contentType: 'image/png' })
        .expect(201);

      expect(res.body).toMatchObject({
        id: MEDIA_A,
        type: 'photo',
        mimeType: 'image/png',
        position: 0,
        url: `/uploads/animals/${animalRow.id}/mock.png`,
      });
    });

    it('sube un video MP4 válido y devuelve 201', async () => {
      prisma.animal.findUnique.mockResolvedValueOnce({ id: animalRow.id });
      prisma.animalPhoto.findMany.mockResolvedValueOnce([]);
      prisma.animalPhoto.create.mockImplementationOnce(({ data }: { data: Record<string, unknown> }) =>
        Promise.resolve({ id: MEDIA_B, ...data, createdAt: new Date('2027-02-24T10:05:00Z') }),
      );

      const res = await request(app.getHttpServer())
        .post(`/api/admin/animals/${animalRow.id}/media`)
        .set('Authorization', `Bearer ${staffToken}`)
        .attach('file', mp4Buffer, { filename: 'video.mp4', contentType: 'video/mp4' })
        .expect(201);

      expect(res.body).toMatchObject({
        id: MEDIA_B,
        type: 'video',
        mimeType: 'video/mp4',
        position: 0,
        url: `/uploads/animals/${animalRow.id}/mock.mp4`,
      });
    });

    it('rechaza un archivo falsificado (SVG renombrado a JPG) con 400', async () => {
      prisma.animal.findUnique.mockResolvedValueOnce({ id: animalRow.id });
      const svg = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>');

      await request(app.getHttpServer())
        .post(`/api/admin/animals/${animalRow.id}/media`)
        .set('Authorization', `Bearer ${staffToken}`)
        .attach('file', svg, { filename: 'trucho.jpg', contentType: 'image/jpeg' })
        .expect(400);
    });

    it('rechaza con 409 cuando se supera el cupo de videos por animal', async () => {
      prisma.animal.findUnique.mockResolvedValueOnce({ id: animalRow.id });
      prisma.animalPhoto.findMany.mockResolvedValueOnce([
        { id: MEDIA_A, type: 'VIDEO' },
        { id: MEDIA_B, type: 'VIDEO' },
      ]);

      await request(app.getHttpServer())
        .post(`/api/admin/animals/${animalRow.id}/media`)
        .set('Authorization', `Bearer ${staffToken}`)
        .attach('file', mp4Buffer, { filename: 'video3.mp4', contentType: 'video/mp4' })
        .expect(409);
    });

    it('reordena medios atómicamente y rechaza listas incompletas', async () => {
      prisma.animal.findUnique.mockResolvedValue({ id: animalRow.id });
      prisma.animalPhoto.findMany
        .mockResolvedValueOnce([{ id: MEDIA_A }, { id: MEDIA_B }])
        .mockResolvedValueOnce([
          { id: MEDIA_B, url: '/b.mp4', type: 'VIDEO', mimeType: 'video/mp4', sizeBytes: 12, position: 0 },
          { id: MEDIA_A, url: '/a.png', type: 'PHOTO', mimeType: 'image/png', sizeBytes: 10, position: 1 },
        ]);

      const res = await request(app.getHttpServer())
        .patch(`/api/admin/animals/${animalRow.id}/media/reorder`)
        .set('Authorization', `Bearer ${staffToken}`)
        .send({ mediaIds: [MEDIA_B, MEDIA_A] })
        .expect(200);

      expect(res.body.map((item: { id: string }) => item.id)).toEqual([MEDIA_B, MEDIA_A]);

      prisma.animalPhoto.findMany.mockResolvedValueOnce([{ id: MEDIA_A }, { id: MEDIA_B }]);
      await request(app.getHttpServer())
        .patch(`/api/admin/animals/${animalRow.id}/media/reorder`)
        .set('Authorization', `Bearer ${staffToken}`)
        .send({ mediaIds: [MEDIA_A] })
        .expect(400);
    });

    it('elimina un medio, compacta posiciones y borra del almacenamiento', async () => {
      prisma.animal.findUnique.mockResolvedValueOnce({ id: animalRow.id });
      prisma.animalPhoto.findFirst.mockResolvedValueOnce({
        id: MEDIA_A,
        animalId: animalRow.id,
        url: `/uploads/animals/${animalRow.id}/mock.png`,
      });
      prisma.tx.animalPhoto.findMany.mockResolvedValueOnce([{ id: MEDIA_B }]);

      await request(app.getHttpServer())
        .delete(`/api/admin/animals/${animalRow.id}/media/${MEDIA_A}`)
        .set('Authorization', `Bearer ${staffToken}`)
        .expect(204);

      expect(prisma.tx.animalPhoto.delete).toHaveBeenCalledWith({ where: { id: MEDIA_A } });
      expect(storage.delete).toHaveBeenCalledWith(`/uploads/animals/${animalRow.id}/mock.png`);
    });
  });
});
