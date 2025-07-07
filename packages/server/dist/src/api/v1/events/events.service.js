"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EventService = void 0;
const events_repository_1 = require("./events.repository");
const events_mapper_1 = require("./events.mapper");
class EventService {
    constructor(prisma) {
        this.eventRepository = new events_repository_1.EventRepository(prisma);
    }
    /**
     * Create a new event
     */
    async createEvent(data) {
        const event = await this.eventRepository.create(data);
        return (0, events_mapper_1.toEventResponse)(event);
    }
    /**
     * Get events with pagination and filtering
     */
    async getEvents(query) {
        const result = await this.eventRepository.findMany(query);
        return (0, events_mapper_1.toPaginatedEventsResponse)(result.events, result.pagination);
    }
    /**
     * Get a single event by ID
     */
    async getEventById(id) {
        const event = await this.eventRepository.findById(id);
        return event ? (0, events_mapper_1.toEventResponse)(event) : null;
    }
    /**
     * Get a single event by slug
     */
    async getEventBySlug(slug) {
        const event = await this.eventRepository.findBySlug(slug);
        return event ? (0, events_mapper_1.toEventResponse)(event) : null;
    }
    /**
     * Update an event
     */
    async updateEvent(id, data, userId, userRole) {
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
        return event ? (0, events_mapper_1.toEventResponse)(event) : null;
    }
    /**
     * Soft delete an event
     */
    async deleteEvent(id, userId, userRole) {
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
    async getFeaturedEvents(limit = 6) {
        const events = await this.eventRepository.findFeatured(limit);
        return events.map(events_mapper_1.toEventResponse);
    }
    /**
     * Get related events
     */
    async getRelatedEvents(eventId, limit = 6) {
        const events = await this.eventRepository.findRelated(eventId, limit);
        return events.map(events_mapper_1.toEventResponse);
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
exports.EventService = EventService;
