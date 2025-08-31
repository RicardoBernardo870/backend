import { Module } from '@nestjs/common';
import { WeeksService } from './weeks.service';
import { WeeksController } from './weeks.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Weeks, WeeksSchema } from './schemas/weeks.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Weeks.name, schema: WeeksSchema }]),
  ],
  providers: [WeeksService],
  controllers: [WeeksController],
})
export class WeeksModule {}
