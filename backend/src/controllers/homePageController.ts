import { Request, Response } from 'express';
import { HomePageService } from '../services/homePageService';

export class HomePageController {
    /**
     * Get all homepage data
     */
    static async getHomePageData(req: Request, res: Response) {
        try {
            const [menuItems, heroCards, featuredEvents, weekendEvents, categories] = await Promise.all([
                HomePageService.getMenuItems(),
                HomePageService.getHeroCards(),
                HomePageService.getFeaturedEvents(6),
                HomePageService.getWeekendEvents(),
                HomePageService.getCategories()
            ]);

            return res.json({
                menuItems,
                heroCards,
                featuredEvents,
                weekendEvents,
                categories
            });
        } catch (error: any) {
            console.error('Error fetching homepage data:', error.message);
            return res.status(500).json({ message: 'Server error' });
        }
    }

    /**
     * Get menu items
     */
    static async getMenuItems(req: Request, res: Response) {
        try {
            const menuItems = await HomePageService.getMenuItems();
            return res.json(menuItems);
        } catch (error: any) {
            console.error('Error fetching menu items:', error.message);
            return res.status(500).json({ message: 'Server error' });
        }
    }

    /**
     * Get hero cards
     */
    static async getHeroCards(req: Request, res: Response) {
        try {
            const heroCards = await HomePageService.getHeroCards();
            return res.json(heroCards);
        } catch (error: any) {
            console.error('Error fetching hero cards:', error.message);
            return res.status(500).json({ message: 'Server error' });
        }
    }

    /**
     * Get featured events
     */
    static async getFeaturedEvents(req: Request, res: Response) {
        try {
            const limit = parseInt(req.query.limit as string) || 6;
            const events = await HomePageService.getFeaturedEvents(limit);
            return res.json(events);
        } catch (error: any) {
            console.error('Error fetching featured events:', error.message);
            return res.status(500).json({ message: 'Server error' });
        }
    }

    /**
     * Get weekend events
     */
    static async getWeekendEvents(req: Request, res: Response) {
        try {
            const events = await HomePageService.getWeekendEvents();
            return res.json(events);
        } catch (error: any) {
            console.error('Error fetching weekend events:', error.message);
            return res.status(500).json({ message: 'Server error' });
        }
    }

    /**
     * Get categories
     */
    static async getCategories(req: Request, res: Response) {
        try {
            const categories = await HomePageService.getCategories();
            return res.json(categories);
        } catch (error: any) {
            console.error('Error fetching categories:', error.message);
            return res.status(500).json({ message: 'Server error' });
        }
    }
}
