export interface UserPayload {
    id: number;
    role: string;
}

export interface User {
    id: number;
    email: string;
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

export interface Event {
    id: number;
    name: string;
    description?: string;
    start_date: Date;
    end_date: Date;
    start_time?: string;
    end_time?: string;
    location?: string;
    address?: string;
    price?: number;
    currency?: string;
    capacity?: number;
    image_url?: string;
    website_url?: string;
    creator_id: number;
    is_featured?: boolean;
    status?: 'active' | 'cancelled' | 'postponed';
    categories?: Category[];
    created_at?: Date;
    updated_at?: Date;
}

// Add 'user' property to Express Request type
declare global {
    namespace Express {
        interface Request {
            user?: UserPayload;
        }
    }
}
