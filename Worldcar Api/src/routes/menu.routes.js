import { Router } from 'express';
import { getMenu } from '../controller/menu.controller.js';

const router = Router();

router.get('/', getMenu);

export default router;
