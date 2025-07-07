import { Category } from '@prisma/client';
import { CategoryResponseDto, CategoryWithCountsDto } from './categories.dto';
export declare class CategoriesMapper {
    /**
     * Map a Category entity to a response DTO
     */
    static toResponseDto(category: Category): CategoryResponseDto;
    /**
     * Map a Category entity with counts to a detailed response DTO
     */
    static toDetailedResponseDto(category: Category & {
        _count: {
            events: number;
            venues: number;
        };
    }): CategoryWithCountsDto;
    /**
     * Map multiple categories to response DTOs
     */
    static toResponseDtoList(categories: Category[]): CategoryResponseDto[];
    /**
     * Map multiple categories with counts to detailed response DTOs
     */
    static toDetailedResponseDtoList(categories: Array<Category & {
        _count: {
            events: number;
            venues: number;
        };
    }>): CategoryWithCountsDto[];
}
//# sourceMappingURL=categories.mapper.d.ts.map