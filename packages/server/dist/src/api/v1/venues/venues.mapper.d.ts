import { VenueResponseDto, VenueWithRelationsDto } from './venues.dto';
import { VenueWithLocation, VenueWithRelations } from './venues.repository';
export declare class VenuesMapper {
    /**
     * Map a Venue entity with location to a response DTO
     */
    static toResponseDto(venue: VenueWithLocation): VenueResponseDto;
    /**
     * Map a Venue entity with relations to a detailed response DTO
     */
    static toDetailedResponseDto(venue: VenueWithRelations): VenueWithRelationsDto;
    /**
     * Map multiple venues to response DTOs
     */
    static toResponseDtoList(venues: VenueWithLocation[]): VenueResponseDto[];
    /**
     * Map multiple venues with relations to detailed response DTOs
     */
    static toDetailedResponseDtoList(venues: VenueWithRelations[]): VenueWithRelationsDto[];
}
//# sourceMappingURL=venues.mapper.d.ts.map