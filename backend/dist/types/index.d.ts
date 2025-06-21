export interface UserPayload {
    id: number;
    role: string;
}
export interface User {
    id: number;
    email: string;
    password: string;
    role: string;
    created_at?: Date;
    updated_at?: Date;
}
export interface Event {
    id: number;
    name: string;
    description?: string;
    date: Date;
    creator_id: number;
    created_at?: Date;
    updated_at?: Date;
}
declare global {
    namespace Express {
        interface Request {
            user?: UserPayload;
        }
    }
}
//# sourceMappingURL=index.d.ts.map