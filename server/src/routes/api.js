import express from 'express';
import axios from 'axios';
const router = express.Router();

router.get('/config', (_req, res) => res.json({ footballApiConfigured: Boolean(process.env.FOOTBALL_API_KEY), paymentConfigured: false }));

router.get('/matches/live', async (_req, res, next) => {
  try {
    if (!process.env.FOOTBALL_API_KEY) return res.json({ source: 'demo', matches: [] });
    const response = await axios.get(`${process.env.FOOTBALL_API_URL}/matches`, { headers: { 'X-Auth-Token': process.env.FOOTBALL_API_KEY }, params: { status: 'LIVE' } });
    res.json({ source: 'provider', matches: response.data.matches || [] });
  } catch (error) { next(error); }
});

router.get('/channels', (_req, res) => res.json([
  { id: 1, number: '101', name: 'BOYO SPORTS 1', programme: 'Premier League Live' },
  { id: 2, number: '102', name: 'BOYO SPORTS 2', programme: 'UEFA Champions League' },
  { id: 3, number: '103', name: 'BOYO SPORTS 3', programme: 'La Liga Extra' }
]));

router.get('/sources/:matchId', async (_req, res) => {
  res.status(503).json({ error: 'No authorized streaming source configured for this match.' });
});

export default router;
