"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const users_routes_1 = __importDefault(require("./users.routes"));
const analytics_routes_1 = __importDefault(require("./analytics.routes"));
const venues_routes_1 = __importDefault(require("./venues.routes"));
const events_routes_1 = __importDefault(require("./events.routes"));
const locations_routes_1 = __importDefault(require("./locations.routes"));
const categories_routes_1 = __importDefault(require("./categories.routes"));
const articles_routes_1 = __importDefault(require("./articles.routes"));
const router = (0, express_1.Router)();
// Mount admin routes
router.use('/', users_routes_1.default); // Admin users management (/api/admin/users)
router.use('/', venues_routes_1.default); // Admin venues management (/api/admin/venues)
router.use('/', events_routes_1.default); // Admin events management (/api/admin/events)
router.use('/', locations_routes_1.default); // Admin locations management (/api/admin/locations)
router.use('/', categories_routes_1.default); // Admin categories management (/api/admin/categories)
router.use('/', articles_routes_1.default); // Admin articles management (/api/admin/articles)
router.use('/analytics', analytics_routes_1.default); // Analytics (/api/admin/analytics)
exports.default = router;
