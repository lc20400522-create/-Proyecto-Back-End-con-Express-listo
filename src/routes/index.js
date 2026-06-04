import { Router } from 'express';
import { getHealth } from '../controllers/healthController.js';

const router = Router();

router.get('/', (req, res) => {
  res.json({ message: 'Backend Express funcionando correctamente' });
});

router.get('/health', getHealth);

export default router;