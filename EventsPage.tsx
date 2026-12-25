import { useEffect, useState } from 'react';

type EventItem = {
  _id: string;
  title: string;
  description?: string;
  startsAt: string;
  location: string;
  capacity?: number;
  attendeeIds: string[];
};

export function EventsPage() {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('/api/events')
      .then((response) => {
        if (!response.ok) throw new Error('Could not load events');
        return response.json();
      })
      .then(setEvents)
      .catch((err: Error) => setError(err.message));
  }, []);

  return (
    <main>
      <h1>Community Events</h1>
      {error && <p role="alert">{error}</p>}
      {events.length === 0 && !error && <p>No events yet.</p>}
      <ul>
        {events.map((event) => (
          <li key={event._id}>
            <h2>{event.title}</h2>
            {event.description && <p>{event.description}</p>}
            <p>{new Date(event.startsAt).toLocaleString()} · {event.location}</p>
            <p>{event.attendeeIds.length}{event.capacity ? ` / ${event.capacity}` : ''} attending</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
