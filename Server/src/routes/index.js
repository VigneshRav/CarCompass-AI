import { Router } from 'express';
import recommendationRoutes from './recommendationRoutes.js';

const router = Router();

router.get('/health', (req, res) => {
  res.json({ success: true, message: 'CarCompass API is running' });
});

router.use('/recommendations', recommendationRoutes);

export default router;
