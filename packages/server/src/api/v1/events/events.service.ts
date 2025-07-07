import { PrismaClient } from '@prisma/client';
import { EventRepository } from './events.repository';
import { CreateEventDTO, UpdateEventDTO, EventQueryDTO, EventResponseDTO, PaginatedEventsResponseDTO } from './events.dto';
import { toEventResponse, toPaginatedEventsResponse } from './events.mapper';

export class EventService {
  private eventRepository: EventRepository;

  constructor(prisma: PrismaClient) {
    this.eventRepository = new EventRepository(prisma);
  }

  /**
   * Create a new event
   */
  async createEvent(data: CreateEventDTO): Promise<EventResponseDTO> {
    const event = await this.eventRepository.create(data);
    return toEventResponse(event);
  }

  /**
   * Get events with pagination and filtering
   */
  async getEvents(query: EventQueryDTO): Promise<PaginatedEventsResponseDTO> {
    const result = await this.eventRepository.findMany(query);
    return toPaginatedEventsResponse(result.events, result.pagination);
  }

  /**
   * Get a single event by ID
   */
  async getEventById(id: number): Promise<EventResponseDTO | null> {
    const event = await this.eventRepository.findById(id);
    return event ? toEventResponse(event) : null;
  }

  /**
   * Get a single event by slug
   */
  async getEventBySlug(slug: string): Promise<EventResponseDTO | null> {
    const event = await this.eventRepository.findBySlug(slug);
    return event ? toEventResponse(event) : null;
  }

  /**
   * Update an event
   */
  async updateEvent(id: number, data: UpdateEventDTO, userId: number, userRole: string): Promise<EventResponseDTO | null> {
    // Check if event exists
    const existingEvent = await this.eventRepository.findById(id);
    if (!existingEvent) {
      throw new Error('Event not found');
    }

    // Check authorization
    if (existingEvent.creator.id !== userId && userRole !== 'ADMIN') {
      throw new Error('Not authorized to update this event');
    }

    const event = await this.eventRepository.update(id, data);
    return event ? toEventResponse(event) : null;
  }

  /**
   * Soft delete an event
   */
  async deleteEvent(id: number, userId: number, userRole: string): Promise<boolean> {
    // Check if event exists
    const existingEvent = await this.eventRepository.findById(id);
    if (!existingEvent) {
      throw new Error('Event not found');
    }

    // Check authorization
    if (existingEvent.creator.id !== userId && userRole !== 'ADMIN') {
      throw new Error('Not authorized to delete this event');
    }

    return this.eventRepository.softDelete(id);
  }

  /**
   * Get featured events
   */
  async getFeaturedEvents(limit: number = 6): Promise<EventResponseDTO[]> {
    const events = await this.eventRepository.findFeatured(limit);
    return events.map(toEventResponse);
  }

  /**
   * Get related events
   */
  async getRelatedEvents(eventId: number, limit: number = 6): Promise<EventResponseDTO[]> {
    const events = await this.eventRepository.findRelated(eventId, limit);
    return events.map(toEventResponse);
  }

  /**
   * Get categories
   */
  async getCategories() {
    return this.eventRepository.getCategories();
  }

  /**
   * Get tags
   */
  async getTags() {
    return this.eventRepository.getTags();
  }

}
