import { CategoriesRepository } from './categories.repository';
import { CategoriesMapper } from './categories.mapper';
import { 
    CreateCategoryInput, 
    UpdateCategoryInput, 
    CategoryQueryInput, 
    CategoryResponseDto,
    CategoryWithCountsDto 
} from './categories.dto';
import { Prisma } from '@prisma/client';

export class CategoriesService {
    private categoriesRepository: CategoriesRepository;

    constructor() {
        this.categoriesRepository = new CategoriesRepository();
    }

    /**
     * Get all categories with optional filtering
     */
    async getAllCategories(query: CategoryQueryInput): Promise<CategoryResponseDto[]> {
        const where: Prisma.CategoryWhereInput = {};
        
        if (query.type) {
            where.type = query.type;
        }

        const categories = await this.categoriesRepository.findAll(where);
        return CategoriesMapper.toResponseDtoList(categories);
    }

    /**
     * Get all categories with counts
     */
    async getCategoriesWithCounts(): Promise<CategoryWithCountsDto[]> {
        const categories = await this.categoriesRepository.findWithCounts();
        return CategoriesMapper.toDetailedResponseDtoList(categories);
    }

    /**
     * Get category by ID
     */
    async getCategoryById(id: number): Promise<CategoryResponseDto | null> {
        const category = await this.categoriesRepository.findById(id);
        
        if (!category) {
            return null;
        }

        return CategoriesMapper.toResponseDto(category);
    }

    /**
     * Get categories by type
     */
    async getCategoriesByType(type: string): Promise<CategoryResponseDto[]> {
        const categories = await this.categoriesRepository.findByType(type);
        return CategoriesMapper.toResponseDtoList(categories);
    }

    /**
     * Create a new category
     */
    async createCategory(data: CreateCategoryInput): Promise<CategoryResponseDto> {
        // Check if category name already exists
        const existingCategory = await this.categoriesRepository.findByName(data.name);
        
        if (existingCategory) {
            throw new Error('Category name already exists');
        }

        const categoryData: Prisma.CategoryCreateInput = {
            name: data.name,
            description: data.description,
            type: data.type || 'EVENT',
        };

        const category = await this.categoriesRepository.create(categoryData);
        return CategoriesMapper.toResponseDto(category);
    }

    /**
     * Update category by ID
     */
    async updateCategory(id: number, data: UpdateCategoryInput): Promise<CategoryResponseDto> {
        // Check if category exists
        const existingCategory = await this.categoriesRepository.findById(id);
        
        if (!existingCategory) {
            throw new Error('Category not found');
        }

        // Check if new name conflicts with existing categories (if name is being changed)
        if (data.name && data.name !== existingCategory.name) {
            const conflictingCategory = await this.categoriesRepository.findByName(data.name);
            
            if (conflictingCategory) {
                throw new Error('Category name already exists');
            }
        }

        const updateData: Prisma.CategoryUpdateInput = {};
        
        if (data.name !== undefined) updateData.name = data.name;
        if (data.description !== undefined) updateData.description = data.description;
        if (data.type !== undefined) updateData.type = data.type;

        const category = await this.categoriesRepository.update(id, updateData);
        return CategoriesMapper.toResponseDto(category);
    }

    /**
     * Delete category by ID
     */
    async deleteCategory(id: number): Promise<CategoryResponseDto> {
        // Check if category exists
        const existingCategory = await this.categoriesRepository.findById(id);
        
        if (!existingCategory) {
            throw new Error('Category not found');
        }

        // Check if category is being used
        const categoryWithCounts = await this.categoriesRepository.findWithCounts();
        const categoryToDelete = categoryWithCounts.find(cat => cat.id === id);
        
        if (categoryToDelete && (categoryToDelete._count.events > 0 || categoryToDelete._count.venues > 0)) {
            throw new Error('Cannot delete category that is being used by events or venues');
        }

        const category = await this.categoriesRepository.delete(id);
        return CategoriesMapper.toResponseDto(category);
    }

    /**
     * Get category statistics
     */
    async getCategoryStats(): Promise<{ total: number; byType: Record<string, number> }> {
        const total = await this.categoriesRepository.count();
        const categories = await this.categoriesRepository.findAll();
        
        const byType = categories.reduce((acc, category) => {
            acc[category.type] = (acc[category.type] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);

        return { total, byType };
    }
}
