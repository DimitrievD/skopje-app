import { Request, Response } from 'express';
interface AuthenticatedRequest extends Request {
    user?: {
        id: number;
        email: string;
        role: string;
    };
}
export declare function getAllCategories(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
export declare function getCategoriesWithCounts(req: Request, res: Response): Promise<void>;
export declare function getCategoryStats(req: Request, res: Response): Promise<void>;
export declare function getCategoryById(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
export declare function createCategory(req: AuthenticatedRequest, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
export declare function updateCategory(req: AuthenticatedRequest, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
export declare function deleteCategory(req: AuthenticatedRequest, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
export {};
//# sourceMappingURL=categories.controller.d.ts.map