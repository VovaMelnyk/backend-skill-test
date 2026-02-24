import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';

describe('Dashboard (e2e)', () => {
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

  describe('GET /api/v1/dashboard', () => {
    it('should require startMonth and endMonth', () => {
      return request(app.getHttpServer())
        .get('/api/v1/dashboard')
        .expect(400);
    });

    it('should return dashboard data for valid period', () => {
      return request(app.getHttpServer())
        .get('/api/v1/dashboard?startMonth=2026-01&endMonth=2026-12')
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveProperty('period');
          expect(res.body).toHaveProperty('months');
          expect(res.body).toHaveProperty('totalIncome');
          expect(res.body).toHaveProperty('activeSourcesCount');
          expect(res.body).toHaveProperty('topSourceId');
          expect(res.body).toHaveProperty('topSourcePercentage');
        });
    });

    it('should accept optional ownerId filter', () => {
      return request(app.getHttpServer())
        .get(
          '/api/v1/dashboard?startMonth=2026-01&endMonth=2026-12&ownerId=member-1',
        )
        .expect(200);
    });
  });
});
