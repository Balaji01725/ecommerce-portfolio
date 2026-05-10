// localStorage utility helpers

export const getCart = () => {
  try {
    return JSON.parse(localStorage.getItem('bm_cart') || '[]');
  } catch {
    return [];
  }
};

export const setCart = (cart) => {
  localStorage.setItem('bm_cart', JSON.stringify(cart));
};

export const addToCart = (product) => {
  const cart = getCart();
  const existing = cart.find(item => item.id === product.id);
  if (existing) {
    existing.quantity = (existing.quantity || 1) + 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  setCart(cart);
  return cart;
};

export const removeFromCart = (productId) => {
  const cart = getCart().filter(item => item.id !== productId);
  setCart(cart);
  return cart;
};

export const updateQuantity = (productId, quantity) => {
  if (quantity < 1) return removeFromCart(productId);
  const cart = getCart().map(item =>
    item.id === productId ? { ...item, quantity } : item
  );
  setCart(cart);
  return cart;
};

export const clearCart = () => {
  localStorage.removeItem('bm_cart');
};

export const getCartCount = () => {
  return getCart().reduce((sum, item) => sum + (item.quantity || 1), 0);
};

export const getAdminProducts = () => {
  try {
    return JSON.parse(localStorage.getItem('bm_admin_products') || '[]');
  } catch {
    return [];
  }
};

export const saveAdminProducts = (products) => {
  localStorage.setItem('bm_admin_products', JSON.stringify(products));
};

export const isLoggedIn = () => {
  return !!localStorage.getItem('bm_auth_user');
};

export const setLoggedIn = (val, role = 'user', email = '') => {
  if (val) {
    localStorage.setItem('bm_auth_user', JSON.stringify({ role, email }));
  } else {
    localStorage.removeItem('bm_auth_user');
  }
};

export const getCurrentUser = () => {
  try {
    return JSON.parse(localStorage.getItem('bm_auth_user') || 'null');
  } catch {
    return null;
  }
};

export const isAdmin = () => {
  const user = getCurrentUser();
  return user?.role === 'admin';
};
