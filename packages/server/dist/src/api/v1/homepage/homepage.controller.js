"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.homepageController = void 0;
const prisma_1 = __importDefault(require("../../../config/prisma"));
exports.homepageController = {
    /**
     * Get homepage data including featured events and articles
     */
    async getHomePageData(req, res) {
        try {
            const [featuredEvents, featuredArticles, categories] = await Promise.all([
                // Get featured events
                prisma_1.default.event.findMany({
                    where: {
                        isFeatured: true,
                        isActive: true,
                    },
                    include: {
                        category: true,
                        creator: {
                            select: {
                                id: true,
                                username: true,
                                firstName: true,
                                lastName: true,
                            }
                        }
                    },
                    orderBy: {
                        startDate: 'asc'
                    },
                    take: 6
                }),
                // Get featured articles (when we have them)
                prisma_1.default.article.findMany({
                    where: {
                        status: 'PUBLISHED',
                        publishedAt: {
                            not: null
                        }
                    },
                    orderBy: {
                        createdAt: 'desc'
                    },
                    take: 3
                }),
                // Get all categories
                prisma_1.default.category.findMany({
                    orderBy: {
                        name: 'asc'
                    }
                })
            ]);
            return res.json({
                success: true,
                data: {
                    featuredEvents,
                    featuredArticles,
                    categories
                }
            });
        }
        catch (error) {
            console.error('Error fetching homepage data:', error.message);
            return res.status(500).json({
                success: false,
                error: 'Failed to fetch homepage data'
            });
        }
    },
    /**
     * Get featured events
     */
    async getFeaturedEvents(req, res) {
        try {
            const limit = parseInt(req.query.limit) || 4;
            const events = await prisma_1.default.event.findMany({
                where: {
                    isFeatured: true,
                    isActive: true,
                },
                include: {
                    category: true,
                    creator: {
                        select: {
                            id: true,
                            username: true,
                            firstName: true,
                            lastName: true,
                        }
                    }
                },
                orderBy: {
                    startDate: 'asc'
                },
                take: limit
            });
            return res.json({
                success: true,
                data: events
            });
        }
        catch (error) {
            console.error('Error fetching featured events:', error.message);
            return res.status(500).json({
                success: false,
                error: 'Failed to fetch featured events'
            });
        }
    },
    /**
     * Get featured articles
     */
    async getFeaturedArticles(req, res) {
        try {
            const limit = parseInt(req.query.limit) || 3;
            const articles = await prisma_1.default.article.findMany({
                where: {
                    status: 'PUBLISHED',
                    publishedAt: {
                        not: null
                    }
                },
                orderBy: {
                    createdAt: 'desc'
                },
                take: limit
            });
            return res.json({
                success: true,
                data: articles
            });
        }
        catch (error) {
            console.error('Error fetching featured articles:', error.message);
            return res.status(500).json({
                success: false,
                error: 'Failed to fetch featured articles'
            });
        }
    },
    /**
     * Get hero content for homepage
     */
    async getHeroContent(req, res) {
        try {
            const featuredEvents = await prisma_1.default.event.findMany({
                where: {
                    isFeatured: true,
                    startDate: {
                        gte: new Date()
                    }
                },
                take: 2,
                include: {
                    category: true
                }
            });
            const heroContent = {
                mainBanner: {
                    id: 1,
                    title: "Discover Skopje",
                    imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                    summary: "Experience the vibrant culture, rich history, and modern attractions of Macedonia's capital city",
                    linkUrl: "/discover"
                },
                featuredGrid: featuredEvents.map(event => ({
                    id: event.id,
                    title: event.title,
                    summary: event.description?.substring(0, 150) + "..." || "Join us for this exciting event",
                    imageUrl: event.mainImageUrl || `https://placehold.co/400x300/667eea/ffffff?text=${encodeURIComponent(event.title)}`,
                    linkUrl: `/events/${event.slug}`
                }))
            };
            return res.json(heroContent);
        }
        catch (error) {
            console.error('Error fetching hero content:', error.message);
            return res.status(500).json({
                error: 'Failed to fetch hero content'
            });
        }
    },
    /**
     * Get content grid data by type
     */
    async getContentGrid(req, res) {
        try {
            const type = req.params.type;
            const limit = parseInt(req.query.limit) || 6;
            // For now, return featured events for all content grid types
            const events = await prisma_1.default.event.findMany({
                where: {
                    startDate: {
                        gte: new Date()
                    }
                },
                take: limit,
                include: {
                    category: true
                },
                orderBy: {
                    startDate: 'asc'
                }
            });
            const contentGrid = events.map(event => ({
                id: event.id,
                title: event.title,
                excerpt: event.description?.substring(0, 100) + "..." || 'Discover more about this event...',
                imageUrl: event.mainImageUrl || `https://placehold.co/400x300/667eea/ffffff?text=${encodeURIComponent(event.title)}`,
                linkUrl: `/events/${event.slug}`,
                category: event.category?.name || 'Events'
            }));
            return res.json(contentGrid);
        }
        catch (error) {
            console.error('Error fetching content grid:', error.message);
            return res.status(500).json({
                error: 'Failed to fetch content grid'
            });
        }
    },
    /**
     * Get weekend events
     */
    async getWeekendEvents(req, res) {
        try {
            const startOfWeek = new Date();
            const endOfWeek = new Date();
            endOfWeek.setDate(startOfWeek.getDate() + 7);
            const events = await prisma_1.default.event.findMany({
                where: {
                    startDate: {
                        gte: startOfWeek,
                        lte: endOfWeek
                    }
                },
                include: {
                    category: true
                },
                orderBy: {
                    startDate: 'asc'
                },
                take: 10
            });
            const transformedEvents = events.map(event => ({
                id: event.id,
                title: event.title,
                description: event.description,
                imageUrl: event.mainImageUrl || `https://placehold.co/400x300/667eea/ffffff?text=${encodeURIComponent(event.title)}`,
                linkUrl: `/events/${event.slug}`,
                date: event.startDate,
                category: event.category?.name || 'Events'
            }));
            return res.json(transformedEvents);
        }
        catch (error) {
            console.error('Error fetching weekend events:', error.message);
            return res.status(500).json({
                error: 'Failed to fetch weekend events'
            });
        }
    }
};
