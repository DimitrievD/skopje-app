"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const events_routes_1 = __importDefault(require("./events/events.routes"));
const categories_routes_1 = __importDefault(require("./categories/categories.routes"));
const articles_routes_1 = __importDefault(require("./articles/articles.routes"));
const admin_1 = __importDefault(require("./admin"));
const auth_1 = __importDefault(require("./auth"));
const trackingRoutes_1 = __importDefault(require("../../routes/trackingRoutes"));
const locationRoutes_1 = __importDefault(require("../../routes/locationRoutes"));
const currencyRoutes_1 = __importDefault(require("../../routes/currencyRoutes"));
const venueRatings_1 = require("../../routes/venueRatings");
const venues_1 = require("../../routes/venues");
const eventController_1 = require("../../controllers/eventController");
const router = (0, express_1.Router)();
// Initialize event controller for tags endpoint
const eventController = new eventController_1.EventController();
// Health check endpoint
router.get('/health', (req, res) => {
    res.json({
        success: true,
        message: 'YourSkopje API is running',
        timestamp: new Date().toISOString(),
        version: '1.0.0'
    });
});
// API routes
router.use('/auth', auth_1.default);
router.use('/events', events_routes_1.default);
router.use('/categories', categories_routes_1.default);
router.use('/articles', articles_routes_1.default);
router.use('/admin', admin_1.default);
router.use('/track', trackingRoutes_1.default);
router.use('/locations', locationRoutes_1.default);
router.use('/currency', currencyRoutes_1.default);
router.use('/', venueRatings_1.venueRatingsRouter);
router.use('/', venues_1.venuesRouter);
// Items endpoint (alias for events for See & Do functionality)
router.get('/items', eventController.getEvents.bind(eventController));
router.get('/items/:slug', eventController.getEventBySlug.bind(eventController));
// Tags endpoint
router.get('/tags', async (req, res) => {
    try {
        const { popular, limit } = req.query;
        const { prisma } = await Promise.resolve().then(() => __importStar(require('../../config/prisma')));
        let tags;
        if (popular === 'true') {
            // Get tags with event count for popular tags
            tags = await prisma.tag.findMany({
                include: {
                    _count: {
                        select: { events: true }
                    }
                },
                orderBy: {
                    events: {
                        _count: 'desc'
                    }
                },
                take: limit ? parseInt(limit) : 20
            });
        }
        else {
            tags = await prisma.tag.findMany({
                orderBy: { name: 'asc' },
                take: limit ? parseInt(limit) : undefined
            });
        }
        res.json({
            success: true,
            data: tags
        });
    }
    catch (error) {
        console.error('Error fetching tags:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch tags'
        });
    }
});
// Missing Frontend API endpoints
// Hero content route
router.get('/hero-content', async (req, res) => {
    try {
        const heroContent = {
            mainBanner: {
                id: 1,
                title: "Discover Skopje's Hidden Gems",
                summary: "Explore the vibrant culture, stunning architecture, and rich history of North Macedonia's capital city.",
                imageUrl: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
                linkUrl: "/discover"
            },
            featuredGrid: [
                {
                    id: 1,
                    title: "Stone Bridge Walking Tour",
                    category: "Culture",
                    imageUrl: "https://images.unsplash.com/photo-1571833401031-10cd9c72fbb3?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
                    linkUrl: "/events/stone-bridge-tour"
                },
                {
                    id: 2,
                    title: "Local Food Festival",
                    category: "Food",
                    imageUrl: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
                    linkUrl: "/events/food-festival"
                },
                {
                    id: 3,
                    title: "Art Gallery Exhibition",
                    category: "Art",
                    imageUrl: "https://images.unsplash.com/photo-1578321272176-b7bbc0679853?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
                    linkUrl: "/events/art-exhibition"
                },
                {
                    id: 4,
                    title: "Weekend Market",
                    category: "Shopping",
                    imageUrl: "https://images.unsplash.com/photo-1508739826987-b79cd8b7da12?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
                    linkUrl: "/events/weekend-market"
                }
            ]
        };
        res.json(heroContent);
    }
    catch (error) {
        console.error('Error fetching hero content:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch hero content'
        });
    }
});
// Content grid - discover route
router.get('/content-grid/discover', async (req, res) => {
    try {
        const discoverContent = [
            {
                id: 1,
                title: "Old Bazaar Historic Walk",
                summary: "Explore the largest bazaar in the Balkans with its mix of Ottoman and Byzantine architecture.",
                imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
                category: "Culture",
                linkUrl: "/discover/old-bazaar"
            },
            {
                id: 2,
                title: "Macedonia Square & Statues",
                summary: "Discover the heart of Skopje with its impressive statues and architectural landmarks.",
                imageUrl: "https://images.unsplash.com/photo-1571833401031-10cd9c72fbb3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
                category: "Landmarks",
                linkUrl: "/discover/macedonia-square"
            },
            {
                id: 3,
                title: "Kale Fortress Views",
                summary: "Visit this medieval fortress overlooking the Vardar River for panoramic city views.",
                imageUrl: "https://images.unsplash.com/photo-1580502304784-85a29ab6b6ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
                category: "History",
                linkUrl: "/discover/kale-fortress"
            },
            {
                id: 4,
                title: "Stone Bridge Heritage",
                summary: "Walk across the iconic 15th-century bridge connecting the old and new parts of the city.",
                imageUrl: "https://images.unsplash.com/photo-1571833401031-10cd9c72fbb3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
                category: "Architecture",
                linkUrl: "/discover/stone-bridge"
            },
            {
                id: 5,
                title: "Mother Teresa Memorial House",
                summary: "Visit the memorial dedicated to the Nobel Peace Prize winner born in Skopje.",
                imageUrl: "https://images.unsplash.com/photo-1548013146-72479768bada?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
                category: "Memorial",
                linkUrl: "/discover/mother-teresa-house"
            },
            {
                id: 6,
                title: "Archaeological Museum",
                summary: "Explore Macedonia's rich history through artifacts from ancient times to today.",
                imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
                category: "Museum",
                linkUrl: "/discover/archaeological-museum"
            }
        ];
        res.json(discoverContent);
    }
    catch (error) {
        console.error('Error fetching discover content:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch discover content'
        });
    }
});
// Content grid - recreation route
router.get('/content-grid/recreation', async (req, res) => {
    try {
        const recreationContent = [
            {
                id: 1,
                title: "Matka Canyon Adventure",
                summary: "Experience kayaking, hiking, and cave exploration in this stunning natural wonder.",
                imageUrl: "https://images.unsplash.com/photo-1551632811-561732d1e306?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
                category: "Outdoor",
                linkUrl: "/recreation/matka-canyon"
            },
            {
                id: 2,
                title: "City Park Cycling",
                summary: "Rent bikes and explore Skopje's beautiful parks and riverside paths.",
                imageUrl: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
                category: "Cycling",
                linkUrl: "/recreation/city-cycling"
            },
            {
                id: 3,
                title: "Swimming at City Beach",
                summary: "Cool off at Skopje's artificial beach and water sports center.",
                imageUrl: "https://images.unsplash.com/photo-1530549387789-4c1017266635?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
                category: "Water Sports",
                linkUrl: "/recreation/city-beach"
            },
            {
                id: 4,
                title: "Vodno Mountain Hiking",
                summary: "Hike up Vodno Mountain for breathtaking views and visit the Millennium Cross.",
                imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
                category: "Hiking",
                linkUrl: "/recreation/vodno-hiking"
            }
        ];
        res.json(recreationContent);
    }
    catch (error) {
        console.error('Error fetching recreation content:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch recreation content'
        });
    }
});
// Content grid - tips route  
router.get('/content-grid/tips', async (req, res) => {
    try {
        const tipsContent = [
            {
                id: 1,
                title: "Best Time to Visit Skopje",
                summary: "Learn about the ideal seasons to explore the city and its attractions.",
                imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
                category: "Travel Tips",
                linkUrl: "/tips/best-time-to-visit"
            },
            {
                id: 2,
                title: "Local Transportation Guide",
                summary: "Navigate Skopje like a local with our comprehensive transport guide.",
                imageUrl: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
                category: "Transportation",
                linkUrl: "/tips/transportation"
            },
            {
                id: 3,
                title: "Budget-Friendly Activities",
                summary: "Discover amazing experiences that won't break the bank.",
                imageUrl: "https://images.unsplash.com/photo-1551632811-561732d1e306?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
                category: "Budget Tips",
                linkUrl: "/tips/budget-activities"
            },
            {
                id: 4,
                title: "Cultural Etiquette",
                summary: "Essential dos and don'ts for respectful cultural interaction.",
                imageUrl: "https://images.unsplash.com/photo-1571833401031-10cd9c72fbb3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
                category: "Culture",
                linkUrl: "/tips/cultural-etiquette"
            }
        ];
        res.json(tipsContent);
    }
    catch (error) {
        console.error('Error fetching tips content:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch tips content'
        });
    }
});
// Agenda route for calendar view
router.get('/agenda', async (req, res) => {
    try {
        const agendaEvents = [
            {
                id: 1,
                title: "Summer Festival Season",
                startDate: "2025-06-25T00:00:00Z",
                category: "Festival",
                imageUrl: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
                isFree: true,
                linkUrl: "/events/summer-festivals"
            },
            {
                id: 2,
                title: "New Museum Exhibition Opens",
                startDate: "2025-06-30T10:00:00Z",
                category: "Culture",
                imageUrl: "https://images.unsplash.com/photo-1578321272176-b7bbc0679853?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
                isFree: false,
                linkUrl: "/events/museum-exhibition"
            }
        ];
        res.json(agendaEvents);
    }
    catch (error) {
        console.error('Error fetching agenda:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch agenda'
        });
    }
});
exports.default = router;
