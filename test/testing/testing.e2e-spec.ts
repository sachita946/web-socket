import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../../src/app.module';

describe('TestingController (e2e)', () => {
  let app: INestApplication;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('/testing/data (GET)', () => {
    return request(app.getHttpServer() as App)
      .get('/testing/data')
      .expect(200)
      .expect([
        'Sample Data 1',
        'Sample Data 2',
        'Sample Data 3',
      ]);
  });
});