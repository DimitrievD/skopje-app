// Frontend TypeScript interfaces for See and Do functionality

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
    opening_hours?: OpeningHours;
    rating?: number;
    review_count?: number;
    is_featured?: boolean;
    created_at: string;
    updated_at?: string;
    tags?: Tag[];
    images?: ItemImage[];
}

export interface Category {
    id: number;
    name: string;
    slug: string;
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

export interface OpeningHours {
    monday?: string;
    tuesday?: string;
    wednesday?: string;
    thursday?: string;
    friday?: string;
    saturday?: string;
    sunday?: string;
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

export interface ApiResponse<T> {
    success: boolean;
    data: T;
    error?: string;
    message?: string;
}

export interface ItemDetailResponse {
    item: Item;
    relatedItems: Item[];
}

export interface SearchSuggestion {
    type: 'item';
    id: number;
    title: string;
    slug: string;
    category: string;
    location?: string;
}

export interface FilterState {
    category: string;
    tags: string[];
    searchTerm: string;
    minRating: number;
    maxPrice: number;
    hasLocation: boolean;
    featured: boolean;
}

export interface PaginationState {
    currentPage: number;
    totalPages: number;
    total: number;
    limit: number;
}
