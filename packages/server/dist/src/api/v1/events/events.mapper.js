"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.toEventResponse = toEventResponse;
exports.toPaginatedEventsResponse = toPaginatedEventsResponse;
exports.toEventListResponse = toEventListResponse;
/**
 * Convert Prisma Event model to public-facing response DTO
 * Ensures sensitive data is not exposed
 */
function toEventResponse(event) {
    return {
        id: event.id,
        title: event.title,
        slug: event.slug,
        description: event.description,
        startDate: event.startDate,
        endDate: event.endDate,
        price: event.price || undefined,
        currency: event.currency,
        websiteUrl: event.websiteUrl || undefined,
        isFeatured: event.isFeatured,
        isActive: event.isActive,
        createdAt: event.createdAt,
        updatedAt: event.updatedAt,
        category: {
            id: event.category.id,
            name: event.category.name,
            description: event.category.description || undefined
        },
        location: {
            id: event.location.id,
            name: event.location.name,
            address: event.location.address,
            latitude: event.location.latitude,
            longitude: event.location.longitude
        },
        venue: event.venue ? {
            id: event.venue.id,
            name: event.venue.name,
            description: event.venue.description || undefined,
            location: {
                id: event.venue.location.id,
                name: event.venue.location.name,
                address: event.venue.location.address,
                latitude: event.venue.location.latitude,
                longitude: event.venue.location.longitude
            }
        } : undefined,
        creator: {
            id: event.creator.id,
            username: event.creator.username || `user${event.creator.id}`,
            firstName: event.creator.firstName || undefined,
            lastName: event.creator.lastName || undefined
        },
        tags: event.tags.map(eventTag => ({
            id: eventTag.tag.id,
            name: eventTag.tag.name
        }))
    };
}
/**
 * Convert array of events to paginated response DTO
 */
function toPaginatedEventsResponse(events, pagination) {
    return {
        events: events.map(toEventResponse),
        pagination
    };
}
/**
 * Convert event to simplified response for lists
 */
function toEventListResponse(event) {
    const response = toEventResponse(event);
    // Truncate description for list view
    if (response.description && response.description.length > 150) {
        response.description = response.description.substring(0, 150) + '...';
    }
    return response;
}
