"use client";

import React from "react";
import { useEffect, useMemo, useRef, useState } from "react";

import {
  ALLERGY_OPTIONS,
  BUDGET_LABELS,
  BUDGETS,
  DISLIKE_OPTIONS,
  MEAL_TIMES,
  MOODS,
  SPECIAL_DIET_OPTIONS,
} from "@/data/options";
import { OptionChip } from "@/components/option-chip";
import { ResultCard } from "@/components/result-card";
import { getRelaxedSafeSuggestions, drawRecommendation } from "@/lib/recommendation";
import {
  loadHistory,
  loadLastResult,
  loadPreferences,
  saveHistory,
  saveLastResult,
  savePreferences,
} from "@/lib/storage";
import type { Allergy, Budget, Dislike, DrawResult, MealTime, Mood, Preferences, SpecialDiet } from "@/types";

const defaultPreferences: Preferences = {
  mealTime: "中餐",
  mood: "愉悦",
  budget: "中端",
  allergies: [],
  dislikes: [],
  specialDiets: [],
};

function toggle<T extends string>(list: T[], value: T) {
  return list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
}

export function MealMoodPage() {
  const [preferences, setPreferences] = useState<Preferences>(defaultPreferences);
  const [result, setResult] = useState<DrawResult | null>(null);
  const [recentMealIds, setRecentMealIds] = useState<string[]>([]);
  const resultRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const storedPreferences = loadPreferences();
    const storedResult = loadLastResult();
    const storedHistory = loadHistory();

    if (storedPreferences) {
      setPreferences({
        ...defaultPreferences,
        ...storedPreferences,
        specialDiets: storedPreferences.specialDiets ?? [],
      });
    }

    if (storedResult) {
      setResult(storedResult);
    }

    setRecentMealIds(storedHistory.recentMealIds);
  }, []);

  useEffect(() => {
    savePreferences(preferences);
  }, [preferences]);

  const relaxedSuggestions = useMemo(() => {
    if (result?.kind !== "empty") {
      return [];
    }

    return getRelaxedSafeSuggestions(preferences).slice(0, 3);
  }, [preferences, result]);

  function handleMoodChange(mood: Mood) {
    setPreferences((current) => ({ ...current, mood }));
  }

  function handleMealTimeChange(mealTime: MealTime) {
    setPreferences((current) => ({ ...current, mealTime }));
  }

  function handleBudgetChange(budget: Budget) {
    setPreferences((current) => ({ ...current, budget }));
  }

  function handleAllergyToggle(option: Allergy) {
    setPreferences((current) => ({
      ...current,
      allergies: toggle(current.allergies, option),
    }));
  }

  function handleDislikeToggle(option: Dislike) {
    setPreferences((current) => ({
      ...current,
      dislikes: toggle(current.dislikes, option),
    }));
  }

  function handleSpecialDietToggle(option: SpecialDiet) {
    setPreferences((current) => ({
      ...current,
      specialDiets: toggle(current.specialDiets, option),
    }));
  }

  function handleDraw() {
    const nextResult = drawRecommendation(preferences, { recentMealIds });
    setResult(nextResult);
    saveLastResult(nextResult);

    if (nextResult.kind === "success") {
      const nextHistory = [nextResult.primary.meal.id, ...recentMealIds]
        .filter((id, index, list) => list.indexOf(id) === index)
        .slice(0, 5);
      setRecentMealIds(nextHistory);
      saveHistory({ recentMealIds: nextHistory });
    }

    window.setTimeout(() => {
      resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 30);
  }

  function handleResetFilters() {
    const nextPreferences = { ...preferences, dislikes: [], allergies: [], specialDiets: [] };
    setPreferences(nextPreferences);
  }

  return (
    <main className="min-h-screen bg-fun-pattern bg-gradient-to-b from-sky-50 via-white to-pink-50">
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-6 rounded-[2rem] border border-white/60 bg-white/90 p-6 shadow-card backdrop-blur">
            <div className="space-y-4">
              <span className="inline-flex rounded-full bg-white/80 px-3 py-1 text-sm font-semibold text-slate-700 shadow-sm ring-1 ring-slate-200">
                干饭签 · 一键决定今天吃啥
              </span>
              <div className="space-y-3">
                <h1 className="font-cute-title bg-gradient-to-r from-pink-500 via-orange-400 to-amber-500 bg-clip-text text-4xl font-black tracking-tight text-transparent drop-shadow-[0_4px_10px_rgba(251,146,60,0.18)] sm:text-5xl">
                  心情有滋味，三餐有答案
                </h1>
                <p className="max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
                  选餐段、选心情、加点小限制，然后——交给随机的小宇宙。
                </p>
              </div>
            </div>

            <section className="rounded-3xl border border-amber-100 bg-amber-50/80 p-4 text-sm leading-6 text-amber-900 shadow-sm">
              <p className="font-semibold">安全提醒</p>
              <p className="mt-1">过敏项永不放宽；无结果会给安全兜底建议。</p>
            </section>

            <form
              className="space-y-8"
              onSubmit={(event) => {
                event.preventDefault();
                handleDraw();
              }}
            >
              <fieldset className="space-y-3">
                <legend className="text-base font-semibold text-slate-900">1. 这顿想选早餐、中餐还是晚餐？</legend>
                <div className="flex flex-wrap gap-3" role="radiogroup" aria-label="餐段选择">
                  {MEAL_TIMES.map((mealTime) => (
                    <OptionChip
                      key={mealTime}
                      label={mealTime}
                      selected={preferences.mealTime === mealTime}
                      onClick={() => handleMealTimeChange(mealTime)}
                    />
                  ))}
                </div>
              </fieldset>

              <fieldset className="space-y-3">
                <legend className="text-base font-semibold text-slate-900">2. 现在是什么心情？</legend>
                <div className="flex flex-wrap gap-3" role="radiogroup" aria-label="心情选择">
                  {MOODS.map((mood) => (
                    <OptionChip
                      key={mood}
                      label={mood}
                      selected={preferences.mood === mood}
                      onClick={() => handleMoodChange(mood)}
                    />
                  ))}
                </div>
              </fieldset>

              <fieldset className="space-y-3">
                <legend className="text-base font-semibold text-slate-900">3. 预算想控制在？</legend>
                <div className="flex flex-wrap gap-3" role="radiogroup" aria-label="预算选择">
                  {BUDGETS.map((budget) => (
                    <OptionChip
                      key={budget}
                      label={BUDGET_LABELS[budget]}
                      selected={preferences.budget === budget}
                      onClick={() => handleBudgetChange(budget)}
                    />
                  ))}
                </div>
              </fieldset>

              <fieldset className="space-y-3">
                <legend className="text-base font-semibold text-slate-900">4. 特殊饮食</legend>
                <p className="text-sm text-slate-500">例如素食、清真或健身餐偏好（用于过滤更合适的菜品）。</p>
                <div className="flex flex-wrap gap-3">
                  {SPECIAL_DIET_OPTIONS.map((option) => (
                    <OptionChip
                      key={option}
                      label={option}
                      selected={preferences.specialDiets.includes(option)}
                      onClick={() => handleSpecialDietToggle(option)}
                    />
                  ))}
                </div>
              </fieldset>

              <div className="grid gap-6 lg:grid-cols-2">
                <fieldset className="space-y-3">
                  <legend className="text-base font-semibold text-slate-900">5. 忌口</legend>
                  <p className="text-sm text-slate-500">用于过滤你今天明确不想吃的类型。</p>
                  <div className="flex flex-wrap gap-3">
                    {DISLIKE_OPTIONS.map((option) => (
                      <OptionChip
                        key={option}
                        label={option}
                        selected={preferences.dislikes.includes(option)}
                        onClick={() => handleDislikeToggle(option)}
                      />
                    ))}
                  </div>
                </fieldset>

                <fieldset className="space-y-3">
                  <legend className="text-base font-semibold text-slate-900">6. 过敏 / 需严格避开</legend>
                  <p className="text-sm text-slate-500">
                    这里的限制会作为硬过滤，结果不足时也不会自动放宽。
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {ALLERGY_OPTIONS.map((option) => (
                      <OptionChip
                        key={option}
                        label={option}
                        selected={preferences.allergies.includes(option)}
                        onClick={() => handleAllergyToggle(option)}
                      />
                    ))}
                  </div>
                </fieldset>
              </div>

              <div className="flex flex-wrap gap-3">
                <OptionChip label="一键抽签" selected onClick={() => undefined} type="submit" />
                <OptionChip
                  label="清空忌口 / 过敏"
                  selected={false}
                  onClick={handleResetFilters}
                  type="button"
                />
              </div>
            </form>
          </div>

          <aside className="space-y-6">
            <div className="rounded-[2rem] bg-slate-900/95 p-6 text-white shadow-card">
              <p className="text-sm font-semibold text-orange-200">本地存储状态</p>
              <ul className="mt-4 space-y-3 text-sm text-slate-200">
                <li>会记住你的选择（本地存储）。</li>
                <li>最近抽中过的主推荐会被降权，少点重复。</li>
                <li>刷新后仍保留最近一次结果。</li>
              </ul>
            </div>

            <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-card">
              <p className="text-sm font-semibold text-slate-900">免责声明</p>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                本页面仅基于本地静态数据做推荐，不能替代商家现场确认。
                如果你存在真实食物过敏或特殊饮食限制，请在下单前再次核对。
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section ref={resultRef} className="mx-auto max-w-6xl px-4 pb-12 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-slate-200 bg-slate-50/60 p-6 shadow-card">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-brand-700">抽签结果区</p>
              <h2 className="mt-1 text-2xl font-bold text-slate-900">主推荐、备选与今日干饭彩蛋</h2>
            </div>
            <p className="text-sm text-slate-500">
              当前条件：{preferences.mealTime} / {preferences.mood} / {preferences.budget}
            </p>
          </div>

          {!result && (
            <div className="mt-6 rounded-3xl border border-dashed border-slate-300 bg-white p-8 text-center text-slate-500">
              还没开始抽签，点击上方“一键抽签”看看今天吃什么。
            </div>
          )}

          {result?.kind === "success" && (
            <div className="mt-6 space-y-6">
              <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
                <ResultCard title="主推荐" meal={result.primary} emphasis />

                <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-card">
                  <section>
                    <p className="text-sm font-semibold text-brand-600">干饭语录</p>
                    <blockquote className="mt-3 text-lg font-semibold leading-8 text-slate-900">
                      “{result.quote}”
                    </blockquote>
                  </section>

                  <section className="rounded-3xl bg-slate-900 p-4 text-white">
                    <p className="text-sm font-semibold text-orange-200">今日运势</p>
                    <p className="mt-2 text-sm leading-6 text-slate-100">{result.fortune}</p>
                  </section>

                  <section>
                    <p className="text-sm font-semibold text-slate-900">过滤摘要</p>
                    <ul className="mt-3 space-y-2 text-sm text-slate-600">
                      {result.excludedSummary.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </section>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {result.alternatives.map((meal, index) => (
                  <ResultCard key={meal.meal.id} title={`备选 ${index + 1}`} meal={meal} />
                ))}
              </div>

              <div className="rounded-3xl border border-amber-100 bg-amber-50 p-4 text-sm leading-6 text-amber-900">
                {result.disclaimer}
              </div>
            </div>
          )}

          {result?.kind === "empty" && (
            <div className="mt-6 space-y-4">
              <div className="rounded-3xl border border-rose-200 bg-rose-50 p-5">
                <p className="text-sm font-semibold text-rose-700">无结果兜底</p>
                <h3 className="mt-2 text-xl font-bold text-slate-900">{result.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-700">{result.message}</p>
                <ul className="mt-4 space-y-2 text-sm text-slate-700">
                  {result.suggestions.map((item) => (
                    <li key={item}>- {item}</li>
                  ))}
                </ul>
              </div>

              <div className="grid gap-4 lg:grid-cols-[1fr_1fr]">
                <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-card">
                  <p className="text-sm font-semibold text-slate-900">过滤摘要</p>
                  <ul className="mt-3 space-y-2 text-sm text-slate-600">
                    {result.excludedSummary.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-card">
                  <p className="text-sm font-semibold text-slate-900">不放宽过敏项时，可参考的安全方向</p>
                  <ul className="mt-3 space-y-3 text-sm text-slate-600">
                    {relaxedSuggestions.map((meal) => (
                      <li key={meal.id}>
                        <span className="font-semibold text-slate-900">{meal.name}</span>
                        <span className="ml-2 text-slate-500">({meal.budget})</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="rounded-3xl border border-amber-100 bg-amber-50 p-4 text-sm leading-6 text-amber-900">
                {result.disclaimer}
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
