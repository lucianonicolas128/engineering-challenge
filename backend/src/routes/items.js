const express = require('express');
const fs = require('fs/promises');
const fsWatcher = require('fs'); // Usamos la versión sincrónica para el watcher
const path = require('path');
const router = express.Router();

const DATA_PATH = path.join(__dirname, '../../../data/items.json');

let cache = null;

// ─── Cache Invalidation ──────────────────────────────────────
fsWatcher.watch(DATA_PATH, (eventType) => {
  if (eventType === 'change') {
    cache = null;
  }
});

async function loadData() {
  if (!cache) {
    const raw = await fs.readFile(DATA_PATH, 'utf-8');
    cache = JSON.parse(raw);
  }
  return cache;
}

async function saveData(data) {
  cache = data;
  await fs.writeFile(DATA_PATH, JSON.stringify(data, null, 2), 'utf-8');
}

// ─── GET /api/items (Search & Pagination) ─────────────────────
router.get('/', async (req, res, next) => {
  try {
    const data = await loadData();
    const { q, page = '1', limit = '20' } = req.query;
    
    let results = data;

    // Server-side search
    if (q) {
      const lower = q.toLowerCase();
      results = results.filter(item =>
        item.name.toLowerCase().includes(lower) || 
        (item.category && item.category.toLowerCase().includes(lower))
      );
    }

    // Pagination logic
    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.max(1, parseInt(limit, 10) || 20);
    const total = results.length;
    const start = (pageNum - 1) * limitNum;

    res.json({
      data: results.slice(start, start + limitNum),
      meta: {
        total,
        page: pageNum,
        limit: limitNum,
        totalPages: Math.ceil(total / limitNum)
      }
    });
  } catch (err) {
    next(err);
  }
});

// ─── GET /api/items/:id ──────────────────────────────────────
router.get('/:id', async (req, res, next) => {
  try {
    const data = await loadData();
    const item = data.find(i => i.id === parseInt(req.params.id, 10));
    
    if (!item) {
      const error = new Error('Item not found');
      error.status = 404;
      throw error;
    }

    res.json(item);
  } catch (err) {
    next(err);
  }
});

// ─── POST /api/items (With validation) ───────────────────────
router.post('/', async (req, res, next) => {
  try {
    const { name, category, price } = req.body;

    // Senior touch: Explicit validation and sanitization
    if (!name || typeof name !== 'string' || !name.trim()) {
      const error = new Error('Valid name is required');
      error.status = 400;
      throw error;
    }

    const data = await loadData();

    const newItem = {
      id: Date.now(),
      name: name.trim(),
      category: category || 'Uncategorized',
      price: Number(price) || 0
    };

    data.push(newItem);
    await saveData(data);

    res.status(201).json(newItem);
  } catch (err) {
    next(err);
  }
});

module.exports = {
  router,
  loadData,
};