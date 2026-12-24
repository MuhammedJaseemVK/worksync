import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { AppModule } from './app.module';
import { configureApp } from './config/app.config';
import type { EnvConfig } from './config/env.validation';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  configureApp(app);

  app.enableShutdownHooks();

  const configService = app.get<ConfigService<EnvConfig, true>>(ConfigService);

  const port = configService.get('PORT', {
    infer: true,
  });

  await app.listen(port);
}

void bootstrap();
