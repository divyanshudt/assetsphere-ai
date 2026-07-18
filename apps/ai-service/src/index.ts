import './env.js';

import express, { type Express } from 'express';

const app: Express = express();
const port = Number(process.env.AI_PORT || 5002);

app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'healthy', service: 'ai-service', timestamp: new Date() });
});

app.post('/ai/recommendations', (_req, res) => {
  res.json({ success: true, message: 'AI service is ready for forecasting and recommendations.' });
});

if (process.env.NODE_ENV !== 'test') {
  app.listen(port, () => {
    console.log(`AI Operations Service running on port ${port}`);
  });
}

export default app;
