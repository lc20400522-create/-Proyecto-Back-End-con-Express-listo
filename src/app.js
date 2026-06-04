import express from 'express';
import { logger } from './middlewares/logger.js';
import { notFound } from './middlewares/notFound.js';
import { errorHandler } from './middlewares/errorHandler.js';
import router from './routes/index.js';

const app = express();

app.use(express.json());
app.use(logger);
app.use(router);
app.use(notFound);
app.use(errorHandler);

export default app;