import { Router } from 'express';
import { checkRole, Role } from '../shared/middleware';
import * as categoriesController from './categories.controller';

const router: Router = Router();

// Public routes
router.get('/', categoriesController.getAllCategories);
router.get('/with-counts', categoriesController.getCategoriesWithCounts);
router.get('/stats', categoriesController.getCategoryStats);
router.get('/:id', categoriesController.getCategoryById);

// Admin-only routes
router.post('/', 
    checkRole([Role.ADMIN]), 
    categoriesController.createCategory
);

router.put('/:id', 
    checkRole([Role.ADMIN]), 
    categoriesController.updateCategory
);

router.delete('/:id', 
    checkRole([Role.ADMIN]), 
    categoriesController.deleteCategory
);

export default router;
