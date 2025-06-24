export interface Item {
    id: number;
    title: string;
    description: string;
    main_image_url?: string;
    category_id: number;
    category_name?: string;
    slug: string;
    location?: string;
    address?: string;
    latitude?: number;
    longitude?: number;
    price?: number;
    currency?: string;
    website_url?: string;
    phone?: string;
    email?: string;
    opening_hours?: any;
    rating?: number;
    review_count?: number;
    is_featured?: boolean;
    is_active?: boolean;
    created_at?: string;
    updated_at?: string;
    tags?: Tag[];
}
export interface Category {
    id: number;
    name: string;
    slug?: string;
    description?: string;
    icon?: string;
    color?: string;
    created_at?: string;
    updated_at?: string;
}
export interface Tag {
    id: number;
    name: string;
    created_at?: string;
}
export interface ItemImage {
    id: number;
    item_id: number;
    image_url: string;
    alt_text?: string;
    sort_order?: number;
    created_at?: string;
}
export interface ItemsQuery {
    page?: number;
    limit?: number;
    category?: string;
    tags?: string[];
    q?: string;
    featured?: boolean;
    minRating?: number;
    maxPrice?: number;
    hasLocation?: boolean;
}
export interface ItemsResponse {
    items: Item[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}
export interface ItemDetailResponse {
    item: Item;
    relatedItems: Item[];
}
export interface SearchSuggestion {
    type: 'item' | 'category';
    id: number;
    title: string;
    slug: string;
    category?: string;
    location?: string;
}
export declare class SeeAndDoSQLiteService {
    /**
     * Get paginated list of items with filters
     */
    getItems(queryParams: ItemsQuery): Promise<ItemsResponse>;
    /**
     * Get single item by slug
     */
    getItemBySlug(slug: string): Promise<Item | null>;
    /**
     * Get related items for a specific item
     */
    getRelatedItems(itemId: number, limit?: number): Promise<Item[]>;
    /**
     * Get all categories
     */
    getCategories(): Promise<Category[]>;
    /**
     * Get all tags
     */
    getTags(): Promise<Tag[]>;
    /**
     * Get popular tags (tags with most associated items)
     */
    getPopularTags(limit?: number): Promise<Tag[]>;
}
//# sourceMappingURL=seeAndDoSQLiteService.d.ts.map