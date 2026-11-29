import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import authRouter from './routes/auth.js';
import apiRouter from './routes/api.js';
import { errorHandler } from './middleware/error.js';

dotenv.config();
const app = express();
app.use(helmet({ crossOriginResourcePolicy: false }));
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173', credentials: true }));
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (_req, res) => res.json({ ok: true, liveStreams: false }));
app.use('/api/auth', authRouter);
app.use('/api', apiRouter);
app.use((_req, res) => res.status(404).json({ error: 'API route not found' }));
app.use(errorHandler);

const port = Number(process.env.PORT || 5000);
app.listen(port, () => console.log(`BOYO SPORTS API listening on port ${port}`));
