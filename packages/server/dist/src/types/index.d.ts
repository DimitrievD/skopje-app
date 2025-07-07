export * from '@yourskopje/shared';
import { Request } from 'express';
import { UserPayload } from '@yourskopje/shared';
export interface AuthenticatedRequest extends Request {
    user: UserPayload;
}
//# sourceMappingURL=index.d.ts.map