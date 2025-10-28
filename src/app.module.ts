import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ItemsController } from './items/items.controller';
import { ItemsService } from './items/items.service';
import { MongooseModule } from '@nestjs/mongoose';
import dbConfig from './items/config/key.config';
import { ItemModule } from './items/items.module';
@Module({
  imports: [ItemModule, MongooseModule.forRoot(dbConfig.mongoURI)],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
