import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Swagger configuration
  const config = new DocumentBuilder()
    .setTitle('Weight Tracker API')
    .setDescription('API to manage weights and notes')
    .setVersion('1.0')
    .addBearerAuth() // optional: if you're using JWT auth
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);
  app.enableCors({
    origin: 'http://localhost:5173', // frontend origin
    credentials: true,               // allow cookies/auth headers
  })
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
