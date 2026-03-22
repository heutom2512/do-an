const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: process.env.DB_HOST || '127.0.0.1',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASS || '',
  database: process.env.DB_NAME || 'auto_parts_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Kiểm tra kết nối nhanh khi server khởi động
pool.getConnection()
  .then((conn) => {
    console.log('✅ Connected to MySQL Database Server');
    conn.release(); // Giải phóng lại pool ngay
  })
  .catch((err) => {
    console.error('❌ Error connecting to MySQL: ', err.message);
  });

module.exports = pool;
