// Re-export types from shared package to maintain compatibility
export * from '@yourskopje/shared';

// Legacy API response types for compatibility
export interface ContentGridResponse extends Array<import('@yourskopje/shared').IArticle> {}
export interface EventsResponse extends Array<import('@yourskopje/shared').IEvent> {}
export interface AgendaResponse extends Array<import('@yourskopje/shared').IEvent> {}
