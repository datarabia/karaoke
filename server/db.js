// Database connection pool
const mysql = require('mysql2/promise');

const { DB_USER, DB_PASSWORD } = process.env;
if (!DB_USER || !DB_PASSWORD) {
  throw new Error('DB_USER and DB_PASSWORD environment variables are required');
}

const pool = mysql.createPool({
  host: 'datarabia.com',
  user: DB_USER,
  password: DB_PASSWORD,
  database: 'rsmith59_karaoke',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

module.exports = pool;