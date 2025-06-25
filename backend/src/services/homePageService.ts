import { query } from '../config/database';
import { MenuItem, HeroCard, Event, Category } from '../types';

export class HomePageService {
    /**
     * Get menu items with their submenu items
     */    static async getMenuItems(): Promise<MenuItem[]> {
        const result = await query(`
            SELECT 
                mi.id, mi.label, mi.parent_id, mi.url, mi.icon, 
                mi.order_index, mi.is_active, mi.created_at
            FROM menu_items mi
            WHERE mi.is_active = true
            ORDER BY CASE WHEN mi.parent_id IS NULL THEN 0 ELSE 1 END, mi.order_index ASC
        `);

        const menuItems: MenuItem[] = [];
        const itemMap = new Map<number, MenuItem>();

        // Ensure rows is an array
        const rows = Array.isArray(result.rows) ? result.rows : [];

        // First pass: create all items
        rows.forEach((row: any) => {
            const item: MenuItem = {
                id: row.id,
                label: row.label,
                parent_id: row.parent_id,
                url: row.url,
                icon: row.icon,
                order_index: row.order_index,
                is_active: row.is_active,
                submenu: [],
                created_at: row.created_at
            };
            itemMap.set(row.id, item);
        });

        // Second pass: organize hierarchy
        itemMap.forEach(item => {
            if (item.parent_id) {
                const parent = itemMap.get(item.parent_id);
                if (parent) {
                    parent.submenu!.push(item);
                }
            } else {
                menuItems.push(item);
            }
        });

        return menuItems;
    }

    /**
     * Get active hero cards
     */    static async getHeroCards(): Promise<HeroCard[]> {
        const result = await query(`
            SELECT id, title, subtitle, link, image_url, background_color, 
                   order_index, is_active, created_at
            FROM hero_cards
            WHERE is_active = true
            ORDER BY order_index ASC
        `);

        return Array.isArray(result.rows) ? result.rows : [];
    }    /**
     * Get featured events for homepage
     */
    static async getFeaturedEvents(limit: number = 6): Promise<Event[]> {
        const result = await query(`
            SELECT DISTINCT
                e.id, e.name, e.description, e.start_date, e.end_date,
                e.start_time, e.end_time, e.location, e.image_url,
                e.creator_id, e.created_at
            FROM events e
            WHERE e.start_date >= date('now')
            ORDER BY e.start_date ASC
            LIMIT ?
        `, [limit]);

        const events = Array.isArray(result.rows) ? result.rows : [];
        
        // Transform events to match expected interface with defaults
        return events.map((event: any) => ({
            ...event,
            start_date: event.start_date,
            end_date: event.end_date,
            start_time: event.start_time,
            end_time: event.end_time,
            location: event.location,
            address: null,
            price: null,
            currency: 'EUR',
            capacity: null,
            image_url: null,
            website_url: null,
            is_featured: false,
            status: 'active',
            categories: []
        }));
    }

    /**
     * Get all categories
     */    static async getCategories(): Promise<Category[]> {
        const result = await query(`
            SELECT id, name, description, icon, color, created_at
            FROM categories
            ORDER BY name ASC
        `);

        return Array.isArray(result.rows) ? result.rows : [];
    }    /**
     * Get weekend events (events happening in the next 3 days)
     */
    static async getWeekendEvents(): Promise<Event[]> {
        const result = await query(`
            SELECT 
                e.id, e.name, e.description, e.start_date, e.end_date,
                e.start_time, e.end_time, e.location, e.image_url,
                e.creator_id, e.created_at
            FROM events e
            WHERE e.start_date >= date('now')
                AND e.start_date <= date('now', '+3 days')
            ORDER BY e.start_date ASC
            LIMIT 10
        `);

        const events = Array.isArray(result.rows) ? result.rows : [];
        
        // Transform events to match expected interface with defaults
        return events.map((event: any) => ({
            ...event,
            start_date: event.start_date,
            end_date: event.end_date,
            start_time: event.start_time,
            end_time: event.end_time,
            location: event.location,
            address: null,
            price: null,
            currency: 'EUR',
            capacity: null,
            image_url: null,
            website_url: null,
            is_featured: false,
            status: 'active',
            categories: []
        }));
    }
}
