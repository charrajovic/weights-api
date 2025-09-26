import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SnakeNamingStrategy } from 'typeorm-naming-strategies';
import { NotesModule } from './notes/notes.module';
import { Note } from './notes/entities/note.entity';
import { User } from './user/entities/user.entity';
import { WeightsModule } from './weights/weights.module';
import { Weight } from './weights/entities/weight.entity';

@Module({
  imports: [TypeOrmModule.forRoot({
    type: 'postgres',
    host: 'localhost',
    port: 5433,
    username: 'postgres',
    password: 'asihmha',
    database: 'weights',
    entities: [User, Note, Weight], 
  synchronize: true,
  namingStrategy: new SnakeNamingStrategy(),
  }),AuthModule, UserModule, NotesModule, WeightsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
