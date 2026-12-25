import { ConflictException, NotFoundException } from '@nestjs/common';
import { EventsService } from './events.service';

describe('EventsService', () => {
  let service: EventsService;
  let model: any;

  beforeEach(() => {
    model = {
      create: jest.fn(),
      find: jest.fn(() => ({ sort: jest.fn().mockReturnValue({ exec: jest.fn().mockResolvedValue([]) }) })),
      findById: jest.fn(),
    };
    service = new EventsService(model);
  });

  it('creates an event with an empty attendee list', async () => {
    model.create.mockResolvedValue({ title: 'Meetup', attendeeIds: [] });
    const result = await service.create({
      title: 'Meetup', startsAt: '2027-01-10T10:00:00.000Z',
      location: 'Dagahaley', createdBy: '507f1f77bcf86cd799439011',
    });
    expect(model.create).toHaveBeenCalledWith(expect.objectContaining({ attendeeIds: [] }));
    expect(result.attendeeIds).toEqual([]);
  });

  it('throws when event does not exist', async () => {
    model.findById.mockReturnValue({ exec: jest.fn().mockResolvedValue(null) });
    await expect(service.findOne('507f1f77bcf86cd799439011')).rejects.toBeInstanceOf(NotFoundException);
  });

  it('rejects a user who already joined', async () => {
    model.findById.mockReturnValue({ exec: jest.fn().mockResolvedValue({
      attendeeIds: ['user-1'], capacity: 5,
    }) });
    await expect(service.join('event-1', 'user-1')).rejects.toBeInstanceOf(ConflictException);
  });

  it('rejects joining when the event is full', async () => {
    model.findById.mockReturnValue({ exec: jest.fn().mockResolvedValue({
      attendeeIds: ['user-1'], capacity: 1,
    }) });
    await expect(service.join('event-1', 'user-2')).rejects.toBeInstanceOf(ConflictException);
  });

  it('adds a user when there is space', async () => {
    const event: any = {
      attendeeIds: [],
      capacity: 2,
      save: jest.fn().mockResolvedValue({ attendeeIds: ['user-2'] }),
    };
    model.findById.mockReturnValue({ exec: jest.fn().mockResolvedValue(event) });
    await service.join('event-1', 'user-2');
    expect(event.attendeeIds).toContain('user-2');
    expect(event.save).toHaveBeenCalled();
  });
});
