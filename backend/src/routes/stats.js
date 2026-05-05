const express = require('express');
const router = express.Router();
const { loadData } = require('./items');

let statsCache = null;

function computeStats(items) {
  const total = items.length;
  const averagePrice =
    total === 0
      ? 0
      : items.reduce((acc, cur) => acc + (Number(cur.price) || 0), 0) / total;

  return { 
    total, 
    averagePrice: Number(averagePrice.toFixed(2)) 
  };
}

router.get('/', async (req, res, next) => {
  try {
    const items = await loadData();

    if (statsCache) {
      return res.json({ ...statsCache, cached: true });
    }

    statsCache = computeStats(items);
    res.json({ ...statsCache, cached: false });

  } catch (err) {
    next(err);
  }
});

const invalidateStats = () => {
  statsCache = null;
};

module.exports = {
  router,
  invalidateStats
};