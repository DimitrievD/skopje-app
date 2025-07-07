import { Router } from 'express';
import { ItemsController } from './items.controller';

const router: Router = Router();
const itemsController = new ItemsController();

// Items routes (alias for events for See & Do functionality)
router.get('/', itemsController.getItems.bind(itemsController));
router.get('/tags', itemsController.getTags.bind(itemsController));
router.get('/:slug', itemsController.getItemBySlug.bind(itemsController));

export default router;
