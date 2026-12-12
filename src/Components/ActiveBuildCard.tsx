import {
  ArrowUpRight,
  CalendarCheck2,
  CheckCircle2,
  Coins,
  Compass,
  Droplets,
  Plus,
  Star,
} from 'lucide-react';
import type { ICharacter } from '../Interfaces/ICharacter';
import {
  calculateBuildProgress,
  calculateEstimatedResin,
  calculateRemainingMora,
  calculateStatProgress,
  formatFarmDaysTr,
  formatMora,
  getNextPriorityStep,
  isDomainOpenToday,
} from '../Utils/buildCalculator';
import { elementStyles } from '../Utils/elementStyles';

interface ActiveBuildCardProps {
  character: ICharacter;
  onOpenDetail: (id: string) => void;
  onQuickLevelUp: (id: string, amount: number) => void;
  onQuickWeaponUp: (id: string, amount: number) => void;
  onQuickTalentUp: (id: string, key: 'normal' | 'skill' | 'burst') => void;
  onToggleBuilt: (id: string) => void;
}

const talentMeta: Array<{ key: 'normal' | 'skill' | 'burst'; label: string }> = [
  { key: 'normal', label: 'NA' },
  { key: 'skill', label: 'E' },
  { key: 'burst', label: 'Q' },
];

