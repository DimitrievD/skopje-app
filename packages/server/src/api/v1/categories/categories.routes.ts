import { Router } from 'express';
import { 
  getCategories, 
  getCategory, 
  createCategory, 
  updateCategory, 
  deleteCategory 
} from './categories.controller';

const router: Router = Router();

// GET routes
router.get('/', getCategories);
router.get('/:id', getCategory);

// POST routes
router.post('/', createCategory);

// PUT routes
router.put('/:id', updateCategory);

// DELETE routes
router.delete('/:id', deleteCategory);

export default router;
