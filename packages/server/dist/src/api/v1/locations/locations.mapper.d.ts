import { Location, Venue, Event } from '@prisma/client';
import { LocationResponseDto, LocationWithRelationsDto, LocationWithCountsDto } from './locations.dto';
export declare class LocationsMapper {
    /**
     * Map a Location entity to a response DTO
     */
    static toResponseDto(location: Location): LocationResponseDto;
    /**
     * Map a Location entity with relations to a detailed response DTO
     */
    static toDetailedResponseDto(location: Location & {
        venue?: Partial<Venue>;
        events?: Partial<Event>[];
    }): LocationWithRelationsDto;
    /**
     * Map a Location entity with counts to a counts response DTO
     */
    static toCountsResponseDto(location: Location & {
        venueCount: number;
        eventCount: number;
    }): LocationWithCountsDto;
    /**
     * Map multiple locations to response DTOs
     */
    static toResponseDtoList(locations: Location[]): LocationResponseDto[];
    /**
     * Map multiple locations with relations to detailed response DTOs
     */
    static toDetailedResponseDtoList(locations: Array<Location & {
        venue?: Partial<Venue>;
        events?: Partial<Event>[];
    }>): LocationWithRelationsDto[];
    /**
     * Map multiple locations with counts to counts response DTOs
     */
    static toCountsResponseDtoList(locations: Array<Location & {
        venueCount: number;
        eventCount: number;
    }>): LocationWithCountsDto[];
}
//# sourceMappingURL=locations.mapper.d.ts.map