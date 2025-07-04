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
const router = (0, express_1.Router)();
// Mount admin routes
router.use('/', users_routes_1.default); // Keep users routes at root level for backward compatibility (/api/admin/users)
router.use('/', venues_routes_1.default); // Admin venues management (/api/admin/venues)
router.use('/', events_routes_1.default); // Admin events management (/api/admin/events)
router.use('/analytics', analytics_routes_1.default);
exports.default = router;
