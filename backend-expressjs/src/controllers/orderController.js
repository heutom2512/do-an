const asyncHandler = require('express-async-handler');
const OrderService = require('../services/orderService');

// @desc    Create new order
// @route   POST /api/v1/orders
// @access  Private
const createOrder = asyncHandler(async (req, res) => {
  const result = await OrderService.createOrder(req.user.id, req.body);
  res.status(201).json({ success: true, data: result });
});

// @desc    Get order by ID
// @route   GET /api/v1/orders/:id
// @access  Private
const getOrderById = asyncHandler(async (req, res) => {
  const order = await OrderService.getOrderById(req.params.id, req.user.id, req.user.role);
  res.json({ success: true, data: order });
});

// @desc    Get logged in user orders
// @route   GET /api/v1/orders/myorders
// @access  Private
const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await OrderService.getMyOrders(req.user.id);
  res.json({ success: true, data: orders });
});

// @desc    Get all orders
// @route   GET /api/v1/orders
// @access  Private/Admin
const getOrders = asyncHandler(async (req, res) => {
  const orders = await OrderService.getAllOrders();
  res.json({ success: true, data: orders });
});

// @desc    Update order status
// @route   PUT /api/v1/orders/:id/status
// @access  Private/Admin
const updateOrderStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  const updatedOrder = await OrderService.updateOrderStatus(req.params.id, status);
  res.json({ success: true, data: updatedOrder });
});

// @desc    Delete order
// @route   DELETE /api/v1/orders/:id
// @access  Private/Admin
const deleteOrder = asyncHandler(async (req, res) => {
  await OrderService.deleteOrder(req.params.id);
  res.json({ success: true, message: 'Đã xoá đơn hàng thành công' });
});

module.exports = {
  createOrder,
  getOrderById,
  getMyOrders,
  getOrders,
  updateOrderStatus,
  deleteOrder
};
