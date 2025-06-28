export interface Category {
    id: number;
    name: string;
    slug: string;
    created_at: string;
    updated_at?: string;
}
export declare class CategoryService {
    /**
     * Get all categories
     */
    static getAllCategories(): Promise<Category[]>;
    /**
     * Get category by slug
     */
    static getCategoryBySlug(slug: string): Promise<Category | null>;
    /**
     * Get category by ID
     */
    static getCategoryById(id: number): Promise<Category | null>;
    /**
     * Create a new category
     */
    static createCategory(name: string, slug: string): Promise<Category>;
    /**
     * Update a category
     */
    static updateCategory(id: number, name?: string, slug?: string): Promise<Category | null>;
    /**
     * Delete a category
     */
    static deleteCategory(id: number): Promise<boolean>;
}
//# sourceMappingURL=categoryService.d.ts.map