"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const dotenv_1 = __importDefault(require("dotenv"));
const cors_1 = __importDefault(require("cors"));
const config_1 = require("@shared/config");
dotenv_1.default.config();
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.use((0, cors_1.default)());
app.get('/status', (_req, res) => res.json({ ok: true }));
app.get('/', (_req, res) => res.send('Hello from monorepo API'));
const port = Number(process.env.PORT || 4000);
app.listen(port, () => {
    console.log(`API listening on http://localhost:${port}`);
    console.warn('--------------------------- Start ---------------------------');
    console.warn('API: ', config_1.BASE_API);
    console.warn('--------------------------- End ------------------------------');
});
