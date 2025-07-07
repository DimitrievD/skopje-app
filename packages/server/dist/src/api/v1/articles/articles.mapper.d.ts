import { ArticleResponseDTO, PaginatedArticlesResponseDTO } from './articles.dto';
import { ArticleWithRelations } from './articles.repository';
/**
 * Convert Prisma Article model to public-facing response DTO
 * Ensures sensitive data like authorId is not exposed
 */
export declare function toArticleResponse(article: ArticleWithRelations): ArticleResponseDTO;
/**
 * Convert array of articles to paginated response DTO
 */
export declare function toPaginatedArticlesResponse(articles: ArticleWithRelations[], pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
}): PaginatedArticlesResponseDTO;
/**
 * Convert article to simplified response for lists (without full content)
 */
export declare function toArticleListResponse(article: ArticleWithRelations): ArticleResponseDTO;
/**
 * Convert homepage articles to legacy format for compatibility
 */
export declare function toLegacyArticleFormat(article: ArticleWithRelations): {
    id: number;
    title: string;
    slug: string;
    excerpt: string;
    full_content: string;
    content: string;
    featured_image_url: string | null;
    image_url: string | null;
    is_featured_main: boolean;
    is_featured_grid: boolean;
    status: string;
    created_at: string;
    updated_at: string;
    category: undefined;
    authorName: string | null;
};
//# sourceMappingURL=articles.mapper.d.ts.map