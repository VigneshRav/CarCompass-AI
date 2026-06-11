import { Router } from 'express';
import { getCarRecommendations } from '../controllers/recommendationController.js';
import { validatePreferences } from '../middleware/validatePreferences.js';

const router = Router();

router.post('/', validatePreferences, getCarRecommendations);

export default router;
