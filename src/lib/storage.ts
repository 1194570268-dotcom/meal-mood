import type { DrawResult, History, Preferences } from '@/types';

// 存储键名常量
const STORAGE_KEYS = {
  PREFERENCES: 'meal-mood-preferences',
  LAST_RESULT: 'meal-mood-last-result',
  HISTORY: 'meal-mood-history',
} as const;

// 加载偏好设置
export function loadPreferences(): Preferences | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.PREFERENCES);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    console.error('加载偏好设置失败', e);
    return null;
  }
}

// 保存偏好设置
export function savePreferences(preferences: Preferences): void {
  try {
    localStorage.setItem(STORAGE_KEYS.PREFERENCES, JSON.stringify(preferences));
  } catch (e) {
    console.error('保存偏好设置失败', e);
  }
}

// 加载最后一次抽签结果
export function loadLastResult(): DrawResult | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.LAST_RESULT);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    console.error('加载最后结果失败', e);
    return null;
  }
}

// 保存最后一次抽签结果
export function saveLastResult(result: DrawResult): void {
  try {
    localStorage.setItem(STORAGE_KEYS.LAST_RESULT, JSON.stringify(result));
  } catch (e) {
    console.error('保存最后结果失败', e);
  }
}

// 加载历史记录
export function loadHistory(): History {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.HISTORY);
    return raw ? JSON.parse(raw) : { recentMealIds: [] };
  } catch (e) {
    console.error('加载历史记录失败', e);
    return { recentMealIds: [] };
  }
}

// 保存历史记录
export function saveHistory(history: History): void {
  try {
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(history));
  } catch (e) {
    console.error('保存历史记录失败', e);
  }
}
