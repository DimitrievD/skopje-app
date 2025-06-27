export interface UserPayload {
    id: number;
    role: string;
    email: string; // Added for better token context
}

export interface User {
    id: number;
    email: string;
    username?: string; // Added username field
    password?: string; // nullable for OAuth users
    role: string;
    first_name?: string;
    last_name?: string;
    avatar_url?: string;
    is_email_verified?: boolean;
    created_at?: Date;
    updated_at?: Date;
}

export interface OAuthAccount {
    id: number;
    user_id: number;
    provider: 'google' | 'facebook' | 'github';
    provider_account_id: string;
    access_token?: string;
    refresh_token?: string;
    expires_at?: Date;
    created_at?: Date;
}

export interface Category {
    id: number;
    name: string;
    description?: string;
    icon?: string;
    color?: string;
    created_at?: Date;
}

export interface MenuItem {
    id: number;
    label: string;
    parent_id?: number;
    url?: string;
    icon?: string;
    order_index: number;
    is_active: boolean;
    submenu?: MenuItem[];
    created_at?: Date;
}

export interface HeroCard {
    id: number;
    title: string;
    subtitle?: string;
    link?: string;
    image_url?: string;
    background_color?: string;
    order_index: number;
    is_active: boolean;
    created_at?: Date;
}

export interface Location {
    id: number;
    name: string;
    address?: string;
    latitude: number;
    longitude: number;
    description?: string;
    category?: string;
    is_permanent?: boolean;
    created_at?: Date;
    updated_at?: Date;
    events?: Event[];
}

export interface Event {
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
    start_date?: Date;
    end_date?: Date;
    start_time?: string;
    end_time?: string;
    creator_id?: number;
    created_at: Date;
    updated_at?: Date;
    tags?: Tag[];
    images?: EventImage[];
}

export interface EventImage {
    id: number;
    event_id: number;
    image_url: string;
    alt_text?: string;
    sort_order?: number;
    created_at?: Date;
}

export interface Tag {
    id: number;
    name: string;
    created_at?: Date;
}

export interface EventQuery {
    page?: number;
    limit?: number;
    category?: string;
    tags?: string[];
    q?: string;
    featured?: boolean;
    minRating?: number;
    maxPrice?: number;
    hasLocation?: boolean;
    startDate?: string;
    endDate?: string;
}

export interface EventsResponse {
    events: Event[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}

// Add 'user' property to Express Request type
declare global {
    namespace Express {
        interface Request {
            user?: UserPayload;
        }
    }
}
