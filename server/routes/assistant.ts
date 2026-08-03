import { Router } from 'express';
import { apiLimiter } from '../middleware/rateLimit';

const router = Router();

router.post('/', apiLimiter, async (req, res, next) => {
  try {
    const { prompt } = req.body;
    res.json({
      text: "As an administrative assistant, I can help you with timings and booking appointments. For medical advice, please consult our doctors.",
      urgency: "Green",
      recommendedSpecialty: "General Physician"
    });
  } catch (e) {
    next(e);
  }
});

export default router;
