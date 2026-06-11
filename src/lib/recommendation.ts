import { MEAL_DATABASE, QUOTES, FORTUNES } from '@/data/options';
import type { Allergy, Budget, DrawResult, Meal, Preferences, SpecialDiet } from '@/types';

// 过滤符合条件的菜品
function filterMeals(preferences: Preferences): Meal[] {
  const { mealTime, mood, budget, allergies, dislikes, specialDiets } = preferences;

  return MEAL_DATABASE.filter(meal => {
    // 过滤餐段
    if (!meal.mealTimes.includes(mealTime)) return false;
    // 过滤心情
    if (!meal.moods.includes(mood)) return false;
    // 过滤预算
    if (meal.budget !== budget) return false;
    // 过滤过敏原（硬过滤）
    if (meal.allergens.some(allergen => allergies.includes(allergen as Allergy))) return false;
    // 过滤忌口（硬过滤）
    if (meal.categories.some(cat => dislikes.includes(cat))) return false;

    // 特殊饮食过滤（可多选：需要全部满足）
    if (specialDiets.length > 0) {
      const mealDiets = meal.specialDiets ?? [];
      if (!specialDiets.every(diet => mealDiets.includes(diet as SpecialDiet))) return false;
    }

    return true;
  });
}

// 生成推荐理由
function generateReason(meal: Meal, preferences: Preferences): string {
  const { mealTime, mood } = preferences;
  const reasons = [
    `适配${mealTime}时段`,
    `符合${mood}的心情需求`,
    `${meal.budget}预算性价比高`,
  ];
  return reasons[Math.floor(Math.random() * reasons.length)];
}

// 生成排除摘要
function generateExcludedSummary(preferences: Preferences): string[] {
  const summary = [];
  if (preferences.allergies.length > 0) {
    summary.push(`排除含${preferences.allergies.join('、')}的菜品`);
  }
  if (preferences.dislikes.length > 0) {
    summary.push(`排除${preferences.dislikes.join('、')}类菜品`);
  }
  if (preferences.specialDiets.length > 0) {
    summary.push(`偏好：${preferences.specialDiets.join('、')}`);
  }
  summary.push(`仅匹配${preferences.mealTime}时段+${preferences.mood}心情+${preferences.budget}预算`);
  return summary;
}

// 获取放宽条件（非过敏）的安全推荐
export function getRelaxedSafeSuggestions(preferences: Preferences): Meal[] {
  const { mealTime, allergies, specialDiets } = preferences;

  return MEAL_DATABASE.filter(meal => {
    // 保留过敏过滤，放宽其他条件
    if (meal.allergens.some(allergen => allergies.includes(allergen as Allergy))) return false;
    if (!meal.mealTimes.includes(mealTime)) return false;

    if (specialDiets.length > 0) {
      const mealDiets = meal.specialDiets ?? [];
      if (!specialDiets.every(diet => mealDiets.includes(diet))) return false;
    }

    return true;
  }).slice(0, 3);
}

// 核心抽签算法
export function drawRecommendation(
  preferences: Preferences,
  { recentMealIds }: { recentMealIds: string[] }
): DrawResult {
  // 1. 基础过滤
  let eligibleMeals = filterMeals(preferences);

  // 2. 排除最近抽中的菜品（降权）
  eligibleMeals = eligibleMeals.filter(meal => !recentMealIds.includes(meal.id));

  // 3. 无符合条件的菜品
  if (eligibleMeals.length === 0) {
    return {
      kind: 'empty',
      title: '暂无匹配的菜品',
      message: '你的筛选条件过于严格，暂时没有找到合适的美食推荐',
      suggestions: [
        '放宽忌口条件',
        '调整预算范围',
        '更换餐段/心情试试',
      ],
      excludedSummary: generateExcludedSummary(preferences),
      disclaimer: '温馨提示：请根据自身实际情况调整筛选条件，过敏项请勿放宽！',
    };
  }

  // 4. 有符合条件的菜品 → 生成成功结果
  // 随机选主推荐
  const primaryMeal = eligibleMeals[Math.floor(Math.random() * eligibleMeals.length)];
  // 选备选（排除主推荐）
  const alternativeMeals = eligibleMeals
    .filter(meal => meal.id !== primaryMeal.id)
    .slice(0, 2); // 最多2个备选

  return {
    kind: 'success',
    primary: {
      meal: primaryMeal,
      reason: generateReason(primaryMeal, preferences),
    },
    alternatives: alternativeMeals.map(meal => ({
      meal,
      reason: generateReason(meal, preferences),
    })),
    quote: QUOTES[Math.floor(Math.random() * QUOTES.length)],
    fortune: FORTUNES[Math.floor(Math.random() * FORTUNES.length)],
    excludedSummary: generateExcludedSummary(preferences),
    disclaimer: '本推荐仅为参考，过敏人群请务必确认食材成分！',
  };
}
