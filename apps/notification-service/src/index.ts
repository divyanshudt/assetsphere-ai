import './env.js';

import express, { type Express } from 'express';

const app: Express = express();
const port = Number(process.env.NOTIFICATION_PORT || 5001);

app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'healthy', service: 'notification-service', timestamp: new Date() });
});

app.post('/notifications/test', (_req, res) => {
  res.json({ success: true, message: 'Notification service ready' });
});

if (process.env.NODE_ENV !== 'test') {
  app.listen(port, () => {
    console.log(`Notification Service running on port ${port}`);
  });
}

export default app;
