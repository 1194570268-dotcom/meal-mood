// 基础枚举类型
export type MealTime = '早餐' | '中餐' | '晚餐' | '夜宵';
export type Mood = '愉悦' | '疲惫' | '烦躁' | '放松' | '焦虑' | '开心';
export type Budget = '低端' | '中端' | '高端';
export type Allergy = '海鲜' | '坚果' | '乳糖' | '麸质' | '辛辣' | '酒精';
export type Dislike = '油腻' | '甜食' | '素食' | '重口' | '清淡' | '快餐';

// 特殊饮食偏好
export type SpecialDiet = '素食主义者' | '清真' | '健身人士';

// 菜品类型
export interface Meal {
  id: string;
  name: string;
  description: string;
  budget: Budget;
  mealTimes: MealTime[];
  moods: Mood[];
  allergens: Allergy[]; // 包含的过敏原
  categories: Dislike[]; // 菜品分类（用于匹配忌口）
  specialDiets?: SpecialDiet[]; // 可满足的特殊饮食标签
}

// 偏好设置
export interface Preferences {
  mealTime: MealTime;
  mood: Mood;
  budget: Budget;
  allergies: Allergy[];
  dislikes: Dislike[];
  specialDiets: SpecialDiet[];
}

// 抽签结果子类型
export interface SuccessResult {
  kind: 'success';
  primary: { meal: Meal; reason: string };
  alternatives: Array<{ meal: Meal; reason: string }>;
  quote: string;
  fortune: string;
  excludedSummary: string[];
  disclaimer: string;
}

export interface EmptyResult {
  kind: 'empty';
  title: string;
  message: string;
  suggestions: string[];
  excludedSummary: string[];
  disclaimer: string;
}

// 总抽签结果类型
export type DrawResult = SuccessResult | EmptyResult;

// 本地存储类型
export interface History {
  recentMealIds: string[];
}
