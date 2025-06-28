"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HomePageController = void 0;
const homePageService_1 = require("../services/homePageService");
class HomePageController {
    /**
     * Get all homepage data
     */
    static async getHomePageData(req, res) {
        try {
            const [menuItems, heroCards, featuredEvents, weekendEvents, categories] = await Promise.all([
                homePageService_1.HomePageService.getMenuItems(),
                homePageService_1.HomePageService.getHeroCards(),
                homePageService_1.HomePageService.getFeaturedEvents(6),
                homePageService_1.HomePageService.getWeekendEvents(),
                homePageService_1.HomePageService.getCategories()
            ]);
            return res.json({
                menuItems,
                heroCards,
                featuredEvents,
                weekendEvents,
                categories
            });
        }
        catch (error) {
            console.error('Error fetching homepage data:', error.message);
            return res.status(500).json({ message: 'Server error' });
        }
    }
    /**
     * Get menu items
     */
    static async getMenuItems(req, res) {
        try {
            const menuItems = await homePageService_1.HomePageService.getMenuItems();
            return res.json(menuItems);
        }
        catch (error) {
            console.error('Error fetching menu items:', error.message);
            return res.status(500).json({ message: 'Server error' });
        }
    }
    /**
     * Get hero cards
     */
    static async getHeroCards(req, res) {
        try {
            const heroCards = await homePageService_1.HomePageService.getHeroCards();
            return res.json(heroCards);
        }
        catch (error) {
            console.error('Error fetching hero cards:', error.message);
            return res.status(500).json({ message: 'Server error' });
        }
    }
    /**
     * Get featured events
     */
    static async getFeaturedEvents(req, res) {
        try {
            const limit = parseInt(req.query.limit) || 6;
            const events = await homePageService_1.HomePageService.getFeaturedEvents(limit);
            return res.json(events);
        }
        catch (error) {
            console.error('Error fetching featured events:', error.message);
            return res.status(500).json({ message: 'Server error' });
        }
    }
    /**
     * Get weekend events
     */
    static async getWeekendEvents(req, res) {
        try {
            const events = await homePageService_1.HomePageService.getWeekendEvents();
            return res.json(events);
        }
        catch (error) {
            console.error('Error fetching weekend events:', error.message);
            return res.status(500).json({ message: 'Server error' });
        }
    }
    /**
     * Get categories
     */
    static async getCategories(req, res) {
        try {
            const categories = await homePageService_1.HomePageService.getCategories();
            return res.json(categories);
        }
        catch (error) {
            console.error('Error fetching categories:', error.message);
            return res.status(500).json({ message: 'Server error' });
        }
    }
}
exports.HomePageController = HomePageController;
//# sourceMappingURL=homePageController.js.map