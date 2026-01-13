// 常量定义
/* eslint-disable @typescript-eslint/no-require-imports */
/* eslint-disable @typescript-eslint/no-var-requires */
// 本文件为纯常量定义，无需 Babel 配置即可被 TypeScript 直接解析
// 若构建工具提示缺少 Babel 配置，可在 babel 配置中添加：
//   requireConfigFile: false
// 或确保项目根目录存在 babel.config.js / .babelrc 等配置文件

// API配置
export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000',
  TIMEOUT: 10000,
  RETRY_COUNT: 3,
};

// 路由配置
export const ROUTES = {
  HOME: '/',
  IDEAS: '/ideas',
  IDEA_DETAIL: '/ideas/:id',
  IDEA_UPLOAD: '/upload',
  IDEA_EDIT: '/ideas/:id/edit',
  TAGS: '/tags',
  ABOUT: '/about',
};

// 上传配置
export const UPLOAD_CONFIG = {
  MAX_FILE_SIZE: 10 * 1024 * 1024, // 10MB
  ALLOWED_TYPES: [
    'text/html',
    'application/zip',
    'image/jpeg',
    'image/png',
    'image/gif',
  ],
  CHUNK_SIZE: 1024 * 1024, // 1MB
};

// 分页配置
export const PAGINATION_CONFIG = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 12,
  LIMIT_OPTIONS: [12, 24, 48, 96],
};

// 主题配置
export const THEME_CONFIG = {
  LIGHT: {
    primary: '#1890ff',
    background: '#ffffff',
    text: '#333333',
    border: '#d9d9d9',
  },
  DARK: {
    primary: '#1890ff',
    background: '#141414',
    text: '#ffffff',
    border: '#434343',
  },
};

// 错误消息
export const ERROR_MESSAGES = {
  NETWORK_ERROR: '网络连接错误，请检查网络连接',
  SERVER_ERROR: '服务器错误，请稍后重试',
  UPLOAD_FAILED: '文件上传失败',
  FILE_TOO_LARGE: '文件大小超过限制',
  INVALID_FILE_TYPE: '不支持的文件类型',
  REQUIRED_FIELD: '此字段为必填项',
};

// 成功消息
export const SUCCESS_MESSAGES = {
  UPLOAD_SUCCESS: '文件上传成功',
  SAVE_SUCCESS: '保存成功',
  DELETE_SUCCESS: '删除成功',
};

// 本地存储键名
export const STORAGE_KEYS = {
  THEME: 'barnacles-theme',
  TOKEN: 'barnacles-token',
  USER_INFO: 'barnacles-user-info',
  SEARCH_HISTORY: 'barnacles-search-history',
};

// 正则表达式
export const REGEX = {
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  URL: /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/,
  PHONE: /^1[3-9]\d{9}$/,
  PASSWORD: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{8,}$/,
};

// 日期格式
export const DATE_FORMATS = {
  DISPLAY: 'YYYY年MM月DD日',
  API: 'YYYY-MM-DD',
  TIME: 'HH:mm:ss',
  DATETIME: 'YYYY-MM-DD HH:mm:ss',
};