import express from 'express';
import morgan from 'morgan';
import cors from 'cors';

import routes from './routes/index.js';
import { errorHandler } from './middleware/error.middleware.js';

const app = express();

// middlewares
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// routes
app.use('/api', routes);

// error handler
app.use(errorHandler);

export default app;