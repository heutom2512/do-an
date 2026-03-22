import axios from 'axios';

// Tạo instance axios cấu hình sẵn cho Shoppage
const apiClient = axios.create({
  baseURL: 'http://localhost:5000/api/v1',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Thêm token vào các request tự động
apiClient.interceptors.request.use(
  (config) => {
    // Giả sử token được lưu ở localStorage với key là 'shoppage_token'
    const token = localStorage.getItem('shoppage_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Bắt lỗi response toàn cục
apiClient.interceptors.response.use(
  (response) => response.data, // Nhả thẳng tầng data để các hàm khỏi cần truy cập .data.data
  (error) => {
    const message = error.response?.data?.message || error.message || 'Lỗi kết nối Server';
    // Bạn có thể hiển thị toast lỗi (như react-toastify) toàn cầu tại đây
    console.error('Shoppage API Error:', message);
    return Promise.reject(new Error(message));
  }
);

// NHÀM CUNG CẤP TẤT CẢ CÁC GỌI API DÀNH RIÊNG CHO SHOPPAGE
export const AuthAPI = {
  login: (data) => apiClient.post('/auth/login', data),
  register: (data) => apiClient.post('/auth/register', data),
  getProfile: () => apiClient.get('/auth/profile'),
};

export const CategoryAPI = {
  getAll: () => apiClient.get('/categories'),
  getById: (id) => apiClient.get(`/categories/${id}`),
};

export const ProductAPI = {
  // params có thể chứa: { page, limit, keyword, category }
  getProducts: (params = {}) => apiClient.get('/products', { params }), 
  getById: (id) => apiClient.get(`/products/${id}`),
};

export const OrderAPI = {
  checkout: (data) => apiClient.post('/orders', data),
  getMyOrders: () => apiClient.get('/orders/myorders'),
  getById: (id) => apiClient.get(`/orders/${id}`),
};

export default apiClient;
