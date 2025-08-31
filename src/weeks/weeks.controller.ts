import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from 'src/auth/jwt-guard.guard';
import { CreateWeekDto } from './dto/createWeek.dto';
import type { AuthenticatedRequest } from 'src/users/types/users.type';
import { Weeks } from './schemas/weeks.schema';
import { WeekDocument } from './schemas/weeks.schema';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose/dist/common/mongoose.decorators';

@Controller('meso')
export class WeeksController {
  constructor(
    @InjectModel(Weeks.name) private weekModel: Model<WeekDocument>,
  ) {}

  @UseGuards(JwtAuthGuard)
  @Post('weeks')
  async createWeek(
    @Body() createWeekDto: CreateWeekDto,
    @Req() req: AuthenticatedRequest,
  ): Promise<any> {
    const { name, notes } = createWeekDto;

    const days = [
      { dayOfWeek: 'Monday' },
      { dayOfWeek: 'Tuesday' },
      { dayOfWeek: 'Wednesday' },
      { dayOfWeek: 'Thursday' },
      { dayOfWeek: 'Friday' },
      { dayOfWeek: 'Saturday' },
      { dayOfWeek: 'Sunday' },
    ];

    const week = new this.weekModel({
      name,
      notes,
      days,
      userId: req.user.userId,
    });

    console.log(req.user.userId);
    return await week.save();
  }
}
