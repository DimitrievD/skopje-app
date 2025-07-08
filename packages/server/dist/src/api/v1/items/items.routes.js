"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const items_controller_1 = require("./items.controller");
const router = (0, express_1.Router)();
const itemsController = new items_controller_1.ItemsController();
// Items routes (alias for events for See & Do functionality)
router.get('/', itemsController.getItems.bind(itemsController));
router.get('/tags', itemsController.getTags.bind(itemsController));
router.get('/:slug', itemsController.getItemBySlug.bind(itemsController));
exports.default = router;
