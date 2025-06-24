import { Request, Response } from 'express';
import { ItemsQuery } from '../services/seeAndDoService';
import { SeeAndDoSQLiteService } from '../services/seeAndDoSQLiteService';

export class SeeAndDoController {
    private seeAndDoService: SeeAndDoSQLiteService;

    constructor() {
        // Use SQLite service for see-and-do functionality
        this.seeAndDoService = new SeeAndDoSQLiteService();
    }

    /**
     * GET /api/items
     * Fetches a paginated list of all items with optional filters
     */
    async getItems(req: Request, res: Response): Promise<void> {
        try {
            const {
                page = '1',
                limit = '12',
                category,
                tags,
                q,
                featured,
                minRating,
                maxPrice,
                hasLocation
            } = req.query;

            // Validate and parse query parameters
            const parsedPage = Math.max(1, parseInt(page as string) || 1);
            const parsedLimit = Math.min(50, Math.max(1, parseInt(limit as string) || 12));

            const query: ItemsQuery = {
                page: parsedPage,
                limit: parsedLimit,
            };

            // Category filter
            if (category && typeof category === 'string') {
                query.category = category.toLowerCase().trim();
            }

            // Tags filter
            if (tags) {
                if (typeof tags === 'string') {
                    query.tags = tags.split(',').map(tag => tag.trim().toLowerCase()).filter(Boolean);
                } else if (Array.isArray(tags)) {
                    query.tags = tags.map(tag => String(tag).trim().toLowerCase()).filter(Boolean);
                }
            }

            // Text search
            if (q && typeof q === 'string') {
                query.q = q.trim();
            }

            // Featured filter
            if (featured !== undefined) {
                query.featured = featured === 'true' || featured === '1';
            }

            // Minimum rating filter
            if (minRating && typeof minRating === 'string') {
                const rating = parseFloat(minRating);
                if (!isNaN(rating) && rating >= 0 && rating <= 5) {
                    query.minRating = rating;
                }
            }

            // Maximum price filter
            if (maxPrice && typeof maxPrice === 'string') {
                const price = parseFloat(maxPrice);
                if (!isNaN(price) && price >= 0) {
                    query.maxPrice = price;
                }
            }

            // Has location filter
            if (hasLocation !== undefined) {
                query.hasLocation = hasLocation === 'true' || hasLocation === '1';
            }

            const result = await this.seeAndDoService.getItems(query);

            res.json({
                success: true,
                data: result,
                filters: {
                    category: query.category,
                    tags: query.tags,
                    search: query.q,
                    featured: query.featured,
                    minRating: query.minRating,
                    maxPrice: query.maxPrice,
                    hasLocation: query.hasLocation
                }
            });

        } catch (error) {
            console.error('Error fetching items:', error);
            res.status(500).json({
                success: false,
                error: 'Internal server error',
                message: 'Failed to fetch items'
            });
        }
    }

    /**
     * GET /api/items/:slug
     * Fetches a single item by its unique slug
     */
    async getItemBySlug(req: Request, res: Response): Promise<void> {
        try {
            const { slug } = req.params;

            if (!slug || typeof slug !== 'string') {
                res.status(400).json({
                    success: false,
                    error: 'Bad request',
                    message: 'Item slug is required'
                });
                return;
            }

            const item = await this.seeAndDoService.getItemBySlug(slug.toLowerCase());

            if (!item) {
                res.status(404).json({
                    success: false,
                    error: 'Not found',
                    message: 'Item not found'
                });
                return;
            }

            // Get related items
            const relatedItems = await this.seeAndDoService.getRelatedItems(item.id, 6);

            res.json({
                success: true,
                data: {
                    item,
                    relatedItems
                }
            });

        } catch (error) {
            console.error('Error fetching item by slug:', error);
            res.status(500).json({
                success: false,
                error: 'Internal server error',
                message: 'Failed to fetch item'
            });
        }
    }

    /**
     * GET /api/categories
     * Fetches a list of all available categories
     */
    async getCategories(req: Request, res: Response): Promise<void> {
        try {
            const categories = await this.seeAndDoService.getCategories();

            res.json({
                success: true,
                data: categories
            });

        } catch (error) {
            console.error('Error fetching categories:', error);
            res.status(500).json({
                success: false,
                error: 'Internal server error',
                message: 'Failed to fetch categories'
            });
        }
    }

    /**
     * GET /api/tags
     * Fetches a list of all available tags
     */
    async getTags(req: Request, res: Response): Promise<void> {
        try {
            const { popular } = req.query;
            let tags;

            if (popular === 'true' || popular === '1') {
                const limit = Math.min(50, Math.max(1, parseInt(req.query.limit as string) || 20));
                tags = await this.seeAndDoService.getPopularTags(limit);
            } else {
                tags = await this.seeAndDoService.getTags();
            }

            res.json({
                success: true,
                data: tags
            });

        } catch (error) {
            console.error('Error fetching tags:', error);
            res.status(500).json({
                success: false,
                error: 'Internal server error',
                message: 'Failed to fetch tags'
            });
        }
    }

    /**
     * GET /api/items/:id/related
     * Fetches related items for a specific item
     */
    async getRelatedItems(req: Request, res: Response): Promise<void> {
        try {
            const { id } = req.params;
            const limit = Math.min(20, Math.max(1, parseInt(req.query.limit as string) || 6));

            const itemId = parseInt(id);
            if (isNaN(itemId)) {
                res.status(400).json({
                    success: false,
                    error: 'Bad request',
                    message: 'Invalid item ID'
                });
                return;
            }

            const relatedItems = await this.seeAndDoService.getRelatedItems(itemId, limit);

            res.json({
                success: true,
                data: relatedItems
            });

        } catch (error) {
            console.error('Error fetching related items:', error);
            res.status(500).json({
                success: false,
                error: 'Internal server error',
                message: 'Failed to fetch related items'
            });
        }
    }

    /**
     * GET /api/search/suggestions
     * Provides search suggestions based on partial input
     */
    async getSearchSuggestions(req: Request, res: Response): Promise<void> {
        try {
            const { q, limit = '10' } = req.query;

            if (!q || typeof q !== 'string' || q.trim().length < 2) {
                res.json({
                    success: true,
                    data: []
                });
                return;
            }

            const searchTerm = q.trim();
            const suggestionLimit = Math.min(20, Math.max(1, parseInt(limit as string) || 10));

            // Get suggestions from items and categories
            const result = await this.seeAndDoService.getItems({
                q: searchTerm,
                limit: suggestionLimit,
                page: 1
            });

            const suggestions = result.items.map((item: any) => ({
                type: 'item',
                id: item.id,
                title: item.title,
                slug: item.slug,
                category: item.category_name,
                location: item.location
            }));

            res.json({
                success: true,
                data: suggestions
            });

        } catch (error) {
            console.error('Error fetching search suggestions:', error);
            res.status(500).json({
                success: false,
                error: 'Internal server error',
                message: 'Failed to fetch search suggestions'
            });
        }
    }
}
