const { Op } = require('sequelize');
const { Product, Category } = require('../models');

class ProductService {
  static async getAllProducts(queryParamsInput) {
    const pageSize = Number(queryParamsInput.limit) || 12;
    const page = Number(queryParamsInput.page) || 1;
    const offset = (page - 1) * pageSize;

    let whereClause = {};

    // Tìm kiếm Part Number hoặc Product Name
    if (queryParamsInput.keyword) {
      const kw = `%${queryParamsInput.keyword}%`;
      whereClause[Op.or] = [
        { name: { [Op.like]: kw } },
        { part_number: { [Op.like]: kw } }
      ];
    }

    if (queryParamsInput.category) {
      whereClause.category_id = queryParamsInput.category;
    }

    const { count, rows } = await Product.findAndCountAll({
      where: whereClause,
      include: [
        {
          model: Category,
          as: 'category',
          attributes: ['name']
        }
      ],
      limit: pageSize,
      offset: offset,
      order: [['created_at', 'DESC']]
    });

    return {
      products: rows,
      page,
      pages: Math.ceil(count / pageSize),
      total: count
    };
  }

  static async getProductById(id) {
    const product = await Product.findByPk(id, {
      include: [{ model: Category, as: 'category', attributes: ['name'] }]
    });
    
    if (!product) {
      throw new Error('Không tìm thấy phụ tùng/sản phẩm này');
    }
    return product;
  }

  static async createProduct(data) {
    if (!data.name || !data.price || !data.category_id) {
      throw new Error('Tên, Giá và Danh mục sản phẩm là bắt buộc');
    }
    const product = await Product.create(data);
    return await this.getProductById(product.id);
  }

  static async updateProduct(id, data) {
    const product = await Product.findByPk(id);
    if (!product) {
      throw new Error('Không tìm thấy sản phẩm');
    }
    
    await product.update(data);
    return await this.getProductById(id);
  }

  static async deleteProduct(id) {
    const product = await Product.findByPk(id);
    if (!product) {
      throw new Error('Không tìm thấy sản phẩm');
    }
    await product.destroy();
    return { id };
  }
}

module.exports = ProductService;
