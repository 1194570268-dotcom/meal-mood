import React from 'react';

interface OptionChipProps {
  label: string;
  selected: boolean;
  onClick: () => void;
  type?: 'button' | 'submit';
}

export function OptionChip({ label, selected, onClick, type = 'button' }: OptionChipProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200
        active:scale-[0.98] hover:-translate-y-[1px]
        ${
          selected
            ? 'bg-gradient-to-r from-orange-500 via-pink-500 to-fuchsia-500 text-white shadow-card'
            : 'bg-white/80 border border-slate-200 text-slate-800 hover:bg-white'
        }`}
    >
      {label}
    </button>
  );
}
