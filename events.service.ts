import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Event, EventDocument } from './schemas/event.schema';
import { CreateEventDto } from './dto/create-event.dto';

@Injectable()
export class EventsService {
  constructor(@InjectModel(Event.name) private readonly events: Model<EventDocument>) {}

  async create(input: CreateEventDto) {
    const event = await this.events.create({
      ...input,
      startsAt: new Date(input.startsAt),
      attendeeIds: [],
    });
    return event;
  }

  findAll() {
    return this.events.find().sort({ startsAt: 1 }).exec();
  }

  async findOne(id: string) {
    const event = await this.events.findById(id).exec();
    if (!event) throw new NotFoundException('Event not found');
    return event;
  }

  async join(eventId: string, userId: string) {
    const event = await this.findOne(eventId);
    if (event.attendeeIds.includes(userId)) {
      throw new ConflictException('User has already joined this event');
    }
    if (event.capacity !== undefined && event.attendeeIds.length >= event.capacity) {
      throw new ConflictException('Event is full');
    }
    event.attendeeIds.push(userId);
    return event.save();
  }
}
