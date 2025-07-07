import { Venue, Location, Category, User, Event } from '@prisma/client';
import { VenueResponseDto, VenueWithRelationsDto } from './venues.dto';
import { VenueWithLocation, VenueWithRelations } from './venues.repository';

export class VenuesMapper {
    /**
     * Map a Venue entity with location to a response DTO
     */
    static toResponseDto(venue: VenueWithLocation): VenueResponseDto {
        return {
            id: venue.id,
            name: venue.name,
            description: venue.description || undefined,
            phone: venue.phone || undefined,
            email: venue.email || undefined,
            websiteUrl: venue.websiteUrl || undefined,
            mainImageUrl: venue.mainImageUrl || undefined,
            openingHours: venue.openingHours || undefined,
            isActive: venue.isActive,
            createdAt: venue.createdAt,
            updatedAt: venue.updatedAt,
            ownerId: venue.ownerId,
            locationId: venue.locationId,
            categoryId: venue.categoryId,
            // Include location data for map functionality
            latitude: venue.location.latitude,
            longitude: venue.location.longitude,
            address: venue.location.address,
            location: {
                id: venue.location.id,
                name: venue.location.name,
                address: venue.location.address,
                latitude: venue.location.latitude,
                longitude: venue.location.longitude,
            },
            category: {
                id: venue.category.id,
                name: venue.category.name,
                description: venue.category.description || undefined,
            }
        };
    }

    /**
     * Map a Venue entity with relations to a detailed response DTO
     */
    static toDetailedResponseDto(venue: VenueWithRelations): VenueWithRelationsDto {
        const baseDto = this.toResponseDto(venue);

        return {
            ...baseDto,
            owner: venue.owner ? {
                id: venue.owner.id,
                email: venue.owner.email,
                firstName: venue.owner.firstName || undefined,
                lastName: venue.owner.lastName || undefined,
            } : undefined,
            events: venue.events?.map(event => ({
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
     * Map multiple venues to response DTOs
     */
    static toResponseDtoList(venues: VenueWithLocation[]): VenueResponseDto[] {
        return venues.map(venue => this.toResponseDto(venue));
    }

    /**
     * Map multiple venues with relations to detailed response DTOs
     */
    static toDetailedResponseDtoList(venues: VenueWithRelations[]): VenueWithRelationsDto[] {
        return venues.map(venue => this.toDetailedResponseDto(venue));
    }
}
