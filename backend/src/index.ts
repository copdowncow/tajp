import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';

dotenv.config();

import { bookingRouter } from './routes/bookings';
import { authRouter } from './routes/auth';
import { adminRouter } from './routes/admin';
import { pricingRouter } from './routes/pricing';
import { slotsRouter } from './routes/slots';
import { initTelegramBot } from './bot/telegramBot';

const app = express();
const PORT = process.env.PORT || 4000;

// Security middleware
app.use(helmet());
app.use(cors({
  origin: [
    process.env.FRONTEND_URL || 'http://localhost:3000',
    /\.vercel\.app$/
  ],
  credentials: true,
}));
app.use(express.json({ limit: '10kb' }));

// Rate limiting
const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 min
  max: 100,
  message: { error: 'Слишком много запросов. Попробуйте позже.' },
});

const bookingLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 5,
  message: { error: 'Превышен лимит заявок. Попробуйте через час.' },
  keyGenerator: (req) => req.body?.customer_phone || req.ip || 'unknown',
});

app.use(generalLimiter);

// Routes
app.use('/api/auth', authRouter);
app.use('/api/bookings', bookingLimiter, bookingRouter);
app.use('/api/admin', adminRouter);
app.use('/api/pricing', pricingRouter);
app.use('/api/slots', slotsRouter);

// Health check
app.get('/health', (_, res) => {
  res.json({ status: 'ok', service: 'Taj Paintball API', timestamp: new Date().toISOString() });
});

// 404
app.use((_, res) => {
  res.status(404).json({ error: 'Маршрут не найден' });
});

// Error handler
app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error('Server error:', err);
  res.status(500).json({ error: 'Внутренняя ошибка сервера' });
});

// Start
app.listen(PORT, () => {
  console.log(`🎯 Taj Paintball API running on port ${PORT}`);
  initTelegramBot();
});

export default app;
