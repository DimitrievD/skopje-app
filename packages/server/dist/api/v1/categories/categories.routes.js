"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const categories_controller_1 = require("./categories.controller");
const router = (0, express_1.Router)();
// GET routes
router.get('/', categories_controller_1.getCategories);
router.get('/:id', categories_controller_1.getCategory);
// POST routes
router.post('/', categories_controller_1.createCategory);
// PUT routes
router.put('/:id', categories_controller_1.updateCategory);
// DELETE routes
router.delete('/:id', categories_controller_1.deleteCategory);
exports.default = router;
