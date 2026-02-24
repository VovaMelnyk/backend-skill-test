import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';

describe('Income Entries (e2e)', () => {
  let app: INestApplication;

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
  });

  afterAll(async () => {
    await app.close();
  });

  describe('GET /api/v1/income-entries', () => {
    it('should require startMonth and endMonth', () => {
      return request(app.getHttpServer())
        .get('/api/v1/income-entries')
        .expect(400);
    });

    it('should return entries for valid period', () => {
      return request(app.getHttpServer())
        .get('/api/v1/income-entries?startMonth=2026-01&endMonth=2026-12')
        .expect(200)
        .expect((res) => {
          expect(Array.isArray(res.body)).toBe(true);
        });
    });
  });

  describe('POST /api/v1/income-entries', () => {
    it('should reject invalid body', () => {
      return request(app.getHttpServer())
        .post('/api/v1/income-entries')
        .send({ amount: -100 })
        .expect(400);
    });
  });
});
