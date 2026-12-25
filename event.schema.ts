import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type EventDocument = HydratedDocument<Event>;

@Schema({ timestamps: true })
export class Event {
  @Prop({ required: true, trim: true, minlength: 3 })
  title!: string;

  @Prop({ trim: true })
  description?: string;

  @Prop({ required: true, type: Date, index: true })
  startsAt!: Date;

  @Prop({ required: true, trim: true })
  location!: string;

  @Prop({ min: 1 })
  capacity?: number;

  @Prop({ required: true, index: true })
  createdBy!: string;

  @Prop({ type: [String], default: [] })
  attendeeIds!: string[];
}

export const EventSchema = SchemaFactory.createForClass(Event);
