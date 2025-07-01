export interface Venue {
    id: number;
    name: string;
    description?: string;
    address?: string;
    latitude?: number;
    longitude?: number;
    phone?: string;
    email?: string;
    websiteUrl?: string;
    category?: string;
    openingHours?: string;
    mainImageUrl?: string;
    rating?: number;
    reviewCount: number;
    ownerId?: number;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
}
export interface VenueRating {
    id: number;
    venueId: number;
    userId: number;
    rating: number;
    comment?: string;
    isAnonymous: boolean;
    createdAt: string;
    updatedAt: string;
    user?: {
        id: number;
        username?: string;
        firstName?: string;
        lastName?: string;
    };
}
export interface CreateVenueRatingRequest {
    venueId: number;
    rating: number;
    comment?: string;
    isAnonymous?: boolean;
}
export interface UpdateVenueRatingRequest {
    rating?: number;
    comment?: string;
    isAnonymous?: boolean;
}
export interface VenueRatingsResponse {
    ratings: VenueRating[];
    total: number;
    averageRating: number;
    ratingDistribution: {
        1: number;
        2: number;
        3: number;
        4: number;
        5: number;
    };
}
//# sourceMappingURL=venue.d.ts.map