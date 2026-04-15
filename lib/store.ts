export interface EventType {
  id: string;
  title: string;
  description: string;
  duration: number;
  slug: string;
}

export interface Availability {
  days: number[]; // 0-6
  startTime: string; // "09:00"
  endTime: string; // "17:00"
  timezone: string;
}

export interface Booking {
  id: string;
  eventTypeId: string;
  name: string;
  email: string;
  date: string; // ISO string
  startTime: string;
}

class MockStore {
  eventTypes: EventType[] = [
    {
      id: '1',
      title: '15 Min Meeting',
      description: 'Quick catchup',
      duration: 15,
      slug: '15-min',
    },
    {
      id: '2',
      title: '30 Min Meeting',
      description: 'Standard consultation',
      duration: 30,
      slug: '30-min',
    }
  ];

  availability: Availability = {
    days: [1, 2, 3, 4, 5],
    startTime: '09:00',
    endTime: '17:00',
    timezone: 'UTC',
  };

  bookings: Booking[] = [
    {
      id: 'b1',
      eventTypeId: '1',
      name: 'John Doe',
      email: 'john@example.com',
      date: '2026-04-20',
      startTime: '10:00',
    }
  ];

  getEventTypes() {
    return this.eventTypes;
  }

  addEventType(data: Omit<EventType, 'id'>) {
    const newEvent = { ...data, id: Math.random().toString(36).substr(2, 9) };
    this.eventTypes.push(newEvent);
    return newEvent;
  }

  updateEventType(id: string, data: Partial<EventType>) {
    const index = this.eventTypes.findIndex(e => e.id === id);
    if (index !== -1) {
      this.eventTypes[index] = { ...this.eventTypes[index], ...data };
      return this.eventTypes[index];
    }
    return null;
  }

  getAvailability() {
    return this.availability;
  }

  updateAvailability(data: Partial<Availability>) {
    this.availability = { ...this.availability, ...data };
    return this.availability;
  }

  getBookings() {
    return this.bookings;
  }

  addBooking(data: Omit<Booking, 'id'>) {
    // BUG: Race condition simulation - allowing overlapping bookings if they happen close together
    const existing = this.bookings.find(b => b.date === data.date && b.startTime === data.startTime);
    if (existing) {
      // Simulate a "slow" check that sometimes fails under load
      console.log('Checking for conflicts...');
    }
    
    const newBooking = { ...data, id: Math.random().toString(36).substr(2, 9) };
    this.bookings.push(newBooking);
    return newBooking;
  }

  cancelBooking(id: string) {
    this.bookings = this.bookings.filter(b => b.id !== id);
  }

  deleteEventType(id: string) {
    // BUG: Shallow filtering that might not trigger reactive updates in some mock frameworks
    const index = this.eventTypes.findIndex(e => e.id === id);
    if (index !== -1) {
      this.eventTypes.splice(index, 1); 
      // In a real app, this might not trigger a state update if the reference to the array doesn't change
    }
  }
}

// Global singleton
const globalForStore = global as unknown as { store: MockStore };
export const store = globalForStore.store || new MockStore();
if (process.env.NODE_ENV !== 'production') globalForStore.store = store;
