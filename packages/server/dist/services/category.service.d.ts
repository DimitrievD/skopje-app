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
        description: string | null;
        createdAt: Date;
        icon: string | null;
        color: string | null;
    }[]>;
    findById(id: number): Promise<({
        events: {
            id: number;
            email: string | null;
            startDate: Date | null;
            endDate: Date | null;
            latitude: number | null;
            longitude: number | null;
            price: number | null;
            rating: number | null;
            slug: string;
            address: string | null;
            description: string;
            title: string;
            categoryId: number;
            location: string | null;
            currency: string;
            websiteUrl: string | null;
            phone: string | null;
            startTime: string | null;
            endTime: string | null;
            isFeatured: boolean;
            isActive: boolean;
            mainImageUrl: string | null;
            openingHours: string | null;
            reviewCount: number;
            creatorId: number | null;
            locationId: number | null;
            createdAt: Date;
            updatedAt: Date;
        }[];
    } & {
        name: string;
        id: number;
        description: string | null;
        createdAt: Date;
        icon: string | null;
        color: string | null;
    }) | null>;
    create(data: CreateCategoryRequest): Promise<{
        name: string;
        id: number;
        description: string | null;
        createdAt: Date;
        icon: string | null;
        color: string | null;
    }>;
    update(id: number, data: UpdateCategoryRequest): Promise<{
        name: string;
        id: number;
        description: string | null;
        createdAt: Date;
        icon: string | null;
        color: string | null;
    }>;
    delete(id: number): Promise<{
        name: string;
        id: number;
        description: string | null;
        createdAt: Date;
        icon: string | null;
        color: string | null;
    }>;
}
//# sourceMappingURL=category.service.d.ts.map