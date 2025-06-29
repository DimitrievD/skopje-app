import { MenuItem, HeroCard, Event, Category } from '../types';
export declare class HomePageService {
    /**
     * Get menu items with their submenu items
     */ static getMenuItems(): Promise<MenuItem[]>;
    /**
     * Get active hero cards
     */ static getHeroCards(): Promise<HeroCard[]>; /**
     * Get featured events for homepage
     */
    static getFeaturedEvents(limit?: number): Promise<Event[]>;
    /**
     * Get all categories
     */ static getCategories(): Promise<Category[]>; /**
     * Get weekend events (events happening in the next 3 days)
     */
    static getWeekendEvents(): Promise<Event[]>;
}
//# sourceMappingURL=homePageService.d.ts.map