// Express type extensions for TypeScript
import { UserPayload } from '@yourskopje/shared/types';

declare global {
  namespace Express {
    interface Request {
      user?: UserPayload;
    }
    
    interface User extends UserPayload {}
  }
}

export interface AuthenticatedRequest extends Express.Request {
  user: UserPayload;
}
