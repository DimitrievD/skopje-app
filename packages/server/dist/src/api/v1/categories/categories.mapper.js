"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CategoriesMapper = void 0;
class CategoriesMapper {
    /**
     * Map a Category entity to a response DTO
     */
    static toResponseDto(category) {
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
    static toDetailedResponseDto(category) {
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
    static toResponseDtoList(categories) {
        return categories.map(category => this.toResponseDto(category));
    }
    /**
     * Map multiple categories with counts to detailed response DTOs
     */
    static toDetailedResponseDtoList(categories) {
        return categories.map(category => this.toDetailedResponseDto(category));
    }
}
exports.CategoriesMapper = CategoriesMapper;
