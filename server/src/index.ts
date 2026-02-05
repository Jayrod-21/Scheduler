import express from 'express';
import cors from 'cors';
import categoriesRouter from './routes/categories.js';
import timeBlocksRouter from './routes/timeBlocks.js';
import taskBlocksRouter from './routes/taskBlocks.js';
import { errorHandler } from './middleware/errorHandler.js';

const app = express();
const PORT = parseInt(process.env.PORT || '4000', 10);

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/categories', categoriesRouter);
app.use('/api/time-blocks', timeBlocksRouter);
app.use('/api/task-blocks', taskBlocksRouter);

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

// Error handler
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

export default app;
