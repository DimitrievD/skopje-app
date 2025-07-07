import { Location, Venue, Event } from '@prisma/client';
import { LocationResponseDto, LocationWithRelationsDto, LocationWithCountsDto } from './locations.dto';

export class LocationsMapper {
    /**
     * Map a Location entity to a response DTO
     */
    static toResponseDto(location: Location): LocationResponseDto {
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
    static toDetailedResponseDto(location: Location & {
        venue?: Partial<Venue>;
        events?: Partial<Event>[];
    }): LocationWithRelationsDto {
        const baseDto = this.toResponseDto(location);

        return {
            ...baseDto,
            venue: location.venue ? {
                id: location.venue.id!,
                name: location.venue.name!,
                description: location.venue.description || undefined,
                isActive: location.venue.isActive!,
            } : undefined,
            events: location.events?.map(event => ({
                id: event.id!,
                title: event.title!,
                slug: event.slug!,
                startDate: event.startDate!,
                endDate: event.endDate!,
                isActive: event.isActive!,
            })),
        };
    }

    /**
     * Map a Location entity with counts to a counts response DTO
     */
    static toCountsResponseDto(location: Location & {
        venueCount: number;
        eventCount: number;
    }): LocationWithCountsDto {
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
    static toResponseDtoList(locations: Location[]): LocationResponseDto[] {
        return locations.map(location => this.toResponseDto(location));
    }

    /**
     * Map multiple locations with relations to detailed response DTOs
     */
    static toDetailedResponseDtoList(locations: Array<Location & {
        venue?: Partial<Venue>;
        events?: Partial<Event>[];
    }>): LocationWithRelationsDto[] {
        return locations.map(location => this.toDetailedResponseDto(location));
    }

    /**
     * Map multiple locations with counts to counts response DTOs
     */
    static toCountsResponseDtoList(locations: Array<Location & {
        venueCount: number;
        eventCount: number;
    }>): LocationWithCountsDto[] {
        return locations.map(location => this.toCountsResponseDto(location));
    }
}
