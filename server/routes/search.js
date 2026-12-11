
const express = require('express');
const router = express.Router();
const pool = require('../db'); 


// Get all unique systems
router.get('/vendors', async (req, res) => {
  try {
    const [rows] = await pool.execute(
      'SELECT DISTINCT vendor FROM songs WHERE vendor IS NOT NULL AND vendor != "" ORDER BY vendor asc'
    );
    res.json(rows.map(row => row.vendor));
  } catch (error) {
    console.error('Error fetching systems:', error);
    res.status(500).json({ error: 'Database error' });
  }
});

// Search endpoint
router.get('/', async (req, res) => {
  try {
    const { query, searchType, system } = req.query;

    if (!query || query.trim() === '') {
      return res.json([]);
    }

    let sql;
    const params = [];
    const searchTerm = `%${query}%`;

    if (searchType === 'title') {
      sql = 'SELECT * FROM songs WHERE title LIKE ?';
      params.push(searchTerm);
    } else if (searchType === 'artist') {
      sql = 'SELECT * FROM songs WHERE artist LIKE ?';
      params.push(searchTerm);
    } 

    // Add system filter if provided
    if (system && system !== 'all') {
      sql += ' AND vendor = ?';
      params.push(system);
    }

    sql += ' ORDER BY title';
    console.log(sql);

    const [rows] = await pool.execute(sql, params);

    res.json(rows);
  } catch (error) {
    console.error('Search error:', error);
    res.status(500).json({ error: 'Database error' });
  }
});

module.exports = router;

