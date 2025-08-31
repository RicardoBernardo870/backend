import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type DayDocument = Day & Document;

// Explicit interface for Day
interface Day {
  dayOfWeek: string;
}

@Schema({ _id: true })
export class Days {
  @Prop({ required: true })
  dayOfWeek: string;
}

export const DaysSchema = SchemaFactory.createForClass(Days);

export type WeekDocument = Week & Document;

// Explicit interface for Week
interface Week {
  name: string;
  notes?: string;
  userId: string;
  days: Day[];
}

@Schema({ timestamps: true })
export class Weeks {
  @Prop({ required: true })
  name: string;

  @Prop()
  notes?: string;

  @Prop({ required: true })
  userId: string;

  @Prop({ type: [DaysSchema], default: [] })
  days: Day[];
}

export const WeeksSchema = SchemaFactory.createForClass(Weeks);