export function ActiveBuildCard({
  character,
  onOpenDetail,
  onQuickLevelUp,
  onQuickWeaponUp,
  onQuickTalentUp,
  onToggleBuilt,
}: ActiveBuildCardProps) {
  const el = elementStyles[character.element];
  const progress = calculateBuildProgress(character);
  const statInfo = calculateStatProgress(character);
  const remainingMora = calculateRemainingMora(character);
  const estimatedResin = calculateEstimatedResin(character);
  const domainOpen = isDomainOpenToday(character.farmDays);
  const nextStep = getNextPriorityStep(character);
  const isBuilt = character.buildStatus === 'built';

  const initials = character.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <article
      className={`rounded-2xl bg-slate-900/90 border p-5 flex flex-col justify-between gap-4 transition hover:bg-slate-900 ${
        isBuilt ? 'border-emerald-500/45 shadow-lg shadow-emerald-500/5' : `${el.border}`
      }`}
    >
      {/* Üst Başlık */}
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            {character.imageUrl ? (
              <img
                src={character.imageUrl}
                alt={character.name}
                className={`w-12 h-12 rounded-xl object-cover border shrink-0 ${el.border}`}
              />
            ) : (
              <div
                className={`w-12 h-12 rounded-xl border flex items-center justify-center font-bold text-sm shrink-0 ${el.avatarBg}`}
              >
                {initials}
              </div>
            )}

            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => onOpenDetail(character.id)}
                  className="text-base font-bold text-white hover:text-amber-300 transition truncate cursor-pointer text-left"
                >
                  {character.name}
                </button>
                <span
                  className={`inline-flex items-center text-[10px] font-bold shrink-0 ${
                    character.rarity === 5 ? 'text-amber-400' : 'text-purple-400'
                  }`}
                >
                  {character.rarity}
                  <Star className="w-2.5 h-2.5 fill-current ml-0.5" />
                </span>
              </div>
              <p className="text-xs text-slate-400 truncate">{character.role}</p>
            </div>
          </div>

          <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-lg border shrink-0 ${el.badge}`}>
            {character.element}
          </span>
        </div>

        {/* Durum ve Domain Rozetleri */}
        <div className="flex flex-wrap items-center gap-2 text-[11px]">
          {character.ownership === 'wishlist' && (
            <span className="px-2 py-0.5 rounded-md bg-pink-500/15 text-pink-300 border border-pink-500/30 font-medium">
              Pre-Farm (Hedef)
            </span>
          )}
          {domainOpen ? (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-medium">
              <CalendarCheck2 className="w-3 h-3" />
              Bugün Açık ({character.talentBook})
            </span>
          ) : (
            <span className="px-2 py-0.5 rounded-md bg-slate-800 text-slate-400 border border-slate-700/70">
              {character.talentBook} • {formatFarmDaysTr(character.farmDays)}
            </span>
          )}
        </div>

        {/* Genel İlerleme Çubuğu */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400">Genel Build İlerlemesi</span>
            <span className={`font-bold ${isBuilt ? 'text-emerald-400' : 'text-white'}`}>
              %{progress}
            </span>
          </div>
          <div className="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                isBuilt ? 'bg-emerald-400' : el.bar
              }`}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Hızlı Görev Kontrolleri */}
      <div className="grid grid-cols-2 gap-2.5">
        <div className="rounded-xl bg-slate-950/90 border border-slate-800 p-2.5 flex items-center justify-between gap-2">
          <div>
            <p className="text-[10px] uppercase tracking-wider text-slate-500">Seviye</p>
            <p className="text-sm font-bold text-white">
              {character.level}
              <span className="text-slate-500 font-normal">/{character.targetLevel}</span>
            </p>
          </div>
          <button
            onClick={() => onQuickLevelUp(character.id, 5)}
            disabled={character.level >= character.targetLevel}
            title="Seviyeyi +5 artır"
            className="px-2 py-1 rounded-lg bg-slate-800 hover:bg-amber-400 hover:text-slate-950 text-slate-200 text-xs font-semibold disabled:opacity-35 disabled:hover:bg-slate-800 disabled:hover:text-slate-200 disabled:cursor-not-allowed transition cursor-pointer"
          >
            +5
          </button>
        </div>

        <div className="rounded-xl bg-slate-950/90 border border-slate-800 p-2.5 flex items-center justify-between gap-2 min-w-0">
          <div className="min-w-0">
            <p className="text-[10px] uppercase tracking-wider text-slate-500 truncate" title={character.weaponName}>
              {character.weaponName}
            </p>
            <p className="text-sm font-bold text-white">
              {character.weaponLevel}
              <span className="text-slate-500 font-normal">/{character.targetWeaponLevel}</span>
            </p>
          </div>
          <button
            onClick={() => onQuickWeaponUp(character.id, 5)}
            disabled={character.weaponLevel >= character.targetWeaponLevel}
            title="Silah seviyesini +5 artır"
            className="px-2 py-1 rounded-lg bg-slate-800 hover:bg-amber-400 hover:text-slate-950 text-slate-200 text-xs font-semibold shrink-0 disabled:opacity-35 disabled:hover:bg-slate-800 disabled:hover:text-slate-200 disabled:cursor-not-allowed transition cursor-pointer"
          >
            +5
          </button>
        </div>
      </div>

      {/* Talentler & Min Statlar */}
      <div className="space-y-2">
        <div className="grid grid-cols-3 gap-2">
          {talentMeta.map(({ key, label }) => {
            const current = character.talents[key];
            const target = character.targetTalents[key];
            const done = current >= target;
            return (
              <div
                key={key}
                className="rounded-xl bg-slate-950/90 border border-slate-800 px-2.5 py-2 flex items-center justify-between"
              >
                <div>
                  <p className="text-[10px] text-slate-500 font-semibold">{label}</p>
                  <p className={`text-xs font-bold ${done ? 'text-emerald-400' : 'text-white'}`}>
                    {current}/{target}
                  </p>
                </div>
                <button
                  onClick={() => onQuickTalentUp(character.id, key)}
                  disabled={done}
                  title={`${label} yeteneğini +1 artır`}
                  className="p-1 rounded-md bg-slate-800 hover:bg-emerald-400 hover:text-slate-950 text-slate-300 disabled:opacity-30 disabled:cursor-not-allowed transition cursor-pointer"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-between text-xs px-3 py-2 rounded-xl bg-slate-950/70 border border-slate-800/80">
          <span className="text-slate-400">Min. Stat Hedefi</span>
          <span
            className={`font-semibold ${
              statInfo.metCount === statInfo.totalCount ? 'text-emerald-400' : 'text-amber-300'
            }`}
          >
            {statInfo.metCount}/{statInfo.totalCount} tamam (%{statInfo.percentage})
          </span>
        </div>

        <div className="flex items-center gap-2 text-xs px-3 py-2 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-200">
          <Compass className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
          <span className="truncate" title={nextStep}>
            {nextStep}
          </span>
        </div>
      </div>

      {/* Alt Bilgi ve Aksiyonlar */}
      <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between gap-2">
        <div className="flex items-center gap-3 text-xs text-slate-300">
          <span className="inline-flex items-center gap-1" title="Tahmini kalan Mora">
            <Coins className="w-3.5 h-3.5 text-amber-400" />
            {formatMora(remainingMora)}
          </span>
          <span className="inline-flex items-center gap-1" title="Tahmini kalan Resin">
            <Droplets className="w-3.5 h-3.5 text-sky-400" />
            {estimatedResin}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => onToggleBuilt(character.id)}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
              isBuilt
                ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35 hover:bg-slate-800 hover:text-slate-200 hover:border-slate-700'
                : 'bg-slate-800 text-slate-200 border-slate-700 hover:border-emerald-500/40 hover:text-emerald-300'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{isBuilt ? 'Tamamlandı' : 'Bitir'}</span>
          </button>

          <button
            onClick={() => onOpenDetail(character.id)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-amber-400/15 hover:bg-amber-400 text-amber-300 hover:text-slate-950 border border-amber-400/30 text-xs font-semibold transition cursor-pointer"
          >
            <span>Detay</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
}