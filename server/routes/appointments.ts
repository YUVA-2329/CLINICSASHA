import { Router } from 'express';
import { getDb } from '../services/database';
import { validateAppointment } from '../middleware/validation';
import { apiLimiter } from '../middleware/rateLimit';
import crypto from 'crypto';

const router = Router();

router.post('/', apiLimiter, validateAppointment, async (req, res, next) => {
  try {
    const db = await getDb();
    const { patientName, phone, date, time, doctorId } = req.body;
    const id = crypto.randomUUID();
    
    await db.run(
      `INSERT INTO appointments (id, patientName, phone, date, time, doctorId) VALUES (?, ?, ?, ?, ?, ?)`,
      [id, patientName, phone, date, time, doctorId]
    );

    res.json({ success: true, appointmentId: id });
  } catch (err) {
    next(err);
  }
});

export default router;
