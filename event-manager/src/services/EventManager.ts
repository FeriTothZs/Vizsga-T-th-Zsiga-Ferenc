import { Event } from "../models/Event";
import { EventType } from "../models/EventType";

export class EventManager {
  private events: Event[] = [];

  createEvent(event: Event): void {
    this.events.push(event);
  }

  updateEvent(eventId: number, updatedData: Partial<Event>): void {
    const event = this.events.find(e => e.id === eventId);
    if (event) {
      Object.assign(event, updatedData);
    }
  }

  deleteEvent(eventId: number): void {
    this.events = this.events.filter(e => e.id !== eventId);
  }

  getAllEvents(): Event[] {
    return this.events;
  }

  getEventById(id: number): Event | undefined {
    return this.events.find(e => e.id === id);
  }

  getEventsByType(type: EventType): Event[] {
    return this.events.filter(e => e.type === type);
  }
}