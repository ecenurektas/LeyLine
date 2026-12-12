import { useMemo, useState } from 'react';
import { CalendarCheck2, Coins, Droplets, Flame, Hammer, Search, Users } from 'lucide-react';
import type { ICharacter } from '../Interfaces/ICharacter';
import {
  calculateEstimatedResin,
  calculateRemainingMora,
  formatMora,
  getTodayFarmInfo,
  isDomainOpenToday,
} from '../Utils/buildCalculator';
import { ActiveBuildCard } from '../Components/ActiveBuildCard';

interface ActiveBuildsPageProps {
  characters: ICharacter[];
  onOpenDetail: (id: string) => void;
  onQuickLevelUp: (id: string, amount: number) => void;
  onQuickWeaponUp: (id: string, amount: number) => void;
  onQuickTalentUp: (id: string, key: 'normal' | 'skill' | 'burst') => void;
  onToggleBuilt: (id: string) => void;
  onGoToRoster: () => void;
}

export function ActiveBuildsPage({
  characters,
  onOpenDetail,
  onQuickLevelUp,
  onQuickWeaponUp,
  onQuickTalentUp,
  onToggleBuilt,
  onGoToRoster,
}: ActiveBuildsPageProps) {
  const [viewMode, setViewMode] = useState<'building' | 'built'>('building');
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyOpenToday, setOnlyOpenToday] = useState(false);

  const { dayNameTr } = getTodayFarmInfo();

  const summary = useMemo(() => {
    const buildingChars = characters.filter((c) => c.buildStatus === 'building');
    const builtCount = characters.filter((c) => c.buildStatus === 'built').length;
    const openTodayCount = buildingChars.filter((c) => isDomainOpenToday(c.farmDays)).length;
    const totalMora = buildingChars.reduce((acc, c) => acc + calculateRemainingMora(c), 0);
    const totalResin = buildingChars.reduce((acc, c) => acc + calculateEstimatedResin(c), 0);

    return {
      buildingCount: buildingChars.length,
      builtCount,
      openTodayCount,
      totalMora,
      totalResin,
    };
  }, [characters]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLocaleLowerCase('tr-TR');
    return characters.filter((c) => {
      const matchesStatus = c.buildStatus === viewMode;
      const matchesToday = !onlyOpenToday || isDomainOpenToday(c.farmDays);
      const matchesQuery =
        !q ||
        c.name.toLocaleLowerCase('tr-TR').includes(q) ||
        c.element.toLocaleLowerCase('tr-TR').includes(q) ||
        c.talentBook.toLocaleLowerCase('tr-TR').includes(q);
      return matchesStatus && matchesToday && matchesQuery;
    });
  }, [characters, viewMode, onlyOpenToday, searchQuery]);

  return (
    <div className="space-y-6">
      {/* Özet İstatistikler */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-4 flex items-center gap-3.5">
          <div className="p-2.5 rounded-xl bg-amber-500/15 border border-amber-500/30">
            <Flame className="w-5 h-5 text-amber-400" />
          </div>
          <div>
            <p className="text-xs text-slate-400">Aktif Build</p>
            <p className="text-2xl font-bold text-white">{summary.buildingCount}</p>
          </div>
        </div>

        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-4 flex items-center gap-3.5">
          <div className="p-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30">
            <CalendarCheck2 className="w-5 h-5 text-emerald-400" />
          </div>
          <div>
            <p className="text-xs text-slate-400">Bugün Açık ({dayNameTr})</p>
            <p className="text-2xl font-bold text-white">{summary.openTodayCount}</p>
          </div>
        </div>

        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-4 flex items-center gap-3.5">
          <div className="p-2.5 rounded-xl bg-yellow-500/15 border border-yellow-500/30">
            <Coins className="w-5 h-5 text-yellow-400" />
          </div>
          <div>
            <p className="text-xs text-slate-400">Kalan Tahmini Mora</p>
            <p className="text-2xl font-bold text-white">{formatMora(summary.totalMora)}</p>
          </div>
        </div>

        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-4 flex items-center gap-3.5">
          <div className="p-2.5 rounded-xl bg-sky-500/15 border border-sky-500/30">
            <Droplets className="w-5 h-5 text-sky-400" />
          </div>
          <div>
            <p className="text-xs text-slate-400">Tahmini Resin</p>
            <p className="text-2xl font-bold text-white">{summary.totalResin}</p>
          </div>
        </div>
      </section>

      {/* Filtre ve Sekme Çubuğu */}
      <section className="rounded-2xl bg-slate-900 border border-slate-800 p-4 flex flex-col lg:flex-row lg:items-center gap-4">
        <div className="inline-flex bg-slate-950 border border-slate-800 p-1 rounded-xl self-start">
          <button
            onClick={() => setViewMode('building')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition cursor-pointer ${
              viewMode === 'building'
                ? 'bg-amber-400 text-slate-950'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Aktif Buildlenenler ({summary.buildingCount})
          </button>
          <button
            onClick={() => setViewMode('built')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition cursor-pointer ${
              viewMode === 'built'
                ? 'bg-emerald-400 text-slate-950'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Tamamlananlar ({summary.builtCount})
          </button>
        </div>

        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Karakter, element veya talent kitabı ara..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-400"
          />
        </div>

        <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-300 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={onlyOpenToday}
            onChange={(e) => setOnlyOpenToday(e.target.checked)}
            className="w-4 h-4 accent-emerald-500 rounded cursor-pointer"
          />
          <span>Sadece bugün domain&apos;i açık olanlar</span>
        </label>
      </section>

      {/* Kart Listesi */}
      {filtered.length > 0 ? (
        <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((char) => (
            <ActiveBuildCard
              key={char.id}
              character={char}
              onOpenDetail={onOpenDetail}
              onQuickLevelUp={onQuickLevelUp}
              onQuickWeaponUp={onQuickWeaponUp}
              onQuickTalentUp={onQuickTalentUp}
              onToggleBuilt={onToggleBuilt}
            />
          ))}
        </section>
      ) : (
        <section className="rounded-2xl bg-slate-900 border border-slate-800 p-12 text-center flex flex-col items-center gap-3">
          <Hammer className="w-10 h-10 text-slate-500" />
          <h2 className="text-lg font-bold text-white">
            {viewMode === 'building'
              ? 'Gösterilecek aktif build bulunamadı'
              : 'Henüz tamamlanan build yok'}
          </h2>
          <p className="text-sm text-slate-400 max-w-md">
            Karakter Havuzu&apos;ndan sahip olduğun veya pre-farm yapmak istediğin karakterleri
            seçip build listene ekleyebilirsin.
          </p>
          <div className="flex items-center gap-2 mt-2">
            {(searchQuery || onlyOpenToday) && (
              <button
                onClick={() => {
                  setSearchQuery('');
                  setOnlyOpenToday(false);
                }}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white cursor-pointer"
              >
                Filtreleri Temizle
              </button>
            )}
            <button
              onClick={onGoToRoster}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-xs font-bold text-slate-950 cursor-pointer"
            >
              <Users className="w-4 h-4" />
              <span>Karakter Havuzuna Git</span>
            </button>
          </div>
        </section>
      )}
    </div>
  );
}