import { Coins, Droplets, Flame, Minus, Plus, Sparkles } from 'lucide-react';
import type { IResourceState } from '../Interfaces/IResource';
import { formatMora, getTotalEffectiveResin } from '../Utils/buildCalculator';
import { NumericInput } from './NumericInput';

interface ResourceWidgetProps {
  resources: IResourceState;
  onChange: (next: IResourceState) => void;
}

function formatRegenTime(current: number, max: number): string {
  const missing = Math.max(0, max - current);
  if (missing === 0) return 'Resin tamamen dolu!';
  const totalMinutes = missing * 8; // Genshin: 8 dakikada 1 Resin
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `Dolmasına: ${hours} sa ${minutes} dk`;
}

export function ResourceWidget({ resources, onChange }: ResourceWidgetProps) {
  const resinPct = Math.min(100, Math.round((resources.currentResin / resources.maxResin) * 100));
  const totalEffective = getTotalEffectiveResin(resources);

  const updateResin = (delta: number) => {
    const next = Math.max(0, Math.min(resources.maxResin, resources.currentResin + delta));
    onChange({ ...resources, currentResin: next });
  };

  const craftCondensed = () => {
    if (resources.currentResin < 40 || resources.condensedResin >= 5) return;
    onChange({
      ...resources,
      currentResin: resources.currentResin - 40,
      condensedResin: resources.condensedResin + 1,
    });
  };

  const useFragile = () => {
    if (resources.fragileResin <= 0) return;
    onChange({
      ...resources,
      fragileResin: resources.fragileResin - 1,
      currentResin: resources.currentResin + 60,
    });
  };

  const updateMora = (delta: number) => {
    onChange({ ...resources, currentMora: Math.max(0, resources.currentMora + delta) });
  };

  return (
    <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
      {/* Orijinal Resin */}
      <div className="rounded-2xl bg-slate-900 border border-sky-500/30 p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Droplets className="w-5 h-5 text-sky-400" />
            <span className="text-xs font-semibold text-slate-300">Original Resin</span>
          </div>
          <button
            onClick={() => onChange({ ...resources, currentResin: resources.maxResin })}
            className="text-[11px] text-sky-300 hover:text-sky-200 underline cursor-pointer"
          >
            Fulle
          </button>
        </div>

        <div>
          <p className="text-2xl font-bold text-white">
            {resources.currentResin}
            <span className="text-sm text-slate-500 font-normal"> / {resources.maxResin}</span>
          </p>
          <p className="text-[11px] text-sky-300/80 mt-0.5">
            {formatRegenTime(resources.currentResin, resources.maxResin)}
          </p>
        </div>

        <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-blue-500 to-sky-300 transition-all"
            style={{ width: `${resinPct}%` }}
          />
        </div>

        <div className="grid grid-cols-4 gap-1.5">
          {[-40, -20, 20, 40].map((val) => (
            <button
              key={val}
              onClick={() => updateResin(val)}
              className="py-1.5 rounded-lg bg-slate-950 border border-slate-800 hover:border-sky-500/40 text-xs font-semibold text-slate-200 transition cursor-pointer"
            >
              {val > 0 ? `+${val}` : val}
            </button>
          ))}
        </div>
      </div>

      {/* Condensed Resin */}
      <div className="rounded-2xl bg-slate-900 border border-indigo-500/30 p-4 flex flex-col justify-between gap-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-indigo-400" />
            <span className="text-xs font-semibold text-slate-300">Condensed Resin</span>
          </div>
          <span className="text-[11px] text-slate-400">{resources.condensedResin * 40} değer</span>
        </div>

        <div className="flex items-center justify-between">
          <p className="text-2xl font-bold text-white">
            {resources.condensedResin}
            <span className="text-sm text-slate-500 font-normal"> / 5</span>
          </p>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() =>
                onChange({ ...resources, condensedResin: Math.max(0, resources.condensedResin - 1) })
              }
              className="p-2 rounded-lg bg-slate-950 border border-slate-800 hover:border-slate-600 text-slate-200 cursor-pointer"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() =>
                onChange({ ...resources, condensedResin: Math.min(5, resources.condensedResin + 1) })
              }
              className="p-2 rounded-lg bg-slate-950 border border-slate-800 hover:border-slate-600 text-slate-200 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <button
          onClick={craftCondensed}
          disabled={resources.currentResin < 40 || resources.condensedResin >= 5}
          className="w-full py-2 rounded-xl bg-indigo-500/15 hover:bg-indigo-500/25 border border-indigo-500/35 text-indigo-200 text-xs font-semibold disabled:opacity-35 disabled:cursor-not-allowed transition cursor-pointer"
        >
          40 Resin → 1 Condensed Üret
        </button>
      </div>

      {/* Fragile Resin */}
      <div className="rounded-2xl bg-slate-900 border border-purple-500/30 p-4 flex flex-col justify-between gap-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Flame className="w-5 h-5 text-purple-400" />
            <span className="text-xs font-semibold text-slate-300">Fragile Resin</span>
          </div>
          <span className="text-[11px] text-slate-400">Toplam: {totalEffective}</span>
        </div>

        <div className="flex items-center justify-between">
          <p className="text-2xl font-bold text-white">
            {resources.fragileResin}
            <span className="text-sm text-slate-500 font-normal"> adet</span>
          </p>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() =>
                onChange({ ...resources, fragileResin: Math.max(0, resources.fragileResin - 1) })
              }
              className="p-2 rounded-lg bg-slate-950 border border-slate-800 hover:border-slate-600 text-slate-200 cursor-pointer"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => onChange({ ...resources, fragileResin: resources.fragileResin + 1 })}
              className="p-2 rounded-lg bg-slate-950 border border-slate-800 hover:border-slate-600 text-slate-200 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <button
          onClick={useFragile}
          disabled={resources.fragileResin <= 0}
          className="w-full py-2 rounded-xl bg-purple-500/15 hover:bg-purple-500/25 border border-purple-500/35 text-purple-200 text-xs font-semibold disabled:opacity-35 disabled:cursor-not-allowed transition cursor-pointer"
        >
          1 Fragile Kullan (+60 Resin)
        </button>
      </div>

      {/* Mora */}
      <div className="rounded-2xl bg-slate-900 border border-amber-500/30 p-4 flex flex-col justify-between gap-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Coins className="w-5 h-5 text-amber-400" />
            <span className="text-xs font-semibold text-slate-300">Mevcut Mora</span>
          </div>
          <span className="text-[11px] text-amber-300 font-semibold">
            {formatMora(resources.currentMora)}
          </span>
        </div>

        <NumericInput
            value={resources.currentMora}
            min={0}
            onCommit={(val) => onChange({ ...resources, currentMora: val })}
            placeholder="0"
            className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-lg font-bold text-white focus:outline-none focus:border-amber-400"
          />

        <div className="grid grid-cols-3 gap-1.5">
          <button
            onClick={() => updateMora(-100000)}
            className="py-1.5 rounded-lg bg-slate-950 border border-slate-800 hover:border-rose-500/40 text-[11px] font-semibold text-slate-200 cursor-pointer"
          >
            -100K
          </button>
          <button
            onClick={() => updateMora(60000)}
            title="1 Ley Line (20 Resin)"
            className="py-1.5 rounded-lg bg-slate-950 border border-slate-800 hover:border-amber-400/40 text-[11px] font-semibold text-amber-300 cursor-pointer"
          >
            +60K
          </button>
          <button
            onClick={() => updateMora(500000)}
            className="py-1.5 rounded-lg bg-slate-950 border border-slate-800 hover:border-emerald-400/40 text-[11px] font-semibold text-emerald-300 cursor-pointer"
          >
            +500K
          </button>
        </div>
      </div>
    </section>
  );
}