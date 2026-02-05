import { Router } from 'express';
import { v4 as uuidv4 } from 'uuid';
import type { Prisma } from '@prisma/client';
import { prisma } from '../lib/prisma.js';

const router = Router();

// GET /api/categories
router.get('/', async (_req, res, next) => {
  try {
    const categories = await prisma.category.findMany({
      orderBy: { createdAt: 'asc' },
    });
    res.json(categories);
  } catch (err) {
    next(err);
  }
});

// GET /api/categories/:id
router.get('/:id', async (req, res, next) => {
  try {
    const category = await prisma.category.findUnique({
      where: { id: req.params.id },
    });
    if (!category) {
      res.status(404).json({ error: 'Category not found' });
      return;
    }
    res.json(category);
  } catch (err) {
    next(err);
  }
});

// POST /api/categories
router.post('/', async (req, res, next) => {
  try {
    const { id, name, color } = req.body;
    const category = await prisma.category.create({
      data: {
        id: id || `cat-${uuidv4().slice(0, 8)}`,
        name,
        color,
        subCategories: [],
      },
    });
    res.status(201).json(category);
  } catch (err) {
    next(err);
  }
});

// PUT /api/categories/:id
router.put('/:id', async (req, res, next) => {
  try {
    const { name, color, subCategories } = req.body;
    const category = await prisma.category.update({
      where: { id: req.params.id },
      data: { name, color, subCategories },
    });
    res.json(category);
  } catch (err) {
    next(err);
  }
});

// DELETE /api/categories/:id
router.delete('/:id', async (req, res, next) => {
  try {
    await prisma.category.delete({
      where: { id: req.params.id },
    });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

// POST /api/categories/:id/subcategories
router.post('/:id/subcategories', async (req, res, next) => {
  try {
    const category = await prisma.category.findUnique({
      where: { id: req.params.id },
    });
    if (!category) {
      res.status(404).json({ error: 'Category not found' });
      return;
    }

    const { name, color } = req.body;
    const newSub = {
      id: `sub-${uuidv4().slice(0, 8)}`,
      name,
      ...(color ? { color } : {}),
    };

    const subs = category.subCategories as Prisma.JsonArray;
    const updated = await prisma.category.update({
      where: { id: req.params.id },
      data: { subCategories: [...subs, newSub as unknown as Prisma.InputJsonValue] },
    });
    res.status(201).json(updated);
  } catch (err) {
    next(err);
  }
});

// DELETE /api/categories/:id/subcategories/:subId
router.delete('/:id/subcategories/:subId', async (req, res, next) => {
  try {
    const category = await prisma.category.findUnique({
      where: { id: req.params.id },
    });
    if (!category) {
      res.status(404).json({ error: 'Category not found' });
      return;
    }

    const subs = category.subCategories as Prisma.JsonArray;
    const filtered = (subs as Array<Record<string, unknown>>).filter(
      (s) => s.id !== req.params.subId
    );

    const updated = await prisma.category.update({
      where: { id: req.params.id },
      data: { subCategories: filtered as unknown as Prisma.InputJsonValue },
    });
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

export default router;
