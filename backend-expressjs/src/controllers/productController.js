const asyncHandler = require('express-async-handler');
const ProductService = require('../services/productService');

// @desc    Fetch all products with pagination & filter
// @route   GET /api/v1/products
// @access  Public
const getProducts = asyncHandler(async (req, res) => {
  const result = await ProductService.getAllProducts(req.query);
  res.json({ success: true, data: result });
});

// @desc    Fetch single product
// @route   GET /api/v1/products/:id
// @access  Public
const getProductById = asyncHandler(async (req, res) => {
  const product = await ProductService.getProductById(req.params.id);
  res.json({ success: true, data: product });
});

// @desc    Create a product
// @route   POST /api/v1/products
// @access  Private/Admin
const createProduct = asyncHandler(async (req, res) => {
  const newProduct = await ProductService.createProduct(req.body);
  res.status(201).json({ success: true, data: newProduct });
});

// @desc    Update a product
// @route   PUT /api/v1/products/:id
// @access  Private/Admin
const updateProduct = asyncHandler(async (req, res) => {
  const updatedProduct = await ProductService.updateProduct(req.params.id, req.body);
  res.json({ success: true, data: updatedProduct });
});

// @desc    Delete a product
// @route   DELETE /api/v1/products/:id
// @access  Private/Admin
const deleteProduct = asyncHandler(async (req, res) => {
  await ProductService.deleteProduct(req.params.id);
  res.json({ success: true, message: 'Đã xoá sản phẩm thành công' });
});

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
