import React from 'react';
import type { Meal } from '@/types';

interface ResultCardProps {
  title: string;
  meal: { meal: Meal; reason: string };
  emphasis?: boolean;
}

export function ResultCard({ title, meal, emphasis = false }: ResultCardProps) {
  const { name, description, budget } = meal.meal;
  const { reason } = meal;

  return (
    <div
      className={`rounded-3xl border p-5 shadow-card ${
        emphasis
          ? 'border-brand-200 bg-brand-50/80'
          : 'border-slate-200 bg-white'
      }`}
    >
      <p className="text-sm font-semibold text-brand-600">{title}</p>
      <h3 className={`mt-2 text-xl font-bold ${emphasis ? 'text-brand-700' : 'text-slate-900'}`}>
        {name}
      </h3>
      <p className="mt-2 text-sm text-slate-600">{description}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <span className="rounded-full bg-slate-100 px-2 py-1 text-xs text-slate-700">
          预算：{budget}
        </span>
        <span className="rounded-full bg-slate-100 px-2 py-1 text-xs text-slate-700">
          推荐理由：{reason}
        </span>
      </div>
    </div>
  );
}
