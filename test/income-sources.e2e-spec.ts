import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';
import { PrismaService } from '../src/prisma/prisma.service';

describe('Income Sources (e2e)', () => {
  let app: INestApplication;
  let prisma: PrismaService;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.setGlobalPrefix('api');
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );
    await app.init();

    prisma = app.get(PrismaService);
  });

  afterAll(async () => {
    await app.close();
  });

  describe('GET /api/v1/income-sources', () => {
    it('should return income sources array', () => {
      return request(app.getHttpServer())
        .get('/api/v1/income-sources')
        .expect(200)
        .expect((res) => {
          expect(Array.isArray(res.body)).toBe(true);
        });
    });
  });

  describe('POST /api/v1/income-sources', () => {
    it('should create an income source', () => {
      return request(app.getHttpServer())
        .post('/api/v1/income-sources')
        .send({ name: 'Test Source', ownerId: 'member-1', color: '#ff0000' })
        .expect(201)
        .expect((res) => {
          expect(res.body.name).toBe('Test Source');
          expect(res.body.isActive).toBe(true);
        });
    });

    it('should reject invalid body', () => {
      return request(app.getHttpServer())
        .post('/api/v1/income-sources')
        .send({ name: '' })
        .expect(400);
    });
  });

  describe('PATCH /api/v1/income-sources/:id', () => {
    it('should return 404 for nonexistent source', () => {
      return request(app.getHttpServer())
        .patch('/api/v1/income-sources/00000000-0000-0000-0000-000000000000')
        .send({ name: 'Updated' })
        .expect(404);
    });
  });

  describe('DELETE /api/v1/income-sources/:id', () => {
    it('should return 404 for nonexistent source', () => {
      return request(app.getHttpServer())
        .delete(
          '/api/v1/income-sources/00000000-0000-0000-0000-000000000000',
        )
        .expect(404);
    });
  });
});
