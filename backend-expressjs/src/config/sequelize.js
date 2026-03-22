const { Sequelize } = require('sequelize');

// Khởi tạo Sequelize Instance kết nối vào CSDL
const sequelize = new Sequelize(
  process.env.DB_NAME || 'auto_parts_db',
  process.env.DB_USER || 'root',
  process.env.DB_PASS || '',
  {
    host: process.env.DB_HOST || '127.0.0.1',
    dialect: 'mysql',
    logging: false, // Tắt log Query dằng nhằng trên terminal
    pool: {
      max: 10,
      min: 0,
      acquire: 30000,
      idle: 10000
    }
  }
);

module.exports = sequelize;
