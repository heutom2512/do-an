const { Category } = require('../models');

class CategoryService {
  static async getAllCategories() {
    return await Category.findAll({
      order: [['created_at', 'DESC']]
    });
  }

  static async getCategoryById(id) {
    const category = await Category.findByPk(id);
    if (!category) {
      throw new Error('Danh mục không tồn tại');
    }
    return category;
  }

  static async createCategory(data) {
    if (!data.name || !data.slug) {
      throw new Error('Tên và Slug danh mục là bắt buộc');
    }
    return await Category.create(data);
  }

  static async updateCategory(id, data) {
    const category = await Category.findByPk(id);
    if (!category) {
      throw new Error('Danh mục không tồn tại');
    }
    
    await category.update(data);
    return category;
  }

  static async deleteCategory(id) {
    const category = await Category.findByPk(id);
    if (!category) {
      throw new Error('Danh mục không tồn tại');
    }
    await category.destroy();
    return { id };
  }
}

module.exports = CategoryService;
