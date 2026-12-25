export interface CreateEventInput {
  title: string;
  description?: string;
  startsAt: string;
  location: string;
  capacity?: number;
  createdBy: string;
}

export interface JoinEventInput {
  userId: string;
}

export interface EventRecord {
  id: string;
  title: string;
  description?: string;
  startsAt: Date;
  location: string;
  capacity?: number;
  createdBy: string;
  attendeeIds: string[];
}
