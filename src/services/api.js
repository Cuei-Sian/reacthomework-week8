// 基礎設定和攔截器

import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_BASE;
export const API_PATH = import.meta.env.VITE_API_PATH;

// 前台使用
export const api = axios.create({
  baseURL: API_BASE,
});

//後台使用(要加token)
export const adminApi = axios.create({
  baseURL: API_BASE,
});
adminApi.interceptors.request.use(
  (config) => {
    const token = document.cookie
      .split('; ')
      .find((row) => row.startsWith('hexToken='))
      ?.split('=')[1];
    // 登入成功後，將Token設定到axios的預設Header，之後所有API請求都會自動帶上Token
    // 修改實體建立時所指派的預設配置
    if (token) {
      // 如果真的有取到token才會放入Header上面
      config.headers.Authorization = token;
    }
    return config;
  },
  (error) => Promise.reject(error),
);
