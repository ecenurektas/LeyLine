import { useMemo, useState } from 'react';
import { Check, Heart, Plus, Search, Users } from 'lucide-react';
import type { ElementType, ICharacter, OwnershipStatus } from '../Interfaces/ICharacter';
import { ALL_ELEMENTS, elementStyles } from '../Utils/elementStyles';
import { RosterCard } from '../Components/RosterCard';

interface RosterPageProps {
  characters: ICharacter[];
  onOpenDetail: (id: string) => void;
  onChangeOwnership: (id: string, status: OwnershipStatus) => void;
  onToggleBuilding: (id: string) => void;
  onAddCharacter: () => void;
}

export function RosterPage({
  characters,
  onOpenDetail,
  onChangeOwnership,
  onToggleBuilding,
  onAddCharacter,
}: RosterPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [ownershipFilter, setOwnershipFilter] = useState<OwnershipStatus | 'all'>('all');
  const [rarityFilter, setRarityFilter] = useState<'all' | 5 | 4>('all');
  const [elementFilter, setElementFilter] = useState<ElementType | 'all'>('all');

  const counts = useMemo(
    () => ({
      total: characters.length,
      owned: characters.filter((c) => c.ownership === 'owned').length,
      wishlist: characters.filter((c) => c.ownership === 'wishlist').length,
      unowned: characters.filter((c) => c.ownership === 'unowned').length,
    }),
    [characters]
  );

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLocaleLowerCase('tr-TR');
    return characters.filter((c) => {
      const matchOwnership = ownershipFilter === 'all' || c.ownership === ownershipFilter;
      const matchRarity = rarityFilter === 'all' || c.rarity === rarityFilter;
      const matchElement = elementFilter === 'all' || c.element === elementFilter;
      const matchQuery =
        !q ||
        c.name.toLocaleLowerCase('tr-TR').includes(q) ||
        c.role.toLocaleLowerCase('tr-TR').includes(q) ||
        c.artifactRec.setName.toLocaleLowerCase('tr-TR').includes(q);
      return matchOwnership && matchRarity && matchElement && matchQuery;
    });
  }, [characters, ownershipFilter, rarityFilter, elementFilter, searchQuery]);

  const resetFilters = () => {
    setSearchQuery('');
    setOwnershipFilter('all');
    setRarityFilter('all');
    setElementFilter('all');
  };

  return (
    <div className="space-y-6">
      {/* Üst Özet */}
      <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white">Karakter Havuzu</h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Sahip olduğun ve almayı hedeflediğin karakterleri işaretle; eksikleri sağ üstten ekle.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300">
            <Users className="w-3.5 h-3.5 text-slate-400" />
            Toplam: <strong className="text-white">{counts.total}</strong>
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300">
            <Check className="w-3.5 h-3.5" />
            Sahibim: <strong>{counts.owned}</strong>
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-pink-500/10 border border-pink-500/30 text-pink-300">
            <Heart className="w-3.5 h-3.5 fill-current" />
            Hedefim: <strong>{counts.wishlist}</strong>
          </span>
        </div>
      </section>

      {/* Filtre Paneli */}
      <section className="rounded-2xl bg-slate-900 border border-slate-800 p-4 space-y-3.5">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Karakter adı, rol veya artifact seti ara..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-400"
            />
          </div>

          <select
            value={ownershipFilter}
            onChange={(e) => setOwnershipFilter(e.target.value as OwnershipStatus | 'all')}
            className="px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-amber-400"
          >
            <option value="all">Tüm Durumlar ({counts.total})</option>
            <option value="owned">Sahibim ({counts.owned})</option>
            <option value="wishlist">Hedefim / Wishlist ({counts.wishlist})</option>
            <option value="unowned">Henüz Yok ({counts.unowned})</option>
          </select>

          <select
            value={rarityFilter}
            onChange={(e) =>
              setRarityFilter(e.target.value === 'all' ? 'all' : (Number(e.target.value) as 4 | 5))
            }
            className="px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-amber-400"
          >
            <option value="all">Tüm Nadirlikler</option>
            <option value={5}>Sadece 5★</option>
            <option value={4}>Sadece 4★</option>
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            onClick={() => setElementFilter('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
              elementFilter === 'all'
                ? 'bg-amber-400 text-slate-950 border-amber-400'
                : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'
            }`}
          >
            Tüm Elementler
          </button>
          {ALL_ELEMENTS.map((el) => {
            const isActive = elementFilter === el;
            const style = elementStyles[el];
            return (
              <button
                key={el}
                onClick={() => setElementFilter(el)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                  isActive
                    ? style.badge
                    : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-slate-200 hover:border-slate-700'
                }`}
              >
                {el}
              </button>
            );
          })}
        </div>
      </section>

      {/* Karakter Grid */}
      {filtered.length > 0 ? (
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((char) => (
            <RosterCard
              key={char.id}
              character={char}
              onOpenDetail={onOpenDetail}
              onChangeOwnership={onChangeOwnership}
              onToggleBuilding={onToggleBuilding}
            />
          ))}
        </section>
      ) : (
        <section className="rounded-2xl bg-slate-900 border border-slate-800 p-12 text-center flex flex-col items-center gap-3">
          <Users className="w-10 h-10 text-slate-500" />
          <h3 className="text-base font-bold text-white">Eşleşen karakter bulunamadı</h3>
          <p className="text-sm text-slate-400">
            Aradığın karakter katalogda yoksa birkaç saniyede kendin ekleyebilirsin.
          </p>
          <div className="flex items-center gap-2 mt-1">
            <button
              onClick={resetFilters}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white cursor-pointer"
            >
              Filtreleri Sıfırla
            </button>
            <button
              onClick={onAddCharacter}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-xs font-bold text-slate-950 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Yeni Karakter Ekle</span>
            </button>
          </div>
        </section>
      )}
    </div>
  );
}