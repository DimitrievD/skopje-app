import { Router } from 'express';
import { Pool } from 'pg';
import trackingRoutes from '../api/v1/tracking/tracking.routes';
import locationRoutes from '../api/v1/locations/locations.routes';
import currencyRoutes from '../api/v1/currency/currency.routes';

export const createRootRouter = (pool: Pool): Router => {
    const router = Router();

    // Mount routes
    // Note: Auth routes are now handled by the v1 API structure
    // router.use('/events', createEventRoutes());
    router.use('/locations', locationRoutes);
    // router.use('/articles', articleRoutes);
    // router.use('/homepage', homePageRoutes);
    router.use('/track', trackingRoutes);
    router.use('/currency', currencyRoutes);

    // Health check routes
    // router.use('/', healthRoutes);

    // Add missing frontend API routes that map to existing homepage functionality
    // These are the routes that the frontend components are actually calling

    // Hero content route
    router.get('/hero-content', async (req, res) => {
        try {
            const { HomePageService } = await import('../services/homePageService');
            const { ArticleService } = await import('../services/articleService');
            
            // Get hero cards for the featured grid
            const heroCards = await HomePageService.getHeroCards();
            
            // Get some featured articles for additional grid items
            const articles = await ArticleService.getFeaturedArticles(3);
            
            // Create the expected response structure
            const heroContent = {
                mainBanner: {
                    id: 1,
                    title: "Discover Skopje",
                    imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                    summary: "Experience the vibrant culture, rich history, and modern attractions of Macedonia's capital city",
                    linkUrl: "/discover"
                },
                featuredGrid: [
                    // Convert hero cards to featured grid items
                    ...heroCards.slice(0, 2).map(card => ({
                        id: card.id,
                        title: card.title,
                        imageUrl: card.image_url || 'https://placehold.co/200x150/667eea/ffffff?text=Featured',
                        category: "Featured",
                        linkUrl: card.link || "#"
                    })),
                    // Add articles as featured grid items
                    ...articles.slice(0, 2).map(article => ({
                        id: article.id + 1000, // Avoid ID conflicts
                        title: article.title,
                        imageUrl: article.imageUrl,
                        category: "Guide",
                        linkUrl: `/articles/${article.slug}`
                    }))
                ]
            };
            
            return res.json(heroContent);
        } catch (error) {
            console.error('Error in hero-content route:', error);
            return res.status(500).json({ message: 'Server error' });
        }
    });

    // Weekend events route
    router.get('/events/weekend', async (req, res) => {
        try {
            const { homepageController } = await import('../api/v1/homepage/homepage.controller');
            return homepageController.getWeekendEvents(req, res);
        } catch (error) {
            console.error('Error in weekend events route:', error);
            return res.status(500).json({ message: 'Server error' });
        }
    });

    // Content grid routes - map to articles service
    router.get('/content-grid/:type', async (req, res) => {
        try {
            const { ArticleService } = await import('../services/articleService');
            const type = req.params.type;
            const limit = parseInt(req.query.limit as string) || 6;
            
            // Get articles and format them for content grid
            const articles = await ArticleService.getFeaturedArticles(limit);
            
            // Transform to match frontend expectations
            const contentGrid = articles.map(article => ({
                id: article.id,
                title: article.title,
                excerpt: article.excerpt || 'Discover more about this topic...',
                imageUrl: article.imageUrl || 'https://placehold.co/400x300/667eea/ffffff?text=Article',
                linkUrl: `/articles/${article.slug}`,
                category: type,
                publishedDate: new Date().toISOString(),
                readTime: '5 min read'
            }));
            
            return res.json(contentGrid);
        } catch (error) {
            console.error(`Error in content-grid/${req.params.type} route:`, error);
            return res.status(500).json({ message: 'Server error' });
        }
    });

    // Agenda upcoming events route
    router.get('/agenda/upcoming', async (req, res) => {
        try {
            const { HomePageService } = await import('../services/homePageService');
            const events = await HomePageService.getFeaturedEvents(6);
            
            // Transform events to match frontend expectations
            const transformedEvents = events.map((event: any) => ({
                id: event.id,
                title: event.title,
                imageUrl: event.main_image_url || 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                category: event.category_name || 'Event',
                startDate: event.start_date,
                endDate: event.end_date,
                isFree: event.price === 0,
                linkUrl: event.website_url || `/events/slug/${event.slug}`
            }));
            
            return res.json(transformedEvents);
        } catch (error) {
            console.error('Error in agenda/upcoming route:', error);
            return res.status(500).json({ message: 'Server error' });
        }
    });

    // Magazine-style homepage API routes
    router.get('/api/articles/homepage', async (req, res) => {
        try {
            const { ArticleService } = await import('../services/articleService');
            const homepageData = await ArticleService.getHomepageData();
            return res.json(homepageData);
        } catch (error) {
            console.error('Error in articles/homepage route:', error);
            return res.status(500).json({ message: 'Server error' });
        }
    });

    router.get('/api/articles', async (req, res) => {
        try {
            const { ArticleService } = await import('../services/articleService');
            const page = parseInt(req.query.page as string) || 1;
            const limit = parseInt(req.query.limit as string) || 12;
            const category = req.query.category as string;
            
            const result = await ArticleService.getArticlesPaginated(page, limit, category);
            return res.json(result);
        } catch (error) {
            console.error('Error in articles route:', error);
            return res.status(500).json({ message: 'Server error' });
        }
    });

    router.get('/api/articles/:slug', async (req, res) => {
        try {
            const { ArticleService } = await import('../services/articleService');
            const { slug } = req.params;
            
            // First check if there's an article with this slug
            const sql = `
      SELECT 
        a.id,
        a.title,
        a.slug,
        a.excerpt,
        a.content,
        a.featured_image_url,
        a.status,
        a.created_at,
        c.id as category_id,
        c.name as category_name,
        c.slug as category_slug,
        u.first_name || ' ' || u.last_name as author_name
      FROM articles a
      LEFT JOIN categories c ON a.category_id = c.id
      LEFT JOIN users u ON a.author_id = u.id
      WHERE a.slug = $1 AND a.status = 'published'
    `;
            
            const { query } = await import('../config/database');
            const result = await query(sql, [slug]);
            
            if (!result.rows || result.rows.length === 0) {
                return res.status(404).json({ message: 'Article not found' });
            }
            
            const row = result.rows[0];
            const article = {
                id: row.id,
                title: row.title,
                slug: row.slug,
                excerpt: row.excerpt,
                content: row.content,
                featured_image_url: row.featured_image_url,
                status: row.status,
                created_at: row.created_at,
                category: row.category_id ? {
                    id: row.category_id,
                    name: row.category_name,
                    slug: row.category_slug
                } : undefined,
                authorName: row.author_name
            };
            
            return res.json(article);
        } catch (error) {
            console.error('Error in article by slug route:', error);
            return res.status(500).json({ message: 'Server error' });
        }
    });

    router.get('/api/categories', async (req, res) => {
        try {
            const { CategoryService } = await import('../services/category.service');
            const prisma = (await import('../config/prisma')).default;
            const categoryService = new CategoryService(prisma);
            const categories = await categoryService.findAll();
            return res.json(categories);
        } catch (error) {
            console.error('Error in categories route:', error);
            return res.status(500).json({ message: 'Server error' });
        }
    });

    return router;
};
