// 產品相關 API

import { adminApi, api, API_PATH } from './api';

export const getProductsApi = (page = 1, category) => {
  return api.get(`/api/${API_PATH}/products`, {
    params: {
      page,
      category: category === 'all' ? null : category,
    },
  });
};

// SingleProduct.jsx裡面的getProduct取得單一產品資料
export const getProductApi = (id) => {
  return api.get(`/api/${API_PATH}/product/${id}`);
};

//取得Product的後台API
export const getAdminProductsApi = (page = 1, category) => {
  return adminApi.get(`/api/${API_PATH}/admin/products`, {
    params: {
      page,
      category: category === 'all' ? null : category,
    },
  });
};
