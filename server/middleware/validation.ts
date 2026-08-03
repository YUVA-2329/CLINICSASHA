import { z } from 'zod';
import { Request, Response, NextFunction } from 'express';

export const appointmentSchema = z.object({
  patientName: z.string().min(2),
  phone: z.string().min(10),
  date: z.string(),
  time: z.string(),
  doctorId: z.string(),
  turnstileToken: z.string().optional()
});

export function validateAppointment(req: Request, res: Response, next: NextFunction) {
  try {
    appointmentSchema.parse(req.body);
    next();
  } catch (e: any) {
    res.status(400).json({ error: 'Validation failed', details: e.errors });
  }
}
