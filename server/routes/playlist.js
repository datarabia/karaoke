const express = require('express');
const router = express.Router();
const pool = require('../db'); 



router.get('/', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 50;
    const offset = (page - 1) * limit;

    const [rows] = await pool.execute(
      'SELECT * FROM playlist ORDER BY owner ASC',
      []
    );

    const [countResult] = await pool.execute('SELECT COUNT(*) as total FROM playlist');
    const total = countResult[0].total;

    res.json({
      playlists: rows,
      total,
      page,
      totalPages: Math.ceil(total / limit)
    });
  } catch (error) {
    console.error('Error fetching playlists:', error);
    res.status(500).json({ error: 'Database error' });
  }
})

router.get('/:listid', async (req, res) => {
  
  try {
    const listid = req.params.listid;
    const [listResult] = await pool.execute('SELECT * from playlist where listid=?',
      [listid]
    );

    const [rows] = await pool.execute(
      'SELECT pl.title, pl.song_number, pl.artist, pl.songid, pl.played, pl.creation_time FROM playlist_songs pl '+
      'where pl.listid=? order by pl.played, pl.creation_time ASC', [listid]
    );

    res.json({
      list_info: listResult[0],
      songs: rows
      
    });
  } catch (error) {
    console.error('Error fetching playlists:', error);
    res.status(500).json({ error: 'Database error' });
  }
});

router.delete('/:listid', async (req, res) => {
  
  try {
    const listid = req.params.listid;
    const [listResult] = await pool.execute('delete from playlist where listid=?',
      [listid]
    );

    res.json({
      info: listResult[0],    
    });
  } catch (error) {
    console.error('Error fetching playlists:', error);
    res.status(500).json({ error: 'Database error' });
  }
});

router.post('/:listid/songs', async (req, res) => {
  const song  = req.body; 
  let listid = req.params.listid;
  try {
   
    if(!listid || listid=='0') {

   const [insertResult] = await pool.execute('insert into playlist (name, vendor) values (?, ?)',
      ['My Songs', song.vendor]
    );
       listid = await insertResult.insertId;
    } 

    const [listResult] = await pool.execute('insert into playlist_songs (listid, title, artist, song_number) ' +
      'valueS (?, ?, ?, ?)',
      [listid, song.title, song.artist, song.song_number]
    );

    res.json({
      listId: listid    
    });
  } catch (error) {
    console.error('Error fetching playlists:', error);
    if(error.code=='ER_DUP_ENTRY') {
       res.status(409).json({ error: 'Record already in playlilst'});
    } else {
    res.status(500).json({ error: 'Database error' });
    }
  }
});

router.post('/:listid', async (req, res) => {
    let listid = req.params.listid;
    try {
    if(!listid || listid=='0') {
    const [listResult] = await pool.execute('insert into playlist (name, vendor) ' +
      'values (?, ?)',
      ['My Songs', '']
    );
     listid = listResult.insertId;
    } 
    res.json({
      listId: listid    
    });
  } catch (error) {
    console.error('Error fetching playlists:', error);
    res.status(500).json({ error: 'Database error' });
    }
  }
);

router.put('/songs/:songid/:played', async (req, res) => {
  
  try {
    const songid = req.params.songid;
    const played = (req.params.played == 'true'? 1 : 0);
    const [listResult] = await pool.execute('update playlist_songs set played=? where songid=?',
      [played, songid]
    );

    res.json({
      info: listResult[0],    
    });
  } catch (error) {
    console.error('Error fetching playlists:', error);
    res.status(500).json({ error: 'Database error' });
  }
});


router.put('/:listid/', async (req, res) => {
   
  try {
    const listid = req.params.listid;
    const name  = req.body.name; 
    const [listResult] = await pool.execute('update playlist set name=? where listid=?',
      [name, listid]
    );

    res.json({
      info: listResult[0],    
    });
  } catch (error) {
    console.error('Error fetching playlists:', error);
    res.status(500).json({ error: 'Database error' });
  }
});

router.put('/reset/:listid', async (req, res) => {
  
  try {
    const listid = req.params.listid;
   
    const [listResult] = await pool.execute('update playlist_songs set played=0 where listid=?',
      [listid]
    );

    res.json({
      info: listResult[0],    
    });
  } catch (error) {
    console.error('Error fetching playlists:', error);
    res.status(500).json({ error: 'Database error' });
  }
});

router.delete('/songs/:songid/', async (req, res) => {
  
  try {
    const songid = req.params.songid;
    const played = req.params.played
    const [listResult] = await pool.execute('delete from playlist_songs where songid=?',
      [songid]
    );

    res.json({
      info: listResult[0],    
    });
  } catch (error) {
    console.error('Error fetching playlists:', error);
    res.status(500).json({ error: 'Database error' });
  }
});4

router.delete('/:listid/songs/', async (req, res) => {
  
  try {
    const listid = req.params.listid;
    const played = req.params.played
    const [listResult] = await pool.execute('delete from playlist_songs where listid=?',
      [listid]
    );
    res.json({
      info: listResult[0],    
    });
  } catch (error) {
    console.error('Error fetching playlists:', error);
    res.status(500).json({ error: 'Database error' });
  }
});

module.exports = router;
