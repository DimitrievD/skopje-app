import { EventResponseDTO, PaginatedEventsResponseDTO } from './events.dto';
import { EventWithRelations } from './events.repository';
/**
 * Convert Prisma Event model to public-facing response DTO
 * Ensures sensitive data is not exposed
 */
export declare function toEventResponse(event: EventWithRelations): EventResponseDTO;
/**
 * Convert array of events to paginated response DTO
 */
export declare function toPaginatedEventsResponse(events: EventWithRelations[], pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
    hasNext: boolean;
    hasPrev: boolean;
}): PaginatedEventsResponseDTO;
/**
 * Convert event to simplified response for lists
 */
export declare function toEventListResponse(event: EventWithRelations): EventResponseDTO;
//# sourceMappingURL=events.mapper.d.ts.map