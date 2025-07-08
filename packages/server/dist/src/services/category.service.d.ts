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
        type: string;
    }[]>;
    findById(id: number): Promise<({
        events: {
            id: number;
            createdAt: Date;
            updatedAt: Date;
            title: string;
            description: string;
            categoryId: number;
            locationId: number;
            venueId: number | null;
            price: number | null;
            currency: string;
            websiteUrl: string | null;
            startDate: Date;
            endDate: Date;
            isFeatured: boolean;
            isActive: boolean;
            creatorId: number;
            slug: string;
            mainImageUrl: string | null;
        }[];
    } & {
        name: string;
        id: number;
        createdAt: Date;
        description: string | null;
        type: string;
    }) | null>;
    create(data: CreateCategoryRequest): Promise<{
        name: string;
        id: number;
        createdAt: Date;
        description: string | null;
        type: string;
    }>;
    update(id: number, data: UpdateCategoryRequest): Promise<{
        name: string;
        id: number;
        createdAt: Date;
        description: string | null;
        type: string;
    }>;
    delete(id: number): Promise<{
        name: string;
        id: number;
        createdAt: Date;
        description: string | null;
        type: string;
    }>;
}
//# sourceMappingURL=category.service.d.ts.map