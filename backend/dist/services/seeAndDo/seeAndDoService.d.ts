import { Pool } from 'pg';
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
    created_at: Date;
    updated_at?: Date;
    tags?: Tag[];
    images?: ItemImage[];
}
export interface Category {
    id: number;
    name: string;
    slug: string;
    created_at?: Date;
    updated_at?: Date;
}
export interface Tag {
    id: number;
    name: string;
    created_at?: Date;
}
export interface ItemImage {
    id: number;
    item_id: number;
    image_url: string;
    alt_text?: string;
    sort_order?: number;
    created_at?: Date;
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
export declare class SeeAndDoService {
    private pool;
    constructor(pool: Pool);
    /**
     * Get paginated list of items with filters
     */
    getItems(query: ItemsQuery): Promise<ItemsResponse>;
    /**
     * Get single item by slug
     */
    getItemBySlug(slug: string): Promise<Item | null>;
    /**
     * Get all categories
     */
    getCategories(): Promise<Category[]>;
    /**
     * Get all tags
     */
    getTags(): Promise<Tag[]>;
    /**
     * Get popular tags (used most frequently)
     */
    getPopularTags(limit?: number): Promise<Tag[]>;
    /**
     * Get related items (same category or similar tags)
     */
    getRelatedItems(itemId: number, limit?: number): Promise<Item[]>;
}
//# sourceMappingURL=seeAndDoService.d.ts.map