import express from 'express';
import dotenv from 'dotenv';
dotenv.config();
const app = express();
app.use(express.json());
app.get('/status', (_req, res) => res.json({ ok: true }));
app.get('/', (_req, res) => res.send('Hello from monorepo API'));
const port = Number(process.env.PORT || 4000);
app.listen(port, () => {
    console.log(`API listening on http://localhost:${port}`);
});
