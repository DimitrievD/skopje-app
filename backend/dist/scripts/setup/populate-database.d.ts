#!/usr/bin/env node
/**
 * Database population script
 * Populates the database with sample data for development and testing
 */
declare class DatabasePopulator {
    private db;
    constructor(dbPath: string);
    private runAsync;
    private populateCategories;
    private populateMenuItems;
    private populateHeroCards;
    private populateSampleEvents;
    populate(): Promise<void>;
    close(): Promise<void>;
}
export { DatabasePopulator };
//# sourceMappingURL=populate-database.d.ts.map