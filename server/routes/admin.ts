import { Router } from 'express';
import { authenticateAdmin } from '../middleware/auth';
import { getDb } from '../services/database';

const router = Router();

router.get('/appointments', authenticateAdmin, async (req, res, next) => {
  try {
    const db = await getDb();
    const appointments = await db.all('SELECT * FROM appointments');
    res.json({ appointments });
  } catch (e) {
    next(e);
  }
});

export default router;
