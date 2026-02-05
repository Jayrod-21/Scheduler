import { Router } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { prisma } from '../lib/prisma.js';

const router = Router();

// GET /api/task-blocks
router.get('/', async (req, res, next) => {
  try {
    const { date } = req.query;
    let where = {};

    if (typeof date === 'string') {
      const dayStart = new Date(date);
      dayStart.setHours(0, 0, 0, 0);
      const dayEnd = new Date(date);
      dayEnd.setHours(23, 59, 59, 999);
      where = { date: { gte: dayStart, lte: dayEnd } };
    }

    const tasks = await prisma.taskBlock.findMany({
      where,
      orderBy: { date: 'asc' },
    });
    res.json(tasks);
  } catch (err) {
    next(err);
  }
});

// GET /api/task-blocks/:id
router.get('/:id', async (req, res, next) => {
  try {
    const task = await prisma.taskBlock.findUnique({
      where: { id: req.params.id },
    });
    if (!task) {
      res.status(404).json({ error: 'Task block not found' });
      return;
    }
    res.json(task);
  } catch (err) {
    next(err);
  }
});

// POST /api/task-blocks
router.post('/', async (req, res, next) => {
  try {
    const { id, title, categoryId, subCategoryId, date, time, completed, notes } = req.body;
    const task = await prisma.taskBlock.create({
      data: {
        id: id || uuidv4(),
        title,
        categoryId,
        subCategoryId: subCategoryId || null,
        date: new Date(date),
        time: time ? new Date(time) : null,
        completed: completed || false,
        notes: notes || '',
      },
    });
    res.status(201).json(task);
  } catch (err) {
    next(err);
  }
});

// PUT /api/task-blocks/:id
router.put('/:id', async (req, res, next) => {
  try {
    const { title, categoryId, subCategoryId, date, time, completed, notes } = req.body;
    const task = await prisma.taskBlock.update({
      where: { id: req.params.id },
      data: {
        title,
        categoryId,
        subCategoryId: subCategoryId || null,
        date: new Date(date),
        time: time ? new Date(time) : null,
        completed,
        notes: notes || '',
      },
    });
    res.json(task);
  } catch (err) {
    next(err);
  }
});

// PATCH /api/task-blocks/:id (for toggle complete, etc.)
router.patch('/:id', async (req, res, next) => {
  try {
    const data: Record<string, unknown> = {};
    if (req.body.completed !== undefined) data.completed = req.body.completed;
    if (req.body.title !== undefined) data.title = req.body.title;
    if (req.body.notes !== undefined) data.notes = req.body.notes;

    const task = await prisma.taskBlock.update({
      where: { id: req.params.id },
      data,
    });
    res.json(task);
  } catch (err) {
    next(err);
  }
});

// DELETE /api/task-blocks/:id
router.delete('/:id', async (req, res, next) => {
  try {
    await prisma.taskBlock.delete({
      where: { id: req.params.id },
    });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

export default router;
