import { Router } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { prisma } from '../lib/prisma.js';

const router = Router();

// GET /api/time-blocks
router.get('/', async (req, res, next) => {
  try {
    const { date } = req.query;
    let where = {};

    if (typeof date === 'string') {
      const dayStart = new Date(date);
      dayStart.setHours(0, 0, 0, 0);
      const dayEnd = new Date(date);
      dayEnd.setHours(23, 59, 59, 999);
      where = { startTime: { gte: dayStart, lte: dayEnd } };
    }

    const blocks = await prisma.timeBlock.findMany({
      where,
      orderBy: { startTime: 'asc' },
    });
    res.json(blocks);
  } catch (err) {
    next(err);
  }
});

// GET /api/time-blocks/:id
router.get('/:id', async (req, res, next) => {
  try {
    const block = await prisma.timeBlock.findUnique({
      where: { id: req.params.id },
    });
    if (!block) {
      res.status(404).json({ error: 'Time block not found' });
      return;
    }
    res.json(block);
  } catch (err) {
    next(err);
  }
});

// POST /api/time-blocks
router.post('/', async (req, res, next) => {
  try {
    const { id, title, categoryId, subCategoryId, startTime, endTime, notes, todos, notifications, repeat } = req.body;
    const block = await prisma.timeBlock.create({
      data: {
        id: id || uuidv4(),
        title,
        categoryId,
        subCategoryId: subCategoryId || null,
        startTime: new Date(startTime),
        endTime: new Date(endTime),
        notes: notes || '',
        todos: todos || [],
        notifications: notifications || [],
        repeat: repeat || null,
      },
    });
    res.status(201).json(block);
  } catch (err) {
    next(err);
  }
});

// PUT /api/time-blocks/:id
router.put('/:id', async (req, res, next) => {
  try {
    const { title, categoryId, subCategoryId, startTime, endTime, notes, todos, notifications, repeat } = req.body;
    const block = await prisma.timeBlock.update({
      where: { id: req.params.id },
      data: {
        title,
        categoryId,
        subCategoryId: subCategoryId || null,
        startTime: new Date(startTime),
        endTime: new Date(endTime),
        notes: notes || '',
        todos: todos || [],
        notifications: notifications || [],
        repeat: repeat || null,
      },
    });
    res.json(block);
  } catch (err) {
    next(err);
  }
});

// PATCH /api/time-blocks/:id (for move/resize)
router.patch('/:id', async (req, res, next) => {
  try {
    const data: Record<string, unknown> = {};
    if (req.body.startTime) data.startTime = new Date(req.body.startTime);
    if (req.body.endTime) data.endTime = new Date(req.body.endTime);
    if (req.body.title !== undefined) data.title = req.body.title;
    if (req.body.completed !== undefined) data.completed = req.body.completed;

    const block = await prisma.timeBlock.update({
      where: { id: req.params.id },
      data,
    });
    res.json(block);
  } catch (err) {
    next(err);
  }
});

// DELETE /api/time-blocks/:id
router.delete('/:id', async (req, res, next) => {
  try {
    await prisma.timeBlock.delete({
      where: { id: req.params.id },
    });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

export default router;
