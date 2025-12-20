import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';
import { ValidationPipe } from '@nestjs/common';
import cookieParser from 'cookie-parser';
import { GraphqlExceptionFilter } from './modules/common/filters/exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const config = app.get<ConfigService>(ConfigService);
  const port = config.get<number>('PORT');
  app.use(cookieParser());
  app.enableCors({
    origin: ['http://localhost:5173', 'http://192.168.0.42:5173'],
    credentials: true,
  });
  app.useGlobalFilters(new GraphqlExceptionFilter())

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
    }),
  );
  await app.listen(port || 3000);
}
bootstrap();
