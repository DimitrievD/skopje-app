export interface CreateVenueRequest {
    name: string;
    description?: string;
    phone?: string;
    email?: string;
    websiteUrl?: string;
    mainImageUrl?: string;
    openingHours?: string;
    categoryId: number;
    location: {
        name: string;
        address: string;
        latitude: number;
        longitude: number;
    };
}
export interface UpdateVenueRequest {
    name?: string;
    description?: string;
    phone?: string;
    email?: string;
    websiteUrl?: string;
    mainImageUrl?: string;
    openingHours?: string;
    categoryId?: number;
}
export interface VenueResponse {
    id: number;
    name: string;
    description?: string;
    phone?: string;
    email?: string;
    websiteUrl?: string;
    mainImageUrl?: string;
    openingHours?: string;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
    owner: {
        id: number;
        email: string;
        firstName?: string;
        lastName?: string;
    };
    location: {
        id: number;
        name: string;
        address: string;
        latitude: number;
        longitude: number;
    };
    category: {
        id: number;
        name: string;
    };
}
//# sourceMappingURL=venues.types.d.ts.map