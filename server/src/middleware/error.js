export function errorHandler(error, _req, res, _next) {
  console.error(error);
  if (error.code === 'ER_DUP_ENTRY') return res.status(409).json({ error: 'Email already exists' });
  if (error.code === 'ECONNREFUSED') return res.status(503).json({ error: 'Database unavailable' });
  res.status(error.status || 500).json({ error: error.message || 'Unexpected server error' });
}
