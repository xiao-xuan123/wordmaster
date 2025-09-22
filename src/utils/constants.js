// API 接口地址常量
export const API = {
  BASE_URL: process.env.REACT_APP_API_BASE_URL || 'http://localhost:8000/api',
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
  FORGOT_PASSWORD: '/auth/forgot-password',
  USER_INFO: '/user/info',
  TRAINING_RECORDS: '/training/records',
  FORGETTING_PREVENTION: '/learning/forgetting-prevention',
  WORD_LIST: '/vocabulary/list'
}

// 响应式断点常量
export const BREAKPOINTS = {
  MOBILE: 768,
  TABLET: 992,
  DESKTOP: 1200
}

// 用户角色常量
export const USER_ROLES = {
  STUDENT: 'student',
  TEACHER: 'teacher',
  ADMIN: 'admin'
}

// 训练状态常量
export const TRAINING_STATUS = {
  ONGOING: 'ongoing',
  SCHEDULED: 'scheduled',
  COMPLETED: 'completed',
  CANCELED: 'canceled'
}

// 颜色主题常量
export const THEME_COLORS = {
  PRIMARY: '#10B981', // 主色调：绿色
  PRIMARY_DARK: '#059669',
  PRIMARY_LIGHT: '#34D399',
  SECONDARY: '#3B82F6', // 辅助色：蓝色
  SUCCESS: '#22C55E',
  WARNING: '#F59E0B',
  ERROR: '#EF4444',
  INFO: '#6366F1',
  BACKGROUND: '#F9FAFB',
  CARD_BG: '#FFFFFF',
  TEXT_PRIMARY: '#1F2937',
  TEXT_SECONDARY: '#6B7280',
  TEXT_TERTIARY: '#9CA3AF',
  BORDER: '#E5E7EB'
}

// 学习阶段常量
export const LEARNING_STAGES = {
  BEGINNER: 'beginner',
  INTERMEDIATE: 'intermediate',
  ADVANCED: 'advanced'
}

// 统计数据类型常量
export const STATS_TYPES = {
  DAILY: 'daily',
  WEEKLY: 'weekly',
  MONTHLY: 'monthly',
  QUARTERLY: 'quarterly',
  YEARLY: 'yearly'
}

// 缓存键名常量
export const CACHE_KEYS = {
  USER_TOKEN: 'user_token',
  USER_INFO: 'user_info',
  SETTINGS: 'app_settings',
  LEARNING_HISTORY: 'learning_history',
  WORD_BOOK: 'word_book'
}

// 路由路径常量
export const ROUTES = {
  LOGIN: '/login',
  ADMIN_LOGIN: '/admin/login',
  HOME: '/',
  TRAINING_RECORDS: '/training-records',
  FORGETTING_PREVENTION: '/forgetting-prevention',
  PERSONAL_CENTER: '/personal-center',
  ADMIN_DASHBOARD: '/admin',
  ADMIN_USERS: '/admin/users',
  ADMIN_COURSES: '/admin/courses',
  ADMIN_STATISTICS: '/admin/statistics'
}

// 排序方向常量
export const SORT_DIRECTIONS = {
  ASC: 'asc',
  DESC: 'desc'
}

// 加载状态常量
export const LOADING_STATES = {
  IDLE: 'idle',
  LOADING: 'loading',
  SUCCESS: 'success',
  ERROR: 'error'
}

// 国际化语言常量
export const LANGUAGES = {
  ZH_CN: 'zh-CN',
  EN_US: 'en-US'
}

// 默认配置
export const DEFAULT_CONFIG = {
  THEME: 'light',
  LANGUAGE: LANGUAGES.ZH_CN,
  NOTIFICATIONS: true,
  AUTO_SAVE: true,
  FONT_SIZE: 16
}