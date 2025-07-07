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
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../shared/middleware/auth");
const middleware_1 = require("../shared/middleware");
const validation_middleware_1 = require("../shared/validation.middleware");
const events_dto_1 = require("./events.dto");
const eventController = __importStar(require("./events.controller"));
const router = (0, express_1.Router)();
// Public routes (no authentication required)
router.get('/', (0, validation_middleware_1.validateQuery)(events_dto_1.eventQuerySchema), eventController.getAllEvents);
router.get('/featured', eventController.getFeaturedEvents);
router.get('/categories', eventController.getCategories);
router.get('/tags', eventController.getTags);
router.get('/:id', eventController.getEventById);
router.get('/slug/:slug', eventController.getEventBySlug);
router.get('/:id/related', eventController.getRelatedEvents);
// Protected routes (require authentication)
// POST /api/v1/events - Create new event (WRITER or ADMIN only)
router.post('/', auth_1.authenticate, (0, middleware_1.checkRole)([middleware_1.Role.WRITER, middleware_1.Role.ADMIN]), (0, validation_middleware_1.validateBody)(events_dto_1.createEventSchema), eventController.createEvent);
// PATCH /api/v1/events/:id - Update event (WRITER or ADMIN only)
router.patch('/:id', auth_1.authenticate, (0, middleware_1.checkRole)([middleware_1.Role.WRITER, middleware_1.Role.ADMIN]), (0, validation_middleware_1.validateBody)(events_dto_1.updateEventSchema), eventController.updateEvent);
// DELETE /api/v1/events/:id - Delete event (WRITER or ADMIN only)
router.delete('/:id', auth_1.authenticate, (0, middleware_1.checkRole)([middleware_1.Role.WRITER, middleware_1.Role.ADMIN]), eventController.deleteEvent);
exports.default = router;
