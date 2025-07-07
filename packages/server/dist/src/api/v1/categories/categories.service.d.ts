import { CreateCategoryInput, UpdateCategoryInput, CategoryQueryInput, CategoryResponseDto, CategoryWithCountsDto } from './categories.dto';
export declare class CategoriesService {
    private categoriesRepository;
    constructor();
    /**
     * Get all categories with optional filtering
     */
    getAllCategories(query: CategoryQueryInput): Promise<CategoryResponseDto[]>;
    /**
     * Get all categories with counts
     */
    getCategoriesWithCounts(): Promise<CategoryWithCountsDto[]>;
    /**
     * Get category by ID
     */
    getCategoryById(id: number): Promise<CategoryResponseDto | null>;
    /**
     * Get categories by type
     */
    getCategoriesByType(type: string): Promise<CategoryResponseDto[]>;
    /**
     * Create a new category
     */
    createCategory(data: CreateCategoryInput): Promise<CategoryResponseDto>;
    /**
     * Update category by ID
     */
    updateCategory(id: number, data: UpdateCategoryInput): Promise<CategoryResponseDto>;
    /**
     * Delete category by ID
     */
    deleteCategory(id: number): Promise<CategoryResponseDto>;
    /**
     * Get category statistics
     */
    getCategoryStats(): Promise<{
        total: number;
        byType: Record<string, number>;
    }>;
}
//# sourceMappingURL=categories.service.d.ts.map