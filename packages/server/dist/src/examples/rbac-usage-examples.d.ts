import { Router } from 'express';
import { Role } from '../api/v1/shared/middleware/rbac';
export declare const ROLE_COMBINATIONS: {
    CONTENT_CREATORS: Role[];
    VENUE_MANAGERS: Role[];
    ALL_AUTHENTICATED: Role[];
    ADMIN_ONLY: Role[];
    ADMIN_AND_OWNER: Role[];
};
declare const router: Router;
export default router;
//# sourceMappingURL=rbac-usage-examples.d.ts.map