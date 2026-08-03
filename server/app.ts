import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import dotenv from 'dotenv';
import { initDb } from './services/database';
import { errorHandler } from './middleware/errorHandler';

import appointmentRoutes from './routes/appointments';
import adminRoutes from './routes/admin';
import assistantRoutes from './routes/assistant';

dotenv.config();

async function startServer() {
  await initDb();
  
  const app = express();
  const PORT = process.env.PORT ? parseInt(process.env.PORT) : 3005;

  app.use(helmet({
    contentSecurityPolicy: false // Disabled for dev to allow inline scripts/styles for vite
  }));
  app.use(cors());
  app.use(express.json({ limit: '10kb' })); // Strict JSON body limit

  // API Routes
  app.use('/api/appointments', appointmentRoutes);
  app.use('/api/admin', adminRoutes);
  app.use('/api/ai-assistant', assistantRoutes);

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok' });
  });

  // Error handler middleware
  app.use(errorHandler);

  // Vite integration
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
