// Re-export types from shared package to maintain compatibility
export * from '@yourskopje/shared';

// Local types for authenticated requests
import { Request } from 'express';
import { UserPayload } from '@yourskopje/shared';

export interface AuthenticatedRequest extends Request {
  user: UserPayload;
}
