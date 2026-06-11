import type { Allergy, Budget, Dislike, MealTime, Mood, SpecialDiet } from '@/types';

// 餐段选项
export const MEAL_TIMES: MealTime[] = ['早餐', '中餐', '晚餐', '夜宵'];

// 心情选项
export const MOODS: Mood[] = ['愉悦', '疲惫', '烦躁', '放松', '焦虑', '开心'];

// 预算选项
export const BUDGETS: Budget[] = ['低端', '中端', '高端'];

// 预算标签映射（显示用）
export const BUDGET_LABELS: Record<Budget, string> = {
  低端: '经济实惠 (<30元)',
  中端: '性价比之选 (30-80元)',
  高端: '品质享受 (>80元)',
};

// 过敏选项
export const ALLERGY_OPTIONS: Allergy[] = ['海鲜', '坚果', '乳糖', '麸质', '辛辣', '酒精'];

// 忌口选项
export const DISLIKE_OPTIONS: Dislike[] = ['油腻', '甜食', '素食', '重口', '清淡', '快餐'];

// 特殊饮食选项
export const SPECIAL_DIET_OPTIONS: SpecialDiet[] = ['素食主义者', '清真', '健身人士'];

// 内置菜品库（核心推荐数据源）
export const MEAL_DATABASE = [
  // 早餐类
  {
    id: 'breakfast-1',
    name: '全麦三明治+热牛奶',
    description: '全麦面包+煎蛋+生菜+低脂牛奶，健康低脂',
    budget: '中端' as Budget,
    mealTimes: ['早餐'] as MealTime[],
    moods: ['愉悦', '放松', '开心'] as Mood[],
    allergens: ['乳糖'] as Allergy[],
    categories: ['清淡'] as Dislike[],
    specialDiets: ['素食主义者', '健身人士'] as SpecialDiet[],
  },
  {
    id: 'breakfast-2',
    name: '豆浆油条',
    description: '现磨豆浆+酥脆油条，经典中式早餐',
    budget: '低端' as Budget,
    mealTimes: ['早餐'] as MealTime[],
    moods: ['愉悦', '疲惫'] as Mood[],
    allergens: [] as Allergy[],
    categories: ['清淡', '快餐'] as Dislike[],
    specialDiets: ['素食主义者'] as SpecialDiet[],
  },
  {
    id: 'breakfast-3',
    name: '芝士培根可颂',
    description: '酥脆可颂+融化芝士+烟熏培根，口感丰富',
    budget: '高端' as Budget,
    mealTimes: ['早餐'] as MealTime[],
    moods: ['开心', '放松'] as Mood[],
    allergens: ['乳糖', '麸质'] as Allergy[],
    categories: ['油腻', '甜食'] as Dislike[],
    specialDiets: [] as SpecialDiet[],
  },

  // 中餐类
  {
    id: 'lunch-1',
    name: '番茄炒蛋盖饭',
    description: '酸甜可口番茄炒蛋+五常大米，家常味道',
    budget: '低端' as Budget,
    mealTimes: ['中餐'] as MealTime[],
    moods: ['愉悦', '疲惫'] as Mood[],
    allergens: [] as Allergy[],
    categories: ['清淡'] as Dislike[],
    specialDiets: ['素食主义者'] as SpecialDiet[],
  },
  {
    id: 'lunch-2',
    name: '黑椒牛柳意面',
    description: '劲道意面+黑椒牛柳+鲜蔬，西式简餐',
    budget: '中端' as Budget,
    mealTimes: ['中餐'] as MealTime[],
    moods: ['放松', '烦躁'] as Mood[],
    allergens: ['麸质'] as Allergy[],
    categories: ['重口'] as Dislike[],
    specialDiets: ['清真'] as SpecialDiet[],
  },
  {
    id: 'lunch-3',
    name: '波士顿龙虾套餐',
    description: '鲜活波士顿龙虾+时蔬+主食，高端体验',
    budget: '高端' as Budget,
    mealTimes: ['中餐', '晚餐'] as MealTime[],
    moods: ['开心', '愉悦'] as Mood[],
    allergens: ['海鲜'] as Allergy[],
    categories: ['重口'] as Dislike[],
    specialDiets: ['清真'] as SpecialDiet[],
  },

  // 晚餐类
  {
    id: 'dinner-1',
    name: '清炒时蔬+白粥',
    description: '应季时蔬清炒+养胃白粥，清淡解腻',
    budget: '低端' as Budget,
    mealTimes: ['晚餐'] as MealTime[],
    moods: ['放松', '焦虑'] as Mood[],
    allergens: [] as Allergy[],
    categories: ['清淡', '素食'] as Dislike[],
    specialDiets: ['素食主义者', '清真', '健身人士'] as SpecialDiet[],
  },
  {
    id: 'dinner-2',
    name: '麻辣香锅',
    description: '自选食材+麻辣锅底，重口过瘾',
    budget: '中端' as Budget,
    mealTimes: ['晚餐'] as MealTime[],
    moods: ['烦躁', '开心'] as Mood[],
    allergens: ['海鲜', '辛辣'] as Allergy[],
    categories: ['重口', '油腻'] as Dislike[],
    specialDiets: [] as SpecialDiet[],
  },

  // 夜宵类
  {
    id: 'night-1',
    name: '烤串+啤酒',
    description: '羊肉串+烤蔬菜+冰镇啤酒，夜宵标配',
    budget: '中端' as Budget,
    mealTimes: ['夜宵'] as MealTime[],
    moods: ['放松', '开心'] as Mood[],
    allergens: ['辛辣', '酒精'] as Allergy[],
    categories: ['重口', '油腻'] as Dislike[],
    specialDiets: [] as SpecialDiet[],
  },
  {
    id: 'night-2',
    name: '桂花汤圆',
    description: '软糯汤圆+香甜桂花酱，暖心甜品',
    budget: '低端' as Budget,
    mealTimes: ['夜宵'] as MealTime[],
    moods: ['愉悦', '疲惫'] as Mood[],
    allergens: [] as Allergy[],
    categories: ['甜食'] as Dislike[],
    specialDiets: ['素食主义者'] as SpecialDiet[],
  },
] as const;

// 干饭语录库
export const QUOTES = [
  '干饭不积极，思想有问题！',
  '人生漫旅，干饭解千愁～',
  '好好吃饭，才是对生活最大的温柔',
  '干饭人，干饭魂，干饭都是人上人！',
  '美食治愈一切不开心✨',
];

// 运势库
export const FORTUNES = [
  '今日干饭运势：🌟🌟🌟🌟 会吃到超合口味的美食！',
  '今日干饭运势：🌟🌟🌟 平平淡淡，但暖胃又暖心～',
  '今日干饭运势：🌟🌟🌟🌟🌟 解锁新口味，幸福感拉满！',
  '今日干饭运势：🌟🌟 可能会踩雷，建议选熟悉的菜品～',
];
