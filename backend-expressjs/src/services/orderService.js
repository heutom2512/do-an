const { sequelize, Order, OrderItem, Product, User } = require('../models');

class OrderService {
  static async getAllOrders() {
    return await Order.findAll({
      include: [{ model: User, as: 'user', attributes: ['fullname', 'email'] }],
      order: [['created_at', 'DESC']]
    });
  }

  static async getMyOrders(userId) {
    return await Order.findAll({
      where: { user_id: userId },
      order: [['created_at', 'DESC']]
    });
  }

  static async getOrderById(id, userId, role) {
    const order = await Order.findByPk(id, {
      include: [
        { model: User, as: 'user', attributes: ['fullname', 'email'] },
        { 
          model: OrderItem, 
          as: 'orderItems',
          include: [{ model: Product, as: 'product', attributes: ['name', 'main_image'] }]
        }
      ]
    });

    if (!order) {
      throw new Error('Không tìm thấy đơn hàng');
    }

    if (order.user_id !== userId && role !== 'admin') {
      throw new Error('Bạn không có quyền xem đơn hàng này');
    }

    return order;
  }

  static async createOrder(userId, orderData) {
    const { orderItems, shippingAddress, paymentMethod, totalPrice } = orderData;
    
    if (!orderItems || orderItems.length === 0) {
      throw new Error('Không có sản phẩm nào trong đơn hàng');
    }

    // Khởi tạo Transaction trên ORM
    const transaction = await sequelize.transaction();

    try {
      // 1. Dùng transaction gắn chặt vào việc tạo đơn hàng
      const order = await Order.create({
        user_id: userId,
        total_price: totalPrice,
        payment_method: paymentMethod,
        shipping_address: JSON.stringify(shippingAddress)
      }, { transaction });

      // 2. Chạy lặp kiểm tra hàng và Insert order items
      for (const item of orderItems) {
        await OrderItem.create({
          order_id: order.id,
          product_id: item.product_id,
          quantity: item.qty,
          price_at_purchase: item.price
        }, { transaction });

        // Dùng decrement để giảm số lượng tồn kho tự động
        const product = await Product.findByPk(item.product_id, { transaction });
        if (!product || product.stock < item.qty) {
           throw new Error(`Phụ tùng mang mã ID ${item.product_id} hiện không đủ tồn kho`);
        }
        await product.decrement('stock', { by: item.qty, transaction });
      }

      await transaction.commit();
      return { orderId: order.id };
    } catch (error) {
      await transaction.rollback();
      throw new Error('Đã xảy ra lỗi hệ thống khi xử lý checkout: ' + error.message);
    }
  }

  static async updateOrderStatus(id, status) {
    const order = await Order.findByPk(id);
    if (!order) {
      throw new Error('Không tìm thấy đơn hàng');
    }
    
    await order.update({ status });
    return order;
  }

  static async deleteOrder(id) {
    const order = await Order.findByPk(id);
    if (!order) {
      throw new Error('Không tìm thấy đơn hàng');
    }
    await order.destroy();
    return { id };
  }
}

module.exports = OrderService;
