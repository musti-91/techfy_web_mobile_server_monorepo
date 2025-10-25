import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { BASE_API } from '@shared/config';
import { v4 as UID } from 'uuid';

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

app.get('/status', (_req, res) => res.json({ ok: true }));
app.get('/', (_req, res) => {
  console.log('--------------------------- Start ---------------------------');
  console.log('📩 Received request');
  console.log('--------------------------- End ------------------------------');
  return res.json({
    incremental: UID(),
  });
});

const port = Number(process.env.PORT || 4000);
app.listen(port, () => {
  console.log(`API listening on http://localhost:${port}`);
  console.warn('--------------------------- Start ---------------------------');
  console.warn('API: ', BASE_API);
  console.warn(
    '--------------------------- End ------------------------------',
  );
});
