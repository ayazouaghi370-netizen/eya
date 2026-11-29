// LocalHub Tunisie - API Client (API Gateway Communication with Fallback)
const API_BASE_URL = import.meta.env.VITE_API_GATEWAY_URL || 'http://localhost:8080';

// Helper for fetch with timeout & fallback
async function request(endpoint, options = {}) {
  const token = localStorage.getItem('localhub_token');
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
    ...options.headers
  };

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3500);

    const res = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
      signal: controller.signal
    });
    clearTimeout(timeoutId);

    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.error || `Erreur serveur (${res.status})`);
    }

    return await res.json();
  } catch (err) {
    console.warn(`[LocalHub API] Requête vers ${endpoint} en mode dégradé/local:`, err.message);
    throw err;
  }
}

export const api = {
  // --- AUTH SERVICE ---
  async login(email, password) {
    return request('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });
  },

  async register(data) {
    return request('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(data)
    });
  },

  async getProfile() {
    return request('/api/auth/profile');
  },

  async getUsers() {
    return request('/api/auth/users');
  },

  async updateUserRole(userId, role) {
    return request(`/api/auth/users/${userId}/role`, {
      method: 'PUT',
      body: JSON.stringify({ role })
    });
  },

  async updateUserStatus(userId, status) {
    return request(`/api/auth/users/${userId}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status })
    });
  },

  // --- PRODUCT SERVICE ---
  async getProducts(params = {}) {
    const query = new URLSearchParams(params).toString();
    return request(`/api/products${query ? `?${query}` : ''}`);
  },

  async getProductById(id) {
    return request(`/api/products/${id}`);
  },

  async getCategories() {
    return request('/api/categories');
  },

  async createProduct(productData) {
    return request('/api/products', {
      method: 'POST',
      body: JSON.stringify(productData)
    });
  },

  async updateProduct(id, productData) {
    return request(`/api/products/${id}`, {
      method: 'PUT',
      body: JSON.stringify(productData)
    });
  },

  async deleteProduct(id) {
    return request(`/api/products/${id}`, {
      method: 'DELETE'
    });
  },

  // --- STORE SERVICE ---
  async getStores() {
    return request('/api/stores');
  },

  async getStoreById(id) {
    return request(`/api/stores/${id}`);
  },

  async createStore(storeData) {
    return request('/api/stores', {
      method: 'POST',
      body: JSON.stringify(storeData)
    });
  },

  async updateStore(storeId, storeData) {
    return request(`/api/stores/${storeId}`, {
      method: 'PUT',
      body: JSON.stringify(storeData)
    });
  },

  async updateStoreStatus(storeId, status) {
    return request(`/api/stores/${storeId}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status })
    });
  },

  // --- ORDER SERVICE ---
  async getOrders(params = {}) {
    const query = new URLSearchParams(params).toString();
    return request(`/api/orders${query ? `?${query}` : ''}`);
  },

  async createOrder(orderData) {
    return request('/api/orders', {
      method: 'POST',
      body: JSON.stringify(orderData)
    });
  },

  async updateOrderStatus(orderId, status) {
    return request(`/api/orders/${orderId}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status })
    });
  },

  // --- STOCK SERVICE ---
  async getStock(productId) {
    return request(`/api/stock/${productId}`);
  },

  async updateStock(productId, quantity) {
    return request(`/api/stock/${productId}`, {
      method: 'PUT',
      body: JSON.stringify({ quantity })
    });
  },

  // --- NOTIFICATION SERVICE ---
  async getNotifications(userId) {
    return request(`/api/notifications${userId ? `?userId=${userId}` : ''}`);
  },

  async markNotificationRead(id) {
    return request(`/api/notifications/${id}/read`, {
      method: 'PUT'
    });
  },

  // --- HEALTH MONITORING ---
  async checkHealth() {
    return request('/health');
  }
};
