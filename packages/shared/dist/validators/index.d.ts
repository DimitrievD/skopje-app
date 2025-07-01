import { z } from 'zod';
export declare const LoginSchema: z.ZodObject<{
    email: z.ZodString;
    password: z.ZodString;
}, "strip", z.ZodTypeAny, {
    email: string;
    password: string;
}, {
    email: string;
    password: string;
}>;
export declare const RegisterSchema: z.ZodObject<{
    email: z.ZodString;
    password: z.ZodString;
    firstName: z.ZodOptional<z.ZodString>;
    lastName: z.ZodOptional<z.ZodString>;
    username: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    email: string;
    password: string;
    firstName?: string | undefined;
    lastName?: string | undefined;
    username?: string | undefined;
}, {
    email: string;
    password: string;
    firstName?: string | undefined;
    lastName?: string | undefined;
    username?: string | undefined;
}>;
export declare const ForgotPasswordSchema: z.ZodObject<{
    email: z.ZodString;
}, "strip", z.ZodTypeAny, {
    email: string;
}, {
    email: string;
}>;
export declare const ResetPasswordSchema: z.ZodObject<{
    token: z.ZodString;
    password: z.ZodString;
}, "strip", z.ZodTypeAny, {
    password: string;
    token: string;
}, {
    password: string;
    token: string;
}>;
export declare const CreateEventSchema: z.ZodObject<{
    title: z.ZodString;
    description: z.ZodString;
    categoryId: z.ZodNumber;
    location: z.ZodOptional<z.ZodString>;
    address: z.ZodOptional<z.ZodString>;
    latitude: z.ZodOptional<z.ZodNumber>;
    longitude: z.ZodOptional<z.ZodNumber>;
    price: z.ZodOptional<z.ZodNumber>;
    currency: z.ZodDefault<z.ZodString>;
    websiteUrl: z.ZodUnion<[z.ZodOptional<z.ZodString>, z.ZodLiteral<"">]>;
    phone: z.ZodOptional<z.ZodString>;
    email: z.ZodUnion<[z.ZodOptional<z.ZodString>, z.ZodLiteral<"">]>;
    startDate: z.ZodDate;
    endDate: z.ZodOptional<z.ZodDate>;
    startTime: z.ZodOptional<z.ZodString>;
    endTime: z.ZodOptional<z.ZodString>;
    isFeatured: z.ZodDefault<z.ZodBoolean>;
    isActive: z.ZodDefault<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    title: string;
    description: string;
    categoryId: number;
    currency: string;
    startDate: Date;
    isFeatured: boolean;
    isActive: boolean;
    email?: string | undefined;
    location?: string | undefined;
    address?: string | undefined;
    latitude?: number | undefined;
    longitude?: number | undefined;
    price?: number | undefined;
    websiteUrl?: string | undefined;
    phone?: string | undefined;
    endDate?: Date | undefined;
    startTime?: string | undefined;
    endTime?: string | undefined;
}, {
    title: string;
    description: string;
    categoryId: number;
    startDate: Date;
    email?: string | undefined;
    location?: string | undefined;
    address?: string | undefined;
    latitude?: number | undefined;
    longitude?: number | undefined;
    price?: number | undefined;
    currency?: string | undefined;
    websiteUrl?: string | undefined;
    phone?: string | undefined;
    endDate?: Date | undefined;
    startTime?: string | undefined;
    endTime?: string | undefined;
    isFeatured?: boolean | undefined;
    isActive?: boolean | undefined;
}>;
export declare const UpdateEventSchema: z.ZodObject<{
    title: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    categoryId: z.ZodOptional<z.ZodNumber>;
    location: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    address: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    latitude: z.ZodOptional<z.ZodOptional<z.ZodNumber>>;
    longitude: z.ZodOptional<z.ZodOptional<z.ZodNumber>>;
    price: z.ZodOptional<z.ZodOptional<z.ZodNumber>>;
    currency: z.ZodOptional<z.ZodDefault<z.ZodString>>;
    websiteUrl: z.ZodOptional<z.ZodUnion<[z.ZodOptional<z.ZodString>, z.ZodLiteral<"">]>>;
    phone: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    email: z.ZodOptional<z.ZodUnion<[z.ZodOptional<z.ZodString>, z.ZodLiteral<"">]>>;
    startDate: z.ZodOptional<z.ZodDate>;
    endDate: z.ZodOptional<z.ZodOptional<z.ZodDate>>;
    startTime: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    endTime: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    isFeatured: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    isActive: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
}, "strip", z.ZodTypeAny, {
    email?: string | undefined;
    title?: string | undefined;
    description?: string | undefined;
    categoryId?: number | undefined;
    location?: string | undefined;
    address?: string | undefined;
    latitude?: number | undefined;
    longitude?: number | undefined;
    price?: number | undefined;
    currency?: string | undefined;
    websiteUrl?: string | undefined;
    phone?: string | undefined;
    startDate?: Date | undefined;
    endDate?: Date | undefined;
    startTime?: string | undefined;
    endTime?: string | undefined;
    isFeatured?: boolean | undefined;
    isActive?: boolean | undefined;
}, {
    email?: string | undefined;
    title?: string | undefined;
    description?: string | undefined;
    categoryId?: number | undefined;
    location?: string | undefined;
    address?: string | undefined;
    latitude?: number | undefined;
    longitude?: number | undefined;
    price?: number | undefined;
    currency?: string | undefined;
    websiteUrl?: string | undefined;
    phone?: string | undefined;
    startDate?: Date | undefined;
    endDate?: Date | undefined;
    startTime?: string | undefined;
    endTime?: string | undefined;
    isFeatured?: boolean | undefined;
    isActive?: boolean | undefined;
}>;
export declare const EventQuerySchema: z.ZodObject<{
    page: z.ZodDefault<z.ZodNumber>;
    limit: z.ZodDefault<z.ZodNumber>;
    categoryId: z.ZodOptional<z.ZodNumber>;
    category: z.ZodOptional<z.ZodString>;
    tags: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    q: z.ZodOptional<z.ZodString>;
    featured: z.ZodOptional<z.ZodBoolean>;
    search: z.ZodOptional<z.ZodString>;
    minRating: z.ZodOptional<z.ZodNumber>;
    maxPrice: z.ZodOptional<z.ZodNumber>;
    hasLocation: z.ZodOptional<z.ZodBoolean>;
    startDate: z.ZodOptional<z.ZodString>;
    endDate: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    page: number;
    limit: number;
    categoryId?: number | undefined;
    startDate?: string | undefined;
    endDate?: string | undefined;
    category?: string | undefined;
    tags?: string[] | undefined;
    q?: string | undefined;
    featured?: boolean | undefined;
    search?: string | undefined;
    minRating?: number | undefined;
    maxPrice?: number | undefined;
    hasLocation?: boolean | undefined;
}, {
    categoryId?: number | undefined;
    startDate?: string | undefined;
    endDate?: string | undefined;
    page?: number | undefined;
    limit?: number | undefined;
    category?: string | undefined;
    tags?: string[] | undefined;
    q?: string | undefined;
    featured?: boolean | undefined;
    search?: string | undefined;
    minRating?: number | undefined;
    maxPrice?: number | undefined;
    hasLocation?: boolean | undefined;
}>;
export declare const CreateCategorySchema: z.ZodObject<{
    name: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    icon: z.ZodOptional<z.ZodString>;
    color: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    name: string;
    description?: string | undefined;
    icon?: string | undefined;
    color?: string | undefined;
}, {
    name: string;
    description?: string | undefined;
    icon?: string | undefined;
    color?: string | undefined;
}>;
export declare const UpdateCategorySchema: z.ZodObject<{
    name: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    icon: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    color: z.ZodOptional<z.ZodOptional<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    description?: string | undefined;
    name?: string | undefined;
    icon?: string | undefined;
    color?: string | undefined;
}, {
    description?: string | undefined;
    name?: string | undefined;
    icon?: string | undefined;
    color?: string | undefined;
}>;
export declare const CreateLocationSchema: z.ZodObject<{
    name: z.ZodString;
    address: z.ZodOptional<z.ZodString>;
    latitude: z.ZodNumber;
    longitude: z.ZodNumber;
    description: z.ZodOptional<z.ZodString>;
    category: z.ZodOptional<z.ZodString>;
    isPermanent: z.ZodDefault<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    latitude: number;
    longitude: number;
    name: string;
    isPermanent: boolean;
    description?: string | undefined;
    address?: string | undefined;
    category?: string | undefined;
}, {
    latitude: number;
    longitude: number;
    name: string;
    description?: string | undefined;
    address?: string | undefined;
    category?: string | undefined;
    isPermanent?: boolean | undefined;
}>;
export declare const UpdateLocationSchema: z.ZodObject<{
    name: z.ZodOptional<z.ZodString>;
    address: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    latitude: z.ZodOptional<z.ZodNumber>;
    longitude: z.ZodOptional<z.ZodNumber>;
    description: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    category: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    isPermanent: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
}, "strip", z.ZodTypeAny, {
    description?: string | undefined;
    address?: string | undefined;
    latitude?: number | undefined;
    longitude?: number | undefined;
    category?: string | undefined;
    name?: string | undefined;
    isPermanent?: boolean | undefined;
}, {
    description?: string | undefined;
    address?: string | undefined;
    latitude?: number | undefined;
    longitude?: number | undefined;
    category?: string | undefined;
    name?: string | undefined;
    isPermanent?: boolean | undefined;
}>;
export declare const CreateHeroCardSchema: z.ZodObject<{
    title: z.ZodString;
    subtitle: z.ZodOptional<z.ZodString>;
    link: z.ZodOptional<z.ZodString>;
    imageUrl: z.ZodOptional<z.ZodString>;
    backgroundColor: z.ZodDefault<z.ZodString>;
    sortOrder: z.ZodDefault<z.ZodNumber>;
    isActive: z.ZodDefault<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    title: string;
    isActive: boolean;
    backgroundColor: string;
    sortOrder: number;
    subtitle?: string | undefined;
    link?: string | undefined;
    imageUrl?: string | undefined;
}, {
    title: string;
    isActive?: boolean | undefined;
    subtitle?: string | undefined;
    link?: string | undefined;
    imageUrl?: string | undefined;
    backgroundColor?: string | undefined;
    sortOrder?: number | undefined;
}>;
export declare const UpdateHeroCardSchema: z.ZodObject<{
    title: z.ZodOptional<z.ZodString>;
    subtitle: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    link: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    imageUrl: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    backgroundColor: z.ZodOptional<z.ZodDefault<z.ZodString>>;
    sortOrder: z.ZodOptional<z.ZodDefault<z.ZodNumber>>;
    isActive: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
}, "strip", z.ZodTypeAny, {
    title?: string | undefined;
    isActive?: boolean | undefined;
    subtitle?: string | undefined;
    link?: string | undefined;
    imageUrl?: string | undefined;
    backgroundColor?: string | undefined;
    sortOrder?: number | undefined;
}, {
    title?: string | undefined;
    isActive?: boolean | undefined;
    subtitle?: string | undefined;
    link?: string | undefined;
    imageUrl?: string | undefined;
    backgroundColor?: string | undefined;
    sortOrder?: number | undefined;
}>;
export type LoginRequest = z.infer<typeof LoginSchema>;
export type RegisterRequest = z.infer<typeof RegisterSchema>;
export type ForgotPasswordRequest = z.infer<typeof ForgotPasswordSchema>;
export type ResetPasswordRequest = z.infer<typeof ResetPasswordSchema>;
export type CreateEventRequest = z.infer<typeof CreateEventSchema>;
export type UpdateEventRequest = z.infer<typeof UpdateEventSchema>;
export type EventQuery = z.infer<typeof EventQuerySchema>;
export type CreateCategoryRequest = z.infer<typeof CreateCategorySchema>;
export type UpdateCategoryRequest = z.infer<typeof UpdateCategorySchema>;
export type CreateLocationRequest = z.infer<typeof CreateLocationSchema>;
export type UpdateLocationRequest = z.infer<typeof UpdateLocationSchema>;
export type CreateHeroCardRequest = z.infer<typeof CreateHeroCardSchema>;
export type UpdateHeroCardRequest = z.infer<typeof UpdateHeroCardSchema>;
//# sourceMappingURL=index.d.ts.map