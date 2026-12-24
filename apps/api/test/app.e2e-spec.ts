import { Body, Controller, Post } from '@nestjs/common';
import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { IsString, MinLength } from 'class-validator';
import request from 'supertest';
import type { App } from 'supertest/types';

import { AppModule } from '../src/app.module';
import { configureApp } from '../src/config/app.config';

class TestDto {
  @IsString()
  @MinLength(3)
  name!: string;
}

@Controller('test')
class TestController {
  @Post()
  create(@Body() dto: TestDto) {
    return {
      name: dto.name,
    };
  }
}

describe('Global API configuration (e2e)', () => {
  let app: INestApplication<App>;

  beforeAll(async () => {
    const moduleFixture = await Test.createTestingModule({
      imports: [AppModule],
      controllers: [TestController],
    }).compile();

    app = moduleFixture.createNestApplication();

    configureApp(app);

    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('returns 404 for an unregistered route', async () => {
    await request(app.getHttpServer()).get('/').expect(404);
  });

  it('accepts a valid request', async () => {
    await request(app.getHttpServer())
      .post('/api/v1/test')
      .send({ name: 'WorkSync' })
      .expect(201)
      .expect({ name: 'WorkSync' });
  });

  it('rejects a route without the API prefix', async () => {
    await request(app.getHttpServer())
      .post('/test')
      .send({ name: 'WorkSync' })
      .expect(404);
  });

  it('rejects a missing required property', async () => {
    await request(app.getHttpServer())
      .post('/api/v1/test')
      .send({})
      .expect(422);
  });

  it('rejects an invalid property type', async () => {
    await request(app.getHttpServer())
      .post('/api/v1/test')
      .send({ name: 123 })
      .expect(422);
  });

  it('rejects a name shorter than three characters', async () => {
    await request(app.getHttpServer())
      .post('/api/v1/test')
      .send({ name: 'AB' })
      .expect(422);
  });

  it('rejects unexpected properties', async () => {
    await request(app.getHttpServer())
      .post('/api/v1/test')
      .send({
        name: 'WorkSync',
        isAdmin: true,
      })
      .expect(422);
  });

  it('rejects malformed JSON', async () => {
    await request(app.getHttpServer())
      .post('/api/v1/test')
      .set('Content-Type', 'application/json')
      .send('{"name":')
      .expect(400);
  });
});
