const asyncHandler = require('express-async-handler');
const CategoryService = require('../services/categoryService');

// @desc    Get all categories
// @route   GET /api/v1/categories
// @access  Public
const getCategories = asyncHandler(async (req, res) => {
  const categories = await CategoryService.getAllCategories();
  res.json({ success: true, data: categories });
});

// @desc    Get category by ID
// @route   GET /api/v1/categories/:id
// @access  Public
const getCategoryById = asyncHandler(async (req, res) => {
  const category = await CategoryService.getCategoryById(req.params.id);
  res.json({ success: true, data: category });
});

// @desc    Create a category
// @route   POST /api/v1/categories
// @access  Private/Admin
const createCategory = asyncHandler(async (req, res) => {
  const newCategory = await CategoryService.createCategory(req.body);
  res.status(201).json({ success: true, data: newCategory });
});

// @desc    Update a category
// @route   PUT /api/v1/categories/:id
// @access  Private/Admin
const updateCategory = asyncHandler(async (req, res) => {
  const updatedCategory = await CategoryService.updateCategory(req.params.id, req.body);
  res.json({ success: true, data: updatedCategory });
});

// @desc    Delete a category
// @route   DELETE /api/v1/categories/:id
// @access  Private/Admin
const deleteCategory = asyncHandler(async (req, res) => {
  await CategoryService.deleteCategory(req.params.id);
  res.json({ success: true, message: 'Đã xoá danh mục thành công' });
});

module.exports = {
  getCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
};
