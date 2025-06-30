import { PrismaClient } from '@prisma/client';
export interface CreateCategoryRequest {
    name: string;
    description?: string;
    icon?: string;
    color?: string;
}
export interface UpdateCategoryRequest extends Partial<CreateCategoryRequest> {
}
export declare class CategoryService {
    private prisma;
    constructor(prisma: PrismaClient);
    findAll(): Promise<{
        name: string;
        id: number;
        createdAt: Date;
        description: string | null;
        icon: string | null;
        color: string | null;
    }[]>;
    findById(id: number): Promise<({
        events: {
            location: string | null;
            id: number;
            email: string | null;
            createdAt: Date;
            updatedAt: Date;
            title: string;
            description: string;
            categoryId: number;
            address: string | null;
            latitude: number | null;
            longitude: number | null;
            price: number | null;
            currency: string;
            websiteUrl: string | null;
            phone: string | null;
            startDate: Date | null;
            endDate: Date | null;
            startTime: string | null;
            endTime: string | null;
            isFeatured: boolean;
            isActive: boolean;
            slug: string;
            mainImageUrl: string | null;
            openingHours: string | null;
            rating: number | null;
            reviewCount: number;
            creatorId: number | null;
            locationId: number | null;
            venueId: number | null;
        }[];
    } & {
        name: string;
        id: number;
        createdAt: Date;
        description: string | null;
        icon: string | null;
        color: string | null;
    }) | null>;
    create(data: CreateCategoryRequest): Promise<{
        name: string;
        id: number;
        createdAt: Date;
        description: string | null;
        icon: string | null;
        color: string | null;
    }>;
    update(id: number, data: UpdateCategoryRequest): Promise<{
        name: string;
        id: number;
        createdAt: Date;
        description: string | null;
        icon: string | null;
        color: string | null;
    }>;
    delete(id: number): Promise<{
        name: string;
        id: number;
        createdAt: Date;
        description: string | null;
        icon: string | null;
        color: string | null;
    }>;
}
//# sourceMappingURL=category.service.d.ts.map