// ============================================
// SERVER (server.js)
// ============================================
const express = require('express');
const cors = require('cors');
const path = require('path');
const app = express();
const PORT = 8080;

// Middleware
app.use(cors());
app.use(express.json());
const searchRoutes = require('./routes/search'); 
const playListRoutes= require('./routes/playlist'); 

app.use('/api/search', searchRoutes);
app.use('/api/playlist', playListRoutes);


app.use(express.static(path.join(__dirname,".","build")))
app.use(express.static("public"));

app.get(/^(?!\/api).*/, (req, res) => {
  res.sendFile(path.join(__dirname, 'build', 'index.html'));
});

    
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

