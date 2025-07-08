import { Category } from '@prisma/client';
import { CategoryResponseDto, CategoryWithCountsDto } from './categories.dto';

export class CategoriesMapper {
    /**
     * Map a Category entity to a response DTO
     */
    static toResponseDto(category: Category): CategoryResponseDto {
        return {
            id: category.id,
            name: category.name,
            description: category.description || undefined,
            type: category.type,
            createdAt: category.createdAt,
        };
    }

    /**
     * Map a Category entity with counts to a detailed response DTO
     */
    static toDetailedResponseDto(category: Category & { 
        _count: { events: number; venues: number } 
    }): CategoryWithCountsDto {
        const baseDto = this.toResponseDto(category);

        return {
            ...baseDto,
            counts: {
                events: category._count.events,
                venues: category._count.venues,
            },
        };
    }

    /**
     * Map multiple categories to response DTOs
     */
    static toResponseDtoList(categories: Category[]): CategoryResponseDto[] {
        return categories.map(category => this.toResponseDto(category));
    }

    /**
     * Map multiple categories with counts to detailed response DTOs
     */
    static toDetailedResponseDtoList(categories: Array<Category & { 
        _count: { events: number; venues: number } 
    }>): CategoryWithCountsDto[] {
        return categories.map(category => this.toDetailedResponseDto(category));
    }
}
