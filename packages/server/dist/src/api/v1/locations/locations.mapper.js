"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LocationsMapper = void 0;
class LocationsMapper {
    /**
     * Map a Location entity to a response DTO
     */
    static toResponseDto(location) {
        return {
            id: location.id,
            name: location.name,
            address: location.address,
            latitude: location.latitude,
            longitude: location.longitude,
            createdAt: location.createdAt,
            updatedAt: location.updatedAt,
        };
    }
    /**
     * Map a Location entity with relations to a detailed response DTO
     */
    static toDetailedResponseDto(location) {
        const baseDto = this.toResponseDto(location);
        return {
            ...baseDto,
            venue: location.venue ? {
                id: location.venue.id,
                name: location.venue.name,
                description: location.venue.description || undefined,
                isActive: location.venue.isActive,
            } : undefined,
            events: location.events?.map(event => ({
                id: event.id,
                title: event.title,
                slug: event.slug,
                startDate: event.startDate,
                endDate: event.endDate,
                isActive: event.isActive,
            })),
        };
    }
    /**
     * Map a Location entity with counts to a counts response DTO
     */
    static toCountsResponseDto(location) {
        const baseDto = this.toResponseDto(location);
        return {
            ...baseDto,
            counts: {
                venues: location.venueCount,
                events: location.eventCount,
            },
        };
    }
    /**
     * Map multiple locations to response DTOs
     */
    static toResponseDtoList(locations) {
        return locations.map(location => this.toResponseDto(location));
    }
    /**
     * Map multiple locations with relations to detailed response DTOs
     */
    static toDetailedResponseDtoList(locations) {
        return locations.map(location => this.toDetailedResponseDto(location));
    }
    /**
     * Map multiple locations with counts to counts response DTOs
     */
    static toCountsResponseDtoList(locations) {
        return locations.map(location => this.toCountsResponseDto(location));
    }
}
exports.LocationsMapper = LocationsMapper;
