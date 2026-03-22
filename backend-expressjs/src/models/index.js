const sequelize = require('../config/sequelize');
const User = require('./userModel');
const Category = require('./categoryModel');
const Product = require('./productModel');
const Order = require('./orderModel');
const OrderItem = require('./orderItemModel');

// Các quan hệ khoá ngoại (Associations)

// 1. One-to-Many: Category - Product
Category.hasMany(Product, { foreignKey: { name: 'category_id', allowNull: false }, onDelete: 'CASCADE' });
Product.belongsTo(Category, { foreignKey: { name: 'category_id', allowNull: false }, as: 'category', onDelete: 'CASCADE' });

// 2. One-to-Many: User - Order
User.hasMany(Order, { foreignKey: { name: 'user_id', allowNull: false }, onDelete: 'CASCADE' });
Order.belongsTo(User, { foreignKey: { name: 'user_id', allowNull: false }, as: 'user', onDelete: 'CASCADE' });

// 3. One-to-Many: Order - OrderItem
Order.hasMany(OrderItem, { foreignKey: { name: 'order_id', allowNull: false }, as: 'orderItems', onDelete: 'CASCADE' });
OrderItem.belongsTo(Order, { foreignKey: { name: 'order_id', allowNull: false }, onDelete: 'CASCADE' });

// 4. One-to-Many: Product - OrderItem
Product.hasMany(OrderItem, { foreignKey: { name: 'product_id', allowNull: false }, onDelete: 'CASCADE' });
OrderItem.belongsTo(Product, { foreignKey: { name: 'product_id', allowNull: false }, as: 'product', onDelete: 'CASCADE' });

// Module Export chung toàn bộ Models
module.exports = {
  sequelize,
  User,
  Category,
  Product,
  Order,
  OrderItem
};
