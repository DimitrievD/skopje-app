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
        type: string;
        description: string | null;
    }[]>;
    findById(id: number): Promise<({
        events: {
            id: number;
            createdAt: Date;
            updatedAt: Date;
            title: string;
            description: string;
            categoryId: number;
            price: number | null;
            currency: string;
            websiteUrl: string | null;
            startDate: Date;
            endDate: Date;
            isFeatured: boolean;
            isActive: boolean;
            slug: string;
            mainImageUrl: string | null;
            creatorId: number;
            locationId: number;
            venueId: number | null;
        }[];
    } & {
        name: string;
        id: number;
        createdAt: Date;
        type: string;
        description: string | null;
    }) | null>;
    create(data: CreateCategoryRequest): Promise<{
        name: string;
        id: number;
        createdAt: Date;
        type: string;
        description: string | null;
    }>;
    update(id: number, data: UpdateCategoryRequest): Promise<{
        name: string;
        id: number;
        createdAt: Date;
        type: string;
        description: string | null;
    }>;
    delete(id: number): Promise<{
        name: string;
        id: number;
        createdAt: Date;
        type: string;
        description: string | null;
    }>;
}
//# sourceMappingURL=category.service.d.ts.map