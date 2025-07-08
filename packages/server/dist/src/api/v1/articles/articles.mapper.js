"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.toArticleResponse = toArticleResponse;
exports.toPaginatedArticlesResponse = toPaginatedArticlesResponse;
exports.toArticleListResponse = toArticleListResponse;
exports.toLegacyArticleFormat = toLegacyArticleFormat;
/**
 * Convert Prisma Article model to public-facing response DTO
 * Ensures sensitive data like authorId is not exposed
 */
function toArticleResponse(article) {
    return {
        id: article.id,
        title: article.title,
        slug: article.slug,
        content: article.content,
        mainImageUrl: article.mainImageUrl || undefined,
        status: article.status,
        publishedAt: article.publishedAt || undefined,
        createdAt: article.createdAt,
        updatedAt: article.updatedAt,
        author: {
            id: article.author.id,
            firstName: article.author.firstName || '',
            lastName: article.author.lastName || '',
            username: article.author.username || `user${article.author.id}`
        },
        venues: article.venues?.map(articleVenue => ({
            id: articleVenue.venue.id,
            name: articleVenue.venue.name,
            description: articleVenue.venue.description || undefined
        })),
        events: article.events?.map(articleEvent => ({
            id: articleEvent.event.id,
            title: articleEvent.event.title,
            slug: articleEvent.event.slug
        }))
    };
}
/**
 * Convert array of articles to paginated response DTO
 */
function toPaginatedArticlesResponse(articles, pagination) {
    return {
        articles: articles.map(toArticleResponse),
        pagination
    };
}
/**
 * Convert article to simplified response for lists (without full content)
 */
function toArticleListResponse(article) {
    const response = toArticleResponse(article);
    // Truncate content for list view
    if (response.content && response.content.length > 200) {
        response.content = response.content.substring(0, 200) + '...';
    }
    return response;
}
/**
 * Convert homepage articles to legacy format for compatibility
 */
function toLegacyArticleFormat(article) {
    return {
        id: article.id,
        title: article.title,
        slug: article.slug,
        excerpt: article.content.substring(0, 200) + '...',
        full_content: article.content,
        content: article.content,
        featured_image_url: article.mainImageUrl,
        image_url: article.mainImageUrl,
        is_featured_main: false, // Would need to be added to schema
        is_featured_grid: false, // Would need to be added to schema
        status: article.status.toLowerCase(),
        created_at: article.createdAt.toISOString(),
        updated_at: article.updatedAt.toISOString(),
        category: undefined, // Not implemented in current schema
        authorName: `${article.author.firstName || ''} ${article.author.lastName || ''}`.trim() || article.author.username
    };
}
