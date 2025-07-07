import { Category, Prisma } from '@prisma/client';
export declare class CategoriesRepository {
    private prisma;
    constructor();
    /**
     * Find all categories
     */
    findAll(where?: Prisma.CategoryWhereInput): Promise<Category[]>;
    /**
     * Find category by ID
     */
    findById(id: number): Promise<Category | null>;
    /**
     * Find category by name
     */
    findByName(name: string): Promise<Category | null>;
    /**
     * Find categories by type
     */
    findByType(type: string): Promise<Category[]>;
    /**
     * Create a new category
     */
    create(data: Prisma.CategoryCreateInput): Promise<Category>;
    /**
     * Update category by ID
     */
    update(id: number, data: Prisma.CategoryUpdateInput): Promise<Category>;
    /**
     * Delete category by ID
     */
    delete(id: number): Promise<Category>;
    /**
     * Count total categories
     */
    count(where?: Prisma.CategoryWhereInput): Promise<number>;
    /**
     * Find categories with event/venue counts
     */
    findWithCounts(): Promise<Array<Category & {
        _count: {
            events: number;
            venues: number;
        };
    }>>;
}
//# sourceMappingURL=categories.repository.d.ts.map