import { Request, Response } from 'express';
export declare class AuthController {
    static register(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    /**
     * Login user
     */
    static login(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    /**
     * Logout user
     */
    static logout(req: Request, res: Response): Promise<Response<any, Record<string, any>>>; /**
     * Get current user profile
     */
    static getProfile(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
}
//# sourceMappingURL=authController.d.ts.map