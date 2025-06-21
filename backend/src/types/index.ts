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
    start_date: Date;
    end_date: Date;
    start_time?: string;
    end_time?: string;
    creator_id: number;
    created_at?: Date;
    updated_at?: Date;
}

// Add 'user' property to Express Request type
declare global {
    namespace Express {
        interface Request {
            user?: UserPayload;
        }
    }
}
